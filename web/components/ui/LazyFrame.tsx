"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Quadro de outro site que só carrega quando está chegando na tela. O
 * loading="lazy" do navegador começa até 2.500 px antes, e o Instagram pesa
 * mais que a página inteira.
 */
export function LazyFrame({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className: string;
}) {
  const placeholder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!placeholder.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: "300px" },
    );
    observer.observe(placeholder.current);
    return () => observer.disconnect();
  }, []);

  return near ? (
    <iframe src={src} title={title} scrolling="no" className={className} />
  ) : (
    <div ref={placeholder} className={className} />
  );
}
