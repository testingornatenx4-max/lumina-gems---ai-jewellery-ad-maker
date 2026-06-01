
export enum AdAngle {
  FRONT = 'Front View',
  SIDE = 'Side Profile',
  MACRO = 'Macro Detail',
  TOP_DOWN = 'Top-Down Flat Lay',
  LIFESTYLE = 'Lifestyle (Worn by Model)',
  STYLIZED = 'Stylized Creative'
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '4:5',
  STORY = '9:16',
  LANDSCAPE = '16:9'
}

export interface AdConfiguration {
  angles: AdAngle[];
  withModel: boolean;
  platform: 'facebook' | 'instagram';
  aspectRatio: AspectRatio;
  randomAspectRatio: boolean;
  quantity: number;
  additionalPrompt?: string;
}

export interface GeneratedAd {
  id: string;
  url: string;
  angle: AdAngle;
  timestamp: number;
}
