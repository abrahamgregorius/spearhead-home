export type Project = {
  name: string;
  description: string;
  category: string;
  image?: string;
  technologies?: string[];
  href?: string;
  status: "published" | "private";
};

export type Product = {
  name: string;
  description: string;
  category: string;
  image?: string;
  status: "available" | "in-development" | "coming-soon";
  href?: string;
};
