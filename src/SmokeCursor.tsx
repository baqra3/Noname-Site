import { useEffect } from "react";

export default function SmokeCursor() {
  useEffect(() => {
    let throttle = false;

    function spawnSmoke(x: number, y: number) {
      const count = Math.floor(Math.random() * 2) + 1;
      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        const size = Math.random() * 28 + 12;
        const dx = (Math.random() - 0.5) * 20;
        const duration = Math.random() * 600 + 700;

        el.style.cssText = `
          position: fixed;
          left: ${x - size / 2 + dx}px;
          top: ${y - size / 2}px;
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9997;
          background: radial-gradient(circle, rgba(200,200,200,0.18) 0%, rgba(180,180,180,0.07) 50%, transparent 70%);
          animation: smokeRise ${duration}ms ease-out forwards;
          transform-origin: center;
        `;

        document.body.appendChild(el);
        setTimeout(() => el.remove(), duration);
      }
    }

    function onMouseMove(e: MouseEvent) {
      if (throttle) return;
      throttle = true;
      setTimeout(() => { throttle = false; }, 25);
      spawnSmoke(e.clientX, e.clientY);
    }

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return null;
}
