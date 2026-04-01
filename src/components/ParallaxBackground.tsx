import { useEffect, useRef } from 'react';

const ParallaxBackground = () => {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!backgroundRef.current) return;

      const scrolled = window.scrollY;
      const parallaxSpeed = 0.3;

      const blobs = backgroundRef.current.querySelectorAll('.gradient-blob');

      blobs.forEach((blob, index) => {
        const speed = parallaxSpeed * (1 + index * 0.15);
        const yPos = -(scrolled * speed);
        (blob as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div ref={backgroundRef} className="gradient-bg">
      <div className="gradient-blob gradient-blob-1"></div>
      <div className="gradient-blob gradient-blob-2"></div>
      <div className="gradient-blob gradient-blob-3"></div>
      <div className="gradient-blob gradient-blob-4"></div>
    </div>
  );
};

export default ParallaxBackground;
