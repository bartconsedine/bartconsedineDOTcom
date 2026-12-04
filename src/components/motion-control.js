'use client';

import { useState } from 'react';

export default function MotionControl() {
  const [paused, setPaused] = useState(false);
  return <button className="motion-control" type="button" aria-pressed={paused} onClick={event => {
    const next = !paused;
    event.currentTarget.closest('.portfolio').dataset.motion = next ? 'paused' : 'playing';
    setPaused(next);
  }}>{paused ? 'Resume motion' : 'Pause motion'}</button>;
}
