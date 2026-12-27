import { promosActive } from "@/lib/promos";
import { FormEvent, useEffect, useRef } from "react";
import { Mail, Phone, MapPin, Send, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import SectionHeader from "@/components/SectionHeader";
import { supabase } from "@/integrations/supabase/client";
import { copyLeadToHub } from "@/lib/hubCopy";
import { BUILD_NOTE_KEY } from "@/components/InstallBuilder";

// Save every inquiry as a lead in the admin (Leads & Email pipeline) in
// addition to the FormSubmit email. Never block the form on this — the
// submission continues to FormSubmit either way.
const saveLeadToAdmin = (form: HTMLFormElement) => {
  const data = new FormData(form);
  const first = String(data.get("first_name") ?? "").trim();
  const last = String(data.get("last_name") ?? "").trim();
  const promo = String(data.get("promo_code") ?? "").trim().toUpperCase();
  const field = (name: string) => String(data.get(name) ?? "").trim();
  copyLeadToHub({
    name: `${first} ${last}`.trim() || "Website inquiry",
    email: field("email"),
    phone: field("phone"),
    details: [
      field("event_type") && `Event: ${field("event_type")}`,
      field("event_date") && `Date: ${field("event_date")}`,
      promo && `Promo code: ${promo}`,
      field("message"),
    ],
  });
  const insertPromise = supabase.from("leads").insert({
    name: `${first} ${last}`.trim() || "Website inquiry",
    email: String(data.get("email") ?? "").trim(),
    phone: String(data.get("phone") ?? "").trim() || null,
    service_interest: "booking-inquiry",
    message: String(data.get("message") ?? "").trim() || null,
    metadata: {
      source: "Contact form — beatmasterdj.ca",
      page: window.location.pathname,
      event_type: String(data.get("event_type") ?? ""),
      event_date: String(data.get("event_date") ?? ""),
      promo_code: promo || null,
      status: "New",
    },
  });
  return Promise.race([
    insertPromise.then(({ error }) => {
      if (error) console.error("Failed to save lead to admin:", error.message);
    }),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);
};

const handleInquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    await saveLeadToAdmin(form);
  } catch {
    // Lead capture must never block the inquiry email.
  }
  form.submit();
};

const inputClasses =
  "w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary transition-all";

// Links like /contact?for=install open the form with the right event type picked.
const PRESETS: Record<string, string> = {
  install: "AV - Permanent Install Walkthrough",
  residency: "AV - Nightly Residency",
  build: "AV - Custom Install Build",
};

