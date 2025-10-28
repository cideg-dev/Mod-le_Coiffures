
export type View = 'home' | 'men' | 'women' | 'braids' | 'try-on' | 'contact';

export interface Hairstyle {
  id: number;
  src: string;
  alt: string;
  category: 'classic' | 'modern' | 'stylized' | 'short' | 'long' | 'extraordinary';
  gender: 'men' | 'women' | 'unisex';
}
