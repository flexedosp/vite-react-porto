import { useState, useEffect } from "react";
import { Fireflies } from "./components/Fireflies";
import { TypingAnimation } from "./components/TypingAnimation";
import { Navbar } from "./components/Navbar";
import { ScrollReveal } from "./components/ScrollReveal";
import { ProjectCarousel } from "./components/ProjectCarousel";
import { ImageLightbox } from "./components/ImageLightbox";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Briefcase,
  Calendar,
  Award,
  GraduationCap,
  Code2,
  Building2,
  Globe,
} from "lucide-react";

// #region Import Images

//Profile Image
import profileImage from "./assets/43fda52aa4dd52f7117cc38e3bcefbed27c2de67.png";

// BNI-SG
import bniSg1 from "./assets/BNI-SG/ss-1.png";
import bniSg2 from "./assets/BNI-SG/ss-2.png";
import bniSg3 from "./assets/BNI-SG/ss-3.png";
import bniSg4 from "./assets/BNI-SG/ss-4.png";
import bniSg5 from "./assets/BNI-SG/ss-5.png";

// Dashboard Transaction Monitoring App
import skkMigas1 from "./assets/Dashboard-Transaction-Monitoring/ss-1.jpeg";
import skkMigas2 from "./assets/Dashboard-Transaction-Monitoring/ss-2.jpeg";

// Dashboard Transaction Distribution App
import bniDistribution1 from "./assets/Dashboard-Transaction-Distribution/ss-1.jpeg";
import bniDistribution2 from "./assets/Dashboard-Transaction-Distribution/ss-2.jpeg";

// C-FEST Mini Program
import cFest1 from "./assets/C-FEST/ss-1.png";
import cFest2 from "./assets/C-FEST/ss-2.png";
import cFest3 from "./assets/C-FEST/ss-3.png";

// E-Revenue API
import eRevenue1 from "./assets/E-Revenue-API/ss-1.jpeg";
import eRevenue2 from "./assets/E-Revenue-API/ss-2.jpeg";

