export interface AboutHero {
  badge: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface AboutStory {
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  imageUrl: string;
}

export interface AboutCta {
  title: string;
  description: string;
  buttonLabel: string;
  buttonRoute: string;
}
