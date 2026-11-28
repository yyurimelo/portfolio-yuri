"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

import type { Project } from "@/config/projects";
import { spring } from "@/lib/motion";

import { DragCursor } from "./drag-cursor";
import { ProjectCard } from "./project-card";

/** Idle drift in px/s. */
const AUTO_SPEED = 34;
/** How fast a fling loses energy and settles back into the drift (per second). */
const FRICTION = 2.2;
/** How tightly the rendered row follows its target (per second). Lower = silkier. */
const SMOOTHING = 10;
const MAX_VELOCITY = 5000;
/** Pointer travel (px) after which a press counts as a drag, not a click. */
const DRAG_THRESHOLD = 6;
/** Arc radius in card spacings: larger is flatter. */
const ARC = 3;
/** Cover height / width (16:10) and the room left for caption + hover lift. */
const COVER_RATIO = 10 / 16;
const CAPTION_SPACE = 110;

type Geometry = { cardWidth: number; spacing: number; total: number; radius: number };

/** Wraps `value` into [-total/2, total/2) so the row loops forever. */
function wrapCentered(value: number, total: number) {
  return ((((value + total / 2) % total) + total) % total) - total / 2;
}

/** Frame-rate independent easing factor for a per-second rate. */
const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

function measure(containerWidth: number, count: number): Geometry {
  const cardWidth =
    containerWidth < 768
      ? containerWidth * 0.8
      : Math.min(640, Math.max(380, containerWidth * 0.38));
  const spacing = cardWidth * 1.1;
  return { cardWidth, spacing, total: spacing * count, radius: spacing * ARC };
}

type ProjectsCarouselProps = {
  projects: Project[];
};

/**
 * Infinite, draggable row of project cards bent around a shallow cylinder.
 *
 * Input (drag, fling, trackpad, keyboard) only ever moves a `target` number.
 * Every frame the rendered `offset` eases toward it, which is what keeps the
 * motion continuous. Each card derives its place on the arc from `offset`,
 * so nothing re-renders per frame.
 */
