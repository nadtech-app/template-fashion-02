"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export function BackTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      aria-label="Lên đầu trang"
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed bottom-5 right-5 z-40 flex size-11 items-center justify-center rounded-md bg-primary text-white shadow transition hover:bg-primary-hover ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <ChevronUp size={20} />
    </button>
  );
}
