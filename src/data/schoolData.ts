export type PageRoute = '/' | '/about' | '/academics' | '/gallery' | '/contact';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'School Building' | 'Classrooms' | 'Activities' | 'Events';
  description: string;
  imageUrl: string;
  alt: string;
}

export const SCHOOL_INFO = {
  name: 'Sunrise Public School',
  tagline: 'Nurturing Curious Minds, Building Confident Futures',
  affiliation: 'Proposed CBSE Pattern • Nursery to Class XII (Demo)',
  established: '2008',
  phone: '+91 98765 43210 (Demo)',
  rawPhone: '919876543210',
  landline: '0141-2345678 (Demo)',
  email: 'admissions@sunrisepublicdemo.edu.in',
  address: 'Plot 14, Knowledge Avenue, Sector 14, Vidya Nagar, Jaipur, Rajasthan – 302039 (Demo Address)',
  shortAddress: 'Sector 14, Vidya Nagar, Jaipur (Demo)',
  officeHours: 'Monday – Saturday: 8:00 AM – 2:30 PM',
  principal: {
    name: 'Dr. Meenakshi Sharma',
    qualification: 'M.A., M.Ed., Ph.D. (Education)',
    role: 'Principal, Sunrise Public School',
    photo:
      'https://images.pexels.com/photos/31695251/pexels-photo-31695251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    shortQuote:
      'Education is not merely the mastery of textbooks—it is the awakening of curiosity, character, and compassion in every child.',
    welcomeMessage: [
      'Dear Parents and Students,',
      'At Sunrise Public School, we believe every child arrives with boundless potential waiting to be discovered. Since our founding in 2008, our mission has been to provide a warm, disciplined, and intellectually stimulating environment where academic rigour goes hand in hand with moral values and creative expression.',
      'Our dedicated educators focus on conceptual clarity, interactive classroom discussions, and individual mentorship so no learner is left behind. Alongside strong academics, our vibrant sports fields, modern laboratories, and cultural stages help students grow into confident, empathetic, and responsible citizens.',
      'I warmly invite you to visit our campus, meet our faculty, and experience how Sunrise Public School shapes joyful lifelong learners.',
    ],
  },
  demoPackage: {
    studioName: 'RKT WEB STUDIO',
    packageType: 'BASIC SCHOOL WEBSITE',
    packageValue: '₹15,000',
  },
};

export const IMAGES = {
  heroCampus:
    'https://images.pexels.com/photos/35314982/pexels-photo-35314982.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  campusLawn:
    'https://images.pexels.com/photos/5147366/pexels-photo-5147366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  campusExterior:
    'https://images.pexels.com/photos/39972075/pexels-photo-39972075.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  campusCourtyard:
    'https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  smartClassroom:
    'https://images.pexels.com/photos/35551059/pexels-photo-35551059.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  biologyLab:
    'https://images.pexels.com/photos/35551044/pexels-photo-35551044.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  modernLibrary:
    'https://images.pexels.com/photos/35550999/pexels-photo-35550999.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  libraryGlobe:
    'https://images.pexels.com/photos/35551010/pexels-photo-35551010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  primaryClassroom:
    'https://images.pexels.com/photos/8617941/pexels-photo-8617941.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  interactiveLesson:
    'https://images.pexels.com/photos/8423095/pexels-photo-8423095.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  scienceExperiment:
    'https://images.pexels.com/photos/5306510/pexels-photo-5306510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  outdoorGames:
    'https://images.pexels.com/photos/13812360/pexels-photo-13812360.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  basketballCourt:
    'https://images.pexels.com/photos/11519974/pexels-photo-11519974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  footballPlay:
    'https://images.pexels.com/photos/8813501/pexels-photo-8813501.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  annualCeremony:
    'https://images.pexels.com/photos/38051729/pexels-photo-38051729.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  culturalParade:
    'https://images.pexels.com/photos/31762304/pexels-photo-31762304.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  culturalDance:
    'https://images.pexels.com/photos/31762328/pexels-photo-31762328.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
};

export const SCHOOL_HIGHLIGHTS = [
  {
    stat: '18+ Years',
    label: 'Academic Legacy',
    description: 'Serving families with consistent board results & value-based schooling since 2008.',
  },
  {
    stat: '1 : 22',
    label: 'Teacher-Student Ratio',
    description: 'Focused personal attention in every classroom so each child thrives at their pace.',
  },
  {
    stat: '100% Smart',
    label: 'Digital Classrooms',
    description: 'Interactive audio-visual boards paired with hands-on laboratories and library access.',
  },
  {
    stat: '3.5 Acres',
    label: 'Safe Green Campus',
    description: 'CCTV-monitored campus with lush playgrounds, clean drinking water, and GPS-enabled buses.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Strong Academic Foundation',
    description:
      'Structured CBSE-aligned curriculum emphasising conceptual understanding, clear communication, and problem-solving skills rather than rote learning.',
  },
  {
    title: 'Experienced & Caring Faculty',
    description:
      'Qualified, trained educators who act as mentors—nurturing curiosity while maintaining supportive classroom discipline.',
  },
  {
    title: 'Safe & Hygienic Environment',
    description:
      '24x7 security personnel, CCTV coverage across corridors and entry gates, first-aid infirmary, and verified transport attendants.',
  },
  {
    title: 'Balanced Sports & Co-Curriculars',
    description:
      'Dedicated hours for athletics, indoor games, music, fine arts, debates, and house competitions to build teamwork and confidence.',
  },
  {
    title: 'Transparent Parent Communication',
    description:
      'Regular Parent-Teacher Meetings (PTMs), academic progress reviews, and open access to class teachers for timely guidance.',
  },
  {
    title: 'Modern Labs & Knowledge Centre',
    description:
      'Well-equipped Physics, Chemistry, Biology, and Computer labs alongside a quiet 8,000+ book reading library.',
  },
];

