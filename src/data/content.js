export const school = {
  name: 'Brightfield Public School',
  shortName: 'Brightfield',
  tagline: 'Nurturing Minds, Shaping Futures',
  estd: 1998,
  affiliation: 'CBSE, New Delhi (Aff. No. 1730XXX)',
  address: '12 Knowledge Park, Sector 21, Greater Noida, Uttar Pradesh 201310',
  phone: '+91 98100 12345',
  altPhone: '+91 120 4567 890',
  email: 'info@brightfieldschool.edu.in',
  admissionsEmail: 'admissions@brightfieldschool.edu.in',
  hours: 'Mon - Sat: 8:00 AM - 3:30 PM',
  mapEmbed:
    'https://www.google.com/maps?q=Greater+Noida+Sector+21&output=embed',
  socials: [
    { name: 'Facebook', href: '#', icon: 'facebook' },
    { name: 'Instagram', href: '#', icon: 'instagram' },
    { name: 'YouTube', href: '#', icon: 'youtube' },
    { name: 'LinkedIn', href: '#', icon: 'linkedin' },
  ],
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  {
    label: 'School Life',
    children: [
      { label: 'Faculty', path: '/faculty', desc: 'Meet our educators' },
      { label: 'Gallery', path: '/gallery', desc: 'Moments captured' },
      { label: 'Facilities', path: '/facilities', desc: 'World-class infrastructure' },
      { label: 'Events', path: '/events', desc: 'Calendar & highlights' },
    ],
  },
  { label: 'Contact', path: '/contact' },
];

export const stats = [
  { value: '27+', label: 'Years of Excellence' },
  { value: '120+', label: 'Expert Faculty' },
  { value: '3.2k', label: 'Students Enrolled' },
  { value: '98%', label: 'Board Results' },
];

export const principalMessage = {
  name: 'Dr. Anjali Verma',
  title: 'Principal, M.Ed., Ph.D.',
  image:
    'https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg?auto=compress&cs=tinysrgb&w=600',
  message:
    'At Brightfield, we believe education is not merely the acquisition of knowledge but the cultivation of curiosity, character, and courage. For over two decades, our mission has been to create a learning ecosystem where every child discovers their unique potential. We blend the rigour of the CBSE curriculum with experiential learning, technology, and values that prepare students for a world we can barely imagine. I invite you to join a community where dreams take root and futures take flight.',
};

export const aboutSchool = {
  image:
    'https://images.pexels.com/photos/8617854/pexels-photo-8617854.jpeg?auto=compress&cs=tinysrgb&w=900',
  heading: 'A Legacy of Learning Since 1998',
  body: 'Brightfield Public School was founded with a singular vision — to make quality education accessible, joyful, and future-ready. Spread across a verdant 8-acre campus, our institution combines state-of-the-art infrastructure with a deeply caring faculty. We are a co-educational, CBSE-affiliated school serving students from Nursery through Grade 12, with a proud record of academic distinction, sporting laurels, and cultural accomplishment.',
  pillars: [
    {
      title: 'Holistic Development',
      desc: 'Academics, arts, athletics and values woven into one curriculum.',
    },
    {
      title: 'Future-Ready Skills',
      desc: 'Coding, robotics, AI and design thinking from the primary years.',
    },
    {
      title: 'Safe & Inclusive',
      desc: 'A child-first campus with CCTV, counsellors, and zero-tolerance safety.',
    },
  ],
};

export const whyChooseUs = [
  {
    icon: 'academic',
    title: 'CBSE Academic Excellence',
    desc: 'Consistent 98%+ board results with national-level toppers every year.',
  },
  {
    icon: 'lab',
    title: 'STEM & Robotics Labs',
    desc: 'Dedicated labs for science, robotics, AI and computational thinking.',
  },
  {
    icon: 'sports',
    title: 'Sports Academy',
    desc: 'Olympic-size pool, cricket ground, tennis courts and certified coaches.',
  },
  {
    icon: 'art',
    title: 'Performing Arts',
    desc: 'Music, dance, theatre and visual arts studios for creative expression.',
  },
  {
    icon: 'safety',
    title: 'Safety First',
    desc: 'GPS-enabled transport, on-campus infirmary and trained counsellors.',
  },
  {
    icon: 'global',
    title: 'Global Exposure',
    desc: 'Student exchange programmes and international olympiad participation.',
  },
];

