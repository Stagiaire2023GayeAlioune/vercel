export const siteConfig = {
  name: "Alioune Gaye",
  title: "Data Scientist & Full-Stack AI Developer",
  tagline: "Data Workers",
  description:
    "Portfolio of Alioune Gaye — Data Scientist, full-stack developer and AI expert. Data, web, mobile and business automation solutions.",
  profileImage:
    "https://raw.githubusercontent.com/Stagiaire2023GayeAlioune/Mon_application_AutoML/master/dv_lottery.jpg",
  email: "aliounegaye911@gmail.com",
  linkedin: "https://www.linkedin.com/in/alioune-gaye-1a5161172/",
};

export type Project = {
  title: string;
  description: string;
  image?: string;
  images?: string[];
  link?: { label: string; href: string };
  tags?: string[];
  details?: { label: string; text: string }[];
};
