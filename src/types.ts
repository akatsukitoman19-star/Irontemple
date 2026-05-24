export interface SocialLinks {
  instagram?: string;
  twitter?: string;
  facebook?: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  socials: SocialLinks;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName: string; // Used to match with Lucide Icons dynamically
}

export interface PricePlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
  buttonText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
}
