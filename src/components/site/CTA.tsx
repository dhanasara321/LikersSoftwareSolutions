import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CTA = () => {
  return (
    <section className="py-12 lg:py-14 bg-background">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#081F5C] via-[#0B2E7A] to-[#1546B0] px-6 py-8 lg:px-10 lg:py-10 shadow-xl">

          {/* Background Glow */}
          <div className="absolute -top-20 -right-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">

            {/* Left */}
            <div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-blue-100 text-[11px] font-semibold uppercase tracking-wide mb-4">
                <Calendar className="h-3.5 w-3.5" />
                Free Business Consultation
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
                Ready to Grow Your
                <span className="block text-blue-300">
                  Business Online?
                </span>
              </h2>

              <p className="text-blue-100 text-sm lg:text-base leading-7 max-w-lg">
                Whether you need a professional website, custom web application,
                digital marketing, or software training, our team is ready to
                transform your ideas into successful digital solutions.
              </p>

            </div>

            {/* Right */}
            <div className="flex lg:justify-end">

              <Button
                asChild
                className="group h-12 px-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl text-sm font-semibold text-white shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
              >
                <a href="#contact">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </Button>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};