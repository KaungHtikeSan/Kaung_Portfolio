"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type BreezeVideoProps = { src: string; poster: string; ariaLabel: string };

export default function BreezeVideo({ src, poster, ariaLabel }: BreezeVideoProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={wrapperRef} className="breeze-video-frame">
    {isVisible ? <video src={src} poster={poster} autoPlay muted loop playsInline preload="none" aria-label={ariaLabel} /> : <Image src={poster} alt="" fill sizes="(max-width: 680px) 100vw, 50vw" />}
  </div>;
}
