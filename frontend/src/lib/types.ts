export type Heritage = {
  name: string;
  slug: string;
  city?: string;
  stateOrUT?: string;
  builtIn?: string;
  description?: string;
  media?: string;
  learnMoreLink?: string;
};

export type Festival = {
  name: string;
  slug: string;
  origin: string;
  type: string;
  description: string;
  ritualContext: string;
  date: string;
  timeOfYear: string;
  media?: string;
  learnMoreLink?: string;
};

export type Tradition = {
  name: string;
  slug: string;
  origin: string;
  type: string;
  culturalContext: string;
  description: string;
  media?: string;
  learnMoreLink?: string;
};

export type Place = {
  name: string;
  slug: string;
  tagline: string;
  capital: string;
  region: string;
  languages: string[];
  bestTime: string;
  heroImage: string;
  thumbnail: string;
  culture: string;
  heritage: string[];
  nature: string[];
  cuisine: string[];
  mustVisit: { name: string; image: string; description: string }[];
  tourismLink: string;
};

/** What a card in a list needs, and nothing more. */
export type Card = {
  slug: string;
  name: string;
  media: string;
  /** Natural width of the photo, so small files are never shown large. */
  wide: number;
  text: string;
  /** Slug of the state or union territory whose fabric edges the card. */
  cloth: string;
  place: string;
  meta: string;
  /** What the filter above the list matches on: states, or seasons. */
  tags: string[];
};
