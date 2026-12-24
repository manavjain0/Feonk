"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import { Autoplay, EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { cn } from "../../lib/utils";

/**
 * Skiper 49 Carousel_003 — React + Swiper (coverflow)
 * Built with Swiper.js - https://swiperjs.com/
 *
 * Adapted for FeonkPay: slides can be images OR any React content (cards),
 * and the slide size / pagination colour are configurable.
 *
 * Original author: @gurvinder-singh02 (Skiper UI) — attribution required for the free version.
 */

export type CoverflowSlide = {
  /** photo URL (used when `content` is not provided) */
  src?: string;
  alt?: string;
  /** any React node, rendered inside the slide */
  content?: React.ReactNode;
};

export type Carousel003Props = {
  slides: CoverflowSlide[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
  /** slide width / height in px */
  slideWidth?: number;
  slideHeight?: number;
  /** pagination dot colour */
  bulletColor?: string;
  activeBulletColor?: string;
};

const Carousel_003 = ({
  slides,
  className,
  showPagination = true,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 0,
  slideWidth = 300,
  slideHeight = 350,
  bulletColor = "#d6cdee",
  activeBulletColor = "#7D3BED",
}: Carousel003Props) => {
  const css = `
  .Carousal_003 {
    width: 100%;
    height: ${slideHeight}px;
    padding-bottom: 50px !important;
    box-sizing: content-box;
  }

  .Carousal_003 .swiper-slide {
    background-position: center;
    background-size: cover;
    width: ${slideWidth}px;
    height: ${slideHeight}px;
  }

  /* show only the centre card and its two neighbours */
  .Carousal_003 .swiper-slide {
    transition-property: transform, opacity;
  }
  .Carousal_003 .swiper-slide:not(.swiper-slide-active):not(.swiper-slide-prev):not(.swiper-slide-next) {
    opacity: 0;
    pointer-events: none;
  }

  /* coverflow's shade layers are square by default; match the card corners */
  .Carousal_003 .swiper-slide-shadow-left,
  .Carousal_003 .swiper-slide-shadow-right {
    border-radius: 24px;
  }

  .Carousal_003 .swiper-pagination-bullet {
    background-color: ${bulletColor} !important;
    opacity: 1 !important;
  }

  .Carousal_003 .swiper-pagination-bullet-active {
    background-color: ${activeBulletColor} !important;
  }
`;
  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className={cn("relative mx-auto w-full max-w-6xl px-5", className)}
    >
      <style>{css}</style>

      <div className="w-full">
        <Swiper
          spaceBetween={spaceBetween}
          autoplay={autoplay ? { delay: 3200, disableOnInteraction: true } : false}
          effect="coverflow"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          coverflowEffect={{
            rotate: 40,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={showPagination ? { clickable: true } : false}
          navigation={
            showNavigation
              ? { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
              : false
          }
          className="Carousal_003"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              {slide.content ?? (
                <img
                  className="h-full w-full object-cover"
                  src={slide.src}
                  alt={slide.alt ?? ""}
                />
              )}
            </SwiperSlide>
          ))}
          {showNavigation && (
            <div>
              <div className="swiper-button-next after:hidden">
                <ChevronRightIcon className="h-6 w-6 text-white" />
              </div>
              <div className="swiper-button-prev after:hidden">
                <ChevronLeftIcon className="h-6 w-6 text-white" />
              </div>
            </div>
          )}
        </Swiper>
      </div>
    </motion.div>
  );
};

export { Carousel_003 };
export default Carousel_003;
