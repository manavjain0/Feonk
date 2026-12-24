"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";

const SQRT_5000 = Math.sqrt(5000);

interface CounterTestimonial {
  tempId: number;
  testimonial: string;
  by: string;
  location: string;
  imgSrc: string;
}

const initialTestimonials: CounterTestimonial[] = [
  {
    tempId: 0,
    testimonial:
      "My customers don't travel to the city for cash any more, and they leave with a receipt.",
    by: "Ramesh · Kirana store",
    location: "Sitapur, Uttar Pradesh",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/84/84811a44ccc64660055b77ed641ae6617edb60314efcdbc945cb91fc27aed815.jpg",
  },
  {
    tempId: 1,
    testimonial:
      "I show the status and reference on screen, so nobody doubts a transfer.",
    by: "Farida · Mobile shop",
    location: "Bhagalpur, Bihar",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/10/10e2bfa5446e5c116e269b649b5f5e0106d96643f0a903048f3a056e40c35cd8.jpg",
  },
  {
    tempId: 2,
    testimonial:
      "People who come to pay bills buy their monthly rations too.",
    by: "Sunil · General store",
    location: "Nashik, Maharashtra",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/f0/f02fed36023656a5b5df6f247c83c96c53bfa9db5b98085cdee93ffc938a5f37.jpg",
  },
  {
    tempId: 3,
    testimonial:
      "I tell customers the charge before they pay. That is why they come back.",
    by: "Lakshmi · Stationery shop",
    location: "Salem, Tamil Nadu",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/fa/fae47bb0faba45d1e0696b6557ca36c551a738c7d6e3950e82bb69dd2f963a72.jpg",
  },
  {
    tempId: 4,
    testimonial:
      "Elderly customers collect their pension here without a queue.",
    by: "Imran · Medical store",
    location: "Ajmer, Rajasthan",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/5b/5b5b2f3487692d40f629010ea6448d150907f780d8c262c4ca194b7386115c2d.jpg",
  },
  {
    tempId: 5,
    testimonial:
      "I match references to sales in minutes. No notebook needed.",
    by: "Gurpreet · Kirana store",
    location: "Bathinda, Punjab",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/4f/4fb45af36b546e069b72527fdf4d904855a2b11b301fa738c8bc4d235595c4df.jpg",
  },
  {
    tempId: 6,
    testimonial:
      "Once people trusted me, they came back every month to send money.",
    by: "Meena · Recharge and photocopy shop",
    location: "Rewa, Madhya Pradesh",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/be/be1b67757a13dfec4386e8627236a7194c6bcfb07502dbd82f727f6ccac46bcd.jpg",
  },
  {
    tempId: 7,
    testimonial:
      "If a payment is pending, I show it honestly instead of saying come back tomorrow.",
    by: "Joseph · General store",
    location: "Kottayam, Kerala",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/a4/a4dd47498f54944edb9cd8095fb751847193faac01d922bae494e68d0cf90f4f.jpg",
  },
];

interface TestimonialCardProps {
  position: number;
  testimonial: CounterTestimonial;
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize,
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out select-none",
        isCenter
          ? "z-10 bg-[#18181B] text-[#FAFAFA] border-[#18181B]"
          : "z-0 bg-white text-[#09090B] border-[#E4E4E7] hover:border-[#18181B]/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath:
          "polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)",
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0px 8px 0px 4px #E4E4E7"
          : "0px 0px 0px 0px transparent",
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-[#E4E4E7]"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <img
        src={testimonial.imgSrc}
        alt={testimonial.by.split("·")[0].trim()}
        className="mb-4 h-14 w-12 bg-[#F4F4F5] object-cover object-top"
        style={{
          boxShadow: "3px 3px 0px #FFFFFF",
        }}
      />
      <h3
        className={cn(
          "text-base sm:text-xl font-medium leading-snug",
          isCenter ? "text-[#FAFAFA]" : "text-[#09090B]"
        )}
      >
        &ldquo;{testimonial.testimonial}&rdquo;
      </h3>
      <div className="absolute bottom-7 left-8 right-8 mt-2">
        <p
          className={cn(
            "text-sm italic",
            isCenter ? "text-[#FAFAFA]/80" : "text-[#71717A]"
          )}
        >
          - {testimonial.by}
        </p>
        <p
          className={cn(
            "text-xs mt-0.5",
            isCenter ? "text-[#FAFAFA]/65" : "text-[#A1A1AA]"
          )}
        >
          {testimonial.location}
        </p>
      </div>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(initialTestimonials);
  const [isPaused, setIsPaused] = useState(false);

  const handleMove = useCallback((steps: number) => {
    if (steps === 0) return;
    setTestimonialsList((prev) => {
      const newList = [...prev];
      if (steps > 0) {
        for (let i = steps; i > 0; i--) {
          const item = newList.shift();
          if (!item) return prev;
          newList.push({ ...item, tempId: Math.random() });
        }
      } else {
        for (let i = steps; i < 0; i++) {
          const item = newList.pop();
          if (!item) return prev;
          newList.unshift({ ...item, tempId: Math.random() });
        }
      }
      return newList;
    });
  }, []);

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Auto-advance cards smoothly from right to left one by one (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const timer = window.setInterval(() => {
      handleMove(1);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isPaused, handleMove]);

  return (
    <section
      className="w-full bg-white py-6 lg:py-8"
      style={{ isolation: "isolate" }}
      aria-labelledby="voices-from-counter-heading"
    >
      <div className="max-w-screen-md mx-auto text-center space-y-2 px-4 mb-4">
        <h2
          id="voices-from-counter-heading"
          className="xl:text-5xl text-3xl font-bold tracking-tight text-[#1D1036]"
        >
          Voices from the counter
        </h2>
        <p className="mx-auto text-base lg:text-lg text-[#5E5871]">
          What changes when your shop becomes the money point.
        </p>
        <p className="mx-auto text-xs text-[#867F99]">
          Illustrative stories, shown until our first retailers share their own.
        </p>
      </div>

      <div
        className="relative w-full overflow-hidden bg-white"
        style={{ height: 500 }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {testimonialsList.map((testimonial, index) => {
          const position =
            testimonialsList.length % 2
              ? index - (testimonialsList.length + 1) / 2
              : index - testimonialsList.length / 2;
          return (
            <TestimonialCard
              key={testimonial.tempId}
              testimonial={testimonial}
              handleMove={handleMove}
              position={position}
              cardSize={cardSize}
            />
          );
        })}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          <button
            type="button"
            onClick={() => handleMove(-1)}
            className={cn(
              "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
              "bg-white text-[#09090B] border-2 border-[#E4E4E7] hover:bg-[#18181B] hover:text-[#FAFAFA]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
            )}
            aria-label="Previous testimonial"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => handleMove(1)}
            className={cn(
              "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
              "bg-white text-[#09090B] border-2 border-[#E4E4E7] hover:bg-[#18181B] hover:text-[#FAFAFA]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
            )}
            aria-label="Next testimonial"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default StaggerTestimonials;
