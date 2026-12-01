import React, { useState } from 'react';
import { ChevronDown, Phone, CheckCircle2, Download, ArrowRight, Award, Users, Code, Briefcase, CheckCircle } from 'lucide-react';
import {
  GraduationCap
} from "lucide-react";
import { HashLink } from "react-router-hash-link";
// Types    
interface Course {
  id: number;
  title: string;
  duration?: string;
  technologies: string[];
  features?: string[];
}

interface Feature {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

// Hero Section Component

const HeroSection: React.FC = () => {
  return (
   <section
  id="home"
  className="relative overflow-hidden bg-[linear-gradient(135deg,#081F5C_0%,#0B2E7A_45%,#1546B0_100%)] min-h-[70vh] flex items-center pt-24 pb-16 px-6"
>
      {/* Background Glow */}
      <div className="absolute -top-32 -left-24 w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[160px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] [background-size:35px_35px]" />

      <div className="relative z-10 container mx-auto max-w-6xl text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-300/30 bg-white/10 backdrop-blur-md text-blue-100 text-xs sm:text-sm font-medium mb-8">
          🚀 Industry-Oriented Computer Training Institute
        </div>

        {/* Heading */}
        <h1 className="font-extrabold leading-tight text-white">
          <span className="block text-3xl sm:text-3xl md:text-5xl lg:text-6xl">
            Build Your Future in
          </span>
        
        <span className="block mt-2 text-blue-300 text-3xl sm:text-3xl md:text-5xl lg:text-6xl">
            Information Technology
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-3xl mx-auto mt-6 text-base sm:text-lg lg:text-xl text-blue-100 leading-relaxed">
          Learn industry-demand technologies through hands-on practical
          training, live projects, and expert mentorship. Our diploma,
          programming, and software development courses prepare students for
          successful careers in the IT industry.
        </p>

        {/* CTA */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-5">

         <a
  href="https://forms.gle/NXECFRWc82yKZUoVA"
  target="_blank"
  rel="noopener noreferrer"
  className="group w-full sm:w-auto px-8 py-3 rounded-xl bg-white text-[#081F5C] font-semibold text-lg shadow-2xl hover:bg-blue-50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
>
  Enroll Now
  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
</a>

         <HashLink
  smooth
  to="/courses#courses"
  className="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-white text-white font-semibold text-lg hover:bg-white hover:text-[#081F5C] transition-all duration-300 flex justify-center"
>
  Explore Courses
</HashLink>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-white">
              8+
            </h3>
            <p className="text-blue-200 mt-2 text-sm sm:text-base">
              Professional Courses
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-white">
              100%
            </h3>
            <p className="text-blue-200 mt-2 text-sm sm:text-base">
              Practical Training
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-white">
              Live
            </h3>
            <p className="text-blue-200 mt-2 text-sm sm:text-base">
              Client Projects
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-white">
              Career
            </h3>
            <p className="text-blue-200 mt-2 text-sm sm:text-base">
              Placement Guidance
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};



// Course Card Component
const CourseCard: React.FC<{ course: Course; index: number }> = ({ course, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative bg-gradient-to-br from-white to-blue-50 rounded-2xl overflow-hidden backdrop-blur-xl bg-opacity-80 border border-white border-opacity-40 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
        index % 2 === 0 ? 'animate-fade-in' : 'animate-fade-in animation-delay-100'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>

      <div className="relative p-6 sm:p-8 flex flex-col h-full">
        {/* Course Title */}
        <h3 className="text-2xl sm:text-xl md:text-2xl font-bold text-gray-900 mb-6 group-hover:text-[#1546B0] transition-colors duration-300">
          {course.title}
        </h3>

        {/* Duration */}
        {course.duration && (
          <div className="mb-6 pb-6 border-b border-gray-200">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Duration</p>
            <p className="text-gray-700 font-medium">{course.duration}</p>
          </div>
        )}

        {/* Technologies */}
        <div className="mb-6 flex-grow">
          <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Technologies</p>
          <div className="flex flex-wrap gap-2">
            {course.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-[#EAF2FF] text-[#081F5C] text-sm font-medium rounded-full hover:bg-blue-200 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Features
        {course.features && course.features.length > 0 && (
          <div className="mb-8 pb-8 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Features</p>
            <ul className="space-y-2">
              {course.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )} */}

        {/* Learn More Button */}
   <a
  href="https://forms.gle/NXECFRWc82yKZUoVA"
  target="_blank"
  rel="noopener noreferrer"
  className={`mt-auto w-full py-3 px-6 rounded-xl bg-[#081F5C] hover:bg-[#0B2E7A] text-white font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-xl ${
    isHovered ? "scale-105" : ""
  }`}
>
  Enroll Now
  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
</a>
      </div>
    </div>
  );
};

// Courses Section Component
const CoursesSection: React.FC = () => {
  const courses: Course[] = [
    {
      id: 1,
      title: "DCA - Diploma in Computer Applications",
      duration: "3 Months",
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
      id: 2,
      title: "DCT - Diploma in Computer Technology",
      duration: "6 Months",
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
      id: 3,
      title: "HDCA - Honours Diploma in Computer Applications",
      duration: "12 Months",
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
      id: 4,
      title: "MPT - Master in Python Technology",
      duration: "6 Months",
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
      id: 5,
      title: "Java Full Stack Development",
      duration: "6 Months",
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
      id: 6,
      title: "PGDCA - Post Graduate Diploma in Computer Applications",
      duration: "12 Months",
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
      id: 7,
      title: "Tally Prime",
      duration: "2 Months",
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
      id: 8,
      title: "ITF - Information Technology Fundamentals",
      duration: "2 Months",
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

  return (
    <section
  id="courses"
  className="py-20 bg-gradient-to-b from-white to-slate-50"
>
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-[#081F5C] font-semibold text-sm mb-4">
            Professional Training Programs
          </span>

          <h2 className=" md:text-5xl font-bold text-[#081F5C]">
            Our Professional Computer Courses
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto text-lg">
            Gain practical knowledge through industry-oriented training,
            hands-on lab sessions, and expert guidance. Our programs are
            designed to help students build successful careers in today's IT
            industry.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}

        </div>

      </div>
    </section>
  );
};

    // Why Learn With Us Section
    const WhyLearnWithUsSection: React.FC = () => {
    const features: Feature[] = [
        {
        id: 1,
        icon: <Users className="w-8 h-8" />,
        title: 'Experienced Trainers',
        description: 'Learn from industry experts with years of hands-on experience',
        },
        {
        id: 2,
        icon: <Code className="w-8 h-8" />,
        title: 'Hands-on Projects',
        description: 'Build real-world applications while learning',
        },
        {
        id: 3,
        icon: <Briefcase className="w-8 h-8" />,
        title: 'Real Client Projects',
        description: 'Work on actual projects with real clients',
        },
        {
        id: 4,
        icon: <Award className="w-8 h-8" />,
        title: 'Interview Preparation',
        description: 'Comprehensive guidance for cracking interviews',
        },
        {
        id: 5,
        icon: <GraduationCap className="w-8 h-8" />,
        title: 'Internship Opportunities',
        description: 'Secure internship placements with top companies',
        },
        {
        id: 6,
        icon: <CheckCircle className="w-8 h-8" />,
        title: 'Certification',
        description: 'Industry-recognized certificates upon completion',
        },
    ];

    return (
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-3xl sm: md:text-5xl font-bold text-gray-900 mb-4">
                Why Learn With Us
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                We provide everything you need for a successful tech career
            </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
                <div
                key={feature.id}
                className={`group p-8 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 hover:border-blue-400 transition-all duration-300 transform hover:-translate-y-1 animate-fade-in ${
                    index * 100
                }ms`}
                style={{
                    animationDelay: `${index * 100}ms`,
                }}
                >
                <div className="text-blue-600 mb-4 group-hover:text-blue-700 transition-colors duration-300 transform group-hover:scale-110">
                    {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#1546B0] transition-colors duration-300">
                    {feature.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                    {feature.description}
                </p>
                </div>
            ))}
            </div>
        </div>
        </section>
    );
    };

// Student Success Banner
const SuccessBanner: React.FC = () => {
  const stats = [
    {
      number: "8+",
      label: "Professional Courses",
    },
    {
      number: "100%",
      label: "Practical Training",
    },
    {
      number: "Live",
      label: "Project Experience",
    },
    {
      number: "Career",
      label: "Guidance & Support",
    },
  ];

  return (
    <section className="py-14 bg-gradient-to-r from-[#081F5C] via-[#0B2E7A] to-[#1546B0]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-10">

          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-xs font-semibold tracking-wider uppercase mb-4">
            Our Training Advantages
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Build Your Future With Confidence
          </h2>

          <p className="max-w-2xl mx-auto text-blue-100 text-sm md:text-base leading-7">
            Industry-focused training with practical sessions, live projects,
            and expert mentorship to prepare you for successful IT careers.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

          {stats.map((stat, index) => (
            <div
              key={index}
              className="group rounded-xl bg-white/10 backdrop-blur-lg border border-white/10 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:border-blue-300/30 hover:shadow-2xl"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-blue-200 transition-colors">
                {stat.number}
              </h3>

              <div className="w-10 h-[2px] bg-blue-300 mx-auto my-3 rounded-full"></div>

              <p className="text-blue-100 text-sm leading-5">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

// FAQ Accordion Component
const FAQAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "How long are the courses?",
      answer:
        "Our courses range from 2 to 12 months depending on the program. Flexible schedules are available for students and working professionals.",
    },
    {
      id: 2,
      question: "Will I receive a certificate after completion?",
      answer:
        "Yes. Every student receives a course completion certificate after successfully completing the training program.",
    },
    {
      id: 3,
      question: "Do you provide placement assistance?",
      answer:
        "Yes. We provide interview preparation, resume building, career guidance, and placement support to help students become job-ready.",
    },
    {
      id: 4,
      question: "Can beginners join these courses?",
      answer:
        "Absolutely. Our programs start from the fundamentals, making them suitable for beginners as well as learners looking to upgrade their skills.",
    },
    {
      id: 5,
      question: "Do you provide practical training?",
      answer:
        "Yes. Every course includes practical lab sessions, assignments, and real-world projects to ensure hands-on learning.",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-10">

          <span className="inline-flex px-4 py-1.5 rounded-full bg-blue-100 text-[#081F5C] text-xs font-semibold uppercase tracking-wider mb-4">
            FAQ
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#081F5C]">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our training programs and admission process.
          </p>

        </div>

        {/* Accordion */}

        <div className="space-y-4">

          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg"
            >

              <button
                onClick={() =>
                  setOpenId(openId === faq.id ? null : faq.id)
                }
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >

                <span className="font-semibold text-[#081F5C] text-base md:text-lg">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`w-5 h-5 text-[#1546B0] transition-transform duration-300 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                />

              </button>

              <div
                className={`grid transition-all duration-300 ${
                  openId === faq.id
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-5 text-gray-600 leading-7 border-t border-slate-100">
                    <div className="pt-4">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

// CTA Section

const CTASection: React.FC = () => {
  return (
    <section className="py-14 px-6 bg-gradient-to-br from-[#081F5C] via-[#0B2E7A] to-[#1546B0] relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-cyan-400/10 rounded-full blur-[120px]" />

      <div className="relative max-w-5xl mx-auto">

        <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 shadow-2xl px-8 py-10 md:px-12 md:py-12 text-center">

          {/* Badge */}

          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-xs uppercase tracking-wider font-semibold mb-5">
            Admissions Open • 2026
          </span>

          {/* Heading */}

          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Start Your Career in
            <span className="block text-blue-300 mt-1">
              Information Technology
            </span>
          </h2>

          {/* Description */}

          <p className="max-w-2xl mx-auto mt-5 text-blue-100 text-base leading-7">
            Learn from industry experts, work on live projects, and gain
            practical skills to become job-ready with our professional IT
            training programs.
          </p>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

           <a
  href="https://forms.gle/NXECFRWc82yKZUoVA"
  target="_blank"
  rel="noopener noreferrer"
  className="group w-full sm:w-auto px-8 py-3 rounded-xl bg-white text-[#081F5C] font-semibold text-lg shadow-2xl hover:bg-blue-50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
>
  Enroll Now
  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
</a>

           <a
  href="tel:+918939650715"
  className="px-7 py-3 rounded-xl border border-white text-white font-semibold hover:bg-white hover:text-[#081F5C] transition-all duration-300 flex items-center justify-center gap-2"
>
  <Phone className="w-5 h-5" />
  Contact Us
</a>

          </div>

          {/* Highlights */}

          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-blue-100">

            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              Practical Training
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              Live Projects
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              Career Guidance
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              Certificate
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};  

// Main Courses Page Component
const CoursesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <CoursesSection />
      <WhyLearnWithUsSection />
      <SuccessBanner />
      <FAQAccordion />
      <CTASection />
    </div>
  );
};

export default CoursesPage;
