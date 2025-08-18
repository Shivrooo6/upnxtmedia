import { useEffect, useRef } from "react";

const videoItems = [
  { id: 1, videoUrl: "/video1.mp4", title: "Video 1" },
  { id: 2, videoUrl: "/video2.mp4", title: "Video 2" },
  { id: 3, videoUrl: "/video3.mp4", title: "Video 3" },
  { id: 4, videoUrl: "/video4.mp4", title: "Video 4" },
  { id: 5, videoUrl: "/video5.mp4", title: "Video 5" },
  { id: 5, videoUrl: "/video6.mp4", title: "Video 6" },
  { id: 5, videoUrl: "/video7.mp4", title: "Video 7" },
  { id: 5, videoUrl: "/video8.mp4", title: "Video 8" },
  { id: 5, videoUrl: "/video9.mp4", title: "Video 9" },
];

const PortfolioSection = () => {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer1 = scrollRef1.current;
    const scrollContainer2 = scrollRef2.current;
    if (!scrollContainer1 || !scrollContainer2) return;

    let animationId: number;
    let scrollPosition1 = 0;
    let scrollPosition2 = 0;
    const scrollSpeed = 3.5;

    const animate = () => {
      // First layer: right to left
      scrollPosition1 += scrollSpeed;
      if (scrollPosition1 >= scrollContainer1.scrollWidth / 2) {
        scrollPosition1 = 0;
      }
      scrollContainer1.scrollLeft = scrollPosition1;

      // Second layer: left to right
      scrollPosition2 -= scrollSpeed;
      if (scrollPosition2 <= 0) {
        scrollPosition2 = scrollContainer2.scrollWidth / 2;
      }
      scrollContainer2.scrollLeft = scrollPosition2;

      animationId = requestAnimationFrame(animate);
    };

    scrollPosition2 = scrollContainer2.scrollWidth / 2;
    animationId = requestAnimationFrame(animate);

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => (animationId = requestAnimationFrame(animate));

    scrollContainer1.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer1.addEventListener("mouseleave", handleMouseLeave);
    scrollContainer2.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer2.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer1.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer1.removeEventListener("mouseleave", handleMouseLeave);
      scrollContainer2.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer2.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            Our <span className="gradient-text">Work</span>
          </h2>
        </div>

        {/* First Layer - Right to Left */}
        <div
          ref={scrollRef1}
          className="flex gap-6 overflow-x-auto mb-8"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {[...videoItems, ...videoItems].map((video, index) => (
            <div
              key={`layer1-${video.id}-${index}`}
              className="flex-shrink-0 w-80 h-56 bg-black rounded-xl overflow-hidden shadow-lg"
            >
              {video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  No Video
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Second Layer - Left to Right */}
        <div
          ref={scrollRef2}
          className="flex gap-6 overflow-x-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {[...videoItems, ...videoItems].map((video, index) => (
            <div
              key={`layer2-${video.id}-${index}`}
              className="flex-shrink-0 w-80 h-56 bg-black rounded-xl overflow-hidden shadow-lg"
            >
              {video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  No Video
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
