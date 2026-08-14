export type NavLink = {
  label: string;
  href: string;
};

export type DayHours = {
  day: string;
  open: string | null;
  close: string | null;
  closed?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type FeatureFlags = {
  showChef: boolean;
  showGallery: boolean;
  showEvents: boolean;
  showReviews: boolean;
  showInstagram: boolean;
  showNewsletter: boolean;
  showOrderOnline: boolean;
};

export type MediaImage = {
  src: string;
  alt: string;
};

export type ChefInfo = {
  name: string;
  title: string;
  bio: string;
  quote?: string;
  image: MediaImage;
};

export type GalleryItem = {
  id: string;
  image: MediaImage;
};

export type Review = {
  id: string;
  quote: string;
  author: string;
  source?: string;
  dish: string;
  rating?: number;
  image: MediaImage;
};

export type Award = {
  id: string;
  label: string;
  year?: string;
};

export type EventOffering = {
  id: string;
  title: string;
  description: string;
};

export type SiteMetric = {
  value: string;
  label: string;
};

export type InstagramPost = {
  id: string;
  image: MediaImage;
  href: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  cuisine: string;
  city: string;
  description: string;
  foundedYear: number;
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  mapsUrl: string;
  hours: DayHours[];
  nav: NavLink[];
  cta: {
    primary: NavLink;
    secondary: NavLink;
  };
  social: SocialLink[];
  orderOnlineUrl?: string;
  story: {
    teaser: string;
    body: string;
    philosophy: string;
  };
  metrics: SiteMetric[];
  heroImage: MediaImage;
  chef?: ChefInfo;
  gallery: GalleryItem[];
  reviews: Review[];
  awards: Award[];
  events: EventOffering[];
  instagram: {
    handle: string;
    href: string;
    posts: InstagramPost[];
  };
  newsletter: {
    heading: string;
    description: string;
  };
  flags: FeatureFlags;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  featured?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  image: string;
  items: MenuItem[];
};
