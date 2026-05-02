import { Review } from '../types';
import softwareImg from '../image/software.png';
import marketingImg from '../image/marketing.png';
import trainingImg from '../image/training.png';

export const REVIEWS: Review[] = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechFlow',
    text: 'NovaSphere transformed our digital presence. Their attention to detail and innovative approach is unmatched.',
    rating: 5,
    proofImage: marketingImg
  },
  {
    name: 'David Chen',
    role: 'Product Lead, Aurora',
    text: 'The skill development training was eye-opening. Our engineering team is now way ahead of the curve.',
    rating: 5,
    proofImage: trainingImg
  },
  {
    name: 'Elena Rodriguez',
    role: 'Founder, Lumina',
    text: 'Professional, responsive, and incredibly talented. They delivered our app ahead of schedule!',
    rating: 5,
    proofImage: softwareImg
  },
];
