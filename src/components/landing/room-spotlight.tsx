"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

const finePointer = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * The billing spotlight (IV5): a fine pointer over a room dims the render
 * except a circle around it, so the visitor is the follow spot. The room is
 * lit by default and stays lit for touch, keyboard, reduced motion and
 * assistive technology; the beam is decorative and never hides the image
 * alternative. Only a CSS variable and an attribute change on move, so the
 * picture is never re-rendered.
 */
export function RoomSpotlight({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame || event.pointerType === "touch" || !window.matchMedia(finePointer).matches) return;
    const box = frame.getBoundingClientRect();
    frame.style.setProperty("--sx", `${Math.round(event.clientX - box.left)}px`);
    frame.style.setProperty("--sy", `${Math.round(event.clientY - box.top)}px`);
    frame.setAttribute("data-spot", "");
  };
  const leave = () => frameRef.current?.removeAttribute("data-spot");

  return (
    <div className="room-spotlight relative" onPointerLeave={leave} onPointerMove={move} ref={frameRef}>
      {children}
      <span aria-hidden="true" className="room-spotlight-beam" />
    </div>
  );
}
