import { useState } from "react";
import { Video, Camera, Palette, TrendingUp, Code, Smartphone } from "lucide-react";

const services = [
  {
    id: "video-editing",
    icon: Video,
    title: "Video Editing",
    description: "Professional video editing with cinematic quality and storytelling expertise.",
    gradient: "from-primary to-secondary",
    videos: [
      "/video1.mp4",
      "/video2.mp4", 
      "/video3.mp4",
      "/video4.mp4",
      "/video5.mp4",
      "/video6.mp4",
      "/video7.mp4",
      "/video8.mp4",
      "/video9.mp4",
      "/Sick leave pe bhr ghumta hua pkda gya #office 😂😂 #viralshorts #chatgpt #funnyshorts #funnyvideo.mp4",
      "/Simple truth of selling pen.mp4",
      "/When the team keeps testing manager patience 😂😂 #viralshorts #chatgpt #funnyshorts #funnyvideo.mp4"
    ]
  },
  {
    id: "videography",
    icon: Camera,
    title: "Videography & Cinematography",
    description: "Capturing compelling visual stories with state-of-the-art equipment.",
    gradient: "from-secondary to-accent",
    videos: [
      "/Edu tree final updated (1).mp4",
      "/Microplactic final updated.mp4",
      "/paper boat 1 (1).mp4",
      "/updated.mp4"
    ]
  },
  {
    id: "graphic-design",
    icon: Palette,
    title: "Graphic Designing",
    description: "Creative visual designs that communicate your brand message effectively.",
    gradient: "from-accent to-primary",
    videos: [
      "/AQMwADmWjUxW-3EKNIvMjB7pKR4CWDbhXl8NY8wpleYVIK3k7SgtRAtm-e_BIEEoIqVjSyrjQrsLE2ld8ZzniQY4DXOk3H8zeGZGb5I.mp4",
      "/AQNU0xvtpVfkJetCgYVN2GKcSBjLbw7VukZs4GOjo8CBznos2H7zhgHUeO4swRDRA25_SK2ygDzEfR3L0QaRMCsMzJ7O53SjQVo0KX4.mp4"
    ]
  },
  {
    id: "performance-marketing",
    icon: TrendingUp,
    title: "Performance Marketing",
    description: "Data-driven marketing strategies that deliver measurable results.",
    gradient: "from-primary to-accent",
    videos: [
      "/AQNvoZmr6yn29-A1sYwY-vveOwS69dRCeB08C7hJgXzhY3rjEzl3fd0p8oT-TUM85H84VqHoT1nCyCNr8qsqer0St0TEOVSyWgigGoU.mp4",
      "/AQOcO-7WlHppfdC8oBy1gj8xU3Mv6pO91gFyjxbM2uivNGtxC0dVjXF2hYnYmk-VuTSe_lzd_8Elv4_62qnVxxPYUIuQmB4EURvW6gQ.mp4"
    ]
  },
  {
    id: "web-development",
    icon: Code,
    title: "Web Development",
    description: "Modern, responsive websites built with cutting-edge technologies.",
    gradient: "from-secondary to-primary",
    videos: [
      "/AQPfcNgcseCs-YOP-I9mYxvYhqmiD5DfLPVk5fieWFKuxcEKpJN9JTOjhbf5TIkMBgGxwwrHkxqJXggeIhIUXcR7ZwlxOZLxPblZqW4.mp4",
      "/AQPlo4Cw6t8vzssGLszdACaZoQnjYIE7sMJZJ_qcNZtYdcxFu1DpmhA4xKC6qhM_CBhLCOTrkOy0Hx_RCqdilC98pCs8YDWSDiUmz0I.mp4"
    ]
  },
  {
    id: "android-development",
    icon: Smartphone,
    title: "Android App Development",
    description: "Native Android applications with seamless user experiences.",
    gradient: "from-accent to-secondary",
    videos: [
      "/AQPNS4gzXl8bV6ysGup2kZdhaCORgJz8KSkwWTO6smnsxlWo3sN8JOBYAH3fOdOiTg7a3EBTHRlNBlv-S74QnfYXjMyweVo2-Fxmwqs.mp4"
    ]
  }
];

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleServiceClick = (serviceId: string) => {
    setSelectedService(selectedService === serviceId ? null : serviceId);
  };

  const selectedServiceData = selectedService ? services.find(s => s.id === selectedService) : null;

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive digital solutions to transform your business and engage your audience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isSelected = selectedService === service.id;
            return (
              <div
                key={index}
                onClick={() => handleServiceClick(service.id)}
                className={`card-3d bg-card rounded-2xl p-8 hover:bg-gradient-to-br hover:from-card hover:to-muted/50 group cursor-pointer transition-all duration-300 ${
                  isSelected ? 'ring-2 ring-primary shadow-lg scale-105' : ''
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-heading text-xl font-semibold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 text-primary font-medium group-hover:text-accent transition-colors duration-300">
                  {isSelected ? 'Viewing Work ↓' : 'View Work →'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Portfolio Display Section */}
        {selectedServiceData && (
          <div className="bg-card rounded-2xl p-8 shadow-xl border border-border/50">
            <div className="text-center mb-8">
              <h3 className="font-heading text-3xl font-bold mb-4">
                {selectedServiceData.title} <span className="gradient-text">Portfolio</span>
              </h3>
              <p className="text-muted-foreground">
                Check out our latest work in {selectedServiceData.title.toLowerCase()}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {selectedServiceData.videos.map((video, index) => {
                // Extract a clean title from the filename
                const fileName = video.split('/').pop() || '';
                const cleanTitle = fileName
                  .replace('.mp4', '')
                  .replace(/[_-]/g, ' ')
                  .replace(/#[a-zA-Z]+/g, '') // Remove hashtags
                  .replace(/\s+/g, ' ') // Clean up multiple spaces
                  .trim();
                
                return (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    <video
                      src={video}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="font-semibold text-sm max-w-[200px] truncate">
                        {cleanTitle || `${selectedServiceData.title} Work #${index + 1}`}
                      </div>
                      <div className="text-xs text-gray-300">
                        {selectedServiceData.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-8">
              <button
                onClick={() => setSelectedService(null)}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300 font-medium"
              >
                Close Portfolio
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;