"use client";

import { useState } from "react";
import { MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import { company } from "@/data/company";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

// Note: metadata cannot be exported from "use client" components.
// If SEO metadata is needed, it should be in a parent layout or
// a generateMetadata in a separate server component wrapper.

const subjectOptions = [
  "Product Enquiry",
  "Technical Support",
  "Bulk Order",
  "Dealership Enquiry",
  "Other",
];

const inputClasses =
  "w-full border border-gray-200 rounded-lg px-4 py-3 text-[#111111] placeholder:text-gray-400 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition bg-white";

const labelClasses = "text-sm font-medium text-[#111111] mb-1.5 block";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "Product Enquiry",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Build a formatted WhatsApp message
    const lines = [
      `*New Enquiry from Website*`,
      ``,
      `*Name:* ${form.name}`,
      form.email ? `*Email:* ${form.email}` : "",
      `*Phone:* ${form.phone}`,
      form.company ? `*Company:* ${form.company}` : "",
      `*Subject:* ${form.subject}`,
      ``,
      `*Message:*`,
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.5!2d${company.mapCoords.lng}!3d${company.mapCoords.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDQ0JzUzLjMiTiA3NcKwMjknMjAuNCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`;

  return (
    <main id="main-content">
      {/* Dark hero banner */}
      <section className="bg-dark bg-grain pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-[1]">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            We&apos;d love to hear from you
          </p>
        </div>
      </section>

      {/* Contact content — light section */}
      <section className="bg-light py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Form */}
            <AnimateOnScroll>
              <div>
                <h2 className="text-2xl font-bold text-[#111111] mb-8">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className={labelClasses}>
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className={labelClasses}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className={labelClasses}>
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="+91 9876543210"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label htmlFor="company" className={labelClasses}>
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Your company name"
                      value={form.company}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className={labelClasses}>
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={inputClasses}
                    >
                      {subjectOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelClasses}>
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your requirements..."
                      value={form.message}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>

                  {/* Submit button */}
                  <div>
                    <Button type="submit">Send Message</Button>
                  </div>
                </form>
              </div>
            </AnimateOnScroll>

            {/* Right: Contact Info + Map */}
            <AnimateOnScroll delay={0.15}>
              <div>
                <h2 className="text-2xl font-bold text-[#111111] mb-8">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-dark">Address</p>
                      <p className="font-medium text-[#111111]">
                        {company.address.full}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Phone size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-dark">Phone</p>
                      <a
                        href={`tel:${company.phone.replace(/\s/g, "")}`}
                        className="font-medium text-[#111111] hover:text-accent transition"
                      >
                        {company.phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MessageCircle size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-dark">WhatsApp</p>
                      <a
                        href={`https://wa.me/${company.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#111111] hover:text-accent transition"
                      >
                        +91 {company.mobile}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mail size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-dark">Email</p>
                      <a
                        href={`mailto:${company.email}`}
                        className="font-medium text-[#111111] hover:text-accent transition"
                      >
                        {company.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Google Maps embed */}
                <div className="mt-8 rounded-lg border border-gray-200 overflow-hidden">
                  <iframe
                    src={mapSrc}
                    width="100%"
                    style={{ aspectRatio: "16/9", border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="MHRV Enterprises Location"
                  />
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </main>
  );
}
