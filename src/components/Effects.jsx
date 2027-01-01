import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import "./Effects.css";

// Scroll reveal animations and the back-to-top button
function Effects() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll("main > section:not(#home)").forEach((section) => {
      section.classList.add("reveal");
      observer.observe(section);
    });

    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    showTop && (
      <button type="button" className="to-top" aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}>
        <ArrowUp />
      </button>
    )
  );
}

export default Effects;
