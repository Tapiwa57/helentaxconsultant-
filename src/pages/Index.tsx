import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import about1 from "@/assets/Rectangle 17.png";
import about2 from "@/assets/Logo.png";
import serviceTax from "@/assets/pexels-leeloothefirst-8962519.jpg";
import serviceCompany from "@/assets/about-1.jpg";
import partnerEconnect from "@/assets/partner-econnect.jpg";
import partnerSteel from "@/assets/partner-steel.jpg";
import partnerAfrilver from "@/assets/partner-afrilver.jpg";
import partnerTrb from "@/assets/partner-trb.jpg";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction", highlight: true },
  { value: "10+", label: "Expert Team" },
  { value: "20+", label: "Companies", highlight: true },
];

const partners = [
  { src: partnerEconnect, alt: "eConnect Global Solutions" },
  { src: partnerSteel, alt: "Steel Structures Zimbabwe" },
  { src: partnerAfrilver, alt: "AfrilVer" },
  { src: partnerTrb, alt: "TRB Electronics" },
];

const Index = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[520px] md:min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Business consultation" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-lg">
            <span className="inline-block bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded mb-4">
              Welcome to Helen's Tax Consultant
            </span>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground leading-tight mb-4 font-display">
              Business Registration, Tax & Financial Solutions
            </h1>

            <p className="text-primary-foreground/90 font-semibold mb-2">
              Simplifying Business Compliance & Financial Security in Zimbabwe
            </p>

            <p className="text-primary-foreground/75 text-sm mb-6 max-w-md">
              We help individuals and businesses with company registration,
              ZIMRA & NSSA compliance, accounting services, and trusted
              insurance, investment, and loan solutions.
            </p>

            <Link
              to="/contact"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="flex gap-4">
              <img src={about1} alt="Team at work" className="w-1/2 rounded-lg object-cover shadow-lg" />
              <div className="w-1/2 flex flex-col gap-4">
                <img src={about2} alt="Consultation" className="rounded-lg object-cover shadow-lg flex-1" />
                <div className="text-center">
                  <span className="text-4xl font-extrabold text-foreground">25</span>
                  <p className="text-sm text-muted-foreground">years experience</p>
                </div>
              </div>
            </div>
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-4">
                Rebuild, Repair & Improve Your Business Regulations
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                <strong className="text-foreground">Helen Tax Consultant</strong> provides reliable tax and businesses in Zimbabwe. We help our clients stay ZIMRA & NSSA compliant organized and financially confidents through accurate, ethical, and timely tax solutions. Also support with audit, assessment and statutory requirement.
              </p>
              <p className="text-muted-foreground text-sm mb-6">
                Our team focuses on clear guidance, honest advice and personalized support – so you can focus on growing your business while we handle the numbers…
                <Link to="/about" className="text-primary font-medium ml-1 hover:underline">read more</Link>
              </p>
              <Link
                to="/contact"
                className="inline-block border-2 border-primary text-primary px-6 py-2.5 rounded text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

       {/* Services Preview */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            <div>
              <p className="text-muted-foreground text-sm mb-6">
                At Helen Tax Consultants, we provide reliable and compliant tax and accounting solutions tailored to individuals, SMEs, and growing businesses. Our goal is to help you stay compliant, reduce tax risks and focus on growing your business with confidence.
              </p>
              <Link
                to="/services"
                className="inline-block bg-foreground text-background px-5 py-2.5 rounded text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                View All
              </Link>
            </div>
            <div className="bg-card rounded-lg overflow-hidden shadow-sm">
              <div className="p-5">
                <h3 className="font-bold text-sm mb-2">Tax Compliance & Advisory</h3>
                <p className="text-muted-foreground text-xs mb-4">
                  We assist client with accurate tax calculations, submissions, and compliance with statutory requirements.
                </p>
              </div>
              <img src={serviceTax} alt="Tax compliance" className="w-full h-40 object-cover" />
            </div>
            <div className="bg-card rounded-lg overflow-hidden shadow-sm">
              <div className="p-5">
                <h3 className="font-bold text-sm mb-2">Company Registration & Secretarial Service</h3>
                <p className="text-muted-foreground text-xs mb-4">
                  We help you start and manage your business legally and efficiently, handling all statutory requirements on your behalf.
                </p>
              </div>
              <img src={serviceCompany} alt="Company registration" className="w-full h-40 object-cover" />
            </div>
          </div>
        </div>
      </section>
      {/* STATS */}
      <section className="bg-primary text-stats-foreground py-10">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <span className={`text-3xl md:text-4xl font-extrabold ${s.highlight ? "text-secondary" : ""}`}>
                {s.value}
              </span>
              <p className="text-xs mt-1 text-stats-foreground/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED PARTNERSHIP (ALIVE VERSION) */}
      <section className="py-20 md:py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">

          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Trusted Partnership
          </span>

          <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-4">
            Businesses That Trust Us
          </h2>

          <p className="mt-4 text-muted-foreground text-sm max-w-2xl mx-auto mb-14">
            We build long-term relationships with businesses across Zimbabwe.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-10 mb-12">
            {partners.map((p, i) => (
              <div
                key={p.alt}
                className="group relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-white
                           shadow-lg flex items-center justify-center
                           transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl animate-float"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <div className="absolute inset-0 rounded-full border-4 border-primary/20 group-hover:border-primary transition"></div>

                <img src={p.src} alt={p.alt} className="w-16 h-16 md:w-20 md:h-20 object-contain z-10" />

                <div className="absolute -bottom-10 opacity-0 group-hover:opacity-100
                                text-xs bg-foreground text-background px-3 py-1 rounded transition">
                  {p.alt}
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/contact"
            className="inline-block border-2 border-primary text-primary px-6 py-3 rounded font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Become a Partner
          </Link>

        </div>
      </section>
    </>
  );
};

export default Index;