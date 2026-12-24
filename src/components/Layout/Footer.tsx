import { m, useInView } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import Logo from "@/icon/Logo";
import LogoText from "@/icon/LogoText";
import { menuItem } from "@/lib/types";
import { FITNESS_FEATURES } from "@/lib/features";

const Footer = ({ menus }: { menus?: menuItem[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <m.footer
      ref={ref}
      className="px-4 mt-16"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-gutter mx-auto border-t-2 border-t-white/20 py-10">
        <nav
          aria-label="Footer"
          className="flex flex-col md:flex-row md:items-start justify-between gap-y-8"
        >
          <div className="grid grid-cols-3 md:flex gap-4 md:gap-9 items-start">
            {(menus ?? []).map((menu, index) => (
              <m.a
                key={menu.title}
                href={menu.url}
                className="animated-underline font-dm-sans"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              >
                {menu.title}
              </m.a>
            ))}
          </div>
          <div className="flex flex-col items-center md:items-end gap-3 md:gap-4">
            <div className="flex items-center gap-1.5">
              <Logo />
              <LogoText />
            </div>
            <p className="text-xs opacity-50">
              AiMate Fitness — free AI fitness app. Start Your Fitness Journey
              Today
            </p>
            <p className="text-xs opacity-50">
              © {new Date().getFullYear()} AiMate Fitness — All rights reserved
            </p>
          </div>
        </nav>

        <nav aria-label="AiMate Fitness features" className="mt-10">
          <h2 className="font-nohemi text-sm text-primary">
            EXPLORE AIMATE FITNESS
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-sm">
            <li>
              <Link
                href="/features"
                className="opacity-80 hover:text-primary hover:opacity-100"
              >
                All AiMate Fitness Features
              </Link>
            </li>
            {FITNESS_FEATURES.map((feature) => (
              <li key={feature.slug}>
                <Link
                  href={`/features/${feature.slug}`}
                  className="opacity-80 hover:text-primary hover:opacity-100"
                >
                  {feature.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </m.footer>
  );
};

export default Footer;
