import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => (
  <>
    {/* Header */}
    <section className="bg-nav text-nav-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold font-display">Contact Us</h1>
        <p className="text-nav-foreground/70 mt-2 text-sm">Home / Contact</p>
      </div>
    </section>

    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
          <p className="text-muted-foreground text-sm mb-8">
            Have a question or need assistance? Fill in the form and our team will get back to you within 24 hours.
          </p>
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Email</h4>
                <p className="text-muted-foreground text-sm">callcentre@helenconsultant.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Phone</h4>
                <p className="text-muted-foreground text-sm">+263 772 000 000</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Location</h4>
                <p className="text-muted-foreground text-sm">Harare, Zimbabwe</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="bg-card p-8 rounded-lg shadow-sm border border-border space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-sm font-medium block mb-1.5">Full Name</label>
            <input className="w-full border border-input rounded px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Your name" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">Email</label>
            <input type="email" className="w-full border border-input rounded px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">Phone</label>
            <input type="tel" className="w-full border border-input rounded px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="+263 ..." />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">Message</label>
            <textarea rows={4} className="w-full border border-input rounded px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="How can we help?" />
          </div>
          <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded font-semibold text-sm hover:bg-primary/90 transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </section>
  </>
);

export default Contact;
