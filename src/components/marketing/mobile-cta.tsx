"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics/track";

const HIDDEN_ON = ["/request-automation", "/contact", "/thank-you"];

/** Phone-only call-to-action bar that slides in once the visitor scrolls past the hero. */
export function MobileCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <div
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 px-4 pt-3 backdrop-blur-xl transition-transform duration-300 sm:hidden",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!show}
    >
      <Link
        href="/request-automation"
        tabIndex={show ? 0 : -1}
        onClick={() => track("consultation_cta_click", { location: "mobile_sticky" })}
        className="btn-primary w-full !py-3.5 text-base"
      >
        Get My Automation Plan <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}
