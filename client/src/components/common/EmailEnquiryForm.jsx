import { useState } from 'react';
import { sendContactEnquiry } from '../../services/email.js';

export default function EmailEnquiryForm({ children, buttonLabel = 'Send Enquiry' }) {
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setSuccess(false);
    setError('');

    try {
      await sendContactEnquiry(form);
      form.reset();
      setSuccess(true);
    } catch (sendError) {
      setError(sendError instanceof Error
        ? sendError.message
        : 'We could not send your enquiry. Please try again or contact us on WhatsApp.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {children}
      <button
        type="submit"
        disabled={isSending}
        className="inline-flex items-center justify-center rounded-sm bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-secondary disabled:cursor-wait disabled:opacity-60"
      >
        {isSending ? 'Sending…' : buttonLabel}
      </button>
      {success && (
        <p className="text-sm text-brand-secondary" role="status">
          Thank you for contacting Smart Campus Services. Your enquiry has been sent.
        </p>
      )}
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
    </form>
  );
}
