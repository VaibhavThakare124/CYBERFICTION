import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Fix: import.meta.glob returns an object of lazy loader functions, not just an array of strings.
// We need to extract the values, which are URLs with { eager: true, as: "url" }
const frameObj = import.meta.glob("/src/assets/male*.png", { eager: true, as: "url" });
const frames = Object.values(frameObj);

export default function Page() {
  const canvasRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    const frameCount = frames.length;
    const images = [];
    const imageSeq = { frame: 0 };
    let loadedImages = 0;
    let isMounted = true;

    function render() {
      if (images[imageSeq.frame] && images[imageSeq.frame].complete) {
        scaleImage(images[imageSeq.frame], context);
      }
    }

    function scaleImage(img, ctx) {
      const canvas = ctx.canvas;
      // Prevent errors if image isn't loaded
      if (!img || !img.width || !img.height) return;
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShiftX = (canvas.width - img.width * ratio) / 2;
      const centerShiftY = (canvas.height - img.height * ratio) / 2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShiftX,
        centerShiftY,
        img.width * ratio,
        img.height * ratio
      );
    }

    // Preload all images before GSAP triggers
    frames.forEach((src, i) => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        loadedImages += 1;
        // Only render after all images are loaded for first frame to avoid flickers
        if (loadedImages === 1 && isMounted) {
          render();
        }
      };
      images[i] = img;
    });

    let scrollTween;
    if (canvas && context) {
      scrollTween = gsap.to(imageSeq, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          scrub: 0.15,
          trigger: "#page>canvas",
          start: "top top",
          end: "600% top",
          scroller: "#main",
        },
        onUpdate: render,
      });

      ScrollTrigger.create({
        trigger: "#page>canvas",
        pin: true,
        scroller: "#main",
        start: "top top",
        end: "600% top",
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
      if (scrollTween) scrollTween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div id="page" className="relative h-screen w-screen bg-white overflow-hidden">
      <div id="loop">
        <h1>
          <b>CYBER</b>FICTION IS THE <b><i>REAL</i></b>{" "}
          <span>STORY</span> IN THE <span><i>METAVERSE.</i></span>
        </h1>
        <h1>
          <b>CYBER</b>FICTION IS THE <b><i>REAL</i></b>{" "}
          <span>STORY</span> IN THE <span><i>METAVERSE.</i></span>
        </h1>
      </div>
      <h3 className="absolute top-[55%] left-[5%] text-gray-500 font-light">
        CYBERFICTION AIMS TO BE A DECENTRALIZED COMMUNITY THAT CAN CREATE NEW VALUES
        AND PROFITS THROUGH PLAY IN THE VIRTUAL WORLD.
      </h3>
      <h4 className="absolute top-[62%] left-[25%] font-medium">...SCROLL TO READ</h4>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}
