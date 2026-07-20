export type Language = 'EN' | 'TH';

export interface LocalizedString {
  EN: string;
  TH: string;
}

export interface Product {
  id: string;
  name: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  price: number; // in Baht
  image: string;
  category: LocalizedString;
  tags: string[];
  isLimited?: boolean;
  features?: LocalizedString[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface NewsletterSubmission {
  email: string;
  timestamp: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  status: 'pending' | 'resolved';
}
