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
      'This notice explains how Coalesce Digital handles personal information when people contact us or receive messages from us through WhatsApp. It applies to customers, prospective customers and business contacts.'
    ]
  },
  {
    title: '2. Information we may collect',
    paragraphs: [
      'Depending on how you interact with us, we may collect your name, business name, phone number or WhatsApp ID, the messages you send and receive, enquiry details, the services you are interested in, and records of consent, opt-outs and enquiry status.',
      'We may also find business contact details in public business listings or other public sources. A business contact appearing in a public listing does not mean that person has opted in to receive WhatsApp marketing from us. We must have an appropriate basis and permission where required before sending marketing messages.'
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
    title: '4. Who may handle the information',
    paragraphs: ['Our enquiry process uses the following service providers and people:'],
    bullets: [
      'WhatsApp / Meta: to send and receive WhatsApp messages.',
      'n8n: to route messages and automate parts of our enquiry workflow.',
      'Google Sheets: to track enquiry details, status and communication preferences.',
      'Authorised Coalesce team members: to review and respond to enquiries and prepare relevant concepts or proposals.'
    ],
    paragraphsAfter: [
      'These providers may process information under their own terms and privacy documentation. Before this notice is published, Coalesce must confirm the relevant provider account settings, where information may be processed, and what contractual or technical safeguards apply to any processing outside South Africa.'
    ]
  },
  {
    title: '5. How long we keep information',
    paragraphs: [
      'We will keep enquiry and communication records only for the period needed for the purposes described in this notice, or for any longer period that we are required or permitted to keep them.',
      'Our retention period or criteria must be confirmed before publication: [INSERT CONFIRMED RETENTION PERIOD OR CLEAR RETENTION CRITERIA].',
      'If you opt out of marketing, we may keep a limited record of your number or WhatsApp ID and opt-out status. We use that minimal record only to help prevent further marketing messages from being sent to you.'
    ]
  },
  {
    title: '6. Your choices and requests',
    paragraphs: [
      'To stop receiving WhatsApp marketing from Coalesce Digital, reply STOP to the marketing message. We will record your preference and stop sending marketing messages to that contact. You may still receive a necessary response to an enquiry you initiated, where appropriate.',
      'You can ask us to provide access to personal information we hold about you, correct information that is inaccurate or out of date, or delete information where we are able to do so. Some records may need to be retained where a legal obligation applies or where they are needed to demonstrate and respect an opt-out.',
      'To make a privacy request, contact us using the confirmed privacy contact below. We may need to verify your identity before acting on a request.',
      'Privacy contact: [INSERT CONFIRMED PUBLIC PRIVACY EMAIL OR OTHER REQUEST CHANNEL].'
    ]
  },
  {
    title: '7. Questions or complaints',
    paragraphs: [
      'If you have a concern about how your personal information is handled, please contact us first using the privacy contact details confirmed above.',
      'You can also contact South Africa’s Information Regulator for information about your rights or to raise a complaint:'
    ],
    links: [{ label: 'Information Regulator of South Africa', href: 'https://inforegulator.org.za/' }]
  },
  {
    title: '8. Business and publication details to confirm',
    paragraphs: [
      'This draft intentionally leaves certain details open. They must be completed and checked by Coalesce before this notice is approved or published.'
    ],
    bullets: [
      'Legal business name: [INSERT CONFIRMED LEGAL BUSINESS NAME].',
      'Business address: [INSERT CONFIRMED BUSINESS ADDRESS, IF REQUIRED].',
      'Public privacy contact: [INSERT CONFIRMED PRIVACY EMAIL OR REQUEST CHANNEL].',
      'Retention period or criteria: [INSERT CONFIRMED RETENTION PERIOD OR CLEAR CRITERIA].',
      'Provider processing locations and safeguards: [CONFIRM FOR WHATSAPP / META, N8N AND GOOGLE SHEETS].',
      'Effective date: [INSERT APPROVED EFFECTIVE DATE].'
    ]
  }
];

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Coalesce Digital | WhatsApp Privacy Notice';
    const description = 'A plain-English draft explaining how Coalesce Digital handles WhatsApp enquiries and related personal information.';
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
            <strong className="font-semibold text-black">Draft — not yet approved for publication.</strong> Items shown in square brackets need confirmation. This draft is not a statement that the notice has been legally reviewed or that it is legally compliant.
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

          <p className="mt-4 text-xs leading-6 text-neutral-500">Effective date: [INSERT APPROVED EFFECTIVE DATE]</p>
        </article>
      </main>
    </div>
  );
}
