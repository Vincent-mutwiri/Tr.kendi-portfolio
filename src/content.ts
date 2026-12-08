// All site copy lives here, taken from public/Tr_Kendi_CV.md.

export const contact = {
  email: 'kendikanya@gmail.com',
  phone: '+254 708 114250',
  phoneHref: 'tel:+254708114250',
  location: 'South C, Nairobi, Kenya',
};

export const profile = [
  'I have taught early childhood and primary classes in Nairobi for over eight years. I trained in both the Montessori method and the Kenyan ECDE curriculum, and in 2025 Riara University certified me in teaching international curricula.',
  'Parents and pupils know me as Tr. Kendi. My classrooms are warm and well organised, with clear routines, so every child feels safe, valued and eager to learn. I keep parents closely involved in how their child is doing.',
];

export const skills = [
  'Early childhood development and child psychology',
  'Montessori and learner-centred teaching',
  'Lesson planning, schemes of work and curriculum delivery',
  'Literacy and numeracy foundations in English and Kiswahili',
  'Classroom management and positive discipline',
  'Child health, nutrition, guidance and counselling',
  'Art, music, play and movement',
  'Assessment, record keeping and progress reports',
  'Parent–teacher communication',
  'Modern approaches for international curricula',
];

export const qualities = [
  'Patient, caring and passionate about children',
  'Reliable, punctual and well organised',
  'Communicates clearly with learners, parents and colleagues',
  'A team player, committed to growing as a teacher',
];

export type Role = {
  years: string;
  title: string;
  school: string;
  place: string;
  duties: string[];
};

export const roles: Role[] = [
  {
    years: '2018 – now',
    title: 'Teacher',
    school: 'Bellevue Primary School',
    place: 'South C, Nairobi',
    duties: [
      'Plan and deliver engaging, age-appropriate lessons in line with the school curriculum.',
      'Build strong foundations in reading, writing, numeracy and communication.',
      'Use hands-on, play-based activities so every child can take part.',
      'Assess progress and keep accurate records, report cards and progress reports.',
      'Keep a safe, caring and well-organised classroom with clear routines.',
      'Work closely with parents through meetings, updates and regular feedback.',
      'Support co-curricular activities, school events and the wider school community.',
    ],
  },
  {
    years: '2016 – 2018',
    title: 'Teacher',
    school: 'Goodrich Group of Schools',
    place: 'Nairobi',
    duties: [
      "Taught and cared for young learners, supporting their academic, social and emotional growth.",
      'Prepared lesson plans, learning materials and classroom displays.',
      'Applied Montessori principles to encourage independence and learning through discovery.',
      "Monitored each learner's development and shared progress with parents and colleagues.",
    ],
  },
];

export type Certificate = {
  id: string;
  year: string;
  title: string;
  issuer: string;
  dates: string;
  details: string[];
  /** The red-pen note written beside the certificate. */
  mark: string;
  image: string;
  thumb: string;
  width: number;
  height: number;
  original: string;
};

export const certificates: Certificate[] = [
  {
    id: 'riara',
    year: '2025',
    title: 'Certificate of Teaching International Curricula, Module I',
    issuer: 'Riara University',
    dates: 'April – August 2025',
    details: ['Key focus area: modern pedagogical approaches.'],
    mark: 'Completed',
    image: '/certificates/riara-international-curricula.webp',
    thumb: '/certificates/riara-international-curricula-thumb.webp',
    width: 1110,
    height: 1600,
    original: 'https://drive.google.com/file/d/1E9GxjBqlJZx6lE82o4SfuJ3gRtEllA8r/view',
  },
  {
    id: 'ecde',
    year: '2021',
    title: 'Certificate in Early Childhood Development and Education (ECDE)',
    issuer: 'Kenya National Examinations Council, through Shilida Training School',
    dates: 'Examined April 2021',
    details: [
      'Overall result: Credit. Teaching practice: Distinction.',
      'Child development and psychology; foundations and management of ECDE; child health, nutrition, guidance and counselling; curriculum and methodology; English and Kiswahili; curriculum activities.',
    ],
    mark: 'Distinction in teaching practice',
    image: '/certificates/knec-ecde.webp',
    thumb: '/certificates/knec-ecde-thumb.webp',
    width: 1202,
    height: 1600,
    original: 'https://drive.google.com/file/d/16zTtVlPEps6ThEUMVriq8jTcIovzpF2x/view',
  },
  {
    id: 'montessori',
    year: '2014',
    title: "Montessori Teacher's Certificate in Early Childhood Development & Education",
    issuer: 'Premese Early Childhood Teachers Training Institute',
    dates: 'January 2013 – November 2014',
    details: [
      'Two years of training: one year of course work and one year of field attachment, integrating the 8-4-4 system with the Montessori method.',
    ],
    mark: 'Upper Credit',
    image: '/certificates/premese-montessori.webp',
    thumb: '/certificates/premese-montessori-thumb.webp',
    width: 1600,
    height: 1258,
    original: 'https://drive.google.com/file/d/1lb6WxWkbDofpQWD0C8KiEV1uy1AfWaUb/view',
  },
];

export const parentQuotes = [
  {
    quote:
      'Tr. Kendi has been wonderful for our child. She is patient, kind and always takes time to explain how our child is doing. Our child loves going to school because of her.',
    who: 'Parent, Bellevue Primary School, South C',
  },
  {
    quote:
      "Tr. Kendi gives every child personal attention. Within one term we saw a big improvement in our child's reading and confidence. She communicates with parents very well.",
    who: 'Parent, Bellevue Primary School, South C',
  },
  {
    quote:
      'We were very happy with Tr. Kendi. She is caring, well organised and truly loves children. Our child grew so much under her care.',
    who: 'Parent, Goodrich Group of Schools',
  },
];
