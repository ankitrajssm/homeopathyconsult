import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { mediaAssets } from "../data/clinicData";
import ParallaxBanner from "./ParallaxBanner";

export default function SubpageHeader({ title, subtitle, breadcrumb }) {
  return (
    <ParallaxBanner
      backgroundImage={mediaAssets.subpageHeaderBg}
      backgroundAlt=""
      overlayClassName="bg-gradient-to-br from-emerald-950/88 via-clinic-emerald/85 to-teal-900/82"
      minHeightClassName="min-h-[280px] sm:min-h-[320px] py-16"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-emerald-100 backdrop-blur-sm"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-emerald-300" />
          <span className="text-amber-200">{breadcrumb}</span>
        </nav>

        <h1 className="font-heading text-3xl font-bold text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </ParallaxBanner>
  );
}
