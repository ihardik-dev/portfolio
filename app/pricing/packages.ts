function includedFeatures(maintenanceDays: number) {
  return [
    'Domain included for the first year',
    `${maintenanceDays} days of free maintenance`,
    'Mobile-friendly design',
    'Contact and WhatsApp links',
  ];
}

export const packages = [
  {
    id: 'starter',
    name: 'Starter',
    price: 2999,
    originalPrice: 4000,
    maintenance: 499,
    maintenanceDays: 60,
    description: 'Put your offer, hours, and contact details on one page.',
    features: ['1 page', ...includedFeatures(60), 'Basic SEO'],
  },
  {
    id: 'business',
    name: 'Business',
    price: 8999,
    originalPrice: 12000,
    maintenance: 999,
    maintenanceDays: 90,
    description: 'Give your services, work, and contact details their own pages.',
    features: [
      'Up to 4 pages',
      ...includedFeatures(90),
      'SEO for all pages',
      'Design matched to your brand',
      'Space to show past work or customer reviews',
    ],
  },
  {
    id: 'e-commerce',
    name: 'E-commerce',
    price: 14999,
    originalPrice: 20000,
    maintenance: 1699,
    maintenanceDays: 120,
    description: 'Let customers browse your products and place orders on your site.',
    features: [
      'Setup for up to 20 products',
      ...includedFeatures(120),
      'Store and product SEO',
      'Products grouped into easy-to-browse collections',
      'A page for each product with photos, prices, and details',
      'Shopping cart and cash-on-delivery orders',
    ],
  },
];
