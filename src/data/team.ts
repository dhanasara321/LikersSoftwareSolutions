import karthikeyanPhoto from "@/assets/team/karthikeyan.webp";
import santhoshPhoto from "@/assets/team/santhosh.webp";

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  initials?: string;
  isPlaceholder?: boolean;
};

/**
 * Founder name and photo are placeholders the client will replace.
 * Dhana's photo is not in the repository yet, so she uses a monogram
 * rather than the generic blank-profile image.
 */
export const TEAM: TeamMember[] = [
  {
    name: "Founder",
    role: "Founder",
    bio: "Founder profile to be added.",
    initials: "L",
    isPlaceholder: true,
  },
  {
    name: "Karthikeyan",
    role: "Developer",
    bio: "Focused on building clean, scalable, and efficient software solutions that deliver a seamless user experience.",
    photo: karthikeyanPhoto,
  },
  {
    name: "Santhosh Kumar",
    role: "Software Tester",
    bio: "Focused on quality, testing, reliability, and delivering software experiences that work smoothly for users.",
    photo: santhoshPhoto,
  },
  {
    name: "Dhana Lakshmi",
    role: "Docent",
    bio: "Passionate and engaging education Docent with 4+ years of experience in educational material creation and differentiated instruction.",
    initials: "DL",
  },
];

export const PRINCIPLES = [
  {
    title: "Direct communication",
    description: "You talk to the people building the work.",
  },
  {
    title: "Built for search from day one",
    description: "Technical SEO is part of the build, not an afterthought.",
  },
  {
    title: "Support after launch",
    description: "Maintenance and improvements when you need them.",
  },
] as const;
