// Business data for the 3 top leads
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
  type: 'florist' | 'clothing' | 'gym';
  hours: string[];
  services: { name: string; description: string; price?: string }[];
  features: string[];
  heroImage: string;
  galleryImages: string[];
}

export const businesses: Business[] = [
  {
    id: 'amor-de-hibiscus',
    name: 'Amor de Hibiscus',
    tagline: 'Flores com Alma, Arranjos com Amor',
    description: 'Somos uma florista artesanal em Moscavide, especializada em criar arranjos florais únicos que transmitem emoção. Cada bouquet é cuidadosamente preparado com flores frescas selecionadas, perfeito para todas as ocasiões especiais da sua vida.',
    address: 'R. Francisco Marques Beato 18, 1885-061 Moscavide',
    phone: '939 135 112',
    rating: 5.0,
    reviews: 31,
    googleMaps: 'https://maps.google.com/?cid=11768693030451891158',
    type: 'florist',
    hours: [
      'Segunda a Sexta: 9h00 - 19h00',
      'Sábado: 9h00 - 14h00',
      'Domingo: Fechado'
    ],
    services: [
      { name: 'Bouquets Personalizados', description: 'Arranjos únicos criados especialmente para si', price: 'Desde 25€' },
      { name: 'Decoração de Eventos', description: 'Casamentos, batizados e festas empresariais', price: 'Sob consulta' },
      { name: 'Plantas de Interior', description: 'Seleção de plantas para decorar a sua casa', price: 'Desde 15€' },
      { name: 'Entrega ao Domicílio', description: 'Entregas em Moscavide e arredores', price: '5€' },
      { name: 'Coroas e Arranjos Fúnebres', description: 'Com todo o respeito e carinho', price: 'Desde 40€' },
      { name: 'Assinatura Floral', description: 'Flores frescas semanais para empresas', price: 'Desde 80€/mês' }
    ],
    features: ['Flores Frescas Diárias', 'Entrega Rápida', 'Arranjos Personalizados', '31 Avaliações 5 Estrelas'],
    heroImage: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80',
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&q=80',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80'
    ]
  },
  {
    id: 'prettyyou',
    name: 'PrettYou',
    tagline: 'Moda Única para Mulheres Únicas',
    description: 'Localizada no coração do Parque das Nações, a PrettYou é a sua boutique de moda feminina com peças exclusivas e tendências atuais. Oferecemos um atendimento personalizado para encontrar o look perfeito para cada ocasião.',
    address: 'Pátio das Pirogas, Alameda dos Oceanos 79a loja 1M, 1990-211 Lisboa',
    phone: '938 263 030',
    rating: 4.9,
    reviews: 55,
    googleMaps: 'https://maps.google.com/?cid=9265161570211221898',
    type: 'clothing',
    hours: [
      'Segunda a Sábado: 10h00 - 20h00',
      'Domingo: 14h00 - 19h00'
    ],
    services: [
      { name: 'Consultoria de Imagem', description: 'Ajudamos a encontrar o seu estilo pessoal', price: 'Gratuito' },
      { name: 'Vestidos de Festa', description: 'Coleção exclusiva para ocasiões especiais', price: 'Desde 89€' },
      { name: 'Casual Chic', description: 'Peças versáteis para o dia-a-dia', price: 'Desde 35€' },
      { name: 'Acessórios', description: 'Bijuteria, malas e lenços selecionados', price: 'Desde 15€' },
      { name: 'Tamanhos Especiais', description: 'Do XS ao XXL com estilo', price: 'Vários preços' },
      { name: 'Novidades Semanais', description: 'Novas coleções todas as semanas', price: '' }
    ],
    features: ['Peças Exclusivas', 'Atendimento Personalizado', 'Parque das Nações', '55 Clientes Satisfeitas'],
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80'
    ]
  },
  {
    id: 'ironmeka-fitness',
    name: 'Ginásio Ironmeka Fitness Club',
    tagline: 'Supera os Teus Limites',
    description: 'O Ironmeka Fitness Club é o ginásio de referência em Odivelas para quem leva o treino a sério. Com equipamento de última geração, treinadores certificados e um ambiente motivador, ajudamos-te a alcançar os teus objetivos de fitness.',
    address: 'R. Heróis de Chaimite 17, 2675-376 Odivelas',
    phone: '21 165 1345',
    rating: 4.8,
    reviews: 90,
    googleMaps: 'https://maps.google.com/?cid=1556897983944932346',
    type: 'gym',
    hours: [
      'Segunda a Sexta: 7h00 - 22h00',
      'Sábado: 9h00 - 18h00',
      'Domingo: 9h00 - 14h00'
    ],
    services: [
      { name: 'Musculação', description: 'Área completa com equipamento Technogym', price: '' },
      { name: 'Aulas de Grupo', description: 'Spinning, CrossFit, Zumba, Yoga e mais', price: 'Incluído' },
      { name: 'Personal Training', description: 'Treino personalizado com PT certificado', price: 'Desde 30€/sessão' },
      { name: 'Avaliação Física', description: 'Análise corporal e plano de treino', price: 'Gratuito' },
      { name: 'Nutrição Desportiva', description: 'Consultas com nutricionista parceiro', price: '40€/consulta' },
      { name: 'Balneários Premium', description: 'Duche, sauna e cacifos incluídos', price: 'Incluído' }
    ],
    features: ['Equipamento Technogym', 'Treinadores Certificados', '90+ Avaliações Positivas', 'Estacionamento Gratuito'],
    heroImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80',
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80'
    ]
  }
];

export function getBusinessById(id: string): Business | undefined {
  return businesses.find(b => b.id === id);
}

export function getBusinessByType(type: Business['type']): Business | undefined {
  return businesses.find(b => b.type === type);
}
