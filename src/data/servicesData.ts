import { ServiceDetail } from '../types';
import webImg from '../image/serImg/web.png';
import appImg from '../image/serImg/app.png';
import uiImg from '../image/serImg/uiux.png';
import aiImg from '../image/serImg/ai.png';
import dataImg from '../image/serImg/data.png';
import seoImg from '../image/serImg/seo.png';
import socialImg from '../image/serImg/social.png';
import fullstackImg from '../image/serImg/fullstack.png';
import codeImg from '../image/serImg/code.png';

export const SERVICES_DATA: Record<string, ServiceDetail[]> = {
  software: [
    { id: 'sw1', name: 'Web Development', description: 'Modern, responsive websites built with React and Tailwind.', image: webImg },
    { id: 'sw2', name: 'Mobile Apps', description: 'Native and cross-platform mobile experiences.', image: appImg },
    { id: 'sw3', name: 'UI/UX Design', description: 'Creating visually appealing and user-friendly interfaces.', image: uiImg },
    { id: 'sw4', name: 'AI & ML', description: 'Leverage the power of artificial intelligence and machine learning to unlock actionable insights.', image: aiImg },
    { id: 'sw5', name: 'Data Analytics', description: 'Transform raw data into actionable business strategies with cutting-edge analytics.', image: dataImg },
  ],
  marketing: [
    { id: 'm1', name: 'SEO Optimization', description: 'Rank higher on search engines and get discovered.', image: seoImg },
    { id: 'm2', name: 'Social Media Management', description: 'Engaging content for your brand\'s social presence.', image: socialImg },
  ],
  training: [
    { id: 't1', name: 'Fullstack Bootcamp', description: 'Learn the MERN stack from scratch.', image: fullstackImg },
    { id: 't2', name: 'UI/UX Design', description: 'Master the art of user-centric design.', image: uiImg },
    { id: 't3', name: 'AI & ML', description: 'Turn data into actionable insights.', image: aiImg },
    { id: 't4', name: 'Data Science', description: 'Turn data into actionable insights.', image: dataImg },
    { id: 't5', name: 'Coding', description: 'Learn the fundamentals of programming.', image: codeImg },
  ],
};
