// Terms of Service and Privacy Policy for the website's /terms and /privacy pages.
//
// The "app" sections match PM_App app/(auth)/terms.tsx and app/(auth)/privacy.tsx
// word for word (wording of December 7, 2026, approved by Sir Robbie on
// December 7, 2026). The "website" sections cover only this website, the
// waitlist, and cookies. Legal-sensitive: change the app sections in both
// repos together, and only with their approval.
import { SUPPORT_EMAIL } from "../lib/launchEmailLinks";

export type LegalType = "terms" | "privacy";

export interface LegalSection {
  title: string;
  body: string;
  link?: { href: string; label: string };
}

export interface LegalDocument {
  title: string;
  path: string;
  pageTitle: string;
  description: string;
  callout: { title: string; body: string };
  sections: LegalSection[];
  websiteSections: LegalSection[];
}

export const LEGAL_LAST_UPDATED = "December 26, 2026";

export const LEGAL_PATHS: Record<LegalType, string> = {
  terms: "/terms",
  privacy: "/privacy",
};

const terms: LegalDocument = {
  title: "Terms of Service",
  path: LEGAL_PATHS.terms,
  pageTitle: "Terms of Service | PinayMate",
  description:
    "The terms for using PinayMate, a bridge where Filipinas and people from abroad get to know each other as equals.",
  callout: {
    title: "Not a safety guarantee",
    body: "Verification, reporting, and profile review reduce risk, but they cannot guarantee another member's identity, behavior, or intent. Never send money, passwords, codes, or private documents to someone you met here, and report anything suspicious.",
  },
  sections: [
    {
      title: "What PinayMate is",
      body: "PinayMate is a bridge between the Philippines and the world, where Filipinas and people from abroad get to know each other as equals. PinayMate is not a marriage or introduction agency. We do not arrange or broker marriages, and members may not use PinayMate to offer, sell, or arrange a marriage.",
    },
    {
      title: "Agreeing to these terms",
      body: "By creating an account or using PinayMate, you agree to these Terms and our Privacy Policy. If you do not agree, please do not use PinayMate.",
    },
    {
      title: "Who can join",
      body: "You must be at least 18 years old and legally able to agree to these terms. You may have one account, and it must be about you.",
    },
    {
      title: "Your account",
      body: "Keep your password private and your profile accurate and up to date. You are responsible for what happens in your account. Do not share your account or use someone else's.",
    },
    {
      title: "Respectful behavior",
      body: "Members must use honest profile information, respectful messages, and clear intent. Harassment, impersonation, explicit pressure, scams, and money requests are not allowed. Do not post false or offensive content, send spam or advertising, offer, request, or advertise paid companionship, escort or sexual services, or marriage or partner arrangements for money, or use PinayMate for anything illegal.",
    },
    {
      title: "Compliance with applicable laws",
      body: "PinayMate operates in accordance with applicable laws of the Republic of the Philippines and applicable United States laws where relevant, and follows required safety and privacy protocols. By using PinayMate, you agree to comply with all applicable local, national, and international laws in your jurisdiction and wherever you travel or connect with other members.",
    },
    {
      title: "Your content",
      body: "You own the photos and words you post. You let PinayMate show and use them to run the service, for example to show your profile to other members. We may remove content that breaks these terms.",
    },
    {
      title: "Safety actions",
      body: "Reports, blocks, and unmatches may be reviewed by support. We may restrict accounts that create safety, fraud, or platform-integrity risk.",
    },
    {
      title: "Early-access product",
      body: "PinayMate is built for intentional connection. Creating a profile does not guarantee live matches, account approval, or uninterrupted availability. Some features may be available only in some regions or access groups.",
    },
    {
      title: "Paid features",
      body: "PinayMate is free to use during beta testing. In the future, we may introduce modest optional fees to help cover operating costs. Any paid plan, with its price, billing, cancellation, and refund terms, will be shown clearly before you pay. Prices shown anywhere else are for information only.",
    },
    {
      title: "Ending your account",
      body: "You can request account deletion in Privacy settings or by emailing support. We may suspend or close accounts that break these terms or put members or PinayMate at risk.",
      link: { href: "/delete-account", label: "How to request account deletion" },
    },
    {
      title: "Limits of our responsibility",
      body: "PinayMate is provided as is. We are not responsible for other members' conduct, the accuracy of their profiles, or what happens in relationships or meetings that start on PinayMate, to the extent the law allows.",
    },
    {
      title: "Changes and questions",
      body: `We may update these terms. The date at the top shows the latest version, and we will tell you in the app about important changes. Questions? Email ${SUPPORT_EMAIL}.`,
    },
  ],
  websiteSections: [
    {
      title: "This website and the waitlist",
      body: "These terms also apply when you visit this website, join the waitlist, or email support. Website waitlist actions, support messages, and product previews do not guarantee immediate app access, paid membership availability, app-store availability, or live app features.",
    },
  ],
};

