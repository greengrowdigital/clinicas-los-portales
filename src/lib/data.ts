import {
  Stethoscope,
  HeartPulse,
  Baby,
  Brain,
  Apple,
  Bone,
  Smile,
  TestTube,
  Activity,
  Syringe,
  Bed,
  Video,
  Microscope,
  ShieldPlus,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: "general" | "especialidad" | "dental" | "diagnostico" | "digital";
  highlight?: boolean;
};

export const services: Service[] = [
  {
    slug: "medicina-general",
    name: "Medicina General",
    description: "Consultas con médicos generales 24/7 en todas nuestras sucursales.",
    icon: Stethoscope,
    category: "general",
    highlight: true,
  },
  {
    slug: "urgencias",
    name: "Urgencias Menores",
    description: "Atención inmediata para urgencias no críticas, sin cita previa.",
    icon: ShieldPlus,
    category: "general",
    highlight: true,
  },
  {
    slug: "teleconsultas",
    name: "Teleconsultas",
    description: "Consulta médica por video desde donde estés. Receta digital incluida.",
    icon: Video,
    category: "digital",
    highlight: true,
  },
  {
    slug: "hospitalizacion",
    name: "Hospitalización Corta",
    description: "Estancia controlada para observación, hidratación y recuperación.",
    icon: Bed,
    category: "general",
    highlight: true,
  },
  {
    slug: "laboratorio",
    name: "Laboratorio Clínico",
    description: "Pruebas de sangre, perfiles, hormonas. Resultados en línea en 24h.",
    icon: TestTube,
    category: "diagnostico",
  },
  {
    slug: "ultrasonidos",
    name: "Ultrasonidos",
    description: "Imagenología obstétrica, abdominal y musculoesquelética.",
    icon: Activity,
    category: "diagnostico",
  },
  {
    slug: "pediatria",
    name: "Pediatría",
    description: "Cuidado integral para bebés, niños y adolescentes.",
    icon: Baby,
    category: "especialidad",
  },
  {
    slug: "ginecologia",
    name: "Ginecología",
    description: "Salud femenina, controles, papanicolaou y planificación familiar.",
    icon: HeartPulse,
    category: "especialidad",
  },
  {
    slug: "ortopedia",
    name: "Ortopedia",
    description: "Diagnóstico y tratamiento de lesiones musculoesqueléticas.",
    icon: Bone,
    category: "especialidad",
  },
  {
    slug: "psicologia",
    name: "Psicología",
    description: "Terapia individual, de pareja y orientación familiar.",
    icon: Brain,
    category: "especialidad",
  },
  {
    slug: "nutricion",
    name: "Nutrición",
    description: "Planes alimenticios personalizados y seguimiento metabólico.",
    icon: Apple,
    category: "especialidad",
  },
  {
    slug: "urologia",
    name: "Urología",
    description: "Diagnóstico y tratamiento del sistema urinario y reproductor.",
    icon: Microscope,
    category: "especialidad",
  },
  {
    slug: "odontologia",
    name: "Odontología General",
    description: "Limpieza, restauraciones, blanqueamiento y diseño de sonrisa.",
    icon: Smile,
    category: "dental",
  },
  {
    slug: "ortodoncia",
    name: "Ortodoncia",
    description: "Brackets metálicos, estéticos e invisibles tipo Invisalign.",
    icon: Smile,
    category: "dental",
  },
  {
    slug: "endodoncia",
    name: "Endodoncia",
    description: "Tratamiento de conductos con tecnología rotatoria.",
    icon: Smile,
    category: "dental",
  },
  {
    slug: "inyectables",
    name: "Inyectables",
    description: "Aplicación profesional de medicamentos prescritos.",
    icon: Syringe,
    category: "general",
  },
];

export type Sucursal = {
  slug: string;
  name: string;
  address: string;
  phones: string[];
  hours: string;
  hasUrgencias: boolean;
  hasLab: boolean;
  hasUltrasonido: boolean;
  hasOdontologia: boolean;
  lat: number;
  lng: number;
  image: string;
};

