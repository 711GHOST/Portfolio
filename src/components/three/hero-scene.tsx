"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const artworks = ["Neural portrait", "Trefoil knot", "Wave field"];

export default function HeroScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState(false);
  const scene = useRef({ index, paused });
  const redraw = useRef<() => void>(() => {});
  useEffect(() => {
    scene.current = { index, paused };
    redraw.current();
  }, [index, paused]);

  useEffect(() => {
    const surface = canvas.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};
    function mount() {
      stop();
      setLive(false);
      if (motion.matches || !("WebGL2RenderingContext" in window)) return;
      const controller = new AbortController();
      let destroy = () => {};
      stop = () => {
        if (controller.signal.aborted) return;
        controller.abort();
        destroy();
      };
      const { signal } = controller;
      async function load() {
        const [{ createSculpture }, data] = await Promise.all([
          import("./sculptures"),
          fetch("/art/portrait.bin", { signal }).then((response) => {
            if (!response.ok) throw new Error("Unable to load sculpture");
            return response.arrayBuffer();
          }),
        ]);
        if (signal.aborted) return;
        const sculpture = createSculpture(surface, data);
        if (!sculpture) return;
        const art = sculpture;
        let frame = 0,
          time = 0,
          last = 0,
          x = 0,
          y = 0,
          targetX = 0,
          targetY = 0;
        let visible = true;
        function paint(now: number) {
          frame = 0;
          if (!visible || document.hidden) return;
          const { index, paused } = scene.current;
          if (now - last >= 1000 / 30 - 1 || !last) {
            if (!paused) {
              time += Math.min((now - last) / 1000, 0.05);
              x += (targetX - x) * 0.095;
              y += (targetY - y) * 0.095;
            }
            last = now;
            art.draw(time, index, x, y);
          }
          if (!paused) frame = requestAnimationFrame(paint);
        }
        function restart() {
          cancelAnimationFrame(frame);
          last = 0;
          frame = requestAnimationFrame(paint);
        }
        const resize = new ResizeObserver(() => {
          art.resize(surface.clientWidth);
          restart();
        });
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          restart();
        });
        surface.addEventListener(
          "pointermove",
          (event) => {
            const rect = surface.getBoundingClientRect();
            targetX = (2 * (event.clientX - rect.left)) / rect.width - 1;
            targetY = (2 * (event.clientY - rect.top)) / rect.height - 1;
          },
          { signal },
        );
        surface.addEventListener(
          "pointerleave",
          () => {
            targetX = targetY = 0;
          },
          { signal },
        );
        document.addEventListener("visibilitychange", restart, { signal });
        surface.addEventListener(
          "webglcontextlost",
          () => {
            stop();
            setLive(false);
          },
          { signal },
        );
        redraw.current = restart;
        destroy = () => {
          redraw.current = () => {};
          cancelAnimationFrame(frame);
          observer.disconnect();
          resize.disconnect();
          art.dispose();
        };
        resize.observe(surface);
        observer.observe(surface);
        art.resize(surface.clientWidth);
        art.draw(0, scene.current.index, 0, 0);
        setLive(true);
      }
      // The prerendered image stays visible if the GPU or network is unavailable.
      load().catch(() => {
        if (!signal.aborted) stop();
      });
    }
    mount();
    motion.addEventListener("change", mount);
    return () => {
      stop();
      motion.removeEventListener("change", mount);
    };
  }, []);

  return (
    <figure className="sculpture">
      <div className="artwork" aria-hidden="true">
        {!live && (
          <Image
            width={1080}
            height={960}
            priority
            unoptimized
            src={"/art/" + index + ".webp"}
            alt=""
          />
        )}
        <canvas ref={canvas} className={live ? "opacity-100" : "opacity-0"} />
      </div>
      <figcaption className="art-caption">
        <span aria-live="polite">
          <b>Fig. 0{index + 1}</b> {artworks[index]}
        </span>
        <div className="art-buttons">
          <button
            aria-label="Previous artwork"
            onClick={() =>
              setIndex((index + artworks.length - 1) % artworks.length)
            }
          >
            <ArrowLeft />
          </button>
          {live && (
            <button
              aria-label={paused ? "Play animation" : "Pause animation"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
          <button
            aria-label="Next artwork"
            onClick={() => setIndex((index + 1) % artworks.length)}
          >
            <ArrowRight />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
