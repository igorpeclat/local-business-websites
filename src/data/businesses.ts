export interface Business {
  id: string;
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  googleMaps: string;
  type: 'florist' | 'clothing' | 'gym' | 'hair_salon' | 'restaurant' | 'japanese_restaurant';
  hours: string[];
  services: { name: string; description: string; price?: string }[];
  features: string[];
  heroImage: string;
  galleryImages: string[];
}

export const businesses: Business[] = [
  {
    id: 'conceito-rita-pereira',
    name: 'Conceito | Rita Pereira',
    tagline: 'O Seu Cabelo, a Nossa Arte',
    description: 'Com mais de 260 avaliações e uma classificação de 4.9 estrelas, o Conceito by Rita Pereira é o salão de referência em Loures. Especializamo-nos em cortes modernos, coloração de alta qualidade e tratamentos capilares personalizados. Cada cliente é único e merece um atendimento à sua medida.',
    address: 'R. Joaquim Fernandes N°10A, 2670-365 Loures',
    phone: '969 242 624',
    rating: 4.9,
    reviews: 262,
    googleMaps: 'https://maps.google.com/?cid=10321039782637154975',
    type: 'hair_salon',
    hours: [
      'Segunda: Fechado',
      'Terça a Sexta: 9h00 - 19h00',
      'Sábado: 9h00 - 17h00',
      'Domingo: Fechado'
    ],
    services: [
      { name: 'Corte Feminino', description: 'Corte personalizado com lavagem e brushing', price: 'Desde 25€' },
      { name: 'Corte Masculino', description: 'Corte clássico ou moderno com styling', price: 'Desde 15€' },
      { name: 'Coloração', description: 'Coloração profissional com produtos premium', price: 'Desde 45€' },
      { name: 'Madeixas & Balayage', description: 'Técnicas de iluminação naturais e sofisticadas', price: 'Desde 65€' },
      { name: 'Tratamentos Capilares', description: 'Hidratação, reconstrução e queratina', price: 'Desde 35€' },
      { name: 'Penteados', description: 'Penteados para eventos e ocasiões especiais', price: 'Desde 40€' }
    ],
    features: ['262 Avaliações 5 Estrelas', 'Produtos Premium', 'Equipa Experiente', 'Ambiente Acolhedor'],
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80',
      'https://images.unsplash.com/photo-1633681122967-8e7c67c8c5e5?w=600&q=80',
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80'
    ]
  },
  {
    id: 'tasty-grill',
    name: 'Tasty Grill',
    tagline: 'Sabores Autênticos, Grelhados na Perfeição',
    description: 'O Tasty Grill é o restaurante mais avaliado de Odivelas com mais de 760 reviews! Especializado em carnes grelhadas e pratos tradicionais portugueses, oferecemos uma experiência gastronómica única com ingredientes frescos e receitas de família. Ambiente familiar e atendimento de excelência.',
    address: 'Av. Amália Rodrigues 19b, 2675-432 Odivelas',
    phone: '939 965 092',
    rating: 4.0,
    reviews: 766,
    googleMaps: 'https://maps.google.com/?cid=2488464272861034240',
    type: 'restaurant',
    hours: [
      'Segunda: Fechado',
      'Terça a Domingo: 12h00 - 15h00, 19h00 - 23h00'
    ],
    services: [
      { name: 'Grelhados Misto', description: 'Seleção de carnes grelhadas na brasa', price: 'Desde 14€' },
      { name: 'Picanha na Pedra', description: 'Picanha premium servida na pedra quente', price: '18€' },
      { name: 'Pratos do Dia', description: 'Menu executivo com entrada, prato e bebida', price: '9.50€' },
      { name: 'Francesinha', description: 'A nossa famosa francesinha com molho secreto', price: '12€' },
      { name: 'Pratos de Peixe', description: 'Bacalhau, robalo e dourada frescos', price: 'Desde 13€' },
      { name: 'Takeaway', description: 'Levantamento ou entrega na zona', price: 'Grátis >15€' }
    ],
    features: ['766+ Avaliações', 'Carnes Premium', 'Ambiente Familiar', 'Estacionamento Fácil'],
    heroImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80',
      'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600&q=80',
      'https://images.unsplash.com/photo-1579366948929-444eb79881eb?w=600&q=80',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80'
    ]
  },
  {
    id: 'samurai-odivelas',
    name: 'Samurai Odivelas',
    tagline: 'Autêntica Culinária Japonesa',
    description: 'O Samurai é a referência em comida japonesa em Odivelas. Com mais de 319 avaliações positivas, oferecemos sushi fresco, sashimi premium e pratos quentes tradicionais japoneses. Os nossos chefs especializados preparam cada prato com técnica e ingredientes de primeira qualidade.',
    address: 'R. Alfredo da Costa 4, 2675-634 Odivelas',
    phone: '922 228 833',
    rating: 4.5,
    reviews: 319,
    googleMaps: 'https://maps.google.com/?cid=16164178337487516091',
    type: 'japanese_restaurant',
    hours: [
      'Segunda: Fechado',
      'Terça a Quinta: 12h00 - 15h00, 19h00 - 22h30',
      'Sexta e Sábado: 12h00 - 15h00, 19h00 - 23h00',
      'Domingo: 12h00 - 22h00'
    ],
    services: [
      { name: 'Menu Degustação', description: '12 peças variadas de sushi e sashimi', price: '18€' },
      { name: 'Sushi Combinado', description: 'Combinados de 20, 30 ou 40 peças', price: 'Desde 22€' },
      { name: 'Sashimi Premium', description: 'Salmão, atum e peixe branco frescos', price: 'Desde 14€' },
      { name: 'Ramen & Gyoza', description: 'Pratos quentes tradicionais japoneses', price: 'Desde 11€' },
      { name: 'Temaki', description: 'Cones de sushi com recheios variados', price: 'Desde 6€' },
      { name: 'All You Can Eat', description: 'Rodízio japonês completo (jantar)', price: '24€' }
    ],
    features: ['319+ Avaliações', 'Peixe Fresco Diário', 'Chefs Especializados', 'Ambiente Zen'],
    heroImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80',
      'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&q=80',
      'https://images.unsplash.com/photo-1582450871972-ab5ca641643d?w=600&q=80',
      'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80'
    ]
  }
];

export function getBusinessById(id: string): Business | undefined {
  return businesses.find(b => b.id === id);
}

export function getBusinessByType(type: Business['type']): Business | undefined {
  return businesses.find(b => b.type === type);
}