export const INFRASTRUCTURE_ITEMS = [
  {
    title: 'Smart & Airy Classrooms',
    description:
      'Spacious, naturally lit classrooms equipped with ergonomic furniture and interactive digital display panels for visual learning.',
    image: IMAGES.smartClassroom,
    alt: 'Students engaged in an interactive smart classroom session at Sunrise Public School',
  },
  {
    title: 'Science & Computer Labs',
    description:
      'Dedicated Physics, Chemistry, Biology, and modern Computer laboratories enabling practical experiments from Class VI upwards.',
    image: IMAGES.biologyLab,
    alt: 'Students studying biology with anatomical models in the school science laboratory',
  },
  {
    title: 'Central Library & Reading Room',
    description:
      'Over 8,000 curated titles spanning reference encyclopaedias, fiction, periodicals, and competitive exam resources.',
    image: IMAGES.modernLibrary,
    alt: 'Students reading and researching in the spacious school library',
  },
  {
    title: 'Sports Ground & Courts',
    description:
      'Expansive green field for cricket, football, and athletics alongside dedicated basketball, badminton, and indoor activity zones.',
    image: IMAGES.basketballCourt,
    alt: 'Students playing outdoors on the school basketball court',
  },
];

export const ACADEMIC_WINGS = [
  {
    wing: 'Pre-Primary Wing',
    classes: 'Nursery, LKG & UKG',
    ageGroup: '3 to 5.5 Years',
    focus: 'Joyful Foundation & Motor Skills',
    subjects: ['Phonics & Storytelling', 'Number Readiness', 'Art, Craft & Music', 'Sensory & Outdoor Play'],
    summary:
      'A warm, play-way environment that helps young children transition happily from home to school while developing language, social confidence, and curiosity.',
  },
  {
    wing: 'Primary Wing',
    classes: 'Classes I to V',
    ageGroup: '6 to 10 Years',
    focus: 'Core Literacy, Numeracy & Discovery',
    subjects: ['English & Hindi', 'Mathematics', 'Environmental Studies (EVS)', 'Computer Basics & General Knowledge'],
    summary:
      'Interactive classroom sessions build reading fluency, logical reasoning, environmental awareness, and neat study habits through projects and activities.',
  },
  {
    wing: 'Middle Wing',
    classes: 'Classes VI to VIII',
    ageGroup: '11 to 13 Years',
    focus: 'Analytical Thinking & Lab Exploration',
    subjects: ['English, Hindi & Sanskrit', 'Mathematics', 'Science (Physics, Chem, Bio)', 'Social Studies & Coding'],
    summary:
      'Students transition to subject-specialist teachers, laboratory experiments, Olympiad preparation, and collaborative group presentations.',
  },
  {
    wing: 'Secondary Wing',
    classes: 'Classes IX & X',
    ageGroup: '14 to 15 Years',
    focus: 'Board Readiness & Conceptual Mastery',
    subjects: ['English Language & Literature', 'Hindi / Sanskrit', 'Mathematics (Standard / Basic)', 'Science, Social Science & IT'],
    summary:
      'Rigorous CBSE-pattern preparation featuring weekly concept tests, sample paper workshops, practical lab records, and career orientation.',
  },
  {
    wing: 'Senior Secondary Wing',
    classes: 'Classes XI & XII',
    ageGroup: '16 to 17 Years',
    focus: 'Stream Specialisation & Future Pathways',
    subjects: [
      'Science: Physics, Chemistry, Maths / Biology',
      'Commerce: Accountancy, Business Studies, Economics',
      'Humanities: History, Political Science, Psychology',
      'Electives: Computer Science, Physical Education',
    ],
    summary:
      'Focused stream mentorship preparing students for Class XII board excellence as well as university and competitive entrance pathways.',
  },
];

export const TEACHING_METHODOLOGY = [
  {
    step: '01',
    title: 'Concept-First Instruction',
    description:
      'Every topic begins with real-life examples and visual demonstrations before moving to textbook exercises.',
  },
  {
    step: '02',
    title: 'Activity & Lab Integration',
    description:
      'Weekly hands-on experiments, math kits, and model-making turn abstract ideas into memorable understanding.',
  },
  {
    step: '03',
    title: 'Continuous Formative Checks',
    description:
      'Short quizzes, notebook feedback, and oral recitations help identify learning gaps early without exam stress.',
  },
  {
    step: '04',
    title: 'Remedial & Enrichment Support',
    description:
      'Extra guided doubt-clearing hours for learners needing support, and Olympiad/project challenges for advanced learners.',
  },
];