export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pointerInside, setPointerInside] = useState(false);
  const [dragging, setDragging] = useState(false);

  const offset = useMotionValue(0);
  const target = useRef(0);
  const velocity = useRef(AUTO_SPEED);
  const drag = useRef<{ x: number; t: number; moved: number } | null>(null);
  const suppressClick = useRef(false);

  const cursorX = useSpring(0, spring.soft);
  const cursorY = useSpring(0, spring.soft);

  const count = projects.length;
  // Off screen there is nothing to drift, decode or play.
  const onScreen = useInView(containerRef, { margin: "100px 0px" });

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setGeometry(measure(entry.contentRect.width, count));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [count]);

  const paused = pointerInside || hoveredIndex !== null || reduceMotion;

  useAnimationFrame((_, delta) => {
    if (!geometry || !onScreen) return;
    const dt = Math.min(delta, 64) / 1000;

    if (!drag.current) {
      const drift = paused ? 0 : AUTO_SPEED;
      velocity.current += (drift - velocity.current) * ease(FRICTION, dt);
      target.current += velocity.current * dt;
    }

    // Once the row has caught up and nothing pushes it, stop writing styles:
    // an idle carousel should cost zero frames.
    const current = offset.get();
    const gap = target.current - current;
    if (Math.abs(gap) < 0.05 && Math.abs(velocity.current) < 0.5) {
      if (gap !== 0) offset.set(target.current);
      return;
    }
    offset.set(current + gap * ease(SMOOTHING, dt));
  });

  const activeRef = useRef(0);
  useMotionValueEvent(offset, "change", (value) => {
    if (!geometry) return;
    const raw = Math.round(value / geometry.spacing);
    const index = ((raw % count) + count) % count;
    if (index === activeRef.current) return;
    activeRef.current = index;
    setActiveIndex(index);
  });

  /** Keyboard only: bring a focused card to the middle the shortest way round. */
  const centerOnKeyboardFocus = (event: React.FocusEvent<HTMLElement>, index: number) => {
    if (!geometry || !event.currentTarget.matches(":focus-visible")) return;
    velocity.current = 0;
    target.current += wrapCentered(index * geometry.spacing - target.current, geometry.total);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, t: performance.now(), moved: 0 };
    velocity.current = 0;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && event.pointerType === "mouse") {
      cursorX.set(event.clientX - rect.left);
      cursorY.set(event.clientY - rect.top);
    }

    const state = drag.current;
    if (!state) return;

    const now = performance.now();
    const dx = event.clientX - state.x;
    const dt = Math.max(1, now - state.t) / 1000;
    state.moved += Math.abs(dx);
    state.x = event.clientX;
    state.t = now;

    if (state.moved > DRAG_THRESHOLD && !dragging) {
      // Capture only once it is a real drag, so plain clicks still reach cards.
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }

    target.current -= dx;
    const instant = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, -dx / dt));
    velocity.current = velocity.current * 0.5 + instant * 0.5;
  };

  const endDrag = () => {
    const state = drag.current;
    if (state && state.moved > DRAG_THRESHOLD) {
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 0);
    }
    // Holding still before letting go means "stop here", not "fling".
    if (state && performance.now() - state.t > 80) velocity.current = 0;
    drag.current = null;
    setDragging(false);
  };

  /** Horizontal trackpad swipes move the row; vertical scroll passes through. */
  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    velocity.current = 0;
    target.current += event.deltaX;
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Projetos"
      className="relative min-h-80 cursor-grab touch-pan-y select-none [perspective:1800px] active:cursor-grabbing md:cursor-none"
      style={{ height: geometry ? geometry.cardWidth * COVER_RATIO + CAPTION_SPACE : undefined }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={handleWheel}
      onDragStart={(event) => event.preventDefault()}
      onPointerEnter={(event) => event.pointerType === "mouse" && setPointerInside(true)}
      onPointerLeave={() => setPointerInside(false)}
    >
      {/* The 3D plane itself ignores the pointer: cards pushed back in Z would
          otherwise sit "behind" it and never receive clicks. */}
      <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
        {geometry &&
          projects.map((project, index) => (
            <ArcSlot key={project.slug} index={index} offset={offset} geometry={geometry}>
              <ProjectCard
                project={project}
                active={onScreen && (index === activeIndex || index === hoveredIndex)}
                shouldNavigate={() => !suppressClick.current}
                onFocus={(event) => centerOnKeyboardFocus(event, index)}
                onHoverChange={(hovered) =>
                  setHoveredIndex((current) => (hovered ? index : current === index ? null : current))
                }
              />
            </ArcSlot>
          ))}
      </div>

      <DragCursor
        visible={pointerInside}
        label={hoveredIndex !== null && !dragging ? "Ver projeto" : "Arraste"}
        dragging={dragging}
        x={cursorX}
        y={cursorY}
      />
    </div>
  );
}

type ArcSlotProps = {
  index: number;
  offset: MotionValue<number>;
  geometry: Geometry;
  children: React.ReactNode;
};

/** Positions one card on the arc for the current offset. */
function ArcSlot({ index, offset, geometry, children }: ArcSlotProps) {
  const { cardWidth, spacing, total, radius } = geometry;

  const position = useTransform(offset, (value) => wrapCentered(index * spacing - value, total));
  const transform = useTransform(position, (p) => {
    const theta = p / radius;
    const x = radius * Math.sin(theta);
    const z = radius * (Math.cos(theta) - 1);
    return `translate3d(${x}px, 0, ${z}px) rotateY(${(theta * 180) / Math.PI}deg)`;
  });
  // Fade cards out right before they wrap from one end of the loop to the other.
  const opacity = useTransform(position, (p) =>
    Math.min(1, Math.max(0, (total / 2 - Math.abs(p)) / (spacing * 0.6))),
  );

  return (
    <motion.div
      className="pointer-events-auto absolute left-1/2 top-4 will-change-transform"
      style={{ width: cardWidth, marginLeft: -cardWidth / 2, transform, opacity }}
    >
      {children}
    </motion.div>
  );
}
