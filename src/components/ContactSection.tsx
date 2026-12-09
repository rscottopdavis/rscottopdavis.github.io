import { useState } from 'react';
import { Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { IEL_LINKS, SITE_PROFILE } from '../data/portfolioContent';

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[#142D30]/12 bg-[#F5F1E8] no-print">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Executive Inquiry */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#315D58]">
              Contact
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-[#142D30]">
              Let’s talk
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#142D30]/85">
              I welcome conversations with recruiters, business leaders and potential collaborators about commercial leadership, business transformation and applied AI.
            </p>
            <p className="mt-4 max-w-2xl text-xs leading-relaxed text-[#315D58]">
              This static site uses no cookies or analytics, collects no form data and loads no third-party scripts or fonts.
            </p>
          </div>

          {/* Right Column: Static Direct Contact Card */}
          <div className="lg:col-span-5">
            <div className="border border-[#142D30]/15 bg-[#FCFAF5] p-7">
              <dl className="space-y-5 text-sm">
                <div className="border-b border-[#142D30]/10 pb-4">
                  <dt className="text-xs font-medium text-[#315D58]">Email</dt>
                  <dd className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${SITE_PROFILE.email}`}
                      className="font-medium text-[#142D30] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#315D58]"
                    >
                      {SITE_PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 border border-[#142D30]/20 bg-[#F5F1E8] px-3 py-1.5 text-xs font-medium text-[#142D30] whitespace-nowrap transition-colors hover:border-[#142D30]"
                    >
                      {copyStatus === "copied" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#315D58]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#315D58]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                  <dd className={copyStatus === "failed" ? "mt-2 text-sm" : "sr-only"}>
                    <span role="status">
                      {copyStatus === "failed" ? "Copy was unavailable. Select the email address above and copy it manually." : copyStatus === "copied" ? "Email address copied." : ""}
                    </span>
                  </dd>
                </div>

                <div className="border-b border-[#142D30]/10 pb-4">
                  <dt className="text-xs font-medium text-[#315D58]">LinkedIn</dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142D30] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#315D58]"
                    >
                      <span>{SITE_PROFILE.linkedinLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="border-b border-[#142D30]/10 pb-4">
                  <dt className="text-xs font-medium text-[#315D58]">Based in</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#142D30]">
                    {SITE_PROFILE.location}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#315D58]">Independent applied AI project</dt>
                  <dd className="mt-1">
                    <a
                      href={IEL_LINKS.gateway}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142D30] underline decoration-[#D8B77A] underline-offset-4 hover:text-[#315D58]"
                    >
                      <span>The Intelligent Enterprise Lab</span>
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-7">
                <a
                  href={`mailto:${SITE_PROFILE.email}?subject=Hello%20Scott`}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#142D30] px-5 py-3 text-xs font-medium text-[#FCFAF5] whitespace-nowrap transition-colors hover:bg-[#315D58]"
                >
                  <Mail className="h-4 w-4 text-[#D8B77A]" aria-hidden="true" />
                  <span>Send an email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
