export const company = {
  brand: 'InstaPhos',
  manufacturer: 'MHRV Enterprises',
  address: {
    street: 'III/185 Siva Temple Road, Aniyaram',
    area: 'Thalassery',
    city: 'Kannur',
    state: 'Kerala',
    pincode: '670672',
    full: 'III/185 Siva Temple Road, Aniyaram PO, Thalassery, Kannur, Kerala - 670672',
  },
  phone: '0490 2336999',
  mobile: '9446262229',
  email: 'mhrv.ent@gmail.com',
  whatsapp: '919446262229',
  ilNo: '65490',
  mapCoords: { lat: 11.748, lng: 75.489 },
  stats: [
    { label: 'Years of Innovation', value: '15+' },
    { label: 'Satisfied Clients', value: '500+' },
    { label: 'Pan-India Reach', value: '20+ States' },
  ],
  certifications: [
    {
      name: 'IS 101 Compliance',
      description:
        'Conforms to Indian Standards for paint and coating tests',
      icon: 'Shield',
    },
    {
      name: 'Patent Pending',
      description:
        'Proprietary formulation with patent application filed',
      icon: 'ScrollText',
    },
    {
      name: 'Trademark Registered',
      description:
        'InstaPhos brand trademark registration in process',
      icon: 'Award',
    },
    {
      name: 'Industrial License',
      description: 'Licensed manufacturer - IL No. 65490',
      icon: 'Building',
    },
  ],
} as const;
