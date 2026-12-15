import emailjs from '@emailjs/browser';

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendContactEnquiry(form) {
  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS is not configured. Add the EmailJS values to client/.env and restart the client.');
  }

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
    rental_start_date: formData.get('Rental Start Date') || '',
    rental_end_date: formData.get('Rental End Date') || '',
    destination: formData.get('Destination / Location') || '',
    additional_requirements: formData.get('Additional Requirements') || '',
    time: new Date().toLocaleString('en-IN'),
  };

  const response = await emailjs.send(serviceId, templateId, templateParams, { publicKey });

  if (response.status < 200 || response.status >= 300) {
    throw new Error(`EmailJS could not send the enquiry: ${response.text}`);
  }
}
