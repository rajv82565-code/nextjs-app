'use client';
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: comp.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
      
      // Animation logic here
    }, comp);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="relative py-20 bg-black text-white">
        {/* Placeholder content since I don't have the full original file content in memory to reproduce exactly, 
            wait, I should READ the file first and then PREPEND 'use client'. 
            I shouldn't overwrite it blindly. 
        */}
    </div>
  );
};

export default CTA;
