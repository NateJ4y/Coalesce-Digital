import { useEffect } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

type PrivacySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  paragraphsAfter?: string[];
  links?: { label: string; href: string }[];
};

const sections: PrivacySection[] = [
  {
    title: '1. Who this notice is for',
    paragraphs: [
      'This notice explains how Coalesce Digital handles personal information when people contact us or receive messages from us through WhatsApp. It applies to customers, prospective customers and business contacts.',
      'Business name: Coalesce Digital. Business address: 18 Lotus Street, Auckland Park, Vereeniging, South Africa.'
    ]
  },
  {
    title: '2. Information we may collect',
    paragraphs: [
      'Depending on how you interact with us, we may collect your name, business name, phone number or WhatsApp ID, the messages you send and receive, enquiry details, the services you are interested in, and records of consent, opt-outs and enquiry status.',
      'We may also find business contact details in public business listings or other public sources. A business contact appearing in a public listing does not mean that person has opted in to receive WhatsApp marketing from us. We will not treat a public listing as consent to WhatsApp marketing.'
    ]
  },
  {
    title: '3. Why we use this information',
    paragraphs: [
      'We use enquiry information to respond to questions, understand what your business needs, prepare website concepts and proposals, manage enquiries, follow up where permitted, and respect your communication preferences.',
      'Some replies or follow-up steps may be automated using our business workflow tools. You can ask for a Coalesce team member to respond personally at any time. We will make reasonable efforts to route your request to a person.',
      'Please do not send passwords, payment card details, identity documents or other highly sensitive information in a WhatsApp chat. If we need information of that kind for a specific service, we will discuss a more appropriate way to provide it.'
    ]
  },
  {
    title: '4. Who may handle the information and where it may be processed',
    paragraphs: ['Our enquiry process may involve the following service providers and people:'],
    bullets: [
      'WhatsApp / Meta: provides the messaging service. Meta says WhatsApp Business Cloud API operates on Meta data centres, including facilities in the United States and European Union. Meta may also use other group companies and service providers internationally.',
      'n8n: routes messages and automates parts of our enquiry workflow. If we use n8n Cloud, n8n currently says its cloud infrastructure and stored data are hosted on Microsoft Azure in the European Union. n8n also lists support and service operations in the United States and United Kingdom. If our workflow is self-hosted, the hosting location depends on the server and hosting provider we chose.',
      'Google Sheets: tracks enquiry details, status and communication preferences. Google operates services globally. Google Workspace offers data-region controls for certain eligible editions and configurations, but Coalesce has not verified that a specific region has been selected for the account used for these enquiries.',
      'Authorised Coalesce team members: review and respond to enquiries and prepare relevant concepts or proposals.'
    ],
    paragraphsAfter: [
      'These providers describe security and contractual measures in their own terms. Meta describes technical, organisational and contractual security measures for WhatsApp Business services. n8n describes logical separation of cloud customer instances, credential-handling controls and configurable execution-data retention. Google describes security controls and data-processing terms for Workspace. These are provider-level descriptions, not a confirmation that Coalesce has enabled every available setting or signed every optional agreement.',
      'Coalesce has not independently confirmed the exact WhatsApp product or Meta contracting terms in use, whether n8n is cloud-hosted or self-hosted, the hosting region of any self-hosted n8n instance, or the Google account edition and data-region settings. Information may therefore be processed outside South Africa, including in the United States, European Union or United Kingdom, depending on the services and account configuration.'
    ],
    links: [
      { label: 'Meta: WhatsApp Business Cloud API data protection information', href: 'https://en-gb.facebook.com/business/business-messaging/compliance/whatsapp-gdpr' },
      { label: 'n8n: Security and hosting information', href: 'https://n8n.io/legal/security/' },
      { label: 'n8n: Sub-processors', href: 'https://n8n.io/legal/sub-processors/' },
      { label: 'Google Workspace: Data regions', href: 'https://workspace.google.com/intl/en/products/admin/data-regions/' },
      { label: 'Google Workspace: Service terms', href: 'https://workspace.google.com/terms/service-terms/' }
    ]
  },
  {
    title: '5. How long we keep information',
    paragraphs: [
      'We do not currently have a fixed number of days or months for keeping enquiry records. We keep them only while they are reasonably needed to respond to and manage the enquiry, prepare or follow up on a proposal where permitted, maintain the relevant business record, or meet a legal requirement. We should review records periodically and delete or anonymise them when they are no longer needed for those purposes.',
      'If you opt out of marketing, we may keep a limited record of your number or WhatsApp ID and opt-out status. We keep that minimal record only for as long as needed to recognise and honour your opt-out and prevent further marketing messages.'
    ]
  },
  {
    title: '6. Your choices and requests',
    paragraphs: [
      'To stop receiving WhatsApp marketing from Coalesce Digital, reply STOP to the marketing message. We will record your preference and stop sending marketing messages to that contact. You may still receive a necessary response to an enquiry you initiated, where appropriate.',
      'You can ask us to provide access to personal information we hold about you, correct information that is inaccurate or out of date, or delete information where we are able to do so. Some records may need to be retained where a legal obligation applies or where they are needed to demonstrate and respect an opt-out.',
      'To make a privacy request, email coalesceuniversity@gmail.com. Please describe your request and the contact details you used to communicate with us. We may need to verify your identity before acting on a request.'
    ]
  },
  {
    title: '7. Questions or complaints',
    paragraphs: [
      'If you have a concern about how your personal information is handled, please contact us at coalesceuniversity@gmail.com.',
      'You can also contact South Africa’s Information Regulator for information about your rights or to raise a complaint:'
    ],
    links: [{ label: 'Information Regulator of South Africa', href: 'https://inforegulator.org.za/' }]
  }
];

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Coalesce Digital | WhatsApp Privacy Notice';
    const description = 'How Coalesce Digital handles personal information relating to WhatsApp enquiries, including purposes, service providers, retention and privacy choices.';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f3f3] font-poppins text-[#111]">
      <header className="bg-black px-5 py-5 text-white sm:px-8">
        <div className="mx-auto flex max-w-[80rem] items-center justify-between gap-4">
          <a href="/" className="inline-flex items-center" aria-label="Coalesce Digital home">
            <img src="/Coalesce_Logo_BW-removebg-preview.png" alt="Coalesce" className="h-11 w-auto object-contain brightness-0 invert sm:h-14" />
          </a>
          <a href="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-white">
            <ArrowLeft size={15} /> Back to website
          </a>
        </div>
      </header>

      <main className="px-5 py-14 sm:px-8 sm:py-20">
        <article className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-neutral-500">
            <ShieldCheck size={15} /> Privacy notice · Draft for review
          </div>
          <h1 className="mt-5 font-antonio text-4xl font-bold uppercase leading-[1.04] tracking-tight sm:text-6xl">
            WhatsApp Privacy Notice
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
            This page explains what information we handle when you contact Coalesce Digital through WhatsApp, why we use it, and the choices available to you.
          </p>
          <div className="mt-8 border-l-2 border-[#b3de4f] bg-white px-5 py-4 text-sm leading-6 text-neutral-700">
            <strong className="font-semibold text-black">Draft — not yet approved for publication.</strong> This notice is a working draft and has not been legally reviewed. It is not a claim of legal compliance.
          </div>

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.title} className="border-b border-black/10 pb-9 last:border-0">
                <h2 className="font-antonio text-2xl font-bold uppercase tracking-wide sm:text-3xl">{section.title}</h2>
                <div className="mt-4 space-y-4 text-sm leading-7 text-neutral-700 sm:text-[15px]">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && <ul className="list-disc space-y-2 pl-5">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                  {section.paragraphsAfter?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.links?.map((link) => <p key={link.href}><a className="font-semibold text-black underline decoration-[#b3de4f] decoration-2 underline-offset-4 hover:decoration-black" href={link.href} target="_blank" rel="noreferrer">{link.label}</a></p>)}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-8 border-t border-black/10 pt-6 text-xs leading-6 text-neutral-500">Effective date: 2 December 2026</p>
        </article>
      </main>
    </div>
  );
}
