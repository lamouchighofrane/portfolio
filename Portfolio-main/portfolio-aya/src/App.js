import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Code,
  Award,
  Briefcase,
  GraduationCap,
  Github,
  Linkedin,
  Globe,
  Sparkles,
  Zap,
  Database,
  Server,
  Smartphone,
  Palette,
  Menu,
  X,
  ArrowRight,
  Download,
  Terminal,
  Layers,
  Box,
  Book,
  Target,
  Star,
  TrendingUp,
  Users,
  Coffee,
  Heart,
  Rocket,
  Brain,
  Circle,
} from "lucide-react";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState("fr");
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 2500);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ["home", "about", "experience", "projects", "skills", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const SkillIcon = ({ name }) => {
    const icons = {
      "JavaScript": { bg: "bg-yellow-500", text: "JS", border: "border-yellow-600" },
      "TypeScript": { bg: "bg-blue-600", text: "TS", border: "border-blue-700" },
      "Python": { bg: "bg-blue-500", text: "PY", border: "border-blue-600" },
      "Java": { bg: "bg-red-600", text: "JA", border: "border-red-700" },
      "PHP": { bg: "bg-indigo-600", text: "PHP", border: "border-indigo-700" },
      "C": { bg: "bg-gray-600", text: "C", border: "border-gray-700" },
      "C#": { bg: "bg-purple-600", text: "C#", border: "border-purple-700" },
      "Kotlin": { bg: "bg-orange-600", text: "KT", border: "border-orange-700" },
      "Angular": { bg: "bg-red-600", text: "NG", border: "border-red-700" },
      "React Native": { bg: "bg-cyan-500", text: "RN", border: "border-cyan-600" },
      "Django": { bg: "bg-green-700", text: "DJ", border: "border-green-800" },
      "Spring Boot": { bg: "bg-green-600", text: "SB", border: "border-green-700" },
      "Node.js": { bg: "bg-green-600", text: "NODE", border: "border-green-700" },
      "Bootstrap": { bg: "bg-purple-600", text: "BS", border: "border-purple-700" },
      "Tailwind CSS": { bg: "bg-cyan-500", text: "TW", border: "border-cyan-600" },
      "MySQL": { bg: "bg-blue-600", text: "SQL", border: "border-blue-700" },
      "MongoDB": { bg: "bg-green-600", text: "MDB", border: "border-green-700" },
      "SQL": { bg: "bg-blue-700", text: "SQL", border: "border-blue-800" },
      "Git & GitHub": { bg: "bg-gray-800", text: "GIT", border: "border-gray-900" },
      "VS Code": { bg: "bg-blue-600", text: "VSC", border: "border-blue-700" },
      "Postman": { bg: "bg-orange-600", text: "PM", border: "border-orange-700" },
      "STS": { bg: "bg-green-600", text: "STS", border: "border-green-700" },
      "Talend": { bg: "bg-purple-600", text: "TL", border: "border-purple-700" },
      "HTML5": { bg: "bg-orange-600", text: "H5", border: "border-orange-700" },
      "CSS3": { bg: "bg-blue-600", text: "CSS", border: "border-blue-700" },
      "Android (Kotlin)": { bg: "bg-green-600", text: "AND", border: "border-green-700" },
      "REST API": { bg: "bg-indigo-600", text: "API", border: "border-indigo-700" },
    };
    
    const icon = icons[name] || { bg: "bg-gray-600", text: name.slice(0, 3).toUpperCase(), border: "border-gray-700" };
    
    return (
      <div className={`${icon.bg} ${icon.border} border-2 rounded-lg px-3 py-1.5 font-bold text-white text-xs shadow-lg transform transition-all duration-300 hover:scale-125 hover:rotate-3 hover:shadow-2xl`}>
        {icon.text}
      </div>
    );
  };

  const content = {
    fr: {
      nav: ["Accueil", "À Propos", "Expérience", "Projets", "Compétences", "Contact"],
      hero: {
        badge: "Développeuse Full Stack & IA",
        greeting: "Bonjour ! Je suis",
        name: "Ghofrane Lamouchi",
        title: "Développeuse Full Stack",
        subtitle: "Passionnée par l'Innovation Technologique",
        description: "Étudiante en systèmes d'information, spécialisée dans le développement web moderne et l'intelligence artificielle. Je transforme des idées créatives en solutions digitales performantes.",
        cta1: "Découvrir mon travail",
        cta2: "Me contacter",
        downloadCV: "Télécharger CV",
        stats: [
          { value: "15+", label: "Projets Réalisés", icon: Rocket },
          { value: "3+", label: "Années d'Études", icon: GraduationCap },
          { value: "10+", label: "Technologies", icon: Code },
        ]
      },
      about: {
        title: "À Propos de Moi",
        subtitle: "Passion, Créativité & Innovation",
        intro: "Je suis Ghofrane Lamouchi, étudiante en troisième année de Licence Appliquée en Développement des Systèmes d'Information à l'ISET Jendouba.",
        description: "Passionnée par la programmation, le développement web et l'intelligence artificielle, je m'investis pleinement dans des projets techniques innovants. Ma curiosité naturelle et mon attention aux détails me poussent à explorer constamment de nouvelles technologies et méthodologies.",
        mission: "Ma mission est de créer des solutions digitales qui allient performance technique, design élégant et expérience utilisateur exceptionnelle.",
        qualities: [
          { icon: Sparkles, title: "Créative", desc: "Solutions innovantes et originales" },
          { icon: Target, title: "Rigoureuse", desc: "Attention aux moindres détails" },
          { icon: TrendingUp, title: "Persévérante", desc: "Engagement total dans mes projets" },
          { icon: Users, title: "Collaborative", desc: "Excellente en travail d'équipe" },
        ],
        cards: [
          { icon: MapPin, title: "Localisation", value: "Bizerte, Tunisie" },
          { icon: GraduationCap, title: "Formation", value: "ISET Jendouba" },
          { icon: Code, title: "Spécialisation", value: "Full Stack & IA" },
          { icon: Coffee, title: "Status", value: "Recherche Stage PFE" },
        ]
      },
      experience: {
        title: "Mon Parcours",
        subtitle: "Expériences Professionnelles",
        items: [
          {
            title: "Stage Développement Web (Perfectionnement)",
            company: "PLM Resources",
            location: "Bizerte",
            period: "Janvier 2025 - Février 2025",
            description: "Conception et développement de PLM Academy, une plateforme web de certification permettant aux utilisateurs d'obtenir des certificats après avoir réussi des examens.",
            achievements: [
              "Système complet de gestion des utilisateurs et certifications",
              "Génération automatique de certificats personnalisés",
              "Interface moderne et intuitive avec UX optimisée",
            ],
            tech: ["PHP", "MySQL", "JavaScript", "CSS"],
            type: "advanced"
          },
          {
            title: "Stage Développement Web (Initiation)",
            company: "STEG",
            location: "Bizerte",
            period: "Janvier 2024 - Février 2024",
            description: "Introduction aux pratiques professionnelles de développement web et découverte des méthodologies de travail en entreprise.",
            achievements: [
              "Apprentissage des bonnes pratiques de développement",
              "Collaboration avec une équipe technique",
              "Découverte des outils professionnels",
            ],
            tech: ["HTML", "CSS", "JavaScript"],
            type: "intro"
          }
        ]
      },
      projects: {
        title: "Mes Projets",
        subtitle: "Créations & Réalisations",
        items: [
          {
            title: "Application Mobile Gestion Médecin",
            year: "2025",
            category: "Mobile & Backend",
            description: "Application mobile complète dédiée à la gestion des services médicaux et à la communication médecin-patient avec système de téléconsultation.",
            features: [
              "Prise de rendez-vous médicaux en ligne",
              "Consultation médicale à distance (télémédecine)",
              "Gestion des profils médecins et spécialisations",
            ],
            tech: ["Spring Boot", "React Native", "MySQL", "REST API"],
            icon: Smartphone,
            color: "from-emerald-400 to-cyan-500"
          },
          {
            title: "Plateforme E-commerce Complète",
            year: "2025",
            category: "Full Stack Web",
            description: "Application e-commerce moderne avec système complet de gestion produits, authentification sécurisée et interface responsive.",
            features: [
              "Système d'authentification et autorisation",
              "Gestion complète du catalogue produits",
              "Panier d'achat et processus de paiement",
            ],
            tech: ["Django", "Python", "MySQL", "Bootstrap"],
            icon: Globe,
            color: "from-violet-400 to-purple-500"
          },
          {
            title: "Application Gestion des Salles",
            year: "2025",
            category: "Web Application",
            description: "Solution web pour la gestion intelligente des réservations de salles avec vue calendrier et système de disponibilité.",
            features: [
              "Réservation de salles en temps réel",
              "Suivi de disponibilité automatique",
              "Gestion des rôles (utilisateur/admin)",
            ],
            tech: ["Django", "Python", "MySQL", "JavaScript"],
            icon: Layers,
            color: "from-amber-400 to-orange-500"
          },
          {
            title: "Jeu Pierre-Papier-Ciseaux",
            year: "2025",
            category: "Web Game",
            description: "Application web interactive avec API RESTful, intelligence artificielle de jeu et système de suivi des scores.",
            features: [
              "IA de jeu sophistiquée",
              "Suivi des scores et statistiques",
              "Interface responsive et fluide",
            ],
            tech: ["Spring Boot", "Angular", "TypeScript"],
            icon: Box,
            color: "from-pink-400 to-rose-500"
          },
          {
            title: "Application Bloc-Notes Mobile",
            year: "2025",
            category: "Mobile App",
            description: "Application mobile élégante pour la prise de notes avec système de catégorisation et accès hors ligne.",
            features: [
              "Création/édition/suppression de notes",
              "Système de catégories et tags",
              "Recherche rapide et intuitive",
            ],
            tech: ["React Native", "AsyncStorage"],
            icon: Book,
            color: "from-blue-400 to-indigo-500"
          },
          {
            title: "Site E-commerce Initial",
            year: "2024",
            category: "Web Platform",
            description: "Première plateforme e-commerce avec système d'authentification et panneau d'administration complet.",
            features: [
              "Inscription et authentification utilisateurs",
              "Catalogue avec recherche et filtrage",
              "Panier d'achat fonctionnel",
            ],
            tech: ["PHP", "MySQL", "JavaScript", "CSS"],
            icon: Globe,
            color: "from-teal-400 to-cyan-500"
          },
        ]
      },
      skills: {
        title: "Compétences Techniques",
        subtitle: "Technologies & Outils Maîtrisés",
        categories: [
          {
            title: "Langages de Programmation",
            icon: Code,
            color: "from-blue-500 to-cyan-500",
            items: [
              { name: "JavaScript", level: 90 },
              { name: "TypeScript", level: 85 },
              { name: "Python", level: 88 },
              { name: "Java", level: 82 },
              { name: "PHP", level: 85 },
              { name: "C", level: 75 },
              { name: "C#", level: 70 },
              { name: "Kotlin", level: 72 },
            ]
          },
          {
            title: "Frameworks & Bibliothèques",
            icon: Layers,
            color: "from-purple-500 to-pink-500",
            items: [
              { name: "Angular", level: 88 },
              { name: "React Native", level: 85 },
              { name: "Django", level: 82 },
              { name: "Spring Boot", level: 80 },
              { name: "Node.js", level: 78 },
              { name: "Bootstrap", level: 90 },
              { name: "Tailwind CSS", level: 92 },
            ]
          },
          {
            title: "Mobile & Backend",
            icon: Smartphone,
            color: "from-emerald-500 to-teal-500",
            items: [
              { name: "React Native", level: 85 },
              { name: "Android (Kotlin)", level: 70 },
              { name: "Spring Boot", level: 80 },
              { name: "Django", level: 82 },
              { name: "REST API", level: 88 },
            ]
          },
          {
            title: "Bases de Données",
            icon: Database,
            color: "from-orange-500 to-red-500",
            items: [
              { name: "MySQL", level: 88 },
              { name: "MongoDB", level: 75 },
              { name: "SQL", level: 85 },
            ]
          },
          {
            title: "Outils & Plateformes",
            icon: Terminal,
            color: "from-indigo-500 to-purple-500",
            items: [
              { name: "Git & GitHub", level: 90 },
              { name: "VS Code", level: 95 },
              { name: "Postman", level: 85 },
              { name: "STS", level: 80 },
              { name: "Talend", level: 70 },
            ]
          },
          {
            title: "Design & UI/UX",
            icon: Palette,
            color: "from-pink-500 to-rose-500",
            items: [
              { name: "HTML5", level: 95 },
              { name: "CSS3", level: 92 },
              { name: "Bootstrap", level: 90 },
              { name: "Tailwind CSS", level: 92 },
            ]
          }
        ],
        softSkills: {
          title: "Qualités Professionnelles",
          items: [
            "Curieuse", "Disciplinée", "Rigoureuse", "Perfectionniste",
            "Honnête", "Ponctuelle", "Enthousiaste", "Méthodique"
          ]
        },
        languages: {
          title: "Langues",
          items: [
            { lang: "Arabe", level: "Langue Maternelle", flag: "🇹🇳" },
            { lang: "Français", level: "Courant", flag: "🇫🇷" },
            { lang: "Anglais", level: "B2", flag: "🇬🇧" },
            { lang: "Espagnol", level: "Élémentaire", flag: "🇪🇸" },
          ]
        }
      },
      contact: {
        title: "Travaillons Ensemble",
        subtitle: "Prête à collaborer sur des projets innovants",
        cta: "N'hésitez pas à me contacter pour discuter d'opportunités professionnelles ou de collaboration sur des projets passionnants.",
        availability: "Actuellement disponible pour un stage PFE",
      },
      footer: {
        rights: "Tous droits réservés.",
        made: "Conçu avec",
        and: "et beaucoup de",
        by: "par Ghofrane Lamouchi"
      }
    },
    en: {
      nav: ["Home", "About", "Experience", "Projects", "Skills", "Contact"],
      hero: {
        badge: "Full Stack Developer & AI",
        greeting: "Hello! I'm",
        name: "Ghofrane Lamouchi",
        title: "Full Stack Developer",
        subtitle: "Passionate About Technological Innovation",
        description: "Information Systems student specialized in modern web development and artificial intelligence. I transform creative ideas into high-performance digital solutions.",
        cta1: "Discover my work",
        cta2: "Contact me",
        downloadCV: "Download CV",
        stats: [
          { value: "15+", label: "Projects Completed", icon: Rocket },
          { value: "3+", label: "Years of Study", icon: GraduationCap },
          { value: "10+", label: "Technologies", icon: Code },
        ]
      },
      about: {
        title: "About Me",
        subtitle: "Passion, Creativity & Innovation",
        intro: "I'm Ghofrane Lamouchi, a third-year student pursuing an Applied Bachelor's Degree in Information Systems Development at ISET Jendouba.",
        description: "Passionate about programming, web development, and artificial intelligence, I'm fully committed to innovative technical projects. My natural curiosity and attention to detail drive me to constantly explore new technologies and methodologies.",
        mission: "My mission is to create digital solutions that combine technical performance, elegant design, and exceptional user experience.",
        qualities: [
          { icon: Sparkles, title: "Creative", desc: "Innovative and original solutions" },
          { icon: Target, title: "Rigorous", desc: "Attention to every detail" },
          { icon: TrendingUp, title: "Persistent", desc: "Total commitment to projects" },
          { icon: Users, title: "Collaborative", desc: "Excellent team player" },
        ],
        cards: [
          { icon: MapPin, title: "Location", value: "Bizerte, Tunisia" },
          { icon: GraduationCap, title: "Education", value: "ISET Jendouba" },
          { icon: Code, title: "Specialization", value: "Full Stack & AI" },
          { icon: Coffee, title: "Status", value: "Seeking PFE Internship" },
        ]
      },
      experience: {
        title: "My Journey",
        subtitle: "Professional Experience",
        items: [
          {
            title: "Web Development Internship (Advanced)",
            company: "PLM Resources",
            location: "Bizerte",
            period: "January 2025 - February 2025",
            description: "Design and development of PLM Academy, a web certification platform allowing users to obtain certificates after passing exams.",
            achievements: [
              "Complete user and certification management system",
              "Automatic generation of personalized certificates",
              "Modern and intuitive interface with optimized UX",
            ],
            tech: ["PHP", "MySQL", "JavaScript", "CSS"],
            type: "advanced"
          },
          {
            title: "Web Development Internship (Introductory)",
            company: "STEG",
            location: "Bizerte",
            period: "January 2024 - February 2024",
            description: "Introduction to professional web development practices and discovery of work methodologies in a company.",
            achievements: [
              "Learning development best practices",
              "Collaboration with a technical team",
              "Discovery of professional tools",
            ],
            tech: ["HTML", "CSS", "JavaScript"],
            type: "intro"
          }
        ]
      },
      projects: {
        title: "My Projects",
        subtitle: "Creations & Achievements",
        items: [
          {
            title: "Doctor Management Mobile App",
            year: "2025",
            category: "Mobile & Backend",
            description: "Complete mobile application dedicated to medical services management and doctor-patient communication with telemedicine system.",
            features: [
              "Online medical appointment booking",
              "Remote medical consultation (telemedicine)",
              "Doctor profiles and specializations management",
            ],
            tech: ["Spring Boot", "React Native", "MySQL", "REST API"],
            icon: Smartphone,
            color: "from-emerald-400 to-cyan-500"
          },
          {
            title: "Complete E-commerce Platform",
            year: "2025",
            category: "Full Stack Web",
            description: "Modern e-commerce application with complete product management system, secure authentication and responsive interface.",
            features: [
              "Authentication and authorization system",
              "Complete product catalog management",
              "Shopping cart and payment process",
            ],
            tech: ["Django", "Python", "MySQL", "Bootstrap"],
            icon: Globe,
            color: "from-violet-400 to-purple-500"
          },
          {
            title: "Room Management Application",
            year: "2025",
            category: "Web Application",
            description: "Web solution for smart room booking management with calendar view and availability system.",
            features: [
              "Real-time room booking",
              "Automatic availability tracking",
              "Role management (user/admin)",
            ],
            tech: ["Django", "Python", "MySQL", "JavaScript"],
            icon: Layers,
            color: "from-amber-400 to-orange-500"
          },
          {
            title: "Rock Paper Scissors Game",
            year: "2025",
            category: "Web Game",
            description: "Interactive web application with RESTful API, sophisticated game AI and score tracking system.",
            features: [
              "Sophisticated game AI",
              "Score tracking and statistics",
              "Responsive and smooth interface",
            ],
            tech: ["Spring Boot", "Angular", "TypeScript"],
            icon: Box,
            color: "from-pink-400 to-rose-500"
          },
          {
            title: "Personal Notes Mobile App",
            year: "2025",
            category: "Mobile App",
            description: "Elegant mobile application for note-taking with categorization system and offline access.",
            features: [
              "Create/edit/delete notes",
              "Categories and tags system",
              "Quick and intuitive search",
            ],
            tech: ["React Native", "AsyncStorage"],
            icon: Book,
            color: "from-blue-400 to-indigo-500"
          },
          {
            title: "Initial E-commerce Site",
            year: "2024",
            category: "Web Platform",
            description: "First e-commerce platform with authentication system and complete admin panel.",
            features: [
              "User registration and authentication",
              "Catalog with search and filtering",
              "Functional shopping cart",
            ],
            tech: ["PHP", "MySQL", "JavaScript", "CSS"],
            icon: Globe,
            color: "from-teal-400 to-cyan-500"
          },
        ]
      },
      skills: {
        title: "Technical Skills",
        subtitle: "Mastered Technologies & Tools",
        categories: [
          {
            title: "Programming Languages",
            icon: Code,
            color: "from-blue-500 to-cyan-500",
            items: [
              { name: "JavaScript", level: 90 },
              { name: "TypeScript", level: 85 },
              { name: "Python", level: 88 },
              { name: "Java", level: 82 },
              { name: "PHP", level: 85 },
              { name: "C", level: 75 },
              { name: "C#", level: 70 },
              { name: "Kotlin", level: 72 },
            ]
          },
          {
            title: "Frameworks & Libraries",
            icon: Layers,
            color: "from-purple-500 to-pink-500",
            items: [
              { name: "Angular", level: 88 },
              { name: "React Native", level: 85 },
              { name: "Django", level: 82 },
              { name: "Spring Boot", level: 80 },
              { name: "Node.js", level: 78 },
              { name: "Bootstrap", level: 90 },
              { name: "Tailwind CSS", level: 92 },
            ]
          },
          {
            title: "Mobile & Backend",
            icon: Smartphone,
            color: "from-emerald-500 to-teal-500",
            items: [
              { name: "React Native", level: 85 },
              { name: "Android (Kotlin)", level: 70 },
              { name: "Spring Boot", level: 80 },
              { name: "Django", level: 82 },
              { name: "REST API", level: 88 },
            ]
          },
          {
            title: "Databases",
            icon: Database,
            color: "from-orange-500 to-red-500",
            items: [
              { name: "MySQL", level: 88 },
              { name: "MongoDB", level: 75 },
              { name: "SQL", level: 85 },
            ]
          },
          {
            title: "Tools & Platforms",
            icon: Terminal,
            color: "from-indigo-500 to-purple-500",
            items: [
              { name: "Git & GitHub", level: 90 },
              { name: "VS Code", level: 95 },
              { name: "Postman", level: 85 },
              { name: "STS", level: 80 },
              { name: "Talend", level: 70 },
            ]
          },
          {
            title: "Design & UI/UX",
            icon: Palette,
            color: "from-pink-500 to-rose-500",
            items: [
              { name: "HTML5", level: 95 },
              { name: "CSS3", level: 92 },
              { name: "Bootstrap", level: 90 },
              { name: "Tailwind CSS", level: 92 },
            ]
          }
        ],
        softSkills: {
          title: "Professional Qualities",
          items: [
            "Curious", "Disciplined", "Rigorous", "Perfectionist",
            "Honest", "Punctual", "Enthusiastic", "Methodical"
          ]
        },
        languages: {
          title: "Languages",
          items: [
            { lang: "Arabic", level: "Native", flag: "🇹🇳" },
            { lang: "French", level: "Fluent", flag: "🇫🇷" },
            { lang: "English", level: "B2", flag: "🇬🇧" },
            { lang: "Spanish", level: "Elementary", flag: "🇪🇸" },
          ]
        }
      },
      contact: {
        title: "Let's Work Together",
        subtitle: "Ready to collaborate on innovative projects",
        cta: "Feel free to contact me to discuss professional opportunities or collaboration on exciting projects.",
        availability: "Currently available for a PFE internship",
      },
      footer: {
        rights: "All rights reserved.",
        made: "Made with",
        and: "and lots of",
        by: "by Ghofrane Lamouchi"
      }
    }
  };

  const t = content[language];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20 animate-gradient-shift"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-float-slow"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <div className="relative inline-block mb-8">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 border-4 border-transparent border-t-purple-500 border-r-pink-500 rounded-full animate-spin-slow"></div>
            </div>
            {/* Middle rotating ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 border-4 border-transparent border-b-blue-500 border-l-cyan-500 rounded-full animate-spin-reverse"></div>
            </div>
            {/* Center icon */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-full blur-xl animate-pulse-slow"></div>
              <Sparkles className="relative text-white animate-pulse z-10" size={48} />
            </div>
          </div>
          
          <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-4 animate-pulse">
            Ghofrane Lamouchi
          </h2>
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-ping"></div>
            <p className="text-lg">Chargement du portfolio</p>
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
          </div>
          
          {/* Loading bar */}
          <div className="mt-8 w-64 h-1 bg-gray-800 rounded-full overflow-hidden mx-auto">
            <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-loading-bar"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Custom Cursor */}
      <div 
        className="fixed w-8 h-8 pointer-events-none z-50 mix-blend-difference transition-all duration-200"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className={`w-full h-full rounded-full border-2 border-white ${cursorVariant === 'hover' ? 'scale-150' : 'scale-100'} transition-transform duration-200`}></div>
      </div>

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/10 via-pink-900/10 to-blue-900/10 animate-gradient-shift"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-700 ${scrolled ? "bg-black/80 backdrop-blur-2xl shadow-2xl border-b border-purple-500/20" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse-slow"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center font-bold text-2xl border-2 border-white/20 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-300">GL</span>
                </div>
              </div>
              <button 
                onClick={() => setLanguage(language === "fr" ? "en" : "fr")} 
                className="px-5 py-3 text-sm bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10 backdrop-blur-xl font-bold hover:scale-110 transform duration-300 hover:border-purple-500/50"
              >
                {language === "fr" ? "🇬🇧 EN" : "🇫🇷 FR"}
              </button>
            </div>
            
            <div className="hidden md:flex items-center space-x-2">
              {t.nav.map((label, idx) => {
                const id = ["home", "about", "experience", "projects", "skills", "contact"][idx];
                return (
                  <button 
                    key={id} 
                    onClick={() => scrollToSection(id)} 
                    className={`relative px-6 py-3 rounded-xl transition-all duration-500 font-bold overflow-hidden group ${
                      activeSection === id 
                        ? "bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white shadow-2xl shadow-purple-500/50 scale-110" 
                        : "text-gray-300 hover:text-white"
                    }`}
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    {activeSection !== id && (
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    )}
                    <span className="relative z-10">{label}</span>
                    {activeSection === id && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 animate-shimmer"></div>
                    )}
                  </button>
                );
              })}
            </div>
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden p-3 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110 transform"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
          
          {mobileMenuOpen && (
            <div className="md:hidden mt-6 pb-6 space-y-3 animate-slideDown">
              {t.nav.map((label, idx) => {
                const id = ["home", "about", "experience", "projects", "skills", "contact"][idx];
                return (
                  <button 
                    key={id} 
                    onClick={() => scrollToSection(id)} 
                    className={`block w-full text-left px-6 py-4 rounded-xl transition-all duration-500 font-bold ${
                      activeSection === id 
                        ? "bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white shadow-2xl scale-105" 
                        : "text-gray-300 hover:bg-white/5 hover:text-white hover:scale-105"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
        <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8 animate-slideInLeft">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-xl rounded-full border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-110 transform group">
              <Star size={20} className="text-yellow-400 fill-yellow-400 animate-spin-slow" />
              <span className="text-sm font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
                {t.hero.badge}
              </span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            
            <div>
              <p className="text-2xl text-purple-300 mb-4 font-medium animate-fadeIn">{t.hero.greeting}</p>
              <h1 className="text-7xl lg:text-8xl font-black mb-6 leading-none">
                <span className="inline-block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">
                  {t.hero.name}
                </span>
              </h1>
              <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>{t.hero.title}</h2>
              <p className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 font-bold animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                {t.hero.subtitle}
              </p>
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed max-w-xl animate-fadeIn" style={{ animationDelay: '0.6s' }}>
              {t.hero.description}
            </p>
            
            <div className="flex flex-wrap gap-4 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
              <button 
                onClick={() => scrollToSection("projects")} 
                className="group px-10 py-5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-500 hover:scale-110 transform flex items-center gap-3 relative overflow-hidden"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10">{t.hero.cta1}</span>
                <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform duration-500" />
              </button>
              
              <button 
                onClick={() => scrollToSection("contact")} 
                className="px-10 py-5 border-2 border-purple-400/50 rounded-2xl font-bold text-lg hover:bg-purple-500/20 transition-all duration-500 hover:scale-110 transform backdrop-blur-xl hover:border-purple-400 relative overflow-hidden group"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative z-10">{t.hero.cta2}</span>
              </button>
              
              <a 
                href={language === "fr" ? "/cv-fr.pdf" : "/cv-en.pdf"} 
                download 
                className="px-10 py-5 border-2 border-pink-400/50 rounded-2xl font-bold text-lg hover:bg-pink-500/20 transition-all duration-500 hover:scale-110 transform backdrop-blur-xl flex items-center gap-3 hover:border-pink-400 group"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <Download size={24} className="group-hover:animate-bounce" />
                <span>{t.hero.downloadCV}</span>
              </a>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8">
              {t.hero.stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="text-center group cursor-pointer transform transition-all duration-500 hover:scale-110"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <div className="mb-3 flex justify-center">
                    <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30 group-hover:border-purple-500/60 transition-all duration-500 group-hover:scale-110 transform">
                      <stat.icon size={32} className="text-purple-400 group-hover:text-pink-400 transition-colors duration-500" />
                    </div>
                  </div>
                  <div className="text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent group-hover:scale-125 transform transition-all duration-500">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-3 group-hover:text-purple-300 transition-colors duration-500 font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end animate-slideInRight">
            <div className="relative group">
              {/* Animated rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[120%] h-[120%] border-2 border-purple-500/30 rounded-full animate-spin-very-slow"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[110%] h-[110%] border-2 border-pink-500/30 rounded-full animate-spin-reverse-slow"></div>
              </div>
              
              {/* Main image container */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-[3rem] blur-3xl opacity-60 group-hover:opacity-100 transition-all duration-700 animate-pulse-slow"></div>
                <div className="relative w-80 h-[30rem] lg:w-96 lg:h-[36rem] rounded-[3rem] overflow-hidden border-4 border-white/10 backdrop-blur-xl bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 shadow-2xl transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-700">
                  <img 
                    src="/ghofrane-photo.jpg" 
                    alt="Ghofrane Lamouchi" 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-5 shadow-2xl animate-float transform group-hover:rotate-12 transition-transform duration-700">
                <Code size={40} className="text-white" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-pink-500 to-blue-500 rounded-3xl p-5 shadow-2xl animate-float-delayed transform group-hover:-rotate-12 transition-transform duration-700">
                <Sparkles size={40} className="text-white" />
              </div>
              <div className="absolute top-1/2 -right-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-4 shadow-2xl animate-float-slow transform group-hover:scale-125 transition-transform duration-700">
                <Brain size={32} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 animate-fadeIn">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 backdrop-blur-xl">
                <Sparkles size={20} className="text-purple-400 animate-pulse" />
                <span className="text-sm font-bold text-purple-300">À PROPOS</span>
              </div>
            </div>
            <h2 className="text-7xl lg:text-8xl font-black mb-8">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">
                {t.about.title}
              </span>
            </h2>
            <p className="text-3xl text-purple-300 font-bold">{t.about.subtitle}</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {t.about.cards.map((card, idx) => (
              <div 
                key={idx} 
                className="group p-10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/50 transition-all duration-700 hover:scale-105 transform hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
                style={{ animationDelay: `${idx * 100}ms` }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="relative p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 border border-purple-500/30">
                      <card.icon size={40} className="text-purple-400 group-hover:text-pink-400 transition-colors duration-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider group-hover:text-purple-400 transition-colors duration-700">{card.title}</h3>
                    <p className="text-3xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">{card.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-16 rounded-[3rem] border border-white/10 mb-16 hover:border-purple-500/30 transition-all duration-700 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative z-10">
              <p className="text-2xl text-purple-200 mb-8 font-bold leading-relaxed">{t.about.intro}</p>
              <p className="text-xl text-gray-300 leading-relaxed mb-10">{t.about.description}</p>
              <div className="relative pl-8 border-l-4 border-gradient-to-b from-purple-500 via-pink-500 to-blue-500">
                <p className="text-2xl text-white font-bold italic leading-relaxed">{t.about.mission}</p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.about.qualities.map((quality, idx) => (
              <div 
                key={idx} 
                className="group p-10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/50 transition-all duration-700 hover:scale-110 transform hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer relative overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative z-10">
                  <quality.icon size={56} className="text-purple-400 mb-8 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700" />
                  <h3 className="text-3xl font-black text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">{quality.title}</h3>
                  <p className="text-base text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-700">{quality.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 backdrop-blur-xl">
                <Briefcase size={20} className="text-purple-400 animate-pulse" />
                <span className="text-sm font-bold text-purple-300">EXPÉRIENCE</span>
              </div>
            </div>
            <h2 className="text-7xl lg:text-8xl font-black mb-8">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">
                {t.experience.title}
              </span>
            </h2>
            <p className="text-3xl text-purple-300 font-bold">{t.experience.subtitle}</p>
          </div>
          
          <div className="space-y-16">
            {t.experience.items.map((exp, idx) => (
              <div 
                key={idx} 
                className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-12 rounded-[3rem] border border-white/10 hover:border-purple-500/50 transition-all duration-700 hover:scale-[1.02] transform hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500 rounded-l-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-slow"></div>
                      <div className={`relative w-24 h-24 rounded-3xl bg-gradient-to-br ${exp.type === 'advanced' ? 'from-purple-500 to-pink-500' : 'from-blue-500 to-cyan-500'} flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700`}>
                        <Briefcase size={48} className="text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-8 mb-8">
                      <div>
                        <h3 className="text-4xl font-black text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">{exp.title}</h3>
                        <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                          {exp.company}
                        </p>
                        <p className="text-base text-gray-400 flex items-center gap-2">
                          <MapPin size={16} className="text-purple-400" />
                          {exp.location}
                        </p>
                      </div>
                      <div className="px-8 py-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30 backdrop-blur-xl group-hover:scale-110 transition-transform duration-700">
                        <p className="text-base font-bold text-purple-300">{exp.period}</p>
                      </div>
                    </div>
                    
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">{exp.description}</p>
                    
                    <div className="space-y-4 mb-8">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-4 group/item">
                          <div className="flex-shrink-0 mt-1">
                            <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30 group-hover/item:scale-125 group-hover/item:rotate-12 transition-all duration-500">
                              <Star size={16} className="text-purple-400 group-hover/item:text-pink-400 transition-colors duration-500" />
                            </div>
                          </div>
                          <p className="text-base text-gray-400 group-hover/item:text-gray-300 transition-colors duration-500 leading-relaxed">{achievement}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      {exp.tech.map((tech, i) => (
                        <SkillIcon key={i} name={tech} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 backdrop-blur-xl">
                <Rocket size={20} className="text-purple-400 animate-pulse" />
                <span className="text-sm font-bold text-purple-300">PROJETS</span>
              </div>
            </div>
            <h2 className="text-7xl lg:text-8xl font-black mb-8">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">
                {t.projects.title}
              </span>
            </h2>
            <p className="text-3xl text-purple-300 font-bold">{t.projects.subtitle}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {t.projects.items.map((project, idx) => (
              <div 
                key={idx} 
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-[2rem] border border-white/10 hover:border-purple-500/50 transition-all duration-700 hover:scale-105 transform overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className={`h-2 bg-gradient-to-r ${project.color} group-hover:h-4 transition-all duration-700`}></div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className={`relative p-5 bg-gradient-to-br ${project.color} bg-opacity-20 rounded-3xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 border border-white/20`}>
                        <project.icon size={36} className="text-white" />
                      </div>
                    </div>
                    <span className="text-xs font-bold text-purple-300 px-5 py-2 bg-purple-500/20 rounded-xl border border-purple-500/30 group-hover:scale-110 transition-transform duration-700">
                      {project.year}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-black text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">{project.title}</h3>
                  <p className="text-sm text-purple-300 mb-5 font-bold">{project.category}</p>
                  <p className="text-sm text-gray-400 mb-8 leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-colors duration-700">
                    {project.description}
                  </p>
                  
                  <div className="mb-8">
                    <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">Points clés:</p>
                    <ul className="space-y-3">
                      {project.features.map((feature, i) => (
                        <li key={i} className="text-xs text-gray-500 flex items-start gap-3">
                          <span className="text-purple-400 mt-1 flex-shrink-0">✦</span>
                          <span className="leading-relaxed group-hover:text-gray-400 transition-colors duration-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <SkillIcon key={i} name={tech} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 backdrop-blur-xl">
                <Zap size={20} className="text-purple-400 animate-pulse" />
                <span className="text-sm font-bold text-purple-300">COMPÉTENCES</span>
              </div>
            </div>
            <h2 className="text-7xl lg:text-8xl font-black mb-8">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">
                {t.skills.title}
              </span>
            </h2>
            <p className="text-3xl text-purple-300 font-bold">{t.skills.subtitle}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
            {t.skills.categories.map((category, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-[2rem] border border-white/10 p-10 hover:border-purple-500/50 transition-all duration-700 hover:scale-105 transform hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer group"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="flex items-center gap-5 mb-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className={`relative p-5 bg-gradient-to-br ${category.color} bg-opacity-20 rounded-3xl border border-white/20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700`}>
                      <category.icon size={32} className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">{category.title}</h3>
                </div>
                
                <div className="space-y-6">
                  {category.items.map((skill, i) => (
                    <div key={i} className="group/skill">
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-3">
                          <SkillIcon name={skill.name} />
                          <span className="text-sm font-bold text-white group-hover/skill:text-purple-300 transition-colors duration-500">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                        <div 
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out group-hover/skill:animate-pulse shadow-lg`} 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-[2rem] border border-white/10 p-12 hover:border-pink-500/50 transition-all duration-700 hover:scale-105 transform hover:shadow-2xl hover:shadow-pink-500/20 group">
              <h3 className="text-4xl font-black text-white mb-10 flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-3xl border border-pink-500/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                  <Heart size={36} className="text-pink-400" />
                </div>
                {t.skills.softSkills.title}
              </h3>
              <div className="flex flex-wrap gap-4">
                {t.skills.softSkills.items.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="px-6 py-4 bg-gradient-to-r from-pink-500/20 to-rose-500/20 text-white rounded-2xl text-sm font-bold border border-pink-500/30 hover:scale-110 hover:border-pink-500/60 transition-all duration-500 transform cursor-pointer hover:shadow-lg hover:shadow-pink-500/20"
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-[2rem] border border-white/10 p-12 hover:border-blue-500/50 transition-all duration-700 hover:scale-105 transform hover:shadow-2xl hover:shadow-blue-500/20 group">
              <h3 className="text-4xl font-black text-white mb-10 flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl border border-blue-500/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                  <Globe size={36} className="text-blue-400" />
                </div>
                {t.skills.languages.title}
              </h3>
              <div className="space-y-5">
                {t.skills.languages.items.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-5 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-500 border border-white/10 hover:border-blue-500/50 hover:scale-105 transform cursor-pointer hover:shadow-lg hover:shadow-blue-500/20"
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    <div className="flex items-center gap-5">
                      <span className="text-4xl transform hover:scale-125 transition-transform duration-500">{item.flag}</span>
                      <span className="font-black text-white text-xl">{item.lang}</span>
                    </div>
                    <span className="text-sm text-purple-300 font-bold px-4 py-2 bg-purple-500/20 rounded-xl border border-purple-500/30">{item.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 backdrop-blur-xl">
              <Mail size={20} className="text-purple-400 animate-pulse" />
              <span className="text-sm font-bold text-purple-300">CONTACT</span>
            </div>
          </div>
          <h2 className="text-7xl lg:text-8xl font-black mb-8">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">
              {t.contact.title}
            </span>
          </h2>
          <p className="text-3xl text-purple-300 mb-10 font-bold">{t.contact.subtitle}</p>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">{t.contact.cta}</p>
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl border border-green-500/30 mb-20 hover:scale-110 transition-all duration-500 transform hover:shadow-xl hover:shadow-green-500/20 cursor-pointer group">
            <div className="relative">
              <div className="w-4 h-4 bg-green-400 rounded-full animate-ping absolute"></div>
              <div className="w-4 h-4 bg-green-400 rounded-full"></div>
            </div>
            <span className="text-base font-bold text-green-300">{t.contact.availability}</span>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 mb-20">
            <a 
              href="mailto:lamouchighofrane02@gmail.com" 
              className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-12 rounded-[2rem] border border-white/10 hover:border-purple-500/50 transition-all duration-700 hover:scale-105 transform flex items-center gap-8 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-slow"></div>
                <div className="relative p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl border border-purple-500/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                  <Mail size={40} className="text-purple-400 group-hover:text-pink-400 transition-colors duration-700" />
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400 mb-3 font-bold uppercase tracking-wider group-hover:text-purple-400 transition-colors duration-700">Email</p>
                <p className="font-black text-white text-xl group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">lamouchighofrane02@gmail.com</p>
              </div>
            </a>
            
            <a 
              href="tel:+21695091951" 
              className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-12 rounded-[2rem] border border-white/10 hover:border-purple-500/50 transition-all duration-700 hover:scale-105 transform flex items-center gap-8 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-slow"></div>
                <div className="relative p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl border border-purple-500/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                  <Phone size={40} className="text-purple-400 group-hover:text-pink-400 transition-colors duration-700" />
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400 mb-3 font-bold uppercase tracking-wider group-hover:text-purple-400 transition-colors duration-700">Téléphone</p>
                <p className="font-black text-white text-xl group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-700">+216 95 091 951</p>
              </div>
            </a>
          </div>
          
          <div className="flex justify-center gap-8">
            <a 
              href="https://github.com/Ghofrane7469" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/50 hover:scale-110 transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/20"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <Github size={36} className="relative text-purple-400 group-hover:rotate-12 transition-all duration-700 group-hover:text-pink-400" />
            </a>
            <a 
              href="https://linkedin.com/in/ghofrane-lamouchi" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-purple-500/50 hover:scale-110 transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/20"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <Linkedin size={36} className="relative text-purple-400 group-hover:rotate-12 transition-all duration-700 group-hover:text-pink-400" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-xl border-t border-purple-500/20 py-12 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <p className="text-gray-400 mb-4 text-xl">© 2025 Ghofrane Lamouchi. {t.footer.rights}</p>
          <p className="text-gray-500 flex items-center justify-center gap-3 text-base">
            {t.footer.made} <Code size={20} className="text-purple-400" /> {t.footer.and} <Heart size={20} className="text-pink-400 fill-pink-400 animate-pulse-slow" /> {t.footer.by}
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-5deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes spin-very-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        
        @keyframes shimmer {
          0% { background-position: -100% 0; }
          100% { background-position: 100% 0; }
        }
        
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        
        @keyframes gradient-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        
        .animate-slideInLeft {
          animation: slideInLeft 1s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 1s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.5s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 6s linear infinite;
        }
        
        .animate-spin-very-slow {
          animation: spin-very-slow 20s linear infinite;
        }
        
        .animate-spin-reverse-slow {
          animation: spin-reverse-slow 15s linear infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        
        .animate-loading-bar {
          animation: loading-bar 2s ease-in-out infinite;
        }
        
        .animate-gradient-text {
          background-size: 200% auto;
          animation: gradient-text 3s ease infinite;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;