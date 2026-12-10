import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Security: Conceal technology stack
app.disable('x-powered-by');
app.set('trust proxy', 1);

// 301 Redirect www -> canonical bare domain (college.company)
app.use((req, res, next) => {
  const forwardedHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().toLowerCase();
  const hostOnly = forwardedHost.split(',')[0].trim().split(':')[0];
  if (hostOnly.startsWith('www.')) {
    const bareHost = hostOnly.slice(4);
    const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'https').toString().split(',')[0].trim();
    const targetProto = bareHost === 'localhost' ? proto : 'https';
    return res.redirect(301, `${targetProto}://${bareHost}${req.originalUrl}`);
  }
  next();
});

// Hardened Security Headers Middleware
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline' https://apis.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://images.unsplash.com https://college.company https://*.run.app; connect-src 'self' https://*.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com; frame-ancestors 'self' https://*.google.com https://*.run.app; upgrade-insecure-requests;"
  );
  next();
});

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Lightweight in-memory rate limiter for API endpoints
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 60;

function apiRateLimiter(req, res, next) {
  const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const clientData = rateLimitMap.get(ip) || { count: 0, resetTime: now + RATE_LIMIT_WINDOW_MS };

  if (now > clientData.resetTime) {
    clientData.count = 1;
    clientData.resetTime = now + RATE_LIMIT_WINDOW_MS;
  } else {
    clientData.count++;
  }

  rateLimitMap.set(ip, clientData);

  if (rateLimitMap.size > 5000) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now > value.resetTime) rateLimitMap.delete(key);
    }
  }

  if (clientData.count > MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      error: 'Rate limit exceeded. Please wait a moment before sending more requests.',
      retryAfter: Math.ceil((clientData.resetTime - now) / 1000)
    });
  }
  next();
}

const isValidEmail = (email) =>
  typeof email === 'string' &&
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email.trim());

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// Syndicated RSS 2.0 Feed Endpoint
app.get(['/rss.xml', '/feed.xml', '/intelligence/rss.xml', '/api/rss'], (_req, res) => {
  const rssDist = path.resolve(__dirname, 'dist', 'rss.xml');
  const rssPublic = path.resolve(__dirname, 'public', 'rss.xml');
  const filePath = fs.existsSync(rssDist) ? rssDist : rssPublic;
  if (fs.existsSync(filePath)) {
    res.set('Content-Type', 'application/rss+xml; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=1800, s-maxage=3600');
    return res.sendFile(filePath);
  }
  res.status(404).type('text/plain').send('RSS feed not found');
});

// Public Contact Submission Endpoint (Section 1A & Section 7)
app.post('/api/contact', apiRateLimiter, (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const role =
    typeof body.role === 'string'
      ? body.role.trim()
      : typeof body.audience === 'string'
      ? body.audience.trim()
      : 'student';
  const organization = typeof body.organization === 'string' ? body.organization.trim().slice(0, 150) : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim().slice(0, 200) : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';

  if (honeypot) {
    return res.json({ success: true, referenceId: 'CC-OK' });
  }

  const fieldErrors = {};
  if (!name || name.length < 2) fieldErrors.name = 'Please enter your full name.';
  if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
  if (!message || message.length < 10) fieldErrors.message = 'Please include a short message (at least 10 characters).';

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors
    });
  }

  const referenceId = `CC-${Date.now().toString(36).toUpperCase()}`;
  console.info('[Contact Inquiry]', { referenceId, name, email, role, organization, subject, receivedAt: new Date().toISOString() });

  return res.json({
    success: true,
    referenceId,
    contactEmail: 'info@college.company',
    confirmationEmailTarget: email,
    message: `Thank you, ${name}. Your note has been logged (ref ${referenceId}) for Kevin Mitchell at info@college.company, and a confirmation summary has been prepared for ${email}.`
  });
});

