// Developers data structure
export const developers = [
  {
    id: 1,
    name: 'Premium Developers',
    logo: '🏢',
    description: 'Leading developer with over 20 years of experience in luxury residential projects.'
  },
  {
    id: 2,
    name: 'Urban Builders',
    logo: '🏗️',
    description: 'Specializing in modern commercial and mixed-use developments.'
  },
  {
    id: 3,
    name: 'Coastal Properties',
    logo: '🏖️',
    description: 'Expert in beachfront and resort developments with stunning ocean views.'
  },
  {
    id: 4,
    name: 'Tech Spaces',
    logo: '💻',
    description: 'Innovative office spaces and technology campuses for the modern workforce.'
  }
];

// Projects organized by developer
export const projectsByDeveloper = {
  1: [
    {
      id: 1,
      name: 'Downtown Plaza',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      address: '123 Main Street, New York, NY',
      floors: 25,
      deliveryYear: 2025,
      apartmentSizes: ['45 m²', '65 m²', '85 m²', '120 m²'],
      pricePerSqm: '$5,500',
      description: 'Modern commercial complex with premium retail spaces and office suites in the heart of downtown.',
      floorPlans: 'Available upon request',
      paymentPlan: 'Flexible payment plans available',
      mortgage: 'Mortgage options and financing assistance'
    },
    {
      id: 2,
      name: 'Riverside Apartments',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      address: '456 River Road, Boston, MA',
      floors: 18,
      deliveryYear: 2024,
      apartmentSizes: ['50 m²', '70 m²', '90 m²', '110 m²'],
      pricePerSqm: '$4,800',
      description: 'Luxury residential building featuring stunning river views and state-of-the-art amenities.',
      floorPlans: 'Available upon request',
      paymentPlan: 'Flexible payment plans available',
      mortgage: 'Mortgage options and financing assistance'
    }
  ],
  2: [
    {
      id: 3,
      name: 'Tech Innovation Hub',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      address: '789 Innovation Drive, San Francisco, CA',
      floors: 30,
      deliveryYear: 2026,
      apartmentSizes: ['55 m²', '75 m²', '95 m²', '130 m²'],
      pricePerSqm: '$6,200',
      description: 'Cutting-edge technology campus designed for startups and established tech companies.',
      floorPlans: 'Available upon request',
      paymentPlan: 'Flexible payment plans available',
      mortgage: 'Mortgage options and financing assistance'
    },
    {
      id: 4,
      name: 'Shopping Center',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
      address: '654 Commerce Way, Chicago, IL',
      floors: 4,
      deliveryYear: 2024,
      apartmentSizes: ['60 m²', '80 m²', '100 m²'],
      pricePerSqm: '$3,900',
      description: 'High-traffic retail destination featuring diverse shopping and dining options.',
      floorPlans: 'Available upon request',
      paymentPlan: 'Flexible payment plans available',
      mortgage: 'Mortgage options and financing assistance'
    }
  ],
  3: [
    {
      id: 5,
      name: 'Coastal Resort',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      address: '321 Beach Boulevard, Miami, FL',
      floors: 15,
      deliveryYear: 2025,
      apartmentSizes: ['70 m²', '90 m²', '120 m²', '150 m²'],
      pricePerSqm: '$7,500',
      description: 'Premium beachfront resort with world-class facilities and breathtaking ocean views.',
      floorPlans: 'Available upon request',
      paymentPlan: 'Flexible payment plans available',
      mortgage: 'Mortgage options and financing assistance'
    }
  ],
  4: [
    {
      id: 6,
      name: 'Medical Complex',
      image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800',
      address: '987 Health Plaza, Seattle, WA',
      floors: 12,
      deliveryYear: 2025,
      apartmentSizes: ['50 m²', '70 m²', '90 m²'],
      pricePerSqm: '$5,200',
      description: 'Modern healthcare facility with advanced medical technology and patient-centered design.',
      floorPlans: 'Available upon request',
      paymentPlan: 'Flexible payment plans available',
      mortgage: 'Mortgage options and financing assistance'
    }
  ]
};

// All projects for the projects page
export const allProjects = Object.values(projectsByDeveloper).flat();

