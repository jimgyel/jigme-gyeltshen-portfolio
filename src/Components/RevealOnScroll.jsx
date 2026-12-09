import { useEffect,useRef } from "react";

export const RevealOnScroll=({children}) => {
    const ref = useRef(null);
    useEffect(() => {
if (!ref.current) return undefined;
if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ref.current.classList.add('visible');
    return undefined;
}

const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    }
}, { threshold: 0.2, rootMargin: "0px 0px -50px 0px"});

observer.observe(ref.current);
return () =>observer.disconnect();
    },[]);
    return (
        <div ref={ref} className="reveal">
            {children}

        </div>
    );
};