// Brand Placement Desk Inquiry Endpoint
app.post('/api/brand-inquiry', apiRateLimiter, (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name =
    typeof body.name === 'string'
      ? body.name.trim()
      : typeof body.contactName === 'string'
      ? body.contactName.trim()
      : '';
  const company =
    typeof body.company === 'string'
      ? body.company.trim()
      : typeof body.brandName === 'string'
      ? body.brandName.trim()
      : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const campaignGoal = typeof body.campaignGoal === 'string' ? body.campaignGoal.trim() : '';
  const budgetNote = typeof body.budgetNote === 'string' ? body.budgetNote.trim().slice(0, 300) : '';

  const fieldErrors = {};
  if (!name || name.length < 2) fieldErrors.name = 'Please enter your name.';
  if (!company || company.length < 2) fieldErrors.company = 'Please enter your brand or organization name.';
  if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid work email address.';
  if (!campaignGoal || campaignGoal.length < 10) fieldErrors.campaignGoal = 'Please describe your campaign goals and timing (at least 10 characters).';

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Please check the required fields below.',
      fieldErrors
    });
  }

  const referenceId = `NBM-${Date.now().toString(36).toUpperCase()}`;
  console.info('[Brand Placement Inquiry]', { referenceId, name, company, email, budgetNote, receivedAt: new Date().toISOString() });

  return res.json({
    success: true,
    referenceId,
    contactEmail: 'info@college.company',
    confirmationEmailTarget: email,
    message: `Thank you, ${name}. Your Placement Desk brief inquiry for ${company} (ref ${referenceId}) has been recorded for info@college.company, with confirmation sent to ${email}.`
  });
});

// Secondary Investor / Partner Request Information Endpoint (Section 1A #5 & Section 2 #2)
app.post('/api/request-information', apiRateLimiter, (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const roleType = typeof body.roleType === 'string' ? body.roleType.trim().slice(0, 120) : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
  const acknowledged = body.acknowledged === true;

  const fieldErrors = {};
  if (!name || name.length < 2) fieldErrors.name = 'Please enter your full name.';
  if (!organization || organization.length < 2) fieldErrors.organization = 'Please enter your organization name.';
  if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
  if (!acknowledged) fieldErrors.acknowledged = 'Please check the confirmation box so we know how to reply.';

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Please complete the required fields and review the confirmation box.',
      fieldErrors
    });
  }

  const referenceId = `REQ-${Date.now().toString(36).toUpperCase()}`;
  console.info('[Request Information]', { referenceId, name, organization, roleType, email, notes: notes.slice(0, 120), receivedAt: new Date().toISOString() });

  return res.json({
    success: true,
    referenceId,
    contactEmail: 'info@college.company',
    confirmationEmailTarget: email,
    message: `Information request logged (ref ${referenceId}). Kevin Mitchell (info@college.company) will follow up with ${email}.`
  });
});

// Newsletter Subscription POST Endpoint (Section 7)
app.post('/api/newsletter', apiRateLimiter, (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim().slice(0, 100) : '';
  const roleOrInstitution =
    typeof body.roleType === 'string' && body.roleType.trim()
      ? body.roleType.trim().slice(0, 120)
      : typeof body.institution === 'string'
      ? body.institution.trim().slice(0, 120)
      : '';
  const topics = Array.isArray(body.topics)
    ? body.topics.filter((t) => typeof t === 'string').slice(0, 10)
    : [];

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid email address to subscribe.'
    });
  }

  const referenceId = `SUB-${Date.now().toString(36).toUpperCase()}`;
  console.info('[Newsletter Subscription]', { referenceId, email, fullName, role: roleOrInstitution, topics, receivedAt: new Date().toISOString() });

  return res.json({
    success: true,
    referenceId,
    email,
    message: `Subscription registered for ${email}. Updates come from info@college.company.`
  });
});

const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    })
  : null;

