import type { NavLink, SiteConfig } from "@/types";

export const site: SiteConfig = {
  name: "Northpine Kitchen",
  tagline: "Where Tradition Meets Taste",
  cuisine: "Contemporary American",
  city: "Seattle",
  description:
    "Northpine Kitchen is a contemporary American restaurant in Seattle serving seasonal plates rooted in Pacific Northwest ingredients. Come for fire-kissed cooking, a calm room, and a table worth lingering at.",
  foundedYear: 2000,
  phone: "+1 (206) 555-0148",
  email: "hello@northpinekitchen.example",
  address: {
    street: "412 Pine Street",
    city: "Seattle",
    region: "WA",
    postalCode: "98101",
    country: "US",
  },
  mapsUrl: "https://maps.google.com/?q=412+Pine+Street+Seattle+WA",
  hours: [
    { day: "Monday", open: null, close: null, closed: true },
    { day: "Tuesday", open: "17:00", close: "21:30" },
    { day: "Wednesday", open: "17:00", close: "21:30" },
    { day: "Thursday", open: "17:00", close: "21:30" },
    { day: "Friday", open: "17:00", close: "22:00" },
    { day: "Saturday", open: "16:00", close: "22:00" },
    { day: "Sunday", open: "16:00", close: "21:00" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    primary: { label: "Book a table", href: "/contact#reserve" },
    secondary: { label: "View menu", href: "/menu" },
  },
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
  orderOnlineUrl: "https://example.com/order",
  story: {
    teaser:
      "We cook with what the Sound and the Cascades give us — fire, foraged greens, and a calm room to linger in.",
    body: "Northpine Kitchen began as a neighborhood table for people who care about where their food comes from. Our kitchen leans on Pacific Northwest farms and waters, turning peak-season produce into plates that feel generous without noise. Come for dinner; stay for the quiet of a well-run room.",
    philosophy:
      "Cook what is honest for the season. Keep the room calm. Leave space for conversation.",
  },
  metrics: [
    { value: "10+", label: "Years of Tradition" },
    { value: "50+", label: "Signature Dishes" },
    { value: "25K+", label: "Guests Served" },
  ],
  heroImage: {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=80",
    alt: "Dimly lit restaurant dining room with warm pendant lights and empty tables",
  },
  chef: {
    name: "Mira Chen",
    title: "Chef / Owner",
    bio: "Mira cooked in Seattle and Copenhagen before opening Northpine. Her plates favor wood fire, coastal seafood, and vegetables at their loudest moment of the season.",
    quote: "Flavor first. Decoration later.",
    image: {
      src: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=900&q=80",
      alt: "Chef in a white coat smiling in a professional kitchen",
    },
  },
  gallery: [
    {
      id: "g1",
      image: {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
        alt: "Restaurant dining room with warm lighting",
      },
    },
    {
      id: "g2",
      image: {
        src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
        alt: "Plated seafood dish on a dark table",
      },
    },
    {
      id: "g3",
      image: {
        src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
        alt: "Guests dining at a restaurant table",
      },
    },
    {
      id: "g4",
      image: {
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
        alt: "Shared plates across a long dinner table",
      },
    },
  ],
  reviews: [
    {
      id: "r1",
      dish: "Biryani",
      quote: "The biryani is absolutely amazing — fragrant, generous, and worth every bite.",
      author: "Priya",
      source: "Google",
      rating: 5,
      image: {
        src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
        alt: "Saffron chicken biryani in a traditional pot",
      },
    },
    {
      id: "r2",
      dish: "Dosa",
      quote: "Crisp dosa, soft inside, perfect chutneys. This is the plate we keep coming back for.",
      author: "Arjun",
      source: "Google",
      rating: 5,
      image: {
        src: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        alt: "Crisp dosa with chutney and sambar",
      },
    },
    {
      id: "r3",
      dish: "Paneer",
      quote: "The paneer was soft, rich, and perfectly spiced — comfort food done with real care.",
      author: "Meera",
      source: "Yelp",
      rating: 5,
      image: {
        src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",
        alt: "Paneer curry in a copper bowl",
      },
    },
    {
      id: "r4",
      dish: "Dessert",
      quote: "Ended the night with honey panna cotta — light, floral, and unforgettable.",
      author: "Sam Ortiz",
      source: "Repeat diner",
      rating: 5,
      image: {
        src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
        alt: "Honey dessert plated with berries",
      },
    },
  ],
  awards: [
    { id: "a1", label: "Seattle Weekly — Best New Neighborhood Table", year: "2024" },
    { id: "a2", label: "Pacific Dining Guide — Seasonal Kitchen Award", year: "2025" },
  ],
  events: [
    {
      id: "e1",
      title: "Private dining",
      description:
        "The back room seats up to 16 for birthdays, client dinners, and quiet celebrations.",
    },
    {
      id: "e2",
      title: "Corporate gatherings",
      description:
        "Set menus and paced service for teams who want a meal without a conference-room feel.",
    },
    {
      id: "e3",
      title: "Seasonal tasting nights",
      description:
        "Occasional chef’s counter evenings built around a single farm or fishery.",
    },
  ],
  instagram: {
    handle: "@northpinekitchen",
    href: "https://instagram.com",
    posts: [
      {
        id: "ig1",
        href: "https://instagram.com",
        image: {
          src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
          alt: "Colorful vegetable salad bowl",
        },
      },
      {
        id: "ig2",
        href: "https://instagram.com",
        image: {
          src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
          alt: "Grilled dish with herbs",
        },
      },
      {
        id: "ig3",
        href: "https://instagram.com",
        image: {
          src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80",
          alt: "Dinner plate with roasted vegetables",
        },
      },
      {
        id: "ig4",
        href: "https://instagram.com",
        image: {
          src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
          alt: "Wood-fired pizza close up",
        },
      },
    ],
  },
  newsletter: {
    heading: "Notes from the kitchen",
    description:
      "Occasional emails on seasonal menus, tasting nights, and reservation openings.",
  },
  flags: {
    showChef: true,
    showGallery: false,
    showEvents: false,
    showReviews: true,
    showInstagram: false,
    showNewsletter: false,
    showOrderOnline: false,
  },
};

export function formatAddress(config: SiteConfig = site): string {
  const { street, city, region, postalCode } = config.address;
  return `${street}, ${city}, ${region} ${postalCode}`;
}

export function formatHoursLine(day: SiteConfig["hours"][number]): string {
  if (day.closed || !day.open || !day.close) {
    return `${day.day}: Closed`;
  }
  return `${day.day}: ${day.open} – ${day.close}`;
}

/** Primary nav with optional Events link when the events pack is enabled. */
export function getPrimaryNav(config: SiteConfig = site): NavLink[] {
  const links = [...config.nav];
  if (config.flags.showEvents) {
    const contactIndex = links.findIndex((item) => item.href === "/contact");
    const eventsLink = { label: "Events", href: "/events" };
    if (contactIndex >= 0) {
      links.splice(contactIndex, 0, eventsLink);
    } else {
      links.push(eventsLink);
    }
  }
  return links;
}
