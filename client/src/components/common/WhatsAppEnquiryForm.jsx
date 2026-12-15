import { useId, useState } from 'react';
import { whatsappLink } from '../../utils/config.js';
import { formatDateMmDdYyyy } from '../../utils/date.js';

export function FormField({ label, name, type = 'text', required = false, ...props }) {
  const instanceId = useId();
  const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${instanceId}`;
  const controlClass = 'mt-2 w-full rounded-sm border border-line bg-white px-4 py-3 text-sm text-ink focus:border-brand focus:outline-none';
  const sharedProps = {
    id,
    name,
    required,
    className: controlClass,
    ...props,
  };

  return (
    <label htmlFor={id} className="block text-sm font-medium text-ink">
      {label}{required && <span aria-hidden="true"> *</span>}
      {type === 'textarea' ? <textarea {...sharedProps} rows={4} /> : <input {...sharedProps} type={type} />}
    </label>
  );
}

export function FormSelect({ label, name, options, required = false }) {
  const instanceId = useId();
  const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${instanceId}`;

  return (
    <label htmlFor={id} className="block text-sm font-medium text-ink">
      {label}{required && <span aria-hidden="true"> *</span>}
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className="mt-2 w-full rounded-sm border border-line bg-white px-4 py-3 text-sm text-ink focus:border-brand focus:outline-none"
      >
        <option value="" disabled>Select an option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function WhatsAppEnquiryForm({ children, buttonLabel = 'Prepare WhatsApp Enquiry', formRef }) {
  const [messageLink, setMessageLink] = useState('');
  const [error, setError] = useState('');

  function prepareMessage(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = Array.from(formData.entries())
      .map(([label, value]) => {
        const fieldValue = String(value);
        const formattedValue = label === 'Rental Start Date' || label === 'Rental End Date'
          ? formatDateMmDdYyyy(fieldValue)
          : fieldValue;
        return `${label}: ${formattedValue}`;
      })
      .join('\n');
    const link = whatsappLink(`Hello, I would like to enquire about electric buggy rental.\n\n${fields}`);

    if (!link) {
      setError('WhatsApp is not configured. Please contact the business directly.');
      setMessageLink('');
      return;
    }

    setError('');
    setMessageLink(link);
  }

  return (
    <form ref={formRef} onSubmit={prepareMessage} className="space-y-6">
      {children}
      <button type="submit" className="inline-flex items-center justify-center rounded-sm bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-secondary">
        {buttonLabel}
      </button>
      {messageLink && (
        <p className="text-sm text-brand-secondary" role="status">
          Your enquiry is ready.{' '}
          <a href={messageLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
            Open WhatsApp to review and send it
          </a>
          .
        </p>
      )}
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      <p className="text-xs leading-relaxed text-ink-muted">
        This prepares a message in WhatsApp. Review and send it there; it does not confirm availability or a booking.
      </p>
    </form>
  );
}