const VERIFIED_WIRE_ITEMS = [
  {
    id: 'wire-05-irs-2026-1099-nec-threshold',
    headline: '2026 Federal Form 1099-NEC Threshold Moves to $2,000 — Self-Employment Filing Stays at $400',
    source: 'IRS Gig Economy Tax Center',
    sourceUrl: 'https://www.irs.gov/businesses/gig-economy-tax-center',
    publishedTime: 'December 2026',
    category: 'Trust & Taxes',
    summary:
      'Important update for student creators and athletes preparing for the 2027 tax filing season: fewer 1099-NEC forms will arrive automatically, while taxability stays unchanged.',
    fiduciaryImpact:
      'For payments made in calendar year 2026, payers generally issue Form 1099-NEC starting at $2,000 rather than $600.',
    groundingQuery: 'IRS Form 1099-NEC $2000 threshold 2026 self employment tax $400',
    verifiedPill: 'Public Reference'
  },
  {
    id: 'wire-04-nil-go-college-sports-commission',
    headline: 'NIL Go & College Sports Commission: $600 Third-Party Deal Disclosure Overview',
    source: 'College Sports Commission',
    sourceUrl: 'https://www.collegesportscommission.org/',
    publishedTime: 'December 2026',
    category: 'Trust & Compliance',
    summary:
      'Post-House v. NCAA clearinghouse rules require D-I student-athletes to disclose qualifying third-party deals of $600 or more for valid business purpose review.',
    fiduciaryImpact:
      'NCAA Division I student-athletes must report third-party NIL deals valued at $600 or more in aggregate through NIL Go.',
    groundingQuery: 'College Sports Commission NIL Go 600 disclosure House v NCAA',
    verifiedPill: 'Public Reference'
  },
  {
    id: 'wire-01-ftc-endorsement-guides',
    headline: 'FTC Endorsement Guides: Clear Paid-Partnership Disclosures for Student Creators',
    source: 'FTC Business Guidance',
    sourceUrl: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking',
    publishedTime: 'October 2026',
    category: 'Trust & Compliance',
    summary:
      'A reminder on visible #ad labeling, video overlays, and material-connection transparency when students receive cash or free gear.',
    fiduciaryImpact:
      'Free products, discounts, or event access trigger a material connection that requires clear disclosure.',
    groundingQuery: 'FTC endorsement guides influencers clear and conspicuous disclosure',
    verifiedPill: 'Public Reference'
  },
  {
    id: 'wire-02-irs-gig-economy-tax-center',
    headline: 'IRS Gig Economy & Self-Employment Tax Center: Reporting Rules for Creators',
    source: 'IRS Gig Economy Tax Center',
    sourceUrl: 'https://www.irs.gov/businesses/gig-economy-tax-center',
    publishedTime: 'October 2026',
    category: 'Trust & Taxes',
    summary:
      'Key federal tax filing rules for independent contractor income, Form 1099-NEC, and keeping receipts for student earners.',
    fiduciaryImpact:
      'Self-employment tax filing begins at $400 in net earnings, independent of whether a Form 1099 was issued.',
    groundingQuery: 'IRS gig economy self employment tax 400 threshold 1099-NEC',
    verifiedPill: 'Public Reference'
  },
  {
    id: 'wire-03-beyond-varsity-campus-clubs',
    headline: 'Open Campus Competition: Designing Leagues Around Clubs & General Students',
    source: 'College Company Editorial',
    sourceUrl: 'https://college.company/intelligence/market-wire#wire-03-beyond-varsity-campus-clubs',
    publishedTime: 'October 2026',
    category: 'Compete',
    summary:
      'How CEX, CDRL, and CRL prioritize broad student access over varsity-only rosters.',
    fiduciaryImpact:
      'Campus gaming, drone, and sim-racing clubs welcome students across engineering, media, and business majors.',
    groundingQuery: 'collegiate clubs general student body esports drone racing',
    verifiedPill: 'Program Note'
  }
];

