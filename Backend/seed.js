const mongoose = require('mongoose');
const Job = require('./models/Job');
require('dotenv').config();

const MOCK_JOBS = [
  {
    title: 'Senior Frontend Developer',
    company: 'TechNova Solutions',
    location: 'Bangalore - Remote',
    salary: 'INR 18-25LPA',
    type: 'Full-time',
    experience: '3-5 Yrs',
    workType: 'Hybrid',
    match: '95% Match',
    description: 'We are seeking a highly skilled and motivated Senior Frontend Developer to join our dynamic engineering team. You will be responsible for building responsive, scalable, and visually appealing web applications.',
    requirements: [
      'Develop user-facing features using modern React workflows.',
      'Build reusable components and front-end libraries for future use.',
      'Translate designs and wireframes into high-quality code.',
      'Optimize components for maximum performance across web devices.',
    ],
    postedAt: 'Posted 2 days ago',
    tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux'],
    easyApply: true,
    logoLetter: 'T',
    logoColor: 'bg-blue-500',
  },
  {
    title: 'UI/UX Designer',
    company: 'DesignX',
    location: 'Remote',
    salary: 'INR 12-18LPA',
    type: 'Contract',
    experience: '1-3 Yrs',
    workType: 'Remote',
    match: '88% Match',
    description: 'Creative designer wanted for product design projects across mobile and web experiences.',
    requirements: [
      'Create clean wireframes, prototypes, and polished UI screens.',
      'Work closely with engineering teams to ship user-friendly flows.',
      'Use research and analytics to improve the product experience.',
    ],
    postedAt: 'Posted 1 week ago',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
    logoLetter: 'D',
    logoColor: 'bg-sky-600',
  },
  {
    title: 'Data Analyst',
    company: 'DataCorp',
    location: 'Pune',
    salary: 'INR 10-15LPA',
    type: 'Full-time',
    experience: '2-4 Yrs',
    workType: 'On-site',
    match: '81% Match',
    description: 'Analyze datasets, build reports, and generate actionable insights for business teams.',
    requirements: [
      'Write SQL queries and maintain recurring dashboards.',
      'Analyze business metrics and communicate findings clearly.',
      'Partner with product and operations teams on reporting needs.',
    ],
    postedAt: 'Posted 4 hours ago',
    tags: ['SQL', 'Python', 'Tableau'],
    urgent: true,
    logoLetter: 'D',
    logoColor: 'bg-slate-700',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Job.deleteMany({});
    await Job.insertMany(MOCK_JOBS);
    console.log('Database Seeded!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
