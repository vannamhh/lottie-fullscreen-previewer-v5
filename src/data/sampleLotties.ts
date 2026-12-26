import { SampleLottie } from '../types';

// Files live in public/samples so the web and Tauri builds serve them locally.
const sampleUrl = (fileName: string) => `${import.meta.env.BASE_URL}samples/${fileName}`;

export const SAMPLE_LOTTIES: SampleLottie[] = [
  {
    id: 'motion-curve',
    title: 'Motion Curve',
    category: 'Showcase',
    description: 'A ball follows an easing curve and drives a tile.',
    url: sampleUrl('motion-curve.json'),
    author: 'Hoang Nam',
    thumbBg: '#0F172A'
  },
  {
    id: 'success-check',
    title: 'Success Check',
    category: 'Feedback',
    description: 'A badge pops in, the check mark draws itself and confetti flies out.',
    url: sampleUrl('success-check.json'),
    author: 'Hoang Nam',
    thumbBg: '#0F2A2E'
  },
  {
    id: 'orbit-loader',
    title: 'Orbit Loader',
    category: 'Loaders',
    description: 'Three arcs orbit a pulsing core in a seamless loop.',
    url: sampleUrl('orbit-loader.json'),
    author: 'Hoang Nam',
    thumbBg: '#1E1B4B'
  }
];
