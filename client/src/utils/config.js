export const config = {
  apiUrl: import.meta.env.VITE_API_URL || '/api',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://smartcampusservices.com',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '918610444187',
  phone: '+91 8610444187',
  email: 'smartcampusservices@gmail.com',
  brand: 'Smart Campus Services',
  tagline: "Don't Make Your Guests Walk.",
};

export const whatsappLink = (text = 'Hello, I would like to enquire about electric buggy rental.') =>
  config.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`
    : null;
