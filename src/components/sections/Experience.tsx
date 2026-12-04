'use client';

import { useRef } from 'react';
import SectionHead from '@/components/ui/SectionHead';
import { SERVICES, TECHSTACK_INTRO } from '@/data/content';
import { useEqualHeights } from '@/hooks/useEqualHeights';
import { useWow } from '@/hooks/useWow';
import type { Service } from '@/types';

function ServiceCard({ icon, title, text, featured }: Service) {
  const wow = useWow<HTMLDivElement>('.1s');
  const color = featured ? ' color-white' : '';
  return (
    <div ref={featured ? wow.ref : undefined} data-height="height"
      className={`service${featured ? ` bg-color-base ${wow.className}` : ''}`} style={featured ? wow.style : undefined}>
      <div className="service-element"><i className={`service-icon${color} ${icon}`} /></div>
      <div className="service-info">
        <h3 className={featured ? 'color-white' : undefined}>{title}</h3>
        <p className={`${featured ? 'color-white ' : ''}margin-b-5`}>{text}</p>
      </div>
    </div>
  );
}

export default function Experience() {
  const wrap = useRef<HTMLDivElement>(null);
  useEqualHeights(wrap);
  return (
    <div id="techstack">
      <div ref={wrap} className="bg-color-sky-light" data-auto-height="true">
        <div className="container content-lg">
          <SectionHead {...TECHSTACK_INTRO} />
          <div className="row row-space-2 margin-b-4">
            {SERVICES.map((s) => (
              <div key={s.title} className={s.colClass}><ServiceCard {...s} /></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