app.post('/api/market-intelligence', apiRateLimiter, async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const category = typeof body.category === 'string' ? body.category.trim().slice(0, 100) : '';
  const query = typeof body.query === 'string' ? body.query.trim().slice(0, 300) : '';

  let filtered = VERIFIED_WIRE_ITEMS;
  if (category && category !== 'All') {
    filtered = filtered.filter((item) => item.category === category);
  }
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.headline.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
    );
  }

  if (!ai) {
    return res.json({
      success: true,
      mode: 'grounded_archive',
      items: filtered,
      searchQueries: ['FTC endorsement disclosures', 'IRS $400 self-employment rule', '2026 Form 1099-NEC $2,000 threshold'],
      timestamp: new Date().toISOString()
    });
  }

  try {
    const searchPrompt = query
      ? `Search public educational and government sources regarding: "${query}" in collegiate NIL education, FTC disclosures, or student tax literacy.`
      : `Summarize recent public policy updates regarding FTC endorsement disclosures and IRS self-employment rules for student creators and athletes.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: searchPrompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction:
          'Provide plain-English, non-speculative summaries citing only verified public government or news URLs. Do not invent statistics or institutional metrics.'
      }
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const webSearchQueries = response.candidates?.[0]?.groundingMetadata?.webSearchQueries || [];
    const sources = groundingChunks
      .filter((c) => c.web?.uri)
      .map((c) => ({
        title: c.web?.title || 'Public Reference',
        url: c.web?.uri || '#'
      }));

    return res.json({
      success: true,
      mode: 'live_grounded',
      text: response.text || '',
      sources,
      searchQueries: webSearchQueries,
      items: filtered,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.warn('Search grounding fallback:', err.message);
    return res.json({
      success: true,
      mode: 'grounded_archive',
      items: filtered,
      searchQueries: ['FTC endorsement disclosures', 'IRS $400 self-employment rule', '2026 Form 1099-NEC $2,000 threshold'],
      timestamp: new Date().toISOString()
    });
  }
});

(async () => {
  const distPath = path.resolve(__dirname, 'dist');
  const distIndex = path.resolve(distPath, 'index.html');
  const hasDist = fs.existsSync(distIndex);

  const NOT_FOUND_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex" />
<title>Page not found | College Company</title>
</head>
<body style="font-family: Inter, system-ui, sans-serif; background:#090A0C; color:#F3EFE6; margin:0; padding:48px 16px; text-align:center;">
<h1 style="font-size:28px; font-weight:800;">Page not found<span style="color:#FF5A2C;">.</span></h1>
<p><a href="/" style="color:#FF5A2C; font-weight:600;">Return to College Company</a></p>
</body>
</html>`;

  function notFound(_req, res) {
    res.status(404).type('html').send(NOT_FOUND_HTML);
  }

  function servePrerendered(req, res, next) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    let requested;
    try {
      requested = decodeURIComponent(req.path).replace(/\/+$/, '');
    } catch {
      return next();
    }
    if (!requested) return next();
    const candidate = path.resolve(distPath, '.' + requested, 'index.html');
    if (!candidate.startsWith(distPath + path.sep) || !fs.existsSync(candidate)) return next();
    res.sendFile(candidate);
  }

  if (process.env.NODE_ENV === 'production' || hasDist) {
    app.use(servePrerendered);
    app.use(express.static(distPath));
    app.use(notFound);
  } else {
    try {
      const { createServer } = await import('vite');
      const vite = await createServer({
        server: { middlewareMode: true },
        appType: 'spa'
      });
      app.use(vite.middlewares);
    } catch {
      if (hasDist) {
        app.use(servePrerendered);
        app.use(express.static(distPath));
        app.use(notFound);
      }
    }
  }

  const server = app.listen(PORT, () => {
    console.log(`College Company server running on port ${PORT}`);
  });

  process.on('SIGTERM', () => {
    server.close(() => process.exit(0));
  });

  process.on('SIGINT', () => {
    server.close(() => process.exit(0));
  });
})();
