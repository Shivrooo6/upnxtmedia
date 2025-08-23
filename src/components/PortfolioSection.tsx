import { useEffect, useRef } from "react";

const featuredVideos = [
  { id: 1, videoUrl: "/video1.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 2, videoUrl: "/video2.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 3, videoUrl: "/video3.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 4, videoUrl: "/video4.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 5, videoUrl: "/video5.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 6, videoUrl: "/video6.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 7, videoUrl: "/video7.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 8, videoUrl: "/video8.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 9, videoUrl: "/video9.mp4", title: "Video Editing", category: "Video Editing" },
  { id: 10, videoUrl: "/Edu tree final updated (1).mp4", title: "Educational Content", category: "Videography" },
  { id: 11, videoUrl: "/Microplactic final updated.mp4", title: "Documentary", category: "Videography" },
  { id: 12, videoUrl: "/paper boat 1 (1).mp4", title: "Creative Content", category: "Videography" },
  { id: 13, videoUrl: "/updated.mp4", title: "Updated Content", category: "Videography" },
  { id: 14, videoUrl: "/Sick leave pe bhr ghumta hua pkda gya #office 😂😂 #viralshorts #chatgpt #funnyshorts #funnyvideo.mp4", title: "Office Comedy", category: "Video Editing" },
  { id: 15, videoUrl: "/Simple truth of selling pen.mp4", title: "Sales Story", category: "Video Editing" },
  { id: 16, videoUrl: "/When the team keeps testing manager patience 😂😂 #viralshorts #chatgpt #funnyshorts #funnyvideo.mp4", title: "Team Comedy", category: "Video Editing" },
  { id: 17, videoUrl: "/AQMwADmWjUxW-3EKNIvMjB7pKR4CWDbhXl8NY8wpleYVIK3k7SgtRAtm-e_BIEEoIqVjSyrjQrsLE2ld8ZzniQY4DXOk3H8zeGZGb5I.mp4", title: "Graphic Design", category: "Graphic Design" },
  { id: 18, videoUrl: "/AQNU0xvtpVfkJetCgYVN2GKcSBjLbw7VukZs4GOjo8CBznos2H7zhgHUeO4swRDRA25_SK2ygDzEfR3L0QaRMCsMzJ7O53SjQVo0KX4.mp4", title: "Creative Graphics", category: "Graphic Design" },
  { id: 19, videoUrl: "/AQNvoZmr6yn29-A1sYwY-vveOwS69dRCeB08C7hJgXzhY3rjEzl3fd0p8oT-TUM85H84VqHoT1nCyCNr8qsqer0St0TEOVSyWgigGoU.mp4", title: "Marketing Campaign", category: "Performance Marketing" },
  { id: 20, videoUrl: "/AQOcO-7WlHppfdC8oBy1gj8xU3Mv6pO91gFyjxbM2uivNGtxC0dVjXF2hYnYmk-VuTSe_lzd_8Elv4_62qnVxxPYUIuQmB4EURvW6gQ.mp4", title: "Digital Marketing", category: "Performance Marketing" },
  { id: 21, videoUrl: "/AQPfcNgcseCs-YOP-I9mYxvYhqmiD5DfLPVk5fieWFKuxcEKpJN9JTOjhbf5TIkMBgGxwwrHkxqJXggeIhIUXcR7ZwlxOZLxPblZqW4.mp4", title: "Web Development", category: "Web Development" },
  { id: 22, videoUrl: "/AQPlo4Cw6t8vzssGLszdACaZoQnjYIE7sMJZJ_qcNZtYdcxFu1DpmhA4xKC6qhM_CBhLCOTrkOy0Hx_RCqdilC98pCs8YDWSDiUmz0I.mp4", title: "Web Project", category: "Web Development" },
  { id: 23, videoUrl: "/AQPNS4gzXl8bV6ysGup2kZdhaCORgJz8KSkwWTO6smnsxlWo3sN8JOBYAH3fOdOiTg7a3EBTHRlNBlv-S74QnfYXjMyweVo2-Fxmwqs.mp4", title: "Mobile App", category: "Android Development" },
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
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of our diverse portfolio across all services. Click on any service above to see more specific work.
          </p>
          <p className="text-lg text-muted-foreground mt-4">
            Total: <span className="font-semibold text-primary">{featuredVideos.length}</span> projects available
          </p>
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
          {[...featuredVideos, ...featuredVideos].map((video, index) => (
            <div
              key={`layer1-${video.id}-${index}`}
              className="flex-shrink-0 w-80 h-56 bg-black rounded-xl overflow-hidden shadow-lg group relative"
            >
              {video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  autoPlay
                  loop
                  muted
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  No Video
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="font-semibold text-sm max-w-[200px] truncate">{video.title}</div>
                <div className="text-xs text-gray-300">{video.category}</div>
              </div>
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
          {[...featuredVideos, ...featuredVideos].map((video, index) => (
            <div
              key={`layer2-${video.id}-${index}`}
              className="flex-shrink-0 w-80 h-56 bg-black rounded-xl overflow-hidden shadow-lg group relative"
            >
              {video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  autoPlay
                  loop
                  muted
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  No Video
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="font-semibold text-sm max-w-[200px] truncate">{video.title}</div>
                <div className="text-xs text-gray-300">{video.category}</div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default PortfolioSection;