export const sucursales: Sucursal[] = [
  {
    slug: "el-dorado",
    name: "El Dorado",
    address: "Calle 1ra El Dorado, plaza Los Portales, Panamá",
    phones: ["(+507) 236-3003", "(+507) 390-9163"],
    hours: "Abierto 24 horas",
    hasUrgencias: true,
    hasLab: true,
    hasUltrasonido: true,
    hasOdontologia: true,
    lat: 9.0192,
    lng: -79.5234,
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "cerro-viento",
    name: "Cerro Viento",
    address: "Avenida Principal Cerro Viento, San Miguelito, Panamá",
    phones: ["(+507) 220-7911"],
    hours: "Lun a Sáb 7:00 AM – 10:00 PM · Dom 8:00 AM – 6:00 PM",
    hasUrgencias: true,
    hasLab: true,
    hasUltrasonido: false,
    hasOdontologia: true,
    lat: 9.062,
    lng: -79.4708,
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "campo-lindbergh",
    name: "Campo Lindbergh",
    address: "Vía España, Campo Lindbergh, Panamá",
    phones: ["(+507) 239-1877", "(+507) 313-6369"],
    hours: "Abierto 24 horas",
    hasUrgencias: true,
    hasLab: true,
    hasUltrasonido: true,
    hasOdontologia: true,
    lat: 9.0479,
    lng: -79.4773,
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    address: "Calle 74 Este, San Francisco, Panamá",
    phones: ["(+507) 270-2879"],
    hours: "Lun a Sáb 7:00 AM – 9:00 PM",
    hasUrgencias: false,
    hasLab: true,
    hasUltrasonido: true,
    hasOdontologia: true,
    lat: 9.0076,
    lng: -79.5077,
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
  },
];

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  rating: number;
  reviews: number;
  sucursales: string[];
  experience: number;
};

export const doctors: Doctor[] = [
  {
    id: "dr-roberto-mendoza",
    name: "Dr. Roberto Mendoza",
    specialty: "Medicina General",
    bio: "Médico general con enfoque en medicina familiar y prevención.",
    image: "https://i.pravatar.cc/400?img=12",
    rating: 4.9,
    reviews: 312,
    sucursales: ["el-dorado", "campo-lindbergh"],
    experience: 18,
  },
  {
    id: "dra-carmen-vasquez",
    name: "Dra. Carmen Vásquez",
    specialty: "Pediatría",
    bio: "Pediatra con subespecialidad en neonatología. 15 años de experiencia.",
    image: "https://i.pravatar.cc/400?img=49",
    rating: 5.0,
    reviews: 487,
    sucursales: ["san-francisco", "el-dorado"],
    experience: 15,
  },
  {
    id: "dr-luis-herrera",
    name: "Dr. Luis Herrera",
    specialty: "Ortopedia",
    bio: "Cirujano ortopedista, especialista en lesiones deportivas.",
    image: "https://i.pravatar.cc/400?img=33",
    rating: 4.8,
    reviews: 201,
    sucursales: ["cerro-viento", "el-dorado"],
    experience: 22,
  },
  {
    id: "dra-ana-gonzalez",
    name: "Dra. Ana González",
    specialty: "Ginecología",
    bio: "Ginecóloga obstetra. Atención integral en salud femenina.",
    image: "https://i.pravatar.cc/400?img=47",
    rating: 4.9,
    reviews: 356,
    sucursales: ["campo-lindbergh", "san-francisco"],
    experience: 14,
  },
  {
    id: "dr-jorge-paredes",
    name: "Dr. Jorge Paredes",
    specialty: "Urología",
    bio: "Urólogo con enfoque en salud masculina y oncología urológica.",
    image: "https://i.pravatar.cc/400?img=15",
    rating: 4.8,
    reviews: 142,
    sucursales: ["el-dorado"],
    experience: 20,
  },
  {
    id: "dra-maria-castillo",
    name: "Dra. María Castillo",
    specialty: "Nutrición",
    bio: "Nutricionista clínica. Planes para diabetes, deportistas y embarazo.",
    image: "https://i.pravatar.cc/400?img=44",
    rating: 5.0,
    reviews: 268,
    sucursales: ["san-francisco", "campo-lindbergh"],
    experience: 9,
  },
  {
    id: "dr-felipe-arosemena",
    name: "Dr. Felipe Arosemena",
    specialty: "Psicología",
    bio: "Psicólogo clínico, terapia cognitivo-conductual y de pareja.",
    image: "https://i.pravatar.cc/400?img=11",
    rating: 4.9,
    reviews: 189,
    sucursales: ["cerro-viento", "san-francisco"],
    experience: 11,
  },
  {
    id: "dra-sofia-de-leon",
    name: "Dra. Sofía De León",
    specialty: "Odontología General",
    bio: "Odontóloga con certificación en estética dental y blanqueamiento.",
    image: "https://i.pravatar.cc/400?img=45",
    rating: 4.9,
    reviews: 421,
    sucursales: ["el-dorado", "campo-lindbergh", "san-francisco"],
    experience: 12,
  },
];

export type Promo = {
  slug: string;
  title: string;
  price: number;
  oldPrice?: number;
  description: string;
  badge?: string;
  includes: string[];
  image: string;
};

