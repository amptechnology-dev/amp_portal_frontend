"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "../styles/googleReviews.module.css";

const reviews = [
  {
    text: "AMP Technology develops useful software at competitive rates and their service is quite satisfactory.",
    name: "Manoj Chandra",
    role: "5 Years Ago",
  },
  {
    text: "If you want to value your time, walk with AMP Technology. Minimum effort, maximum output. Various software like tender procurement, professional software, service delivery for certificates are very useful.",
    name: "Souvik Mukherjee",
    role: "5 Years Ago",
  },
  {
    text: "Excellent & fruitful software for Gram Panchayet Tender Management & many other requirements. User friendly, affordable & best service is the hallmark of AMP TECHNOLOGY.",
    name: "Dr. MD SAMSUL ALAM",
    role: "5 Years Ago",
  },
  {
    text: "AMP Technology is a very good software company, they provide service very friendly and professionally.",
    name: "Rintu Das",
    role: "5 Years Ago",
  },
  {
    text: "I just purchased a computer from them and it's working so well.",
    name: "Sudipa Karmakar",
    role: "5 Years Ago",
  },
];

function ReviewCard({ review, wide, index }) {
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 12,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
    });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <article
      className={`${styles.reviewCard} ${wide ? styles.wide : ""} ${hovered ? styles.hovered : ""}`}
      style={{
        "--pointer-x": `${pointer.x}px`,
        "--pointer-y": `${pointer.y}px`,
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => { setHovered(false); handlePointerLeave(); }}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className={styles.quoteIcon} aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
        </svg>
      </div>
      <p className={styles.reviewText}>{review.text}</p>
      <div className={styles.stars} aria-label="5 out of 5 stars">★★★★★</div>
      <div className={styles.reviewer}>
        <div className={styles.avatarWrapper}>
          <Image src="/avater.png" alt="" width={40} height={40} className={styles.avatar} />
        </div>
        <div>
          <strong>{review.name}</strong>
          <span>{review.role}</span>
        </div>
      </div>
    </article>
  );
}

export default function GoogleReviewsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.reviews} ${isVisible ? styles.visible : ""}`} id="reviews" aria-labelledby="reviews-title">
      <div className={styles.heading}>
        <span className={styles.badge}>Testimonials</span>
        <h2 id="reviews-title">Client Reviews</h2>
      </div>
      <div className={styles.reviewGrid}>
        <ReviewCard review={reviews[0]} wide index={0} />
        <ReviewCard review={reviews[1]} wide index={1} />
        {reviews.slice(2).map((review, i) => (
          <ReviewCard key={review.name} review={review} index={i + 2} />
        ))}
      </div>
    </section>
  );
}