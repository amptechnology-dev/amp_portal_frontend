"use client";
import { useEffect, useRef, useState } from "react";
import styles from "../styles/scrollReveal.module.css";

export default function ScrollReveal({ children, className = "" }) {
  const revealRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    if (revealRef.current) observer.observe(revealRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={revealRef} className={`${styles.reveal} ${isVisible ? styles.visible : ""} ${className}`}>
      {children}
    </div>
  );
}
