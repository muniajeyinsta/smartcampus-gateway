import Button from '../../components/common/Button.jsx';
import EmailEnquiryForm from '../../components/common/EmailEnquiryForm.jsx';
import { FormField, FormSelect } from '../../components/common/WhatsAppEnquiryForm.jsx';
import { PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';
import { config, whatsappLink } from '../../utils/config.js';
import { Globe2, MapPin } from 'lucide-react';

function ContactIcon({ children, className = '' }) {
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        d="M10.1 8.8c-.4 0-.8.2-1.1.5-.7.7-1.8 1.8-1.8 4.1 0 2.4 1.8 4.7 2 5 .3.3 3.5 5.4 8.7 6.7 4.1 1 5-.9 5.4-1.7.4-.9.4-1.6.3-1.8-.1-.2-.4-.3-.8-.5l-2.6-1.2c-.4-.2-.7-.2-1 .3-.3.5-1.1 1.4-1.4 1.7-.3.3-.5.4-1 .1-.5-.2-2-.7-3.7-2.2-1.4-1.2-2.3-2.7-2.6-3.2-.3-.5 0-.7.2-1l.7-.8c.2-.3.3-.5.5-.8.2-.3.1-.6 0-.8l-1.2-2.9c-.3-.7-.6-.7-.9-.7h-.7Z"
        fill="white"
      />
    </svg>
  );
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M7 37V13l17 13 17-13v24" stroke="#4285F4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 13 24 26 41 13" stroke="#EA4335" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 13v24" stroke="#34A853" strokeWidth="5" strokeLinecap="round" />
      <path d="M41 13v24" stroke="#FBBC04" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Contact() {
  const description = 'Contact Smart Campus Services to discuss electric buggy and golf cart rental requirements.';
  const whatsapp = whatsappLink('Hello, I would like to discuss electric buggy and golf cart rental requirements.');

  return (
    <PublicPage title="Contact Smart Campus Services" description={description} path="/contact">
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Talk About Your Mobility Requirements."
        description="Whether you’re planning a wedding, managing a resort or arranging transportation for a large campus, we’re here to understand your requirements and help you explore suitable rental solutions."
      />
      <PageSection title="Get in Touch" tone="canvas">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            <div className="border border-line bg-white p-6">
              <div className="flex items-center gap-4">
                <ContactIcon><Globe2 className="h-5 w-5 text-brand-secondary" /></ContactIcon>
                <div>
                  <p className="text-sm text-ink-muted">Business</p>
                  <p className="mt-1 font-semibold text-brand">{config.brand}</p>
                </div>
              </div>
            </div>
            <div className="border border-line bg-white p-6">
              <div className="flex items-center gap-4">
                <ContactIcon className="bg-white">
                  <WhatsAppIcon />
                </ContactIcon>
                <div>
                  <p className="text-sm text-ink-muted">Phone / WhatsApp</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a className="font-semibold text-brand underline underline-offset-4" href={`tel:${config.phone.replace(/\s/g, '')}`}>{config.phone}</a>
                    {whatsapp && (
                      <a
                        href={whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Message Smart Campus Services on WhatsApp"
                        title="Message us on WhatsApp"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#168C4A] hover:underline"
                      >
                        <WhatsAppIcon />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="border border-line bg-white p-6">
              <div className="flex items-center gap-4">
                <ContactIcon className="bg-white">
                  <GmailIcon />
                </ContactIcon>
                <div className="min-w-0">
                  <p className="text-sm text-ink-muted">Email</p>
                  <a className="mt-1 block break-all font-semibold text-brand underline underline-offset-4" href={`mailto:${config.email}`}>{config.email}</a>
                </div>
              </div>
            </div>
            <div className="border border-line bg-white p-6">
              <div className="flex items-center gap-4">
                <ContactIcon><MapPin className="h-5 w-5 text-brand-secondary" /></ContactIcon>
                <div>
                  <p className="text-sm text-ink-muted">Operating base</p>
                  <p className="mt-1 font-semibold text-brand">Chennai, Tamil Nadu, India</p>
                  <a className="mt-2 inline-flex items-center gap-1 text-sm text-brand-secondary underline underline-offset-4" href={config.siteUrl} target="_blank" rel="noopener noreferrer">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    {config.siteUrl.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border border-line bg-white p-6 md:p-8">
            <h2 className="text-2xl">Tell Us What You Need.</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Share a few details about your requirement. Our team can review your enquiry and get in touch to discuss next steps.
            </p>
            <div className="mt-8">
              <EmailEnquiryForm buttonLabel="Send Enquiry">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Full Name" name="Full Name" required autoComplete="name" />
                  <FormField label="Phone Number" name="Phone Number" type="tel" required autoComplete="tel" />
                  <FormField label="Email Address" name="Email Address" type="email" autoComplete="email" />
                  <FormSelect
                    label="Service Required"
                    name="Service Required"
                    required
                    options={['Wedding / Event', 'Resort / Hotel', 'Apartment / Residential', 'Corporate Campus', 'Industrial Facility', 'Educational Institution', 'Other']}
                  />
                  <FormField label="Number of Buggies" name="Number of Buggies" type="number" min="1" />
                  <FormSelect label="Seating Capacity" name="Seating Capacity" options={['6-Seater', '8-Seater', 'Larger configuration', 'Not sure']} />
                  <FormField label="Rental Start Date" name="Rental Start Date" type="date" />
                  <FormField label="Rental End Date" name="Rental End Date" type="date" />
                  <div className="sm:col-span-2">
                    <FormField label="Destination / Location" name="Destination / Location" required autoComplete="street-address" />
                  </div>
                  <div className="sm:col-span-2">
                    <FormField label="Additional Requirements" name="Additional Requirements" type="textarea" />
                  </div>
                </div>
              </EmailEnquiryForm>
            </div>
          </div>
        </div>
      </PageSection>
      <PageSection title="Prefer a Quick Conversation?" description="Connect directly with our team on WhatsApp to discuss your electric buggy and golf cart rental requirements." tone="mint">
        {whatsapp && <Button href={whatsapp}>Chat With Us on WhatsApp</Button>}
      </PageSection>
    </PublicPage>
  );
}
