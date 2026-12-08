export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating?: string;
  eta?: string;
  delivery?: string;
  zones?: string[];
  description?: string;
}
