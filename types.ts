
export enum ThemeId {
  NEBULA = 'nebula',
  MIDNIGHT = 'midnight',
  ORCHID = 'orchid'
}

export interface SlideTheme {
  id: ThemeId;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    heading: string;
    overlay: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
}

export type LayoutType = 'TITLE' | 'CONTENT' | 'TWO_COLUMN' | 'SECTION_HEADER' | 'COMPARISON' | 'CONCLUSION';

export interface SlideData {
  title: string;
  content: string[];
  layoutType: LayoutType;
  imageUrl?: string;
  imageCaption?: string;
  sidebarText?: string;
  footer?: string;
  icon?: string;
}

export interface PresentationData {
  topic: string;
  slides: SlideData[];
}
