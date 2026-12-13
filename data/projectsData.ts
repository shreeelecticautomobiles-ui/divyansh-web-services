export interface ProjectData {
  id: string;
  number: string;
  title: string;
  name: string;
  type: string;
  category: string;
  tag: string;
  region?: string;
  url: string;
  description: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
  image: string;
  images?: [string, string, string];
}

export const PORTFOLIO_PROJECTS: ProjectData[] = [
  {
    id: "01",
    number: "01",
    title: "NIVORA WORKFORCE",
    name: "NIVORA WORKFORCE D.O.O.",
    type: "RECRUITMENT",
    category: "COMMERCIAL",
    tag: "Real Client · Recruitment",
    region: "Slovenia",
    url: "https://nivoraworkforce.si/",
    description: "International workforce & European recruitment agency platform connecting enterprises in Slovenia with vetted global talent.",
    col1Img1: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "02",
    number: "02",
    title: "DANCE WITH DEV",
    name: "DANCE WITH DEV · KDP DANCE CO.",
    type: "EVENTS",
    category: "COMMERCIAL",
    tag: "Real Client · Dance & Events",
    region: "Delhi NCR",
    url: "https://dancewithdev.com/",
    description: "Wedding choreography, Sangeet productions, and dance academy website by Dev Bhatt with showcase reels and instant bookings.",
    col1Img1: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "03",
    number: "03",
    title: "NOVAM WEALTH",
    name: "NOVAM WEALTH",
    type: "FINANCE",
    category: "FINANCE",
    tag: "Real Client · Finance",
    url: "https://novamwealth.in/",
    description: "High-conversion wealth management platform with live financial calculators and WhatsApp consultation.",
    col1Img1: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "04",
    number: "04",
    title: "RAJ SIR DELHI",
    name: "RAJ SIR DELHI",
    type: "EDUCATION",
    category: "EDUCATION",
    tag: "Real Client · Education",
    url: "https://www.rajsirdelhi.com/",
    description: "Delhi's leading academic coaching institute portal with course schedules, fee tables, and instant WhatsApp enrollments.",
    col1Img1: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "05",
    number: "05",
    title: "TARA SIR ENGLISH",
    name: "TARA SIR ENGLISH CLASSES",
    type: "EDUCATION",
    category: "EDUCATION",
    tag: "Real Client · Education",
    url: "https://tarasirenglishclasses.com/",
    description: "Spoken English and competitive grammar coaching website with interactive test batches and student video feedback.",
    col1Img1: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "06",
    number: "06",
    title: "CCT COMPUTER EDUCATION",
    name: "CCT COMPUTER EDUCATION",
    type: "EDUCATION",
    category: "EDUCATION",
    tag: "Real Client · Education",
    url: "https://www.cctcomputereducation.in/",
    description: "Computer education and IT training academy with online certificate validation and curriculum details.",
    col1Img1: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "07",
    number: "07",
    title: "SHREE ELECTRIC",
    name: "SHREE ELECTRIC AUTOMOBILES",
    type: "AUTOMOBILES",
    category: "COMMERCIAL",
    tag: "Real Client · Automobiles",
    url: "https://shreeelectric.in/",
    description: "EV showroom inventory and booking website featuring Delhi subsidy details, battery specs, and booking forms.",
    col1Img1: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "08",
    number: "08",
    title: "BHAGWAT DENTAL CLINIC",
    name: "BHAGWAT DENTAL CLINIC",
    type: "HEALTHCARE",
    category: "HEALTHCARE",
    tag: "Real Client · Healthcare",
    url: "https://bhagwat-dental-clinic.vercel.app/",
    description: "Modern dental healthcare portal with smile gallery, patient reviews, and 1-tap WhatsApp consultation scheduling.",
    col1Img1: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "09",
    number: "09",
    title: "ENGLISH JOURNEY",
    name: "ENGLISH JOURNEY INSTITUTE",
    type: "EDUCATION",
    category: "EDUCATION",
    tag: "Real Client · Education",
    url: "https://englishjourneyinstitute.in/",
    description: "Online and classroom English communication training with course module overviews and interactive queries.",
    col1Img1: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "10",
    number: "10",
    title: "SKILL MENTOR ACADEMY",
    name: "SKILL MENTOR ACADEMY",
    type: "EDUCATION",
    category: "EDUCATION",
    tag: "Real Client · Education",
    url: "https://skillmentoracademy.com/",
    description: "Career coaching and tech mentorship institute landing page with mentorship booking and career track paths.",
    col1Img1: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "11",
    number: "11",
    title: "THE VELVET SHADOW",
    name: "THE VELVET SHADOW STUDIOS",
    type: "STUDIO",
    category: "COMMERCIAL",
    tag: "Sample Design · Studio",
    url: "https://the-velvet-shadow-studios.vercel.app/",
    description: "Cinematography and luxury portrait studio portfolio showcasing visual storytelling and booking inquiries.",
    col1Img1: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "12",
    number: "12",
    title: "THE SPICE COURTYARD",
    name: "THE SPICE COURTYARD",
    type: "RESTAURANT",
    category: "COMMERCIAL",
    tag: "Sample Design · Restaurant",
    url: "https://the-spice-courtyard.vercel.app/",
    description: "Fine dining restaurant with interactive food menu, chef specials, and online table reservations.",
    col1Img1: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "13",
    number: "13",
    title: "IRON DISTRICT GYM",
    name: "IRON DISTRICT GYM",
    type: "FITNESS",
    category: "COMMERCIAL",
    tag: "Sample Design · Fitness",
    url: "https://iron-district-chi.vercel.app/",
    description: "High-intensity fitness center website featuring trainer profiles, membership passes, and free trial passes.",
    col1Img1: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "14",
    number: "14",
    title: "POWERZONE GYM",
    name: "POWERZONE GYM",
    type: "FITNESS",
    category: "COMMERCIAL",
    tag: "Sample Design · Fitness",
    url: "https://powerzone-gym.vercel.app/",
    description: "Strength & conditioning gym portal with workout equipment catalog and personal trainer booking.",
    col1Img1: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "15",
    number: "15",
    title: "RAJ HEALTH CLINIC",
    name: "RAJ HEALTH CLINIC",
    type: "HEALTHCARE",
    category: "HEALTHCARE",
    tag: "Sample Design · Healthcare",
    url: "https://raj-health-clinic.vercel.app/",
    description: "Family health clinic website with physician credentials, health packages, and online appointment slots.",
    col1Img1: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "16",
    number: "16",
    title: "WOW UNISEX SALOON",
    name: "WOW UNISEX SALOON",
    type: "SALOON",
    category: "COMMERCIAL",
    tag: "Sample Design · Saloon",
    url: "https://wow-unisex-saloon.vercel.app/",
    description: "Premium hair and beauty salon showcasing haircut lookbooks, bridal makeup packages, and slot bookings.",
    col1Img1: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    col1Img2: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    col2Img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200"
    ]
  }
];
