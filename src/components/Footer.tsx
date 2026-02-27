import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { company } from "@/data/company";
import { products } from "@/data/products";

const quickLinks = [
  { label: "Products", href: "#products" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const heroProducts = products.filter((p) => p.isHero);

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Top section — logo + tagline */}
        <div className="mb-12 lg:mb-16">
          <Link href="/" className="inline-block">
            <span className="text-2xl font-black tracking-tight">
              <span className="text-white">INSTA</span>
              <span className="text-accent">PHOS</span>
            </span>
          </Link>
          <p className="mt-3 text-muted max-w-sm">
            Revolutionary Metal Pretreatment Solutions
          </p>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-md"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">
              Products
            </h3>
            <ul className="space-y-3">
              {heroProducts.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`#products`}
                    className="text-sm text-muted hover:text-white transition"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#products"
                  className="text-sm text-accent hover:text-accent-light transition font-medium"
                >
                  View All Products
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-muted mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-dark">
                  {company.address.full}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-muted flex-shrink-0" />
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className="text-sm text-muted hover:text-white transition"
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-muted flex-shrink-0" />
                <a
                  href={`tel:+91${company.mobile}`}
                  className="text-sm text-muted hover:text-white transition"
                >
                  +91 {company.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-muted flex-shrink-0" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-sm text-muted hover:text-white transition"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-dark">
              Follow us for the latest updates on metal pretreatment technology.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-dark">
            Manufactured by{" "}
            <span className="text-muted">{company.manufacturer}</span>
          </p>
          <p className="text-sm text-muted-dark">
            &copy; 2026 {company.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