// #endregion Import Images
export default function App() {
  const [showNavbar, setShowNavbar] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);
  const [buttonClicked, setButtonClicked] = useState(false);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxTitle, setLightboxTitle] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100 && buttonClicked) {
        setShowNavbar(true);
      } else {
        setShowNavbar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [buttonClicked]);

  // Prevent scrolling until button is clicked
  useEffect(() => {
    if (!buttonClicked) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [buttonClicked]);

  const scrollToAbout = () => {
    setButtonClicked(true);
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
      setShowNavbar(true);
    }
  };

  const handleTypingComplete = () => {
    setTypingComplete(true);
  };

  // Lightbox handlers
  const openLightbox = (images: string[], index: number, title: string) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxTitle(title);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextLightboxImage = () => {
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
  };

  const previousLightboxImage = () => {
    setLightboxIndex(
      (prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length,
    );
  };

  return (
    <div className="dark bg-black text-white min-h-screen">
      <Navbar isVisible={showNavbar} />

      {/* Image Lightbox */}
      <ImageLightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={nextLightboxImage}
        onPrevious={previousLightboxImage}
        title={lightboxTitle}
      />

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <Fireflies />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl mb-8 tracking-tight">
            <TypingAnimation
              text="Hello, it's Alghifari. Your Best Full Stack Web Developer"
              speed={80}
              onComplete={handleTypingComplete}
            />
          </h1>
          {typingComplete && (
            <button
              onClick={scrollToAbout}
              className="mt-8 px-8 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black rounded-lg hover:from-emerald-500 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/50 animate-fade-in-up"
              style={{
                animation: "fadeInUp 0.6s ease-out",
              }}
            >
              Click here for more info
            </button>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />
      </section>

      {/* About Section - Image-Driven Design */}
      <section
        id="about"
        className="relative min-h-screen py-20 px-4 overflow-hidden"
      >
        {/* Background gradient with profile image influence */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-400/5 to-transparent" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-16 text-center">
              About <span className="text-emerald-400">Me</span>
            </h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image as Design Driver */}
            <ScrollReveal delay={200}>
              <div className="relative">
                {/* Decorative elements influenced by the profile photo */}
                <div className="absolute -top-8 -left-8 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-8 -right-8 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl" />

                <div className="relative">
                  <div className="relative w-full max-w-md mx-auto">
                    {/* Main profile image with cinematic styling */}
                    <div className="relative aspect-square rounded-3xl overflow-hidden border-4 border-emerald-400/30 shadow-2xl shadow-emerald-400/20">
                      <img
                        src={profileImage}
                        alt="Alghifari Arief Noerwangsa"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    {/* Floating info card overlaying the image */}
                    <div className="absolute -bottom-6 -right-6 left-6 backdrop-blur-xl bg-black/40 rounded-2xl p-6 border border-emerald-400/30">
                      <div className="flex items-center gap-3 mb-2">
                        <MapPin className="text-emerald-400" size={20} />
                        <span className="text-white">
                          Jakarta Selatan, DKI Jakarta
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Briefcase className="text-emerald-400" size={20} />
                        <span className="text-white">
                          Full Stack Web Developer
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Content Section */}
            <ScrollReveal delay={400}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl md:text-4xl mb-4">
                    Alghifari Arief{" "}
                    <span className="text-emerald-400">Noerwangsa</span>
                  </h3>
                  <p className="text-emerald-400 text-xl mb-6">
                    Full Stack Web Developer
                  </p>
                </div>

                <div className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10">
                  <p className="text-white/90 leading-relaxed text-lg">
                    I'm a full stack web developer with a degree in Informatics
                    Engineering from Muhammadiyah University Prof. Dr. Hamka.
                    Passionate about{" "}
                    <span className="text-emerald-400">problem-solving</span>,{" "}
                    <span className="text-emerald-400">teamwork</span>, and
                    <span className="text-emerald-400">
                      {" "}
                      continuous learning
                    </span>
                    .
                  </p>
                  <p className="text-white/90 leading-relaxed text-lg mt-4">
                    I have strong interests in programming, video editing, and
                    graphic design, bringing a creative and technical approach
                    to every project.
                  </p>
                </div>

                {/* Contact Info Cards */}
                <div className="grid grid-cols-1 gap-4 mt-8">
                  <a
                    href="mailto:farinoerwangsa@gmail.com"
                    className="flex items-center gap-4 p-4 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
                  >
                    <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                      <Mail className="text-emerald-400" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60 text-sm">Email</p>
                      <p className="text-white group-hover:text-emerald-400 transition-colors">
                        farinoerwangsa@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* <a
                    href="tel:+6285883871977"
                    className="flex items-center gap-4 p-4 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
                  >
                    <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                      <Phone className="text-emerald-400" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60 text-sm">Phone</p>
                      <p className="text-white group-hover:text-emerald-400 transition-colors">
                        +62 858 8387 1977
                      </p>
                    </div>
                  </a> */}

                  <a
                    href="https://s.id/AlghifariLinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
                  >
                    <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                      <Linkedin className="text-emerald-400" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60 text-sm">LinkedIn</p>
                      <p className="text-white group-hover:text-emerald-400 transition-colors">
                        s.id/AlghifariLinkedIn
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-gray-900 to-black"
      >
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-12 text-center">
              Work <span className="text-emerald-400">Experience</span>
            </h2>
          </ScrollReveal>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-emerald-400/50 to-transparent" />

            {/* Experience Items */}
            {[
              {
                title: "Full Stack Developer",
                company: "PT. Bank Negara Indonesia (BNI)",
                period: "Feb 2024 - Present",
                current: true,
                description:
                  "Responsible in web apps development for ministries and other government institute in collaboration with BNI. Especially in Front-End & Back-End development.",
                type: "Full-time",
              },
              {
                title: "Front-End Developer Intern",
                company: "PT. Alpha Solusi Nusantara (Alphasolutra)",
                period: "Feb 2024 - June 2024",
                current: false,
                description:
                  "Design a dashboard website with ASP.NET for client based on UI/UX Design from Team.",
                type: "Internship",
              },
              {
                title: "Web Developer Intern",
                company: "Badan Standarisasi Nasional",
                period: "May 2021 - June 2021",
                current: false,
                description:
                  "Design microsite guest form informatic system for Technical Services Offices",
                type: "Internship",
              },
            ].map((exp, index) => (
              <ScrollReveal key={index} delay={index * 200}>
                <div
                  className={`relative mb-12 md:mb-16 ${index % 2 === 0 ? "md:ml-auto md:pl-12" : "md:mr-auto md:pr-12"} md:w-1/2`}
                >
                  <div className="backdrop-blur-md bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 hover:border-emerald-400/50 transition-all duration-300 ml-12 md:ml-0 hover:transform hover:scale-105">
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-4 md:left-auto top-8 w-4 h-4 ${exp.current ? "bg-emerald-400 animate-pulse" : "bg-emerald-400/60"} rounded-full border-4 border-black`}
                      style={
                        index % 2 === 0
                          ? { right: "-25px" }
                          : { right: "auto", left: "-25px" }
                      }
                    />

                    {exp.current && (
                      <div className="inline-block px-3 py-1 bg-emerald-400/20 text-emerald-400 rounded-full text-xs border border-emerald-400/30 mb-4">
                        Current Position
                      </div>
                    )}

                    <div className="flex items-start gap-2 mb-3">
                      <Calendar
                        className="text-emerald-400 mt-1 flex-shrink-0"
                        size={18}
                      />
                      <span className="text-emerald-400 text-sm">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl mb-2">{exp.title}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <Building2 className="text-white/60" size={18} />
                      <p className="text-white/60">{exp.company}</p>
                    </div>
                    <p className="text-white/80 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="mt-4 inline-block px-3 py-1 bg-white/5 text-white/70 rounded-lg text-xs">
                      {exp.type}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Visual Grid Layout */}
      <section
        id="projects"
        className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-black to-gray-900"
      >
        <div className="container mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-6 text-center">
              Featured <span className="text-emerald-400">Projects</span>
            </h2>
            <p className="text-center text-white/60 mb-12 max-w-2xl mx-auto">
              A showcase of real-world applications built with modern
              technologies and best practices
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Dashboard Transaction Distribution App",
                company: "PT. Bank Negara Indonesia (BNI)",
                description:
                  "As a Frontend Developer, I implemented a transaction distribution app for BNI using Next.js, building reusable UI components (tables, cards, calendars), optimizing client-side performance (code splitting, memoization, and asset optimization), ensuring responsive and accessible layouts, implementing robust form validation and client-side state management, and developing an API client with error handling and caching to securely fetch and synchronize data from backend services.",
                tech: [
                  "Next.js",
                  "React",
                  "Tailwind CSS",
                  "State Management",
                  "API Integration",
                  "Code Splitting",
                ],
                role: "Frontend Developer",
                images: [bniDistribution1, bniDistribution2],
                isPortrait: false,
              },
              {
                title: "Dashboard Transaction Monitoring App",
                company: "SKK Migas x BNI",
                description:
                  "As a frontend developer, I implemented a transaction monitoring dashboard (ASR & Trustee) for SKK Migas using ReactJS-based with microfrontend architecture; built a several remote microfrontends for domain separation, created reusable UI components (transaction table, pie, real-time chart) with centralized state management and lazy loading, developed a API client side for data aggregation and normalization from two sources, and added full-text paging/sorting/search.",
                tech: [
                  "ReactJS",
                  "Microfrontend",
                  "Charts",
                  "API Integration",
                  "Real-time Data",
                ],
                role: "Frontend Developer",
                images: [skkMigas1, skkMigas2],
                isPortrait: false,
              },
              {
                title: "C-FEST Mini Program",
                company: "Campus Project",
                description:
                  "As a front-end developer, I developed a campus mini-program using mPaaS, which was successfully integrated into the Wonde Mini application. I implemented intuitive mobile UI/UX designs—covering layout, forms, and navigation—and developed multiple pages based on Figma designs, ensuring visual consistency and seamless user experience.",
                tech: ["mPaaS", "Mobile UI/UX", "Figma", "Mini Program"],
                role: "Frontend Developer",
                images: [cFest1, cFest2, cFest3],
                isPortrait: true, // Mobile app - portrait orientation
              },
              {
                title: "E-Revenue API",
                company: "Campus Integration",
                description:
                  "As a back-end developer, I designed and implemented a RESTful API using IBM WebMethods to access campus transaction information from BNI; developed endpoint specifications (request/response, error handling), Swagger documentation, and conducted integration tests and basic load tests.",
                tech: [
                  "IBM WebMethods",
                  "REST API",
                  "Swagger",
                  "Integration Testing",
                ],
                role: "Backend Developer",
                images: [eRevenue1, eRevenue2],
                isPortrait: false,
              },
              {
                title: "BNI SG Website",
                company: "PT. Bank Negara Indonesia (BNI)",
                description:
                  "As a Frontend developer, I developed a website for BNI-SG using ASP-NET implemented responsive UI components based on Figma designs,  integrated to backend API Services, optimized UI performance, & ensured security best practices in frontend",
                tech: ["ASP.NET", "Bootstrap"],
                role: "Frontend Developer",
                images: [bniSg1, bniSg2, bniSg3, bniSg4, bniSg5],
                isPortrait: false,
              },
            ].map((project, index) => {
              return (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="backdrop-blur-md bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group h-full flex flex-col">
                    {/* Project Image Slider */}
                    <div
                      className={`relative overflow-hidden ${project.isPortrait ? "h-96" : "h-56"}`}
                    >
                      <ProjectCarousel
                        images={project.images}
                        title={project.title}
                        isPortrait={project.isPortrait}
                        onImageClick={(index) =>
                          openLightbox(project.images, index, project.title)
                        }
                      />
                      <span className="absolute top-4 right-4 z-20 text-xs text-white/90 bg-emerald-400/20 backdrop-blur-sm px-3 py-1 rounded-full border border-emerald-400/30">
                        {project.role}
                      </span>
                    </div>

                    {/* Project Content */}
                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                          <Code2 className="text-emerald-400" size={24} />
                        </div>
                      </div>

                      <h3 className="text-xl md:text-2xl mb-2 group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-emerald-400/80 text-sm mb-4 flex items-center gap-2">
                        <Building2 size={14} />
                        {project.company}
                      </p>
                      <p className="text-white/70 text-sm leading-relaxed mb-6 flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tech.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-emerald-400/10 text-emerald-400 rounded-full text-xs border border-emerald-400/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 
            ========================================
            Image List Helper - For Manual Replacement
            ========================================
            
            Replace the 'images' array in each project object above with your own screenshot URLs.
            
            Project 1: Dashboard Transaction Distribution App
            - Add multiple landscape/horizontal screenshots of your dashboard
            - isPortrait: false (landscape images)
            
            Project 2: Dashboard Transaction Monitoring App
            - Add multiple landscape/horizontal screenshots
            - isPortrait: false (landscape images)
            
            Project 3: C-FEST Mini Program
            - Add multiple portrait/vertical mobile screenshots
            - isPortrait: true (portrait images for mobile)
            
            Project 4: E-Revenue API
            - Add screenshots (API documentation, Swagger UI, etc.)
            - isPortrait: false (landscape images)
            
            The slider will automatically handle the images with auto-play and navigation arrows.
            ========================================
          */}
        </div>
      </section>

      {/* Skills Section - Organized by Category */}
      <section
        id="skills"
        className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-gray-900 to-black"
      >
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-12 text-center">
              Technical <span className="text-emerald-400">Skills</span>
            </h2>
          </ScrollReveal>

          {/* Hard Skills */}
          <ScrollReveal delay={200}>
            <div className="mb-12">
              <h3 className="text-2xl mb-6 text-emerald-400 flex items-center gap-3">
                <Code2 size={28} />
                Hard Skills
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  "HTML",
                  "CSS",
                  "JavaScript",
                  "PHP",
                  "Bootstrap",
                  "Tailwind",
                  "CodeIgniter",
                  "Laravel",
                  "ReactJS",
                  "NextJS",
                  "StrapJS",
                  "ExpressJS",
                  "ElectronJS",
                  "ASP.NET",
                  "mPaaS",
                  "Docker",
                  "APEX Oracle",
                  "Elastic Kibana",
                  "RPA UiPath",
                  "IBM Webmethod",
                ].map((skill, i) => (
                  <div
                    key={i}
                    className="backdrop-blur-md bg-white/5 rounded-xl p-4 border border-white/10 hover:border-emerald-400/50 transition-all duration-300 hover:transform hover:scale-105 text-center"
                  >
                    <span className="text-white/90">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Soft Skills */}
          <ScrollReveal delay={400}>
            <div className="mb-12">
              <h3 className="text-2xl mb-6 text-emerald-400 flex items-center gap-3">
                <Award size={28} />
                Soft Skills
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "Teamwork",
                  "Initiative",
                  "Creativity",
                  "Communicative",
                  "Attention to Details",
                  "Time Management",
                ].map((skill, i) => (
                  <div
                    key={i}
                    className="backdrop-blur-md bg-white/5 rounded-xl p-4 border border-white/10 hover:border-emerald-400/50 transition-all duration-300 flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                    <span className="text-white/90">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Language Skills */}
          <ScrollReveal delay={600}>
            <div>
              <h3 className="text-2xl mb-6 text-emerald-400 flex items-center gap-3">
                <Globe size={28} />
                Language Skills
              </h3>
              <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
                <div className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h4 className="text-xl mb-3">Indonesia</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 rounded-full"
                        style={{ width: "100%" }}
                      />
                    </div>
                    <span className="text-emerald-400">Fluent</span>
                  </div>
                </div>
                <div className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h4 className="text-xl mb-3">English</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 rounded-full"
                        style={{ width: "60%" }}
                      />
                    </div>
                    <span className="text-emerald-400">Intermediate</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-black to-gray-900"
      >
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-12 text-center">
              <span className="text-emerald-400">Education</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="backdrop-blur-md bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 hover:border-emerald-400/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="p-4 bg-emerald-400/10 rounded-2xl">
                  <GraduationCap className="text-emerald-400" size={48} />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl mb-3">
                    Bachelor of Engineering
                  </h3>
                  <p className="text-emerald-400 text-xl mb-4">
                    The Universities of Muhammadiyah Prof. Dr. Hamka
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="flex items-center gap-2 text-white/70">
                      <Calendar size={18} />
                      <span>2018 - 2023</span>
                    </div>
                    <div className="px-4 py-2 bg-emerald-400/20 text-emerald-400 rounded-lg border border-emerald-400/30">
                      GPA: 3.59 / 4.00
                    </div>
                  </div>

                  <div className="backdrop-blur-md bg-white/5 rounded-xl p-6 border border-white/10">
                    <h4 className="text-lg mb-3 text-emerald-400">
                      Final Project
                    </h4>
                    <p className="text-white/80 leading-relaxed">
                      Design of an Anti-Termite Services Information System
                      <br />
                      <span className="text-white/60 text-sm">
                        (Case study: Reksa Upakara Griya)
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Awards Section */}
      <section
        id="awards"
        className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-gray-900 to-black"
      >
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-12 text-center">
              Honors & <span className="text-emerald-400">Certifications</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "CodeIgniter 4 Web Development",
                organization: "buildwithangga",
                date: "Oct 2023",
                icon: Award,
              },
              {
                title: "IT Support Specialist",
                organization: "Google x FGA Digitalent Scholarship Kominfo",
                date: "Aug 2023",
                icon: Award,
              },
              {
                title: "Full Stack Development, CI/CD, and Cloud Engineering",
                organization:
                  "Zenius Education x Kampus Merdeka Kemdikbudristekdikti",
                date: "July 2022",
                icon: Award,
              },
              {
                title: "Complete Web Designer with Figma",
                organization: "buildwithangga",
                date: "April 2022",
                icon: Award,
              },
            ].map((award, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-emerald-400/50 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-emerald-400/10 rounded-lg flex-shrink-0">
                      <Award className="text-emerald-400" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-lg md:text-xl">{award.title}</h3>
                        <span className="text-emerald-400 text-sm whitespace-nowrap">
                          {award.date}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {award.organization}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-black to-gray-900"
      >
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl mb-12 text-center">
              Get In <span className="text-emerald-400">Touch</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="backdrop-blur-md bg-white/5 rounded-2xl p-8 md:p-12 border border-white/10">
              <p className="text-center text-white/80 mb-12 text-lg">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision. Let's build something
                amazing together!
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <a
                  href="mailto:farinoerwangsa@gmail.com"
                  className="flex items-center gap-4 p-6 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
                >
                  <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                    <Mail className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-1">Email</p>
                    <p className="text-white group-hover:text-emerald-400 transition-colors">
                      farinoerwangsa@gmail.com
                    </p>
                  </div>
                </a>

                {/* <a
                  href="tel:+6285883871977"
                  className="flex items-center gap-4 p-6 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
                >
                  <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                    <Phone className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-1">Phone</p>
                    <p className="text-white group-hover:text-emerald-400 transition-colors">
                      +62 858 8387 1977
                    </p>
                  </div>
                </a> */}

                <a
                  href="https://s.id/AlghifariLinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 group"
                >
                  <div className="p-3 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                    <Linkedin className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-1">LinkedIn</p>
                    <p className="text-white group-hover:text-emerald-400 transition-colors">
                      AlghifariLinkedIn
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-6 backdrop-blur-md bg-white/5 rounded-xl border border-white/10">
                  <div className="p-3 bg-emerald-400/10 rounded-lg">
                    <MapPin className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-1">Location</p>
                    <p className="text-white">Jakarta Selatan, DKI Jakarta</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-6">
                <a
                  href="https://s.id/AlghifariLinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 backdrop-blur-md bg-white/5 rounded-lg border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-400/10 transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin
                    className="text-white group-hover:text-emerald-400 transition-colors"
                    size={24}
                  />
                </a>
                <a
                  href="mailto:farinoerwangsa@gmail.com"
                  className="p-4 backdrop-blur-md bg-white/5 rounded-lg border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-400/10 transition-all duration-300 group"
                  aria-label="Email"
                >
                  <Mail
                    className="text-white group-hover:text-emerald-400 transition-colors"
                    size={24}
                  />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Footer */}
          <div className="mt-20 text-center text-white/40 text-sm">
            <p>© 2026 Alghifari Arief Noerwangsa. All rights reserved.</p>
            <p className="mt-2">Built with React + Vite + Tailwind CSS</p>
          </div>
        </div>
      </section>

      {/* Add CSS Animation for button */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
