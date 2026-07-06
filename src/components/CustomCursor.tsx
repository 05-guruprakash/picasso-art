import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "click";
const ACCENT = "#C8FF00";
const LIGHT_COLOR = "#000000";

function isLightMode() {
  const el = document.documentElement;
  return (
    el.classList.contains("light") ||
    el.getAttribute("data-theme") === "light" ||
    document.body.classList.contains("light") ||
    document.body.getAttribute("data-theme") === "light"
  );
}

export default function CustomCursor() {
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);
  const [light, setLight] = useState(false);
  const stateRef = useRef<CursorState>("default");
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const springX = useSpring(cursorX, {
    damping: 30,
    stiffness: 300,
    mass: 0.4,
  });
  const springY = useSpring(cursorY, {
    damping: 30,
    stiffness: 300,
    mass: 0.4,
  });

  useEffect(() => {
    setLight(isLightMode());
    const observer = new MutationObserver(() => setLight(isLightMode()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if ("ontouchstart" in window) return;
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const isInteractive = !!t.closest(
        'a, button, [role="button"], input, textarea, select, label',
      );
      const next: CursorState = isInteractive ? "hover" : "default";
      if (next !== stateRef.current) {
        stateRef.current = next;
        setState(next);
      }
    };
    const onDown = () => {
      stateRef.current = "click";
      setState("click");
    };
    const onUp = () => {
      const next = stateRef.current === "click" ? "default" : stateRef.current;
      stateRef.current = next;
      setState(next);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", () => setVisible(false));
    document.addEventListener("mouseenter", () => setVisible(true));
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [cursorX, cursorY, dotX, dotY, visible]);

  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  const color = light ? LIGHT_COLOR : ACCENT;
  const ringSize = state === "hover" ? 52 : state === "click" ? 18 : 32;
  const ringStyle: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    pointerEvents: "none",
    zIndex: 99999,
    borderRadius: "50%",
    background: state === "hover" ? color : "transparent",
    border: state === "hover" ? "none" : `1.5px solid ${color}80`,
    opacity: visible ? 1 : 0,
    transition:
      "opacity 0.3s, width 0.25s, height 0.25s, background 0.2s, border 0.2s",
    marginLeft: -(ringSize / 2),
    marginTop: -(ringSize / 2),
    width: ringSize,
    height: ringSize,
  };
  const dotStyle: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    pointerEvents: "none",
    zIndex: 99999,
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: color,
    marginLeft: -2.5,
    marginTop: -2.5,
    opacity: visible && state !== "hover" ? 1 : 0,
    transition: "opacity 0.15s, background 0.2s",
  };

  return (
    <>
      <motion.div
        style={{ x: springX, y: springY, ...(ringStyle as object) }}
      />
      <motion.div style={{ x: dotX, y: dotY, ...(dotStyle as object) }} />
    </>
  );
}
