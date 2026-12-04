'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import SectionHead from '@/components/ui/SectionHead';
import { BADGES, CERTIFICATES_INTRO } from '@/data/content';

// Same slides/spacing per screen width as the original Swiper 3 config
const BREAKPOINTS = {
  0: { slidesPerView: 1, spaceBetween: 0 },
  481: { slidesPerView: 2, spaceBetween: 30 },
  601: { slidesPerView: 3, spaceBetween: 30 },
  769: { slidesPerView: 3, spaceBetween: 40 },
  993: { slidesPerView: 4, spaceBetween: 50 },
  1025: { slidesPerView: 5, spaceBetween: 50 },
};
const SLIDES = [...BADGES, ...BADGES]; // duplicated so loop mode has enough slides

export default function Clients() {
  return (
    <div id="certificates" className="bg-color-sky-light">
      <div className="content-lg container">
        <SectionHead {...CERTIFICATES_INTRO} />
        <Swiper className="swiper-slider swiper-clients" loop breakpoints={BREAKPOINTS}>
          {SLIDES.map((b, i) => (
            <SwiperSlide key={`${b.src}-${i}`}>
              <div className="cert-card">
                <img className="swiper-clients-img" src={b.src} alt={b.alt} />
                <div className="cert-name">{b.alt}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
