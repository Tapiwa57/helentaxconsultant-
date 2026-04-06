import { Link } from "react-router-dom";
import about1 from "@/assets/Rectangle 17.png";
import about2 from "@/assets/hero-image.jpg";

const values = [
  { title: "Integrity", desc: "We operate with honesty and transparency in everything we do." },
  { title: "Excellence", desc: "We strive to deliver the highest quality of service to our clients." },
  { title: "Client-Centric", desc: "Your success is our priority. We tailor solutions to your needs." },
  { title: "Compliance", desc: "We ensure you stay on the right side of ZIMRA and NSSA regulations." },
];

const About = () => (
  <>
    {/* Header */}
    <section className="bg-nav text-nav-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold font-display">About Us</h1>
        <p className="text-nav-foreground/70 mt-2 text-sm">Home / About Us</p>
      </div>
    </section>

    {/* Main */}
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex gap-4">
          <img src={about1} alt="Team" className="w-1/2 rounded-lg object-cover shadow-lg" />
          <img src={about2} alt="Consultation" className="w-1/2 rounded-lg object-cover shadow-lg" />
        </div>
        <div>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Who We Are</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-4">Helen's Tax Consultants</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Helen Tax Consultant provides reliable tax and business services in Zimbabwe. We help our clients stay ZIMRA & NSSA compliant, organized, and financially confident through accurate, ethical, and timely tax solutions.
          </p>
          <p className="text-muted-foreground text-sm mb-6">
            We also support with audit, assessment and statutory requirements. Our team focuses on clear guidance, honest advice and personalized support — so you can focus on growing your business while we handle the numbers.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Talk to an Advisor
          </Link>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-10">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.title} className="bg-card p-6 rounded-lg shadow-sm text-center">
              <h3 className="font-bold text-primary mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-primary text-primary-foreground text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Get Your Business Compliant?</h2>
        <p className="text-primary-foreground/80 text-sm mb-6 max-w-lg mx-auto">
          Let us handle your tax, accounting and registration needs so you can focus on growth.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-secondary text-secondary-foreground px-6 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Get Started Today
        </Link>
      </div>
    </section>
  </>
);

export default About;