export const academicPrograms = [
  {
    level: 'Pre-Primary',
    grades: 'Nursery - UKG',
    image:
      'https://images.pexels.com/photos/8475295/pexels-photo-8475295.jpeg?auto=compress&cs=tinysrgb&w=600',
    highlights: [
      'Play-based Montessori approach',
      'Phonics & numeracy foundations',
      'Sensorial & motor-skill activities',
    ],
    color: 'from-accent-400 to-accent-500',
  },
  {
    level: 'Primary',
    grades: 'Grade 1 - 5',
    image:
      'https://images.pexels.com/photos/8364023/pexels-photo-8364023.jpeg?auto=compress&cs=tinysrgb&w=600',
    highlights: [
      'Inquiry-led CBSE curriculum',
      'Library & reading programmes',
      'Coding & digital literacy',
    ],
    color: 'from-primary-400 to-primary-600',
  },
  {
    level: 'Middle School',
    grades: 'Grade 6 - 8',
    image:
      'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600',
    highlights: [
      'STEAM & robotics integration',
      'Third-language options',
      'Olympiad & competitive coaching',
    ],
    color: 'from-primary-500 to-primary-700',
  },
  {
    level: 'Senior Secondary',
    grades: 'Grade 9 - 12',
    image:
      'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=600',
    highlights: [
      'Science, Commerce & Humanities',
      'Career counselling cell',
      'Board exam focused mentoring',
    ],
    color: 'from-accent-500 to-accent-600',
  },
];

export const smartClassrooms = [
  'Interactive digital boards in every classroom',
  '1:1 device programme for Grades 6-12',
  'Cloud-based assignments & submissions',
  'AR/VR learning modules for science & history',
  'Real-time attendance & parent app updates',
  'Adaptive learning software for personalised pace',
];

export const facilities = [
  {
    name: 'Science & Innovation Labs',
    desc: 'Physics, chemistry, biology and composite labs with modern apparatus.',
    image:
      'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'lab',
  },
  {
    name: 'Library & Resource Centre',
    desc: 'Over 25,000 books, digital archives and quiet study zones.',
    image:
      'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'book',
  },
  {
    name: 'Sports Complex',
    desc: 'Cricket, football, basketball, tennis and an indoor sports arena.',
    image:
      'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'sports',
  },
  {
    name: 'Performing Arts Studio',
    desc: 'Dedicated spaces for music, dance, drama and visual arts.',
    image:
      'https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'art',
  },
  {
    name: 'Smart Cafeteria',
    desc: 'Hygienic, nutritionist-approved meals served in a bright dining hall.',
    image:
      'https://images.pexels.com/photos/3144497/pexels-photo-3144497.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'cafe',
  },
  {
    name: 'Transport Fleet',
    desc: 'GPS-tracked buses with trained attendants covering 40+ routes.',
    image:
      'https://images.pexels.com/photos/207582/pexels-photo-207582.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'transport',
  },
  {
    name: 'Medical & Wellness',
    desc: 'On-campus infirmary, full-time nurse and visiting paediatrician.',
    image:
      'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'medical',
  },
  {
    name: 'Auditorium',
    desc: '600-seat air-conditioned auditorium for events and performances.',
    image:
      'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: 'auditorium',
  },
];

