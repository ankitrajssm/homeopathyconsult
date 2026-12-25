import { Link } from "react-router-dom";
import {
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Calendar,
} from "lucide-react";
import { clinicInfo, getWhatsAppUrl } from "../data/clinicData";

function FacebookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const socialLinks = [
    {
      label: "Email",
      href: `mailto:${clinicInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "Facebook",
      href: clinicInfo.socials.facebook,
      icon: FacebookIcon,
      external: true,
    },
    {
      label: "Instagram",
      href: clinicInfo.socials.instagram,
      icon: InstagramIcon,
      external: true,
    },
    {
      label: "Phone",
      href: clinicInfo.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: "WhatsApp",
      href: getWhatsAppUrl(),
      icon: MessageCircle,
      external: true,
    },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-start">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-emerald text-white">
                <Leaf className="h-5 w-5 text-emerald-100" />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white">
                  {clinicInfo.name}
                </p>
                <p className="text-xs text-emerald-300">{clinicInfo.tagline}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Dedicated to gentle, classical, and individualized homeopathic care
              for patients and families of every generation.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-subheading text-sm font-semibold uppercase tracking-widest text-emerald-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/contact#location"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <MapPin className="h-4 w-4 text-clinic-gold" />
                  <span>Our Address</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/#book-appointment"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Calendar className="h-4 w-4 text-clinic-gold" />
                  <span>Book an Appointment</span>
                </Link>
              </li>
              <li>
                <a
                  href={clinicInfo.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-clinic-gold" />
                  <span>Call Us ({clinicInfo.phoneDisplay})</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="font-subheading text-sm font-semibold uppercase tracking-widest text-emerald-300">
              Connect With Us
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-clinic-emerald hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              {clinicInfo.address.cityStatePin}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 border-t border-slate-800 pt-7 text-center text-xs text-slate-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            © {clinicInfo.copyrightYear} {clinicInfo.name}. All Rights Reserved.
          </p>
          <p className="mt-2 sm:mt-0 text-slate-500">
            Classical Homeopathy &amp; Holistic Family Wellness
          </p>
        </div>
      </div>
    </footer>
  );
}
