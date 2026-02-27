export interface Testimonial {
  name: string;
  company: string;
  location: string;
  quote: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    company: 'Kumar Powder Coaters',
    location: 'Coimbatore, Tamil Nadu',
    quote:
      'We switched to InstaPhos 3-in-1 Excel two years ago and the results have been outstanding. Our rejection rate dropped by over 60%, and the single-step process saves us hours of labour every day. It is the best investment we have made for our workshop.',
    avatar: '/avatars/placeholder-1.jpg',
  },
  {
    name: 'Suresh Patel',
    company: 'Patel Surface Finishers',
    location: 'Ahmedabad, Gujarat',
    quote:
      'InstaPhos Supreme transformed our pre-treatment line completely. The dipping process is straightforward, the phosphate coating is consistent at 3-5 microns, and our powder coating adhesion has improved dramatically. Highly recommended for any serious coating shop.',
    avatar: '/avatars/placeholder-2.jpg',
  },
  {
    name: 'Mohammed Irfan',
    company: 'Deccan Coatings Pvt. Ltd.',
    location: 'Hyderabad, Telangana',
    quote:
      'As a large-scale coating facility, we need reliable and consistent results. InstaPhos Eco T.T.P. fits perfectly into our three-tank line. The quality of the zinc phosphate layer is excellent, and MHRV\'s technical support has been exceptional from day one.',
    avatar: '/avatars/placeholder-3.jpg',
  },
  {
    name: 'Anil Sharma',
    company: 'Sharma Industrial Coatings',
    location: 'Jaipur, Rajasthan',
    quote:
      'We handle a lot of aluminium fabrication work, and finding a good phosphatiser for non-ferrous metals was always a challenge. InstaPhos Aloom solved that problem entirely. The coating adhesion on aluminium is now as good as what we get on mild steel.',
    avatar: '/avatars/placeholder-4.jpg',
  },
  {
    name: 'Priya Nair',
    company: 'Nair Engineering & Coatings',
    location: 'Kochi, Kerala',
    quote:
      'We have been using InstaPhos products for over five years now. The Eco S.T.P. single tank process is perfect for our small workshop — no need for elaborate multi-tank setups. The product quality is consistently excellent and MHRV always delivers on time.',
    avatar: '/avatars/placeholder-5.jpg',
  },
];
