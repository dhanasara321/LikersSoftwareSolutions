import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Globe,
  ChevronRight,
} from "lucide-react";

import { HashLink } from "react-router-hash-link";
import logo from "@/assets/logo.png";

const quickLinks = [
  { name: "Home", path: "/#home" },
  { name: "About", path: "/#about" },
  { name: "Services", path: "/#services" },
  { name: "Courses", path: "/courses#home" },
  { name: "Contact", path: "/#contact" },
];

const services = [
  { name: "Static Website Development", path: "/#services" },
  { name: "Dynamic Website Development", path: "/#services" },
  { name: "Web Application Development", path: "/#services" },
  { name: "Digital Marketing", path: "/#services" },
  { name: "SEO Optimization", path: "/#services" },
  { name: "Software Training", path: "/courses#home" },
];
const socials = [
  {
    icon: Facebook,
    href: "https://www.facebook.com/profile.php?id=61590247296207",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/likers_2026/",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/liker-s-software-solutions-3b4496411/",
  },
  {
    icon: Twitter,
    href: "https://x.com/likers_2026",
  },
];

export const Footer = () => {
  return (
    <footer className="bg-[#081F5C] text-white">

      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">

          {/* Company */}

          <div>

            <div className="flex items-center gap-4 mb-6">

              <div className="w-14 h-14 rounded-xl overflow-hidden bg-white p-1">

                <img
                  src={logo}
                  alt="Liker's Software Solution"
                  className="w-full h-full object-contain"
                />

              </div>

              <div>

                <h2 className="text-2xl font-bold">

                  Liker's

                </h2>

                <p className="text-xs uppercase tracking-widest text-blue-200">

                  Software Solution

                </p>

              </div>

            </div>

            <p className="text-white/70 text-sm leading-7 mb-6 max-w-[260px]">

              Empowering businesses and students through innovative software
              development, digital marketing, web applications, and
              industry-oriented computer training.

            </p>

            {/* Social Icons */}

            <div className="flex gap-4">

              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl border border-white/20 bg-white/10 hover:bg-white hover:text-[#081F5C] transition-all duration-300 flex items-center justify-center"
                >
                  <social.icon size={18} />
                </a>
              ))}

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-6">

              Quick Links

            </h3>

            <ul className="space-y-3">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <HashLink
  smooth
  to={link.path}
  className="flex items-center gap-2 text-white/70 hover:text-white transition duration-300"
>

                    <ChevronRight size={16} />

                    {link.name}

                  </HashLink>

                </li>

              ))}

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-semibold mb-6">

              Our Services

            </h3>

        <ul className="space-y-3">
  {services.map((service) => (
    <li key={service.name}>
      <HashLink
  smooth
  to={service.path}
        className="flex items-center gap-2 text-white/70 hover:text-white transition"
      >
        <ChevronRight size={15} />
        {service.name}
      </HashLink>
    </li>
  ))}
</ul>

          </div>

{/* Contact */}

<div>

  <h3 className="text-xl font-semibold mb-6">
    Contact Us
  </h3>

  <div className="space-y-4">

    {/* Location */}
    <a
      href="https://maps.google.com/?q=Chennai,Tamil+Nadu,India"
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-3 text-white/70 hover:text-white transition"
    >
      <MapPin className="text-blue-300 mt-1" size={20} />
      <span>Chennai, Tamil Nadu, India</span>
    </a>

    {/* Phone */}
    <a
      href="tel:+918939650715"
      className="flex gap-3 text-white/70 hover:text-white transition"
    >
      <Phone className="text-blue-300 mt-1" size={20} />
      <span>+91 8939650715</span>
    </a>   
     <a
      href="tel:++918248269823"
      className="flex gap-3 text-white/70 hover:text-white transition"
    >
      <Phone className="text-blue-300 mt-1" size={20} />
      <span>+91 8248269823</span>
    </a>

    {/* Email */}
    <a
      href="mailto:likerssoftwaresolutions@gmail.com"
      className="flex gap-3 text-white/70 hover:text-white transition break-all"
    >
      <Mail className="text-blue-300 mt-1" size={20} />
      <span>likerssoftwaresolutions@gmail.com</span>
    </a>

    {/* Website */}
    <a
      href="https://www.likerssoftwaresolutions.com"
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-3 text-white/70 hover:text-white transition"
    >
      <Globe className="text-blue-300 mt-1" size={20} />
      <span>www.likerssoftwaresolutions.com</span>
    </a>

  </div>

</div>
</div> {/* End Grid */}

</div> {/* End Main Footer Container */}

{/* Bottom Footer */}
{/* <div className="border-t border-white/10"></div> */}

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-4">

          <p className="text-sm text-white/60 text-center lg:text-left">

            © {new Date().getFullYear()} Liker's Software Solution.
            All Rights Reserved.

          </p>

          <p className="text-sm text-white/60 text-center">

            Designed & Developed by{" "}

            <span className="text-blue-300 font-semibold">

              Liker's Software Solution

            </span>

          </p>

          <div className="flex gap-6 text-sm">

           <HashLink smooth to="/privacy"
              className="text-white/60 hover:text-white transition"
            >
              Privacy Policy
            </HashLink>

          <HashLink smooth to="/terms"
              className="text-white/60 hover:text-white transition"
            >
              Terms
            </HashLink>

            <HashLink smooth to="/courses#home"
              className="text-white/60 hover:text-white transition"
            >
              Courses
            </HashLink>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;