export const latestNews = [
  {
    date: '2026-07-10',
    category: 'Achievement',
    title: 'Brightfield students win 7 medals at the National Science Olympiad',
    excerpt:
      'Our young scientists brought home 3 gold and 4 silver medals across categories.',
    image:
      'https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    date: '2026-07-02',
    category: 'Academics',
    title: 'Class XII results: 98.6% pass rate, 14 students above 95%',
    excerpt:
      'The cohort of 2026 set a new school record with an exceptional showing.',
    image:
      'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    date: '2026-06-21',
    category: 'Event',
    title: 'International Yoga Day celebrated across all grades',
    excerpt:
      'Over 3,000 students and staff participated in a mass yoga session.',
    image:
      'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const events = [
  {
    day: '18',
    month: 'JUL',
    title: 'Annual Science Exhibition — Innovate 2026',
    time: '9:00 AM - 1:00 PM',
    venue: 'Main Auditorium',
    category: 'Academic',
    desc: 'Students from Grades 6-12 showcase working models on sustainability, AI and robotics.',
    image:
      'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    day: '25',
    month: 'JUL',
    title: 'Inter-House Cultural Fest — Rangmanch',
    time: '10:00 AM onwards',
    venue: 'Open-Air Theatre',
    category: 'Cultural',
    desc: 'A full day of music, dance, drama and art competitions between our four houses.',
    image:
      'https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    day: '02',
    month: 'AUG',
    title: 'Parent-Teacher Conference (Term 1)',
    time: '8:30 AM - 12:30 PM',
    venue: 'Respective Classrooms',
    category: 'Academic',
    desc: 'One-on-one progress review meetings for parents of all grades.',
    image:
      'https://images.pexels.com/photos/8617854/pexels-photo-8617854.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    day: '15',
    month: 'AUG',
    title: 'Independence Day Celebration',
    time: '8:00 AM - 10:30 AM',
    venue: 'School Ground',
    category: 'National',
    desc: 'Flag hoisting, parade, patriotic performances and prize distribution.',
    image:
      'https://images.pexels.com/photos/261045/pexels-photo-261045.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    day: '05',
    month: 'SEP',
    title: 'Teachers\' Day — A Tribute',
    time: '9:00 AM - 12:00 PM',
    venue: 'Auditorium',
    category: 'Cultural',
    desc: 'Students honour their mentors with performances and heartfelt dedications.',
    image:
      'https://images.pexels.com/photos/5212319/pexels-photo-5212319.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    day: '20',
    month: 'SEP',
    title: 'Sports Day — Annual Athletics Meet',
    time: '8:00 AM - 4:00 PM',
    venue: 'Sports Complex',
    category: 'Sports',
    desc: 'Track & field events, team sports and the grand house championship finale.',
    image:
      'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const achievements = [
  {
    title: 'National Science Olympiad — 7 Medals',
    desc: '3 gold and 4 silver medals across junior and senior categories.',
    year: '2026',
    icon: 'trophy',
  },
  {
    title: 'CBSE Class XII Topper — 98.4%',
    desc: 'Aarav Sharma topped the district in the Science stream.',
    year: '2026',
    icon: 'star',
  },
  {
    title: 'State Cricket Champions (U-16)',
    desc: 'Our team clinched the inter-state trophy undefeated.',
    year: '2025',
    icon: 'medal',
  },
  {
    title: 'Robotics World Finalists',
    desc: 'Team RoboRaptors represented India at the World Robot Olympiad.',
    year: '2025',
    icon: 'robot',
  },
  {
    title: 'Green School Award',
    desc: 'Recognised by the Centre for Science & Environment for sustainability.',
    year: '2025',
    icon: 'leaf',
  },
  {
    title: 'Inter-School Debate Trophy',
    desc: 'Back-to-back winners at the Zonal English Debate Championship.',
    year: '2024',
    icon: 'mic',
  },
];

export const testimonials = [
  {
    name: 'Priya & Rohit Mehta',
    role: 'Parents of Aarav (Grade 10)',
    avatar:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote:
      'The transformation in our son has been remarkable. The teachers genuinely care, and the focus on conceptual learning rather than rote is exactly what we hoped for.',
  },
  {
    name: 'Ananya Kapoor',
    role: 'Alumna, Batch of 2022 — now at IIT Delhi',
    avatar:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote:
      'Brightfield gave me more than marks — it gave me confidence. The mentorship and the robotics lab are where my engineering journey truly began.',
  },
  {
    name: 'Capt. Vikram Singh (Retd.)',
    role: 'Parent of twins (Grade 7)',
    avatar:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote:
      'Discipline, safety and values — everything a parent looks for. The sports academy is exceptional and both my children have flourished here.',
  },
  {
    name: 'Sneha Reddy',
    role: 'Alumna, Batch of 2021 — Stanford University',
    avatar:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote:
      'The global exposure and counselling cell made my Stanford application possible. I am forever grateful to my teachers at Brightfield.',
  },
];

export const faculty = [
  {
    name: 'Dr. Anjali Verma',
    role: 'Principal',
    subject: 'Educational Leadership',
    image:
      'https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '28 years',
  },
  {
    name: 'Mr. Rajesh Khanna',
    role: 'Vice Principal',
    subject: 'Mathematics',
    image:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '22 years',
  },
  {
    name: 'Mrs. Sunita Rao',
    role: 'Head of Science',
    subject: 'Physics',
    image:
      'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '19 years',
  },
  {
    name: 'Mr. David Thomas',
    role: 'Head of English',
    subject: 'English Literature',
    image:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '17 years',
  },
  {
    name: 'Ms. Farah Sheikh',
    role: 'Head of Computer Science',
    subject: 'Computer Science & AI',
    image:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '15 years',
  },
  {
    name: 'Mr. Arjun Nair',
    role: 'Head of Physical Education',
    subject: 'Sports Science',
    image:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '14 years',
  },
  {
    name: 'Mrs. Kavita Joshi',
    role: 'Head of Arts',
    subject: 'Fine Arts & Music',
    image:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '20 years',
  },
  {
    name: 'Mr. Imran Khan',
    role: 'Head of Commerce',
    subject: 'Economics & Accounts',
    image:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    exp: '18 years',
  },
];

export const admissionsSteps = [
  {
    step: '01',
    title: 'Enquiry & Registration',
    desc: 'Submit the online enquiry form and register your child for the admission process.',
  },
  {
    step: '02',
    title: 'Interaction & Assessment',
    desc: 'An age-appropriate interaction or assessment for the student along with a parent meeting.',
  },
  {
    step: '03',
    title: 'Document Verification',
    desc: 'Submit required documents for verification at the admissions office.',
  },
  {
    step: '04',
    title: 'Fee Payment & Confirmation',
    desc: 'Complete the fee payment to confirm your child\'s seat and collect the welcome kit.',
  },
];

export const admissionFees = [
  { stream: 'Pre-Primary (Nursery - UKG)', admission: '₹25,000', tuition: '₹4,500/mo' },
  { stream: 'Primary (1 - 5)', admission: '₹30,000', tuition: '₹5,500/mo' },
  { stream: 'Middle (6 - 8)', admission: '₹35,000', tuition: '₹6,500/mo' },
  { stream: 'Secondary (9 - 10)', admission: '₹40,000', tuition: '₹7,500/mo' },
  { stream: 'Senior Secondary (11 - 12)', admission: '₹45,000', tuition: '₹8,500/mo' },
];

export const faqs = [
  {
    q: 'What is the age criterion for Nursery admission?',
    a: 'A child must be 3 years old as on 31st March of the academic year for Nursery admission. Age scales accordingly for higher grades.',
  },
  {
    q: 'Is the school affiliated to CBSE?',
    a: 'Yes, Brightfield Public School is affiliated to the Central Board of Secondary Education (CBSE), New Delhi, up to the Senior Secondary level.',
  },
  {
    q: 'What documents are required at the time of admission?',
    a: 'Birth certificate, previous school report card and transfer certificate (if applicable), Aadhaar card of the student and parents, and two passport-size photographs.',
  },
  {
    q: 'Does the school provide transport facilities?',
    a: 'Yes, we operate a GPS-enabled bus fleet covering over 40 routes across the city, each with a trained attendant on board.',
  },
  {
    q: 'What is the student-teacher ratio?',
    a: 'We maintain a healthy ratio of 20:1 in primary classes and 25:1 in senior classes to ensure personalised attention.',
  },
  {
    q: 'Are scholarships available?',
    a: 'Yes, merit-based and need-cum-merit scholarships are available. Please contact the admissions office for details and eligibility criteria.',
  },
];

export const galleryImages = [
  { src: 'https://images.pexels.com/photos/8617854/pexels-photo-8617854.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Annual Day Celebration', category: 'Events' },
  { src: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Science Lab', category: 'Academics' },
  { src: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Sports Meet', category: 'Sports' },
  { src: 'https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Music Recital', category: 'Arts' },
  { src: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Library Reading Hour', category: 'Campus' },
  { src: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Yoga Day', category: 'Events' },
  { src: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Classroom Learning', category: 'Academics' },
  { src: 'https://images.pexels.com/photos/3144497/pexels-photo-3144497.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Cafeteria', category: 'Campus' },
  { src: 'https://images.pexels.com/photos/261045/pexels-photo-261045.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Independence Day', category: 'Events' },
  { src: 'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Senior Secondary', category: 'Academics' },
  { src: 'https://images.pexels.com/photos/207582/pexels-photo-207582.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'School Bus Fleet', category: 'Campus' },
  { src: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Auditorium', category: 'Campus' },
];

export const galleryCategories = ['All', 'Academics', 'Events', 'Sports', 'Arts', 'Campus'];
