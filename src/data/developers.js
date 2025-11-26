// Developers data structure
export const developers = [
  {
    id: 1,
    name: 'Premium Developers',
    logo: '/devlogo/manzili.jpg',
    description: 'Лидирующий разработчик с более чем 20 лет опыта разработки люксусных резиденциальных проектов.'
  },
  {
    id: 2,
    name: 'Urban Builders',
    logo: '/devlogo/dunyo.jpg',
    description: 'Опециализируется на современных коммерческих и миксед-юс проектах.'
  },
  {
    id: 3,
    name: 'Coastal Properties',
    logo: '/devlogo/avrupo.jpg',
    description: 'Эксперт в резортных проектах на берегу с чарованным морским выпратам.'
  },
  {
    id: 4,
    name: 'Tech Spaces',
    logo: '/devlogo/somon.jpg',
    description: 'Инновационные офисы для технологических компаний на современным производством.'
  }
];

// Projects organized by developer
export const projectsByDeveloper = {
  1: [
    {
      id: 1,
      name: 'Downtown Plaza',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      address: '123 Магистральная улица, Нью-Йорк, НЮ',
      location: { lat: 40.7128, lng: -74.0060 },
      floors: 25,
      deliveryYear: 2025,
      apartmentSizes: ['45 м²', '65 м²', '85 м²', '120 м²'],
      pricePerSqm: '$5,500',
      description: 'Модернный коммерческий комплекс с премиальными рютейл-спейсами и офисными наборами в центре города.',
      floorPlans: 'Доставляются по запросу',
      paymentPlan: 'Говор гнбкие планы лоджа',
      mortgage: 'Опции ипотеки и помощь'
    },
    {
      id: 2,
      name: 'Riverside Apartments',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      address: '456 Реков Путь, Бостон, МА',
      location: { lat: 42.3601, lng: -71.0589 },
      floors: 18,
      deliveryYear: 2024,
      apartmentSizes: ['50 м²', '70 м²', '90 м²', '110 м²'],
      pricePerSqm: '$4,800',
      description: 'Люксусный ресиденциальный дом с строгим реков от техной оснастю.',
      floorPlans: 'Доставляются по запросу',
      paymentPlan: 'Говор гнбкие планы лоджа',
      mortgage: 'Опции ипотеки и помощь'
    }
  ],
  2: [
    {
      id: 3,
      name: 'Tech Innovation Hub',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      address: '789 Экспертных Ускоритя, Сан-Франциско, КА',
      location: { lat: 37.7749, lng: -122.4194 },
      floors: 30,
      deliveryYear: 2026,
      apartmentSizes: ['55 м²', '75 м²', '95 м²', '130 м²'],
      pricePerSqm: '$6,200',
      description: 'Потребляющих технизирован кампус для стартапов и выработанных технокомпаний.',
      floorPlans: 'Доставляются по запросу',
      paymentPlan: 'Говор гнбкие планы лоджа',
      mortgage: 'Опции ипотеки и помощь'
    },
    {
      id: 4,
      name: 'Shopping Center',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
      address: '654 Коммерцеская Путь, Чикаго, ИЛ',
      location: { lat: 41.8781, lng: -87.6298 },
      floors: 4,
      deliveryYear: 2024,
      apartmentSizes: ['60 м²', '80 м²', '100 м²'],
      pricePerSqm: '$3,900',
      description: 'Наджу рютейл преднажиня с разнообразным магазинным и кяфе услугам.',
      floorPlans: 'Доставляются по запросу',
      paymentPlan: 'Говор гнбкие планы лоджа',
      mortgage: 'Опции ипотеки и помощь'
    }
  ],
  3: [
    {
      id: 5,
      name: 'Coastal Resort',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      address: '321 Пляж бульвар, Майами, ФЛ',
      location: { lat: 25.7617, lng: -80.1918 },
      floors: 15,
      deliveryYear: 2025,
      apartmentSizes: ['70 м²', '90 м²', '120 м²', '150 м²'],
      pricePerSqm: '$7,500',
      description: 'Премиальный береговой курорт с мировым уровнем улуслуг и беся морских пвидов.',
      floorPlans: 'Доставляются по запросу',
      paymentPlan: 'Говор гнбкие планы лоджа',
      mortgage: 'Опции ипотеки и помощь'
    }
  ],
  4: [
    {
      id: 6,
      name: 'Medical Complex',
      image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800',
      address: '987 Площадь Здоровья, Сиатл, ВА',
      location: { lat: 47.6062, lng: -122.3321 },
      floors: 12,
      deliveryYear: 2025,
      apartmentSizes: ['50 м²', '70 м²', '90 м²'],
      pricePerSqm: '$5,200',
      description: 'Модернные тисыс с прогрессивным медицинским оборудованием и педами пациентов.',
      floorPlans: 'Доставляются по запросу',
      paymentPlan: 'Говор гнбкие планы лоджа',
      mortgage: 'Опции ипотеки и помощь'
    }
  ]
};

// All projects for the projects page
export const allProjects = Object.values(projectsByDeveloper).flat();

