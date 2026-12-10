import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/firebase';
import { HeadlineText } from './brand/BrandPrimitives';

export interface NewsletterSignupProps {
  className?: string;
  variant?: 'banner' | 'card' | 'embedded';
  headingLevel?: 'h2' | 'h3';
  onSubscribed?: (email: string) => void;
}

const TOPIC_OPTIONS = [
  { id: 'learn-courses', label: 'College Creator Academy & Micro-Courses' },
  { id: 'cca-pilot', label: 'College Creator Academy Pilot' },
  { id: 'nil-taxes', label: 'NIL Money 101 & Family Tax Guides' },
  { id: 'compete-leagues', label: 'Open Campus Competitions (CEX, CDRL, CRL)' },
  { id: 'earn-trust', label: 'Placement Desk & Compliance Updates' },
];

const LOCAL_STORAGE_KEY = 'college_company_newsletter_subscription';

export function validateEmailFormat(input: string): { isValid: boolean; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Please enter an email address to receive program updates.' };
  }
  if (/\s/.test(trimmed)) {
    return { isValid: false, error: 'Email addresses cannot contain spaces.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { isValid: false, error: 'Please enter a valid email address (for example, name@school.edu).' };
  }
  return { isValid: true };
}

export const NewsletterSignup: React.FC<NewsletterSignupProps> = ({
  className = '',
  headingLevel = 'h3',
  onSubscribed,
}) => {
  const HeadingTag = headingLevel;
  const [email, setEmail] = useState('');
  const [confirmedEmail, setConfirmedEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [fullName, setFullName] = useState('');
  const [roleType, setRoleType] = useState('Student');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [showOptions, setShowOptions] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.email) {
          setConfirmedEmail(parsed.email);
          setIsSuccess(true);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((t) => t !== topicId) : [...prev, topicId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (honeypot.trim().length > 0) {
      setIsSuccess(true);
      setEmail('');
      return;
    }

    const check = validateEmailFormat(email);
    if (!check.isValid) {
      setEmailError(check.error || 'Please enter a valid email address.');
      return;
    }

    setEmailError(null);
    const cleanEmail = email.trim().toLowerCase();
    setIsSubmitting(true);

    try {
      // 1. Real POST submission to server endpoint
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          fullName: fullName.trim(),
          roleType,
          topics: selectedTopics,
        }),
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        setEmailError(errBody.error || 'Unable to register subscription right now.');
        setIsSubmitting(false);
        return;
      }

      // 2. Best-effort Firestore archive matching firestore.rules validation
      try {
        await addDoc(collection(db, 'newsletter_subscribers'), {
          email: cleanEmail,
          name: fullName.trim().slice(0, 100),
          role: roleType.slice(0, 60),
          topics: selectedTopics.slice(0, 10).join(', ').slice(0, 300),
          source: 'College Company Updates',
          status: 'active',
          subscribedAt: new Date().toISOString(),
          timestamp: serverTimestamp(),
        });
      } catch {
        // Non-blocking fallback
      }

      try {
        localStorage.setItem(
          LOCAL_STORAGE_KEY,
          JSON.stringify({ email: cleanEmail, topics: selectedTopics })
        );
      } catch {
        // Ignore
      }

      setConfirmedEmail(cleanEmail);
      setEmail('');
      setIsSuccess(true);
      setShowToast(true);
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = setTimeout(() => setShowToast(false), 5000);
      onSubscribed?.(cleanEmail);
    } catch {
      setEmailError('Network error while subscribing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div
        id="newsletter-signup-form"
        className={`border-t-2 border-line-strong pt-8 space-y-6 ${className}`}
      >
        <div className="space-y-3 border-b border-line pb-6">
          <div className="inline-flex items-center gap-2 text-[13px] font-bold text-accent">
            <Mail size={15} aria-hidden="true" />
            <span>Program &amp; Launch Updates</span>
          </div>
          <HeadingTag className="heading-h2">
            <HeadlineText text="Stay Informed on Cohorts, Clubs & Tax Guides" />
          </HeadingTag>
          <p className="body-copy-sm text-ink-muted">
            Get notified when College Creator Academy tracks, NIL Money 101 resources, and open campus competitions launch. No spam, no account required.
          </p>
        </div>

        {isSuccess ? (
          <div
            role="status"
            aria-live="polite"
            className="border-l-[3px] border-rule pl-6 py-3 space-y-4"
          >
            <div className="flex items-center gap-2.5 heading-card">
              <CheckCircle2 size={22} aria-hidden="true" className="text-accent" />
              <span>You&rsquo;re subscribed</span>
            </div>
            <p className="body-copy-sm text-ink">
              Updates and a confirmation note are directed to{' '}
              <strong className="text-accent">{confirmedEmail}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setEmail(confirmedEmail);
                setEmailError(null);
              }}
              className="cc-btn-secondary"
            >
              Update email or preferences
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="newsletter-hp">Leave empty</label>
              <input
                id="newsletter-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-8 space-y-2">
                <label htmlFor="newsletter-email-input" className="block text-[14px] font-bold text-ink">
                  Email Address *
                </label>
                <input
                  id="newsletter-email-input"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  disabled={isSubmitting}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? 'newsletter-email-error' : undefined}
                  placeholder="you@school.edu or name@example.com"
                  className={`cc-input ${emailError ? 'border-brand-tangerine' : ''}`}
                />
                {emailError && (
                  <div
                    id="newsletter-email-error"
                    role="alert"
                    className="flex items-start gap-2 text-[14px] text-ink border-l-[3px] border-brand-tangerine pl-3 py-1"
                  >
                    <AlertCircle size={15} aria-hidden="true" className="shrink-0 mt-0.5 text-dot" />
                    <span>{emailError}</span>
                  </div>
                )}
              </div>

              <div className="md:col-span-4 md:pt-7">
                <button type="submit" disabled={isSubmitting} className="cc-btn-primary w-full">
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Join Updates</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <button
                type="button"
                aria-expanded={showOptions}
                onClick={() => setShowOptions(!showOptions)}
                className="cc-link min-h-[44px] text-[14px] font-semibold cursor-pointer"
              >
                {showOptions ? 'Hide optional preferences' : 'Optional: choose topics & role'}
              </button>
            </div>

            {showOptions && (
              <div className="p-5 bg-surface-raised border border-line space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="newsletter-name-input" className="block text-[14px] font-bold text-ink mb-1.5">
                      Your Name (Optional)
                    </label>
                    <input
                      id="newsletter-name-input"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="First and last name"
                      className="cc-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="newsletter-role-select" className="block text-[14px] font-bold text-ink mb-1.5">
                      Who is subscribing? (Optional)
                    </label>
                    <select
                      id="newsletter-role-select"
                      value={roleType}
                      onChange={(e) => setRoleType(e.target.value)}
                      className="cc-input"
                    >
                      <option value="Student">Student</option>
                      <option value="Parent or Guardian">Parent or Guardian</option>
                      <option value="School or Educator">School or Educator</option>
                      <option value="Brand or Sponsor">Brand or Sponsor</option>
                      <option value="Partner">Partner</option>
                    </select>
                  </div>
                </div>

                <fieldset className="space-y-3">
                  <legend className="text-[14px] font-bold text-ink">Topics (Optional)</legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {TOPIC_OPTIONS.map((opt) => (
                      <label
                        key={opt.id}
                        className="flex items-center gap-3 p-3 bg-surface border border-line text-[14px] text-ink cursor-pointer hover:border-line-strong transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTopics.includes(opt.id)}
                          onChange={() => toggleTopic(opt.id)}
                          className="h-4 w-4 accent-[#FF5A2C] shrink-0 rounded-none"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}
          </form>
        )}
      </div>

      {showToast && (
        <aside
          data-theme="ink"
          role="status"
          aria-live="polite"
          className="cc-popover fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] p-4 flex items-start gap-3"
        >
          <CheckCircle2 size={20} aria-hidden="true" className="text-accent shrink-0 mt-0.5" />
          <div className="flex-1 text-[14px]">
            <div className="font-bold text-ink">Subscribed to College Company updates</div>
            <div className="text-ink-muted mt-0.5 break-all">{confirmedEmail}</div>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Dismiss notification"
            className="p-1 text-ink-muted hover:text-ink cursor-pointer"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </aside>
      )}
    </>
  );
};

export default NewsletterSignup;
