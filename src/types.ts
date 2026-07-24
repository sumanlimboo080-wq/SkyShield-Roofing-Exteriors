export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  features: string[];
  materials: string[];
  timeline: string;
  startingPrice: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'residential' | 'luxury' | 'commercial' | 'storm' | 'metal';
  location: string;
  service: string;
  completionDate: string;
  description: string;
  mainImage: string;
  beforeImage?: string;
  afterImage?: string;
  gallery: string[];
  materialUsed: string;
  roofSize: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  avatar: string;
  rating: number;
  date: string;
  review: string;
  serviceType: string;
  verified: boolean;
  projectPhoto?: string;
}

export interface CompanyStat {
  label: string;
  value: number;
  suffix: string;
  subtext: string;
}

export interface EstimateFormData {
  name: string;
  phone: string;
  email: string;
  propertyAddress: string;
  city: string;
  roofType: string;
  serviceNeeded: string;
  approxSizeSqFt: number;
  timeline: string;
  message: string;
  insuranceClaim: boolean;
}
