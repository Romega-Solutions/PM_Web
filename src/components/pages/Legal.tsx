import React, { useEffect } from "react";
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconFileText,
  IconShieldCheck,
} from "@tabler/icons-react";
import Footer from "../sections/Footer";
import {
  LEGAL_EMAIL,
  SUPPORT_EMAIL,
  launchEmailLinks,
} from "../../lib/launchEmailLinks";
import {
  LEGAL_LAST_UPDATED,
  legalDocuments,
  type LegalSection,
  type LegalType,
} from "../../content/legal";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-luna";

const contactLink = `inline-flex min-h-11 items-center rounded-lg font-dm-sans-semibold text-luna underline decoration-brand decoration-2 underline-offset-4 hover:text-rosas ${focusRing}`;

const SectionList: React.FC<{ sections: LegalSection[]; start?: number }> = ({
  sections,
  start = 1,
}) => (
  <ol className="space-y-7" start={start}>
    {sections.map((section, index) => (
      <li key={section.title} className="space-y-2">
        <div className="flex items-start gap-3">
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-petal font-lora-semibold text-sm text-rosas"
            aria-hidden="true"
          >
            {start + index}
          </span>
          <h3 className="pt-0.5 font-lora-semibold text-lg text-plum">
            {section.title}
          </h3>
        </div>
        <p className="leading-7 text-mauve sm:pl-11">{section.body}</p>
        {section.link && (
          <a
            href={section.link.href}
            className={`inline-flex min-h-11 items-center rounded-lg text-rosas underline underline-offset-4 hover:text-plum sm:ml-11 ${focusRing}`}
          >
            {section.link.label}
          </a>
        )}
      </li>
    ))}
  </ol>
);

const Legal: React.FC<{ type: LegalType }> = ({ type }) => {
  const doc = legalDocuments[type];
  const other = legalDocuments[type === "terms" ? "privacy" : "terms"];
  const DocIcon = type === "terms" ? IconFileText : IconShieldCheck;

  useEffect(() => {
    document.title = doc.pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", doc.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${window.location.origin}${doc.path}`);
  }, [doc]);

  return (
    <div className="pm-light min-h-screen bg-paper font-dm-sans-regular text-plum">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <a
            href="/"
            aria-label="PinayMate home"
            className={`flex min-h-11 items-center gap-3 rounded-lg ${focusRing}`}
          >
            <img
              src="/main-logo-no-bg.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="font-hello-paris-bold text-2xl text-plum">PinayMate</span>
          </a>
          <a
            href="/"
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-dm-sans-semibold text-rosas transition-colors hover:text-plum ${focusRing}`}
          >
            <IconArrowLeft size={16} stroke={1.75} aria-hidden="true" />
            Back to home
          </a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-[780px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <div className="flex items-center gap-3">
            <span className="pm-icon-tile" aria-hidden="true">
              <DocIcon size={19} stroke={1.75} />
            </span>
            <h1 className="font-lora-semibold text-3xl leading-tight text-plum sm:text-4xl">
              {doc.title}
            </h1>
          </div>
          <p className="mt-3 text-sm text-mauve">
            <strong className="font-dm-sans-semibold text-plum">Last updated:</strong>{" "}
            {LEGAL_LAST_UPDATED}
          </p>

          <section
            aria-labelledby="legal-callout-heading"
            className="mt-8 rounded-[18px] border border-buri bg-buri/30 p-5"
          >
            <h2
              id="legal-callout-heading"
              className="flex items-start gap-2 font-dm-sans-bold text-lg text-plum"
            >
              <IconAlertTriangle
                size={22}
                stroke={1.75}
                className="mt-0.5 shrink-0 text-rosas"
                aria-hidden="true"
              />
              {doc.callout.title}
            </h2>
            <p className="mt-2 leading-7 text-mauve">{doc.callout.body}</p>
          </section>

          <section aria-labelledby="legal-app-heading" className="mt-10">
            <h2 id="legal-app-heading" className="sr-only">
              {doc.title}
            </h2>
            <SectionList sections={doc.sections} />
          </section>

          <section
            aria-labelledby="legal-website-heading"
            className="mt-12 border-t border-line pt-10"
          >
            <h2
              id="legal-website-heading"
              className="mb-6 font-lora-semibold text-xl text-plum"
            >
              About this website
            </h2>
            <SectionList
              sections={doc.websiteSections}
              start={doc.sections.length + 1}
            />
          </section>

          <section
            aria-labelledby="legal-questions-heading"
            className="mt-12 rounded-[18px] border border-line bg-white p-5 sm:p-6"
          >
            <h2
              id="legal-questions-heading"
              className="font-lora-semibold text-lg text-plum"
            >
              Questions or concerns?
            </h2>
            <p className="mt-2 leading-7 text-mauve">
              Email support about your account, your data, or this{" "}
              {doc.title.toLowerCase()}. Do not send passwords, payment
              details, ID documents, or private message screenshots by email.
            </p>
            <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:gap-6">
              <a
                href={launchEmailLinks.supportQuestion}
                aria-label="Email PinayMate support"
                className={contactLink}
              >
                {SUPPORT_EMAIL}
              </a>
              <a
                href={launchEmailLinks.legalQuestion}
                aria-label="Email PinayMate legal support"
                className={contactLink}
              >
                {LEGAL_EMAIL}
              </a>
            </div>
          </section>

          <p className="mt-8">
            <a
              href={other.path}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg font-dm-sans-semibold text-rosas underline underline-offset-4 hover:text-plum ${focusRing}`}
            >
              <IconFileText size={18} stroke={1.75} aria-hidden="true" />
              Read the {other.title}
            </a>
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default Legal;
