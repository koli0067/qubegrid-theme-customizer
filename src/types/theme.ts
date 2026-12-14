export type FontOption = 'Inter' | 'Poppins' | 'Roboto' | 'Playfair Display';

export type PreviewMode = 'desktop' | 'mobile';

export type ActiveTab = 'general' | 'header' | 'hero' | 'products' | 'footer';

export type StoreSectionId = 'hero' | 'products';

export interface NavItem {
  id: string;
  label: string;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export interface SocialLink {
  id: string;
  platform: 'facebook' | 'instagram' | 'twitter' | 'youtube';
  url: string;
}

export interface ThemeConfig {
  general: {
    storeName: string;
    primaryColor: string;
    secondaryColor: string;
    font: FontOption;
  };
  header: {
    logoUrl: string;
    menuItems: NavItem[];
    showAnnouncementBar: boolean;
    announcementText: string;
  };
  hero: {
    enabled: boolean;
    heading: string;
    subheading: string;
    backgroundImageUrl: string;
    buttonText: string;
    buttonUrl: string;
  };
  featuredProducts: {
    enabled: boolean;
    sectionHeading: string;
    productsToShow: number;
    selectedProductIds: string[];
  };
  footer: {
    description: string;
    socialLinks: SocialLink[];
    copyrightText: string;
  };
  sectionOrder: StoreSectionId[];
}