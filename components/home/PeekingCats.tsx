"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const LANDSCAPE_WIDTH = 384;

// Topmost opaque pixel per column of the main landscape art (mountain,
// houses, Tugu, trees, carriage). The cat is only visible in the sky above it,
// so nothing leaks through transparent holes at the bottom dissolve.
const SKYLINE: number[] = [41,41,40,40,39,39,38,37,36,36,35,34,33,32,31,31,30,29,28,27,26,25,24,24,23,22,21,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,3,3,4,4,5,5,5,5,6,6,6,6,5,5,5,4,4,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29,30,30,30,31,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,46,47,47,47,48,48,49,50,51,52,53,54,55,56,57,58,58,59,59,59,59,59,59,59,59,59,59,58,58,58,57,57,57,57,57,57,57,57,57,58,58,58,59,59,60,60,60,61,61,61,62,62,62,62,62,62,62,63,63,63,63,64,64,64,65,65,65,65,65,66,66,66,66,66,66,66,66,66,67,67,68,68,68,68,69,69,69,69,69,70,70,70,70,70,71,71,71,72,72,72,73,73,73,73,73,73,73,72,72,71,71,71,70,70,70,70,70,70,69,69,69,69,69,69,69,70,70,70,69,69,68,68,68,67,67,67,66,66,66,66,66,65,65,65,64,64,64,63,63,63,63,63,63,63,63,63,63,63,63,62,59,59,59,60,59,58,60,60,61,65,65,65,65,65,65,66,63,62,61,61,59,59,59,59,58,57,54,53,51,51,50,49,49,49,49,48,47,46,46,46,46,46,46,46,47,48,49,49,49,49,50,51,52,53,52,52,52,49,27,26,26,25,19,15,19,25,26,26,27,49,52,52,52,51,50,49,48,45,43,42,42,41,39,38,38,38,39,39,39,38,36,35,35,36,35,34,34,33,33,34,34,34,35,35,36,36,36,36,37,38,38,38,38,39,41,42];


type PeekCat = {
  src: string;
  width: number;
  height: number;
  contentTop: number;
  eyeBox: { x0: number; x1: number; bottom: number };
};

// Both cats have the same 90x92 native pixel content, so they render at the
// same monster scale in the landscape.
const PEEK_CATS: PeekCat[] = [
  {
    src: "/images/cat2-pixel.svg",
    width: 128,
    height: 128,
    contentTop: 18,
    eyeBox: { x0: 38, x1: 84, bottom: 55 },
  },
  {
    src: "/images/cat-pixel.svg",
    width: 103,
    height: 102,
    contentTop: 5,
    eyeBox: { x0: 34, x1: 68, bottom: 42 },
  },
];

type CatPlacement = { src: string; x: number; y: number };

function skyMin(x0: number, x1: number): number {
  let min = 114;
  for (let x = Math.max(0, x0); x <= Math.min(LANDSCAPE_WIDTH - 1, x1); x++) {
    min = Math.min(min, SKYLINE[x]);
  }
  return min;
}

function placementsFor(cat: PeekCat): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = [];
  for (let x = 0; x <= LANDSCAPE_WIDTH - cat.width; x++) {
    // Raise the cat just enough that its eyes clear the foreground silhouette.
    const top = skyMin(x + cat.eyeBox.x0, x + cat.eyeBox.x1);
    const minY = -cat.contentTop;
    const y = Math.max(minY, top - cat.eyeBox.bottom - 2);
    if (top - cat.eyeBox.bottom - 2 >= minY) out.push({ x, y });
  }
  return out;
}

const CAT_PLACEMENTS = PEEK_CATS.map((cat) => placementsFor(cat));

const DOUBLE_PLACEMENTS: [CatPlacement, CatPlacement][] = [];
for (const a of CAT_PLACEMENTS[0]) {
  for (const b of CAT_PLACEMENTS[1]) {
    const gap = 12;
    if (a.x + PEEK_CATS[0].width + gap <= b.x || b.x + PEEK_CATS[1].width + gap <= a.x) {
      DOUBLE_PLACEMENTS.push([
        { src: PEEK_CATS[0].src, x: a.x, y: a.y },
        { src: PEEK_CATS[1].src, x: b.x, y: b.y },
      ]);
    }
  }
}

function randomPlacement(catIndex: number): CatPlacement {
  const list = CAT_PLACEMENTS[catIndex];
  const spot = list[Math.floor(Math.random() * list.length)];
  return { src: PEEK_CATS[catIndex].src, x: spot.x, y: spot.y };
}

function randomPeeks(prev: CatPlacement[]): CatPlacement[] {
  const both = Math.random() < 0.35;
  if (both && DOUBLE_PLACEMENTS.length > 0) {
    for (let attempt = 0; attempt < 4; attempt++) {
      const pair = DOUBLE_PLACEMENTS[Math.floor(Math.random() * DOUBLE_PLACEMENTS.length)];
      const same =
        prev.length === pair.length &&
        pair[0].x === prev[0].x &&
        pair[1].x === prev[1].x;
      if (!same) return pair;
    }
    return DOUBLE_PLACEMENTS[0];
  }
  const catIndex = Math.floor(Math.random() * PEEK_CATS.length);
  for (let attempt = 0; attempt < 4; attempt++) {
    const next = randomPlacement(Math.floor(Math.random() * PEEK_CATS.length));
    const same = prev.length === 1 && prev[0].src === next.src && prev[0].x === next.x;
    if (!same) return [next];
  }
  return [randomPlacement(catIndex)];
}

const INITIAL_PEEK: CatPlacement[] = [
  { src: PEEK_CATS[1].src, x: CAT_PLACEMENTS[1][0].x, y: CAT_PLACEMENTS[1][0].y },
];

export function PeekingCats() {
  const [peeks, setPeeks] = useState<CatPlacement[]>(INITIAL_PEEK);
  const lastPickRef = useRef(0);

  const pickNextPeek = useCallback(() => {
    setPeeks((prev) => randomPeeks(prev));
  }, []);

  const handleIteration = useCallback(() => {
    const now = performance.now();
    if (now - lastPickRef.current < 500) return;
    lastPickRef.current = now;
    pickNextPeek();
  }, [pickNextPeek]);

  useEffect(() => {
    const id = window.setTimeout(pickNextPeek, 0);
    return () => window.clearTimeout(id);
  }, [pickNextPeek]);

  return (
    <>
      {peeks.map((peek) => {
        const cat = PEEK_CATS.find((item) => item.src === peek.src) ?? PEEK_CATS[1];
        return (
          <g key={peek.src} aria-hidden="true" clipPath="url(#hl-cat-clip)">
            <g className="hl-cat" onAnimationIteration={handleIteration}>
              <image
                href={cat.src}
                x={peek.x}
                y={peek.y}
                width={cat.width}
                height={cat.height}
                className="hl-cat-img"
              />
            </g>
          </g>
        );
      })}
    </>
  );
}