const ContactSection = () => {
  const typeRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const preset = PRESETS[new URLSearchParams(window.location.search).get("for") ?? ""];
    if (preset && typeRef.current) typeRef.current.value = preset;
    if (preset === PRESETS["build"] && messageRef.current && !messageRef.current.value) {
      try {
        messageRef.current.value = sessionStorage.getItem(BUILD_NOTE_KEY) ?? "";
        messageRef.current.rows = 14;
      } catch {
        // Storage can be blocked; the visitor can still type their build.
      }
    }
  }, []);
  const ref = useRevealOnScroll<HTMLElement>();
  return (
    <section ref={ref} id="contact" className="py-20 md:py-28 relative overflow-hidden bg-card/40 border-y border-border bass-drop">
      <div className="container mx-auto px-4 relative z-10">
        <SectionHeader
          eyebrow="Get in touch"
          title="Lock in your date"
          sub="Tell us about your event and get a personalized quote within 24 hours. Dates book fast — especially wedding season."
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-2">
            <CardContent className="p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Send a Message</h3>
              <form action="https://formsubmit.co/hersky.ott@gmail.com" method="POST" className="space-y-6" onSubmit={handleInquirySubmit}>
                <input type="hidden" name="_subject" value="New DJ Booking Inquiry!" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_autoresponse" value="Thanks for reaching out to Beatmaster DJ! I got your inquiry and will get back to you within 24 hours. — Jake" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      name="first_name"
                      className={inputClasses}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      name="last_name"
                      className={inputClasses}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    className={inputClasses}
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className={inputClasses}
                      placeholder="(613) 555-0100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Event Date</label>
                    <input
                      type="date"
                      name="event_date"
                      className={inputClasses}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Event Type</label>
                  <select
                    ref={typeRef}
                    name="event_type"
                    className={inputClasses}
                    required
                  >
                    <option value="">Select event type or package</option>
                    <optgroup label="Wedding">
                      <option value="Wedding - General Inquiry">Wedding — General Inquiry</option>
                      <option value="Wedding - Essential Package">Wedding — Essential ($2,034)</option>
                      <option value="Wedding - Classic Package">Wedding — Classic ($2,825)</option>
                      <option value="Wedding - Premium Package">Wedding — Premium ($3,955)</option>
                      <option value="Wedding - Ultimate Package">Wedding — Ultimate ($5,650)</option>
                    </optgroup>
                    <optgroup label="Corporate Event">
                      <option value="Corporate - General Inquiry">Corporate — General Inquiry</option>
                      <option value="Corporate - Starter Package">Corporate — Starter ($2,034)</option>
                      <option value="Corporate - Professional Package">Corporate — Professional ($3,164)</option>
                      <option value="Corporate - Executive Package">Corporate — Executive ($3,955)</option>
                      <option value="Corporate - Enterprise Package">Corporate — Enterprise ($5,650)</option>
                    </optgroup>
                    <optgroup label="School Event">
                      <option value="School - General Inquiry">School — General Inquiry</option>
                      <option value="School - Basic Package">School — Basic ($1,356)</option>
                      <option value="School - Standard Package">School — Standard ($1,808)</option>
                      <option value="School - Prom Package">School — Prom ($2,440.80)</option>
                      <option value="School - Homecoming Package">School — Homecoming ($3,390)</option>
                    </optgroup>
                    <optgroup label="Private Party">
                      <option value="Private - General Inquiry">Private Party — General Inquiry</option>
                      <option value="Private - Party Starter Package">Private — Party Starter ($1,695)</option>
                      <option value="Private - Celebration Package">Private — Celebration ($2,034)</option>
                      <option value="Private - VIP Party Package">Private — VIP Party ($2,825)</option>
                      <option value="Private - Extravaganza Package">Private — Extravaganza ($4,520)</option>
                    </optgroup>
                    <optgroup label="EDM Event">
                      <option value="EDM - General Inquiry">EDM — General Inquiry</option>
                      <option value="EDM - Club Night Package">EDM — Club Night ($1,695)</option>
                      <option value="EDM - Rave Ready Package">EDM — Rave Ready ($2,825)</option>
                      <option value="EDM - Festival Package">EDM — Festival ($4,520)</option>
                      <option value="EDM - Ultra Package">EDM — Ultra ($5,650)</option>
                    </optgroup>
                    <optgroup label="Karaoke">
                      <option value="Karaoke - General Inquiry">Karaoke — General Inquiry</option>
                    </optgroup>
                    <optgroup label="AV & Lighting">
                      <option value="AV Production - General Inquiry">AV & Lighting — General Inquiry</option>
                      <option value="AV - Glow Night">Per night — Glow Night ($349)</option>
                      <option value="AV - Club Lights">Per night — Club Lights ($649)</option>
                      <option value="AV - Lights and Sound">Per night — Lights and Sound ($995)</option>
                      <option value="AV - Full Takeover">Per night — Full Takeover ($1,495)</option>
                      <option value="AV - Nightly Residency">Per night — Weekly or monthly residency</option>
                      <option value="AV - Permanent Install Walkthrough">Permanent install — Free walkthrough</option>
                      <option value="AV - Custom Install Build">Permanent install — My custom build</option>
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Promo Code (optional)</label>
                  <input
                    type="text"
                    name="promo_code"
                    className={inputClasses}
                    placeholder={promosActive() ? "FIRST15 or RETURN20" : "Promo code"}
                  />
                  {promosActive() && <p className="text-xs text-muted-foreground mt-1">FIRST15 = 15% off your first booking · RETURN20 = 20% off a return booking. Off the package price, on deposits made by Dec 31, 2026.</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    ref={messageRef}
                    name="message"
                    rows={4}
                    className={`${inputClasses} resize-none`}
                    placeholder="Tell us about your event..."
                    required
                  />
                </div>
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  type="submit"
                  formAction="https://formsubmit.co/hersky.ott@gmail.com"
                  formMethod="POST"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Phone", value: "(613) 837-4488", href: "tel:+16138374488" },
                  { icon: Mail, label: "Email", value: "hersky.ott@gmail.com", href: "mailto:hersky.ott@gmail.com" },
                  { icon: MapPin, label: "Location", value: "Ottawa, Ontario, Canada", href: "https://maps.google.com/?q=Ottawa,Ontario,Canada" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors duration-300 group lift-hover"
                  >
                    <div className="w-12 h-12 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{item.label}</div>
                      <div className="font-medium text-foreground">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, href: "https://instagram.com/hersky.ott", label: "Instagram" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/50 transition-colors duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <Card className="p-6 border-primary/30">
              <div className="text-center">
                <h4 className="font-display text-lg font-bold text-foreground mb-2">Quick Response Guarantee</h4>
                <p className="text-muted-foreground text-sm">
                  We respond to all inquiries within 24 hours. Book your consultation today!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
