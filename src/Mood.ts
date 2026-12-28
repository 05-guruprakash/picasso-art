import type { Mood } from './Eyes';

// lets any component tell Doc how to feel
export const feel = (mood: Mood) => dispatchEvent(new CustomEvent<Mood>('doc-mood', { detail: mood }));
export const sentiment = (text: string): Mood => (/bad|worst|poor|hate|boring|ugly|useless|trash|meh|slow|not good/i.test(text) ? 'cry' : 'happy');