import { Link } from "react-router-dom";
import serviceTax from "@/assets/service-tax.jpg";
import serviceCompany from "@/assets/service-company.jpg";

const services = [
  {
    title: "Tax Compliance & Advisory",
    desc: "We assist clients with accurate tax calculations, submissions, and compliance with statutory requirements. Stay on top of your ZIMRA obligations with our expert guidance.",
    img: serviceTax,
  },
  {
    title: "Company Registration & Secretarial Service",
    desc: "We help you start and manage your business legally and efficiently, handling all statutory requirements on your behalf including ZIMRA and NSSA registration.",
    img: serviceCompany,
  },
  {
    title: "Accounting & Bookkeeping",
    desc: "Our team maintains accurate financial records for your business, providing monthly reports so you always know where you stand financially.",
    img: null,
  },
  {
    title: "Audit & Assurance",
    desc: "We provide independent audit services to ensure your financial statements are accurate and compliant with regulations.",
    img: null,
  },
  {
    title: "Payroll Management",
    desc: "We handle your entire payroll process including NSSA, PAYE calculations, and salary disbursements efficiently and on time.",
    img: null,
  },
  {
    title: "Business Advisory",
    desc: "Strategic business guidance to help you make informed decisions, manage risk, and drive sustainable growth for your enterprise.",
    img: null,
  },
];

const Services = () => (
  <>
    {/* Header */}
    <section className="bg-nav text-nav-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold font-display">Our Services</h1>
        <p className="text-nav-foreground/70 mt-2 text-sm">Home / Services</p>
      </div>
    </section>

    {/* Intro */}
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <p className="text-muted-foreground text-sm">
          At Helen Tax Consultants, we provide reliable and compliant tax and accounting solutions tailored to individuals, SMEs, and growing businesses. Our goal is to help you stay compliant, reduce tax risks, and focus on growing your business with confidence.
        </p>
      </div>
    </section>

    {/* Services Grid */}
    <section className="pb-16 bg-background">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s) => (
          <div key={s.title} className="bg-card rounded-lg overflow-hidden shadow-sm border border-border hover:shadow-md transition-shadow">
            {s.img ? (
              <img src={s.img} alt={s.title} className="w-full h-48 object-cover" />
            ) : (
              <div className="w-full h-48 bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-4xl font-bold opacity-20">H</span>
              </div>
            )}
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-primary text-primary-foreground text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Our Help?</h2>
        <p className="text-primary-foreground/80 text-sm mb-6">
          Get in touch with us today for a free consultation.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-secondary text-secondary-foreground px-6 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Book an Appointment
        </Link>
      </div>
    </section>
  </>
);

export default Services;
