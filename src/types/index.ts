export interface SiteConfig {
  name: string;
  description: string;
  tagline: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
    docs: string;
  };
  creator: string;
}