export const CO_CURRICULAR_ACTIVITIES = [
  {
    title: 'Sports & Physical Education',
    details: 'Athletics, Cricket, Football, Basketball, Yoga, Badminton, and Annual Sports Meet.',
  },
  {
    title: 'Performing & Visual Arts',
    details: 'Classical & Folk Dance, Vocal & Instrumental Music, Drawing, Painting, and Clay Modelling.',
  },
  {
    title: 'Literary & Debate Club',
    details: 'Elocution, Hindi & English Debates, Creative Writing, Quiz Competitions, and School Magazine.',
  },
  {
    title: 'Science, Eco & Robotics Club',
    details: 'Annual Science Exhibition, Tree Plantation Drives, Nature Walks, and Basic Coding Workshops.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bldg-1',
    title: 'Main Academic Block',
    category: 'School Building',
    description: 'Front facade of Sunrise Public School surrounded by landscaped greenery.',
    imageUrl: IMAGES.heroCampus,
    alt: 'Main academic building exterior surrounded by green trees under a clear sky',
  },
  {
    id: 'bldg-2',
    title: 'Campus Lawn & Wing',
    category: 'School Building',
    description: 'Spacious multi-storey educational block with manicured front lawns.',
    imageUrl: IMAGES.campusLawn,
    alt: 'Multi-storey school building with clean green campus lawn',
  },
  {
    id: 'bldg-3',
    title: 'Courtyard & Pathways',
    category: 'School Building',
    description: 'Open shaded courtyard providing a calm, sunlit campus environment.',
    imageUrl: IMAGES.campusCourtyard,
    alt: 'School campus courtyard with trees and clean concrete walkways',
  },
  {
    id: 'class-1',
    title: 'Interactive Smart Classroom',
    category: 'Classrooms',
    description: 'Students actively participating in a digital smart-board lesson.',
    imageUrl: IMAGES.smartClassroom,
    alt: 'Students sitting attentively in a modern smart classroom with interactive display',
  },
  {
    id: 'class-2',
    title: 'Biology Laboratory Session',
    category: 'Classrooms',
    description: 'Guided practical learning with anatomical models in the Science wing.',
    imageUrl: IMAGES.biologyLab,
    alt: 'Students observing anatomical science models during biology instruction',
  },
  {
    id: 'class-3',
    title: 'Central School Library',
    category: 'Classrooms',
    description: 'Quiet reading hours and reference research supervised by our librarian.',
    imageUrl: IMAGES.modernLibrary,
    alt: 'Students studying in a bright modern school library',
  },
  {
    id: 'class-4',
    title: 'Primary Classroom Guidance',
    category: 'Classrooms',
    description: 'Individual teacher mentorship during primary wing classroom activities.',
    imageUrl: IMAGES.primaryClassroom,
    alt: 'Teacher guiding young students inside a bright classroom',
  },
  {
    id: 'act-1',
    title: 'Outdoor Fitness & Games',
    category: 'Activities',
    description: 'Junior wing students enjoying coordinated outdoor ring & hula-hoop games.',
    imageUrl: IMAGES.outdoorGames,
    alt: 'Schoolchildren in uniform enjoying outdoor hula-hoop games',
  },
  {
    id: 'act-2',
    title: 'Geography & Globe Workshop',
    category: 'Activities',
    description: 'Exploring continents and earth science through interactive group study.',
    imageUrl: IMAGES.libraryGlobe,
    alt: 'School students in uniform exploring a world globe together',
  },
  {
    id: 'act-3',
    title: 'Basketball & Court Sports',
    category: 'Activities',
    description: 'Afternoon sports hour at the school basketball and outdoor games court.',
    imageUrl: IMAGES.basketballCourt,
    alt: 'Students active on the sunny school basketball court',
  },
  {
    id: 'act-4',
    title: 'Science Discovery Club',
    category: 'Activities',
    description: 'Encouraging curiosity through hands-on observation and science experiments.',
    imageUrl: IMAGES.scienceExperiment,
    alt: 'Student examining a science test tube with a magnifying glass',
  },
  {
    id: 'evt-1',
    title: 'Annual Day Music Ensemble',
    category: 'Events',
    description: 'Students performing live instrumental & choir pieces on Annual Day.',
    imageUrl: IMAGES.annualCeremony,
    alt: 'School students performing on stage with musical instruments during annual ceremony',
  },
  {
    id: 'evt-2',
    title: 'Independence & Republic Parade',
    category: 'Events',
    description: 'Student marching band and house parade celebrating national festivals.',
    imageUrl: IMAGES.culturalParade,
    alt: 'Schoolchildren in colourful band uniforms marching during a school festival parade',
  },
  {
    id: 'evt-3',
    title: 'Cultural Heritage Dance',
    category: 'Events',
    description: 'Traditional group dance performance celebrating India’s cultural diversity.',
    imageUrl: IMAGES.culturalDance,
    alt: 'Students performing traditional cultural dance at a school celebration',
  },
];
