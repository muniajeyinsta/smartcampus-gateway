import emailjs from '@emailjs/browser';
import { formatDateMmDdYyyy } from '../utils/date.js';

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

async function sendEmail(templateParams) {
  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS is not configured. Add the EmailJS values to client/.env and restart the client.');
  }

  const response = await emailjs.send(serviceId, templateId, templateParams, { publicKey });

  if (response.status < 200 || response.status >= 300) {
    throw new Error(`EmailJS could not send the enquiry: ${response.text}`);
  }
}

export async function sendContactEnquiry(form) {
  const formData = new FormData(form);
  const customerEmail = formData.get('Email Address') || '';
  const templateParams = {
    name: formData.get('Full Name') || '',
    phone: formData.get('Phone Number') || '',
    email: customerEmail,
    reply_to: customerEmail,
    service: formData.get('Service Required') || '',
    buggies: formData.get('Number of Buggies') || '',
    seating_capacity: formData.get('Seating Capacity') || '',
    rental_start_date: formatDateMmDdYyyy(formData.get('Rental Start Date') || ''),
    rental_end_date: formatDateMmDdYyyy(formData.get('Rental End Date') || ''),
    destination: formData.get('Destination / Location') || '',
    additional_requirements: formData.get('Additional Requirements') || '',
    time: new Date().toLocaleString('en-IN'),
  };

  await sendEmail(templateParams);
}

export async function sendQuoteEnquiry(form, { estimate, count, days }) {
  const formData = new FormData(form);
  const customerEmail = formData.get('Email Address') || '';
  const additionalRequirements = [
    `Rental duration: ${formData.get('Rental Duration') || ''}`,
    `Driver requirement: ${formData.get('Driver Requirement') || ''}`,
    `Indicative rental amount: ${estimate} for ${count} ${count === 1 ? 'buggy' : 'buggies'} (${days} day${days === 1 ? '' : 's'})`,
    'Transportation fee: To be confirmed based on destination, distance and logistics.',
    `Customer notes: ${formData.get('Additional Requirements') || 'None provided.'}`,
  ].join('\n');
  const templateParams = {
    name: formData.get('Full Name') || '',
    phone: formData.get('Phone Number') || '',
    email: customerEmail,
    reply_to: customerEmail,
    service: formData.get('Purpose of Rental') || '',
    buggies: formData.get('Number of Buggies') || '',
    seating_capacity: formData.get('Seating Capacity') || '',
    rental_start_date: formatDateMmDdYyyy(formData.get('Rental Start Date') || ''),
    rental_end_date: formatDateMmDdYyyy(formData.get('Rental End Date') || ''),
    destination: formData.get('Rental Destination') || '',
    additional_requirements: additionalRequirements,
    time: new Date().toLocaleString('en-IN'),
  };

  await sendEmail(templateParams);
}
