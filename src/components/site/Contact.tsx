import { Mail, MapPin, Phone, Globe, Send, ArrowUpRight } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const contacts = [
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, Tamil Nadu, India",
    link: "https://maps.google.com/?q=Chennai,Tamil+Nadu,India",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8939650715",
    link: "tel:+918939650715",
  },
  {
    icon: Mail,
    label: "Email",
    value: "likerssoftwaresolutions@gmail.com",
    link: "mailto:likerssoftwaresolutions@gmail.com",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.likerssoftwaresolutions.com",
    link: "https://www.likerssoftwaresolutions.com",
  },
];

export const Contact = () => {
  const [state, handleSubmit] = useForm("mykvpadb");

  /* =========================================================
     SUCCESS STATE
  ========================================================== */

  if (state.succeeded) {
    return (
      <section
        id="contact"
        className="bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="container mx-auto">
          <div
            className="
              mx-auto
              max-w-lg
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-7
              text-center
              shadow-[0_10px_35px_rgba(8,31,92,0.08)]
              sm:p-9
            "
          >
            <div
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                bg-green-50
                text-green-600
              "
            >
              ✓
            </div>

            <h2 className="mt-4 text-2xl font-bold text-[#081F5C]">
              Message Sent Successfully!
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Thanks for contacting us. We&apos;ll get back to you soon.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-white
        px-4
        py-10
        sm:px-6
        sm:py-12
        lg:px-8
        lg:py-14
      "
    >
      {/* =====================================================
          SUBTLE BACKGROUND
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -right-32
          top-20
          h-72
          w-72
          rounded-full
          bg-blue-50
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -left-32
          bottom-0
          h-64
          w-64
          rounded-full
          bg-slate-50
          blur-3xl
        "
      />

      <div className="container relative z-10 mx-auto">

        {/* ===================================================
            HEADER
        ==================================================== */}

        <div
          className="
            mx-auto
            mb-8
            max-w-2xl
            text-center
            sm:mb-10
          "
        >
          <span
            className="
              inline-flex
              rounded-full
              border
              border-blue-100
              bg-blue-50
              px-3
              py-1
              text-[10px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-[#1546B0]
              sm:text-[11px]
            "
          >
            Contact Us
          </span>

          <h2
            className="
              mt-3
              font-display
              text-2xl
              font-extrabold
              leading-tight
              tracking-tight
              text-[#081F5C]
              sm:text-3xl
              md:text-4xl
              lg:text-[42px]
            "
          >
            Let&apos;s build
            <span className="text-[#1546B0]"> something great</span>
          </h2>

          <p
            className="
              mx-auto
              mt-2
              max-w-xl
              text-xs
              leading-5
              text-slate-500
              sm:text-sm
              sm:leading-6
            "
          >
            Tell us about your project and let&apos;s discuss how we can
            turn your idea into a powerful digital solution.
          </p>
        </div>

        {/* ===================================================
            MAIN CONTACT AREA
        ==================================================== */}

        <div
          className="
            grid
            gap-5
            lg:grid-cols-[0.8fr_1.4fr]
            lg:gap-6
          "
        >

          {/* =================================================
              CONTACT INFORMATION
          ================================================== */}

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
              shadow-[0_8px_30px_rgba(8,31,92,0.06)]
              sm:p-6
            "
          >
            <div className="mb-5">
              <h3
                className="
                  font-display
                  text-lg
                  font-bold
                  text-[#081F5C]
                  sm:text-xl
                "
              >
                Let&apos;s talk
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Have a project in mind? Reach out to our team.
              </p>
            </div>

            <div className="space-y-2.5">
              {contacts.map((contact, index) => {
                const Icon = contact.icon;

                return (
                  <a
                    key={contact.label}
                    href={contact.link}
                    target={
                      contact.label === "Website" ||
                      contact.label === "Location"
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="
                      group
                      flex
                      items-center
                      gap-3
                      rounded-xl
                      border
                      border-slate-100
                      bg-slate-50/50
                      p-3
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:border-blue-100
                      hover:bg-blue-50/50
                      hover:shadow-sm
                    "
                    style={{
                      animation: "contactItemIn 0.5s ease-out both",
                      animationDelay: `${index * 80}ms`,
                    }}
                  >
                    {/* Icon */}

                    <div
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-[#EAF2FF]
                        text-[#1546B0]
                        transition-all
                        duration-300
                        group-hover:bg-[#1546B0]
                        group-hover:text-white
                        group-hover:scale-105
                      "
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>

                    {/* Text */}

                    <div className="min-w-0 flex-1">
                      <div
                        className="
                          text-[9px]
                          font-bold
                          uppercase
                          tracking-[0.14em]
                          text-slate-400
                        "
                      >
                        {contact.label}
                      </div>

                      <div
                        className="
                          mt-0.5
                          break-words
                          text-xs
                          font-semibold
                          leading-5
                          text-[#081F5C]
                          transition-colors
                          group-hover:text-[#1546B0]
                        "
                      >
                        {contact.value}
                      </div>
                    </div>

                    <ArrowUpRight
                      className="
                        h-4
                        w-4
                        shrink-0
                        text-slate-300
                        transition-all
                        duration-300
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                        group-hover:text-[#1546B0]
                      "
                    />
                  </a>
                );
              })}
            </div>

            {/* Small trust card */}

            <div
              className="
                mt-4
                rounded-xl
                bg-[#081F5C]
                p-4
                text-white
              "
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                Why contact us?
              </div>

              <p className="mt-1.5 text-xs leading-5 text-blue-100">
                Get professional guidance, transparent communication and
                practical solutions for your digital requirements.
              </p>
            </div>
          </div>

          {/* =================================================
              CONTACT FORM
          ================================================== */}

          <form
            onSubmit={handleSubmit}
            method="POST"
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
              shadow-[0_8px_30px_rgba(8,31,92,0.06)]
              sm:p-6
              lg:p-7
            "
          >
            {/* Form Header */}

            <div className="mb-5">
              <h3
                className="
                  font-display
                  text-lg
                  font-bold
                  text-[#081F5C]
                  sm:text-xl
                "
              >
                Start your project
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Share a few details and our team will contact you.
              </p>
            </div>

            {/* Name + Email */}

            <div className="grid gap-4 md:grid-cols-2">

              {/* Name */}

              <div className="space-y-1.5">
                <Label
                  htmlFor="name"
                  className="text-xs font-semibold text-[#081F5C]"
                >
                  Name
                </Label>

                <Input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your full name"
                  className="
                    h-10
                    rounded-lg
                    border-slate-200
                    bg-slate-50/40
                    text-sm
                    focus:border-[#1546B0]
                    focus:ring-[#1546B0]/20
                  "
                />
              </div>

              {/* Email */}

              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-xs font-semibold text-[#081F5C]"
                >
                  Email
                </Label>

                <Input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="example@gmail.com"
                  className="
                    h-10
                    rounded-lg
                    border-slate-200
                    bg-slate-50/40
                    text-sm
                    focus:border-[#1546B0]
                    focus:ring-[#1546B0]/20
                  "
                />

                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                  className="text-xs text-red-500"
                />
              </div>
            </div>

            {/* Phone */}

            <div className="mt-4 space-y-1.5">
              <Label
                htmlFor="phone"
                className="text-xs font-semibold text-[#081F5C]"
              >
                Mobile Number
              </Label>

              <Input
                id="phone"
                type="tel"
                name="phone"
                required
                placeholder="+91 8939650715"
                className="
                  h-10
                  rounded-lg
                  border-slate-200
                  bg-slate-50/40
                  text-sm
                  focus:border-[#1546B0]
                  focus:ring-[#1546B0]/20
                "
              />
            </div>

            {/* Service */}

            <div className="mt-4 space-y-1.5">
              <Label
                htmlFor="service"
                className="text-xs font-semibold text-[#081F5C]"
              >
                Service Required
              </Label>

              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className="
                  h-10
                  w-full
                  rounded-lg
                  border
                  border-slate-200
                  bg-slate-50/40
                  px-3
                  text-sm
                  text-[#081F5C]
                  outline-none
                  transition-all
                  focus:border-[#1546B0]
                  focus:ring-2
                  focus:ring-[#1546B0]/20
                "
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option>Static Website Development</option>
                <option>Dynamic Website Development</option>
                <option>Web Application Development</option>
                <option>E-Commerce Website</option>
                <option>SEO Services</option>
                <option>Digital Marketing</option>
                <option>Software Training</option>
                <option>Website Maintenance</option>
                <option>Other</option>
              </select>
            </div>

            {/* Message */}

            <div className="mt-4 space-y-1.5">
              <Label
                htmlFor="message"
                className="text-xs font-semibold text-[#081F5C]"
              >
                Message
              </Label>

              <Textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell us about your project..."
                className="
                  resize-none
                  rounded-lg
                  border-slate-200
                  bg-slate-50/40
                  text-sm
                  focus:border-[#1546B0]
                  focus:ring-[#1546B0]/20
                "
              />

              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-xs text-red-500"
              />
            </div>

            {/* Submit */}

            <div className="mt-5">
              <Button
                type="submit"
                disabled={state.submitting}
                className="
                  group
                  h-10
                  w-full
                  rounded-lg
                  bg-[#081F5C]
                  px-5
                  text-sm
                  font-semibold
                  text-white
                  shadow-md
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#1546B0]
                  hover:shadow-lg
                  sm:w-auto
                "
              >
                {state.submitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message

                    <Send
                      className="
                        ml-2
                        h-4
                        w-4
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    />
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* =====================================================
          ANIMATIONS
      ====================================================== */}

      <style>{`
        @keyframes contactItemIn {
          from {
            opacity: 0;
            transform: translateX(-12px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};