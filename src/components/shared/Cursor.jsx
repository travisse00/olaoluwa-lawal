import { useEffect, useState } from "react";
export default function Cursor() {
  const [point, setPoint] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = e => { setPoint({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); };
  }, []);
  return <span className={`custom-cursor ${visible ? "cursor-visible" : ""}`} style={{ transform: `translate3d(${point.x}px, ${point.y}px, 0)` }} aria-hidden="true"/>;
}