const privacy: LegalDocument = {
  title: "Privacy Policy",
  path: LEGAL_PATHS.privacy,
  pageTitle: "Privacy Policy | PinayMate",
  description:
    "What PinayMate collects, who sees it, who we share it with, how long we keep it, and your rights under the Philippine Data Privacy Act of 2012.",
  callout: {
    title: "Keep sensitive details off chat",
    body: "Do not share passwords, banking details, one-time codes, passport photos, or money requests. Use report and block tools if something feels unsafe.",
  },
  sections: [
    {
      title: "What we collect",
      body: "Your email and password (stored securely; we can't read your password), your name, age, whether you are in the Philippines or outside the Philippines, and your city. Your photos and the profile details you add, such as work, education, and what you're looking for. Your discovery preferences, likes, passes, matches, and messages. Reports and blocks you make, and the selfie and photo ID you send for verification.",
    },
    {
      title: "How we use it",
      body: "To run your account, show you to other members, suggest people to meet, deliver messages, keep members safe, prevent fraud, and answer support requests. We do not sell your personal information.",
    },
    {
      title: "What other members see",
      body: "Your first name, age, city, photos, and the profile details you add. Your email, last name, verification uploads, and reports are never shown to other members. In Privacy settings you can hide yourself from Discover, hide your distance, hide when you're active, and turn off read receipts.",
    },
    {
      title: "Verification details",
      body: "Identity and verification uploads are treated as private review material, not public profile content. We use them only to review your verification and to prevent fraud.",
    },
    {
      title: "Safety reports",
      body: "Reports are sent for support review. The reported member is not told who made the report. When you report someone from a chat, the report includes that conversation, so support can read its messages to review what happened.",
    },
    {
      title: "Who we share it with",
      body: "Supabase, which stores our database and photos and sends our sign-in emails for us, and only for that work. We may also share information when the law requires it, to protect someone's safety, or with your permission.",
    },
    {
      title: "Keeping it safe",
      body: "We use access controls, data-permission rules, and encrypted connections to protect your information, and we keep improving these safeguards.",
    },
    {
      title: "Keeping and deleting it",
      body: "We keep your information while your account is open. You can request account deletion in Privacy settings or by emailing support. Within 30 days of your request, we delete or anonymize your profile, photos, and messages. We delete your verification selfie and photo ID within 30 days after the review is finished, unless we need them to investigate fraud. We may keep safety records, such as reports and blocks, for up to 3 years to protect members, and longer only if the law requires it.",
      link: { href: "/delete-account", label: "How to request account deletion" },
    },
    {
      title: "Your rights",
      body: `Under the Philippine Data Privacy Act of 2012, you can ask what information we hold about you, get a copy, correct it, object to how we use it, or ask us to delete it. Email ${SUPPORT_EMAIL}. You can also complain to the National Privacy Commission.`,
    },
    {
      title: "Changes",
      body: "We may update this policy. The date at the top shows the latest version, and we will tell you in the app about important changes.",
    },
  ],
  websiteSections: [
    {
      title: "This website, the waitlist, and support email",
      body: "The website waitlist and support flows collect only the information you choose to send by email, such as your email address, waitlist interest, and support request. Profile information, photos, matches, messages, reports, blocks, and verification status stay inside the app access flow. We use website waitlist and support information to respond to requests and to send PinayMate updates you asked for.",
    },
    {
      title: "Cookies",
      body: "This website may use basic cookies or similar browser storage for site functionality, preferences, and security. You can control cookies in your browser settings.",
    },
  ],
};

export const legalDocuments: Record<LegalType, LegalDocument> = { terms, privacy };
