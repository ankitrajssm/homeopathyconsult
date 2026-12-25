import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Leaf, Menu, Phone, X } from "lucide-react";
import { clinicInfo, navLinks } from "../data/clinicData";

const MotionDiv = motion.div;
const MotionSpan = motion.span;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-emerald-950/5 border-b border-sage-200/80"
            : "bg-white/90 backdrop-blur-sm border-b border-sage-100"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo + Clinic Name */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-clinic-emerald text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Leaf className="h-6 w-6 text-emerald-100" />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-clinic-gold"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-lg font-bold tracking-tight text-clinic-slate sm:text-xl">
                {clinicInfo.name}
              </span>
              <span className="hidden text-xs font-medium text-clinic-teal sm:block">
                {clinicInfo.tagline}
              </span>
            </div>
          </Link>

          {/* Right: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-clinic-emerald"
                      : "text-slate-600 hover:text-clinic-emerald"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <MotionSpan
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-clinic-emerald"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sage-200 bg-sage-50 text-clinic-emerald transition-colors hover:bg-sage-100 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay & Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <MotionDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <MotionDiv
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-72 max-w-[82vw] flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex h-20 items-center justify-between border-b border-sage-100 px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-clinic-emerald text-white">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-base font-bold text-clinic-slate">
                    {clinicInfo.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-sage-50 hover:text-clinic-emerald cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav
                aria-label="Mobile Navigation"
                className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-6"
              >
                {navLinks.map((link) => {
                  const isActive = pathname === link.path;
                  return (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-sage-100 text-clinic-emerald"
                          : "text-slate-700 hover:bg-sage-50 hover:text-clinic-emerald"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-clinic-gold"
                        />
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="border-t border-sage-100 bg-sage-50/70 p-5">
                <a
                  href={clinicInfo.phoneHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-clinic-emerald px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-clinic-emerald-dark"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {clinicInfo.phoneDisplay}</span>
                </a>
              </div>
            </MotionDiv>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
