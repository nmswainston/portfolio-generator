export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  images: string[];
  technologies: string[];
  category: string;
  featured: boolean;
  links: {
    github?: string;
    live?: string;
    demo?: string;
  };
}