export const promos: Promo[] = [
  {
    slug: "healthymom",
    title: "HealthyMom — Paquete Embarazo",
    price: 170,
    oldPrice: 245,
    description: "Control prenatal completo con ginecólogo y laboratorios.",
    badge: "Más popular",
    includes: [
      "3 consultas con ginecólogo",
      "Ultrasonido obstétrico",
      "Hemograma + perfil prenatal",
      "Charla de preparación al parto",
    ],
    image:
      "https://images.unsplash.com/photo-1519403415469-cf64ec0ea91e?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "perfil-hepatico-1",
    title: "Paquete #1 Perfil Hepático",
    price: 50,
    oldPrice: 75,
    description: "Evaluación básica de función hepática.",
    includes: ["TGO / TGP", "Bilirrubinas totales", "Fosfatasa alcalina", "Resultados en 24h"],
    image:
      "https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "perfil-hepatico-completo",
    title: "Paquete Perfil Hepático Completo",
    price: 65,
    oldPrice: 95,
    description: "Evaluación ampliada con marcadores virales.",
    includes: [
      "Perfil hepático básico",
      "GGT y proteínas totales",
      "Albúmina",
      "Resultados en 24h",
    ],
    image:
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "chequeo-ejecutivo",
    title: "Chequeo Ejecutivo",
    price: 120,
    oldPrice: 180,
    description: "Evaluación integral anual para profesionales activos.",
    badge: "Nuevo",
    includes: [
      "Consulta médica general",
      "Hemograma completo + glicemia",
      "Perfil lipídico y renal",
      "Electrocardiograma",
    ],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "salud-cardiovascular-panama",
    title: "Panamá, piensa en tu corazón: 7 hábitos para cuidar tu salud cardiovascular",
    excerpt:
      "Las enfermedades cardiovasculares son la primera causa de muerte en Panamá. Te enseñamos cómo reducir tu riesgo con cambios sencillos.",
    date: "2026-04-22",
    readTime: "5 min",
    category: "Cardiología",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=80",
    author: "Dr. Roberto Mendoza",
  },
  {
    slug: "telemedicina-cuando-usarla",
    title: "Telemedicina: ¿cuándo es apropiada y cuándo necesitas ir presencial?",
    excerpt:
      "Una guía clara para saber qué consultas puedes resolver desde casa y cuándo es mejor visitar la clínica.",
    date: "2026-04-08",
    readTime: "4 min",
    category: "Telemedicina",
    image:
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=900&q=80",
    author: "Dra. Carmen Vásquez",
  },
  {
    slug: "control-prenatal-trimestres",
    title: "El control prenatal trimestre a trimestre: qué esperar",
    excerpt:
      "Desde la primera consulta hasta el parto, todo lo que debes saber para un embarazo saludable.",
    date: "2026-03-18",
    readTime: "8 min",
    category: "Ginecología",
    image:
      "https://images.unsplash.com/photo-1623013438264-d175c8eef9e6?auto=format&fit=crop&w=900&q=80",
    author: "Dra. Ana González",
  },
  {
    slug: "salud-mental-trabajo",
    title: "Salud mental en el trabajo: señales de que necesitas apoyo",
    excerpt:
      "El estrés crónico impacta tu salud física. Aprende a identificar las banderas rojas y a pedir ayuda.",
    date: "2026-02-27",
    readTime: "6 min",
    category: "Psicología",
    image:
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80",
    author: "Dr. Felipe Arosemena",
  },
];

export type Insurance = {
  name: string;
  logo: string;
};

export const insurances: Insurance[] = [
  { name: "Pan American Life", logo: "PALIG" },
  { name: "Mapfre", logo: "MAPFRE" },
  { name: "Assa", logo: "ASSA" },
  { name: "Acerta", logo: "Acerta" },
  { name: "Nacional de Seguros", logo: "Nacional" },
  { name: "Seguro Escolar Mapfre", logo: "Seg. Escolar" },
  { name: "Internacional de Seguros", logo: "IS" },
  { name: "ANCON Seguros", logo: "ANCON" },
];

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "María Pérez",
    role: "Paciente desde 2018",
    text: "Atención rápida y profesional. La teleconsulta me salvó cuando mi hijo amaneció con fiebre alta y no podía ir.",
    rating: 5,
    image: "https://i.pravatar.cc/200?img=20",
  },
  {
    name: "Carlos Vega",
    role: "Paciente",
    text: "Mi familia entera se atiende aquí. Los pediatras son excelentes y el personal siempre amable.",
    rating: 5,
    image: "https://i.pravatar.cc/200?img=13",
  },
  {
    name: "Lucía Tejada",
    role: "Paciente desde 2020",
    text: "Reservé mi cita por la web en 30 segundos y me atendieron a tiempo. La experiencia fue impecable.",
    rating: 5,
    image: "https://i.pravatar.cc/200?img=23",
  },
];

export const stats = [
  { value: "30+", label: "Años de trayectoria" },
  { value: "100+", label: "Profesionales médicos" },
  { value: "4", label: "Sucursales en Panamá" },
  { value: "24/7", label: "Atención disponible" },
];

export const timeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
];
