export type ServiceType = 'software' | 'marketing' | 'training';

export interface ServiceDetail {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category?: string;
  images: string[];
}

export interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  proofImage: string;
}

export type Category = 'all' | 'website' | 'app' | 'datascience' | 'AI&ML' | 'ui&ux' | 'digital marketing' | 'internship' | 'training' | 'workshop';

export type Page = 'home' | 'about' | 'services' | 'work' | 'reviews' | 'contact' | 'service-detail';
