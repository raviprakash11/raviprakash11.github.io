'use client';

import { useInView } from '@/hooks/useInView';
import type { Skill } from '@/types';

export default function ProgressBox({ label, level }: Skill) {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div className="progress-box" ref={ref}>
      <h5>
        {label}
        <span className="color-heading pull-right">{level}%</span>
      </h5>
      <div className="progress">
        <div className="progress-bar bg-color-base" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} style={{ width: seen ? `${level}%` : 0 }} />
      </div>
    </div>
  );
}
