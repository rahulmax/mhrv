"use client";

import { useState } from "react";
import { MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: company.address.full,
  },
  {
    icon: Phone,
    label: "Phone",
    value: company.phone,
    href: `tel:${company.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: `https://wa.me/${company.whatsapp}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    const text = `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    window.open(
      `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const inputClasses =
    "w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-light placeholder:text-light/40 focus-visible:border-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green transition";

  return (
    <SectionWrapper dark id="contact">
      <SectionHeading
        label="Get In Touch"
        title="Ready to Transform Your Coating Process?"
        dark
      />
      <div className="grid lg:grid-cols-2 gap-8 mt-12">
        {/* Contact cards */}
        <div className="space-y-4">
          {contactItems.map((item, i) => (
            <AnimateOnScroll key={item.label} delay={i * 0.1}>
              <Card hover dark className="border-l-4 border-l-accent">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-green" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("https") ? "_blank" : undefined
                        }
                        rel={
                          item.href.startsWith("https")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="font-medium text-light hover:text-accent transition"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="font-medium text-light">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Map */}
        <AnimateOnScroll delay={0.2}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.5!2d75.489!3d11.748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDQ0JzUyLjgiTiA3NcKwMjknMjAuNCJF!5e0!3m2!1sen!2sin!4v1"
            className="rounded-lg border border-dark-border w-full h-full min-h-[300px] sm:min-h-[400px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="MHRV Enterprises location on Google Maps"
          />
        </AnimateOnScroll>
      </div>

      {/* Contact form */}
      <div className="max-w-2xl mx-auto mt-16">
        <AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="sr-only">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="sr-only">Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClasses}
              />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="contact-message" className="sr-only">Your Message</label>
            <textarea
              id="contact-message"
              placeholder="Your Message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={inputClasses}
            />
          </div>
          <div className="mt-4">
            <Button onClick={handleSubmit}>Send Enquiry</Button>
          </div>
        </AnimateOnScroll>
      </div>
    </SectionWrapper>
  );
}
