import { useState } from 'react';
import Button from '../../components/common/Button.jsx';
import WhatsAppEnquiryForm, { FormField, FormSelect } from '../../components/common/WhatsAppEnquiryForm.jsx';
import { PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';
import { config, whatsappLink } from '../../utils/config.js';

const rentalPurposes = [
  'Wedding / Event',
  'Resort / Hotel',
  'Apartment / Residential',
  'Corporate Campus',
  'Industrial Facility',
  'Educational Institution',
  'Other',
];

const rentalDurations = ['Daily', 'Weekly', 'Monthly', 'Quarterly / Long-term', 'Custom Duration'];

function getRentalDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return 0;
  return Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;
}

export default function Quote() {
  const [negotiationOpen, setNegotiationOpen] = useState(false);
  const [buggyCount, setBuggyCount] = useState('1');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const days = getRentalDays(startDate, endDate);
  const count = Number(buggyCount);
  const hasEstimate = Number.isInteger(count) && count > 0 && days > 0;
  const estimate = hasEstimate
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(count * days * 10000)
    : null;
  const description = 'Request an indicative electric buggy or golf cart rental estimate based on your requirements.';
  const whatsapp = whatsappLink('Hello, I would like to discuss a customized electric buggy rental quotation.');

  return (
    <PublicPage title="Get an Instant Quote" description={description} path="/quote">
      <PageHero
        eyebrow="Personalized Rental Estimate"
        title="Tell Us What You Need. We'll Help Plan the Rest."
        description="Share your vehicle requirements, rental dates and destination to request an indicative rental estimate. From a single vehicle to a larger event arrangement, each enquiry is reviewed before availability and final pricing are confirmed."
      />

      <PageSection title="What Are You Planning?" description="Provide the rental details so we can review a suitable arrangement." tone="canvas">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="border border-line bg-white p-6 md:p-8">
            <WhatsAppEnquiryForm buttonLabel="Proceed with Booking Request">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormSelect label="Purpose of Rental" name="Purpose of Rental" options={rentalPurposes} required />
                <FormField
                  label="Number of Buggies"
                  name="Number of Buggies"
                  type="number"
                  min="1"
                  required
                  value={buggyCount}
                  onChange={(event) => setBuggyCount(event.target.value)}
                />
                <FormSelect label="Seating Capacity" name="Seating Capacity" options={['6-Seater', '8-Seater', 'Larger configuration', 'Not sure']} required />
                <FormSelect label="Rental Duration" name="Rental Duration" options={rentalDurations} required />
                <FormField
                  label="Rental Start Date"
                  name="Rental Start Date"
                  type="date"
                  required
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                />
                <FormField
                  label="Rental End Date"
                  name="Rental End Date"
                  type="date"
                  required
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                />
                <FormField label="Pickup / Vehicle Origin" name="Pickup / Vehicle Origin" required />
                <FormField label="Rental Destination" name="Rental Destination" required />
                <FormSelect label="Driver Requirement" name="Driver Requirement" options={['Driver required', 'Driver not required', 'Please discuss']} required />
                <FormField label="Full Name" name="Full Name" required autoComplete="name" />
                <FormField label="Phone Number" name="Phone Number" type="tel" required autoComplete="tel" />
                <FormField label="Email Address (Optional)" name="Email Address" type="email" autoComplete="email" />
                <div className="sm:col-span-2">
                  <FormField label="Additional Requirements" name="Additional Requirements" type="textarea" />
                </div>
              </div>
            </WhatsAppEnquiryForm>
          </div>

          <aside className="h-fit border border-brand-accent/70 bg-mint p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-secondary">Indicative Pricing</p>
            <h2 className="mt-4 text-3xl">Starting rental price</h2>
            <p className="mt-3 font-display text-4xl text-brand">₹10,000</p>
            <p className="mt-1 text-sm text-ink-muted">per buggy per day</p>
            {estimate && (
              <div className="mt-6 border-t border-brand-accent/50 pt-5" aria-live="polite">
                <p className="text-sm font-semibold text-brand">Indicative starting rental estimate</p>
                <p className="mt-2 text-2xl font-semibold text-brand">{estimate}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Based on {count} buggy{count === 1 ? '' : 's'} for {days} calendar day{days === 1 ? '' : 's'} at the starting daily rate.
                </p>
              </div>
            )}
            {startDate && endDate && !days && (
              <p className="mt-4 text-sm text-red-700" role="alert">End date must be the same as or later than the start date.</p>
            )}
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">
              The actual quotation may vary by vehicle model, seating capacity, quantity, rental duration and specific requirements.
              Transportation is calculated separately based on origin, destination and logistics.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              This indicative estimate is not a final offer or booking confirmation. Availability and final pricing require review and confirmation by Smart Campus Services. Monthly, quarterly and long-term rentals require customized pricing.
            </p>
            <Button type="button" onClick={() => window.print()} variant="secondary" className="mt-6 print:hidden">
              Save Quotation / Print
            </Button>
          </aside>
        </div>
      </PageSection>

      <PageSection title="Have a Different Budget in Mind?" description="Every requirement is different. Share a budget or additional details and our team can review your request. Submission does not guarantee a discount or booking approval.">
        <button
          type="button"
          onClick={() => setNegotiationOpen(!negotiationOpen)}
          className="rounded-sm border border-brand px-6 py-3 text-sm font-semibold text-brand hover:bg-brand hover:text-white print:hidden"
          aria-expanded={negotiationOpen}
        >
          {negotiationOpen ? 'Close Negotiation Request' : 'Not Satisfied? Negotiate'}
        </button>
        {negotiationOpen && (
          <div className="mt-8 max-w-2xl border border-line bg-white p-6 md:p-8">
            <h3 className="text-2xl">Submit a Negotiation Request</h3>
            <div className="mt-6">
              <WhatsAppEnquiryForm buttonLabel="Prepare Negotiation Request">
                <FormField label="Expected Budget" name="Expected Budget" required />
                <FormField label="Reason for Negotiation" name="Reason for Negotiation" type="textarea" required />
                <FormField label="Additional Requirements" name="Additional Requirements" type="textarea" />
              </WhatsAppEnquiryForm>
            </div>
          </div>
        )}
      </PageSection>

      <PageSection title="Looking for a Monthly or Long-Term Rental?" description="Contact us for customized arrangements based on vehicle quantity, configuration, duration and location." tone="mint">
        <div className="flex flex-wrap gap-4">
          <Button to="/contact">Request a Custom Quotation</Button>
          {whatsapp && <Button href={whatsapp} variant="secondary">Discuss on WhatsApp</Button>}
        </div>
        <p className="mt-5 text-sm text-ink-muted">Contact {config.phone} for long-term rental enquiries.</p>
      </PageSection>
    </PublicPage>
  );
}
