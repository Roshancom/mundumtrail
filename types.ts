export interface TrailPoint {
  day: number;
  location: string;
  locationNe: string;
  elevation: number;
  distance: number;
  description: string;
  descriptionNe: string;
  image: string;
  highlights: string[];
  highlightsNe: string[];
}

export interface CulturalInsight {
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type Language = 'en' | 'ne';

export interface BlogPost {
  id: string;
  title: string;
  titleNe: string;
  excerpt: string;
  excerptNe: string;
  date: string;
  dateNe: string;
  author: string;
  authorNe: string;
  category: string;
  categoryNe: string;
  image: string;
  slug: string;
}

export interface LocalProduct {
  name: string;
  nameNe: string;
  category: string;
  categoryNe: string;
  description: string;
  descriptionNe: string;
  image: string;
}

export interface LocalBusiness {
  type: string;
  typeNe: string;
  desc: string;
  descNe: string;
  perks: string[];
  perksNe: string[];
}

export interface MountainPeak {
  name: string;
  nameNe: string;
  elevation: number;
  image: string;
  viewpoint: string;
  viewpointNe: string;
  bestTime: string;
  bestTimeNe: string;
  description: string;
  descriptionNe: string;
  pos: { x: number; y: number };
}

export interface Guide {
  id: string;
  name: string;
  nameNe: string;
  specialty: string;
  specialtyNe: string;
  experience: string;
  experienceNe: string;
  languages: string[];
  languagesNe: string[];
  image: string;
  bio: string;
  bioNe: string;
  rating: number;
  reviews: number;
}

export type MediaType = 'vlog' | 'documentary' | 'movie' | 'short';

export interface Creator {
  name: string;
  channelUrl: string;
  avatar: string;
}

export interface MediaVideo {
  id: string;
  type: MediaType;
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  creator: Creator;
  featured?: boolean;
}

export interface GalleryImage {
  url: string;
  category: string;
  caption: string;
  captionNe: string;
}

export interface PermitInfo {
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
  cost: string;
  costNe: string;
  docs: string[];
  docsNe: string[];
}

export type StayType = 'hotel' | 'homestay' | 'gothstay';

export interface Accommodation {
  id: string;
  name: string;
  nameNe: string;
  type: StayType;
  location: string;
  locationNe: string;
  description: string;
  descriptionNe: string;
  image: string;
  priceRange: string;
  priceRangeNe: string;
  amenities: string[];
  amenitiesNe: string[];
  contact?: string;
  gallery: string[];
  detailedDescription: string;
  detailedDescriptionNe: string;
  coordinates: { lat: number; lng: number };
}

export type BiodiversityType = 'flora' | 'fauna';

export interface BiodiversityItem {
  id: string;
  name: string;
  nameNe: string;
  scientificName?: string;
  type: BiodiversityType;
  description: string;
  descriptionNe: string;
  image: string;
  habitat: string;
  habitatNe: string;
}
