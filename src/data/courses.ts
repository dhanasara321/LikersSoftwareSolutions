import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  GraduationCap,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Course = {
  id: string;
  code: string;
  title: string;
  duration: string;
  technologies: string[];
};

/** The eight courses from the existing courses page. */
export const COURSES: Course[] = [
  {
    id: "dca",
    code: "DCA",
    title: "Diploma in Computer Applications",
    duration: "3 months",
    technologies: [
      "Computer Fundamentals",
      "MS Office",
      "Internet",
      "Typing",
      "Windows",
      "File Management",
    ],
  },
  {
    id: "dct",
    code: "DCT",
    title: "Diploma in Computer Technology",
    duration: "6 months",
    technologies: [
      "Computer Hardware",
      "Networking",
      "Windows",
      "MS Office",
      "Internet",
      "Basic Programming",
    ],
  },
  {
    id: "hdca",
    code: "HDCA",
    title: "Honours Diploma in Computer Applications",
    duration: "12 months",
    technologies: [
      "MS Office",
      "Tally Prime",
      "HTML",
      "CSS",
      "JavaScript",
      "C Programming",
    ],
  },
  {
    id: "mpt",
    code: "MPT",
    title: "Master in Python Technology",
    duration: "6 months",
    technologies: [
      "Python",
      "Django",
      "MySQL",
      "REST API",
      "Bootstrap",
      "GitHub",
    ],
  },
  {
    id: "java-full-stack",
    code: "JFS",
    title: "Java Full Stack Development",
    duration: "6 months",
    technologies: [
      "Core Java",
      "Advanced Java",
      "Spring Boot",
      "React",
      "MySQL",
      "REST API",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "pgdca",
    code: "PGDCA",
    title: "Post Graduate Diploma in Computer Applications",
    duration: "12 months",
    technologies: [
      "Programming",
      "Database",
      "Web Development",
      "MS Office",
      "Python",
      "Java",
    ],
  },
  {
    id: "tally-prime",
    code: "Tally",
    title: "Tally Prime",
    duration: "2 months",
    technologies: [
      "Tally Prime",
      "GST",
      "Accounting",
      "Payroll",
      "Inventory",
      "Banking",
    ],
  },
  {
    id: "itf",
    code: "ITF",
    title: "Information Technology Fundamentals",
    duration: "2 months",
    technologies: [
      "Computer Basics",
      "MS Office",
      "Internet",
      "Cyber Security",
      "Cloud Basics",
      "Digital Skills",
    ],
  },
];

export type CourseFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const COURSE_FEATURES: CourseFeature[] = [
  {
    icon: Users,
    title: "Experienced trainers",
    description: "Learn from people who build software every day.",
  },
  {
    icon: Code2,
    title: "Hands-on projects",
    description: "Build real applications while learning.",
  },
  {
    icon: Briefcase,
    title: "Real client projects",
    description: "Work on actual projects with real clients.",
  },
  {
    icon: Award,
    title: "Interview preparation",
    description: "Guidance for technical interviews and resumes.",
  },
  {
    icon: GraduationCap,
    title: "Internship opportunities",
    description: "Gain practical experience with the studio.",
  },
  {
    icon: CheckCircle2,
    title: "Certification",
    description: "Receive a course completion certificate.",
  },
];

export type CourseFaq = {
  question: string;
  answer: string;
};

export const COURSE_FAQS: CourseFaq[] = [
  {
    question: "How long are the courses?",
    answer:
      "Our courses range from 2 to 12 months depending on the program. Flexible schedules are available for students and working professionals.",
  },
  {
    question: "Will I receive a certificate after completion?",
    answer:
      "Yes. Every student receives a course completion certificate after successfully completing the training program.",
  },
  {
    question: "Do you provide placement assistance?",
    answer:
      "Yes. We provide interview preparation, resume building, career guidance, and placement support to help students become job-ready.",
  },
  {
    question: "Can beginners join these courses?",
    answer:
      "Absolutely. Our programs start from the fundamentals, making them suitable for beginners as well as learners looking to upgrade their skills.",
  },
  {
    question: "Do you provide practical training?",
    answer:
      "Yes. Every course includes practical lab sessions, assignments, and real-world projects to ensure hands-on learning.",
  },
];
