export const portfolio = {
  name: 'Pulivarthi Basava Bhargav',
  shortName: 'Bhargav',
  email: 'basavabhargavpulivarthi@gmail.com',
  phone: '+91-7207575735',
  title: 'Full Stack Developer | AI & Data Engineering Enthusiast',
  summary:
    'Computer Science undergraduate passionate about building intelligent applications, modern web experiences and data-driven solutions.',
  about:
    'I am a Computer Science undergraduate at KL University with an interest in full-stack development, artificial intelligence, machine learning and data engineering. I enjoy building practical applications and exploring technologies that solve real-world problems.',
  social: {
    linkedin: '',
    github: '',
  },
  emailService: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
  },
  skills: [
    { category: 'Programming', icon: 'code', items: ['Python', 'C', 'Java (Basic)'] },
    { category: 'Frontend', icon: 'panels', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
    { category: 'Backend', icon: 'server', items: ['Spring Boot'] },
    { category: 'Database', icon: 'database', items: ['MySQL', 'SQL'] },
    {
      category: 'AI & Data',
      icon: 'brain',
      items: ['Machine Learning', 'Artificial Intelligence Fundamentals', 'Apache Spark'],
    },
    { category: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'CI/CD'] },
  ],
  projects: [
    {
      id: 'fraud-detection',
      title: 'Fraud Detection System',
      category: 'Data & AI',
      image: '/images/fraud-detection.svg',
      description: 'A rule-based system designed to identify high-value transactions for review.',
      details:
        'Analyzes transaction data, flags high-risk activity and supports a real-time monitoring concept through clear alerts and data processing.',
      features: ['Transaction data analysis', 'High-risk transaction alerts', 'Data processing', 'Real-time monitoring concept'],
      technologies: ['Rule-based Detection', 'Transaction Analysis', 'Risk Alerts'],
      github: '',
      demo: '',
    },
    {
      id: 'blood-donation',
      title: 'Blood Donation Web Application',
      category: 'Full Stack',
      image: '/images/blood-donation.svg',
      description: 'A full-stack application for registering, searching and managing blood donors.',
      details:
        'Connects donor registration and search workflows to a MySQL database, with user authentication and a React frontend backed by Spring Boot.',
      features: ['User authentication', 'Donor registration', 'Donor search', 'MySQL database integration'],
      technologies: ['React', 'Spring Boot', 'MySQL'],
      github: '',
      demo: '',
    },
  ],
  experience: [
    {
      organization: 'Edunet Foundation (AICTE Collaboration)',
      role: 'IBM SkillsBuild AI & Cloud Internship',
      period: 'July 2025 – August 2025',
      description:
        'Completed a four-week internship with hands-on experience using the IBM Cloud Platform, learning cloud computing fundamentals and exploring AI concepts and industry best practices.',
      type: 'Internship',
    },
  ],
  certifications: [
    {
      name: 'Microsoft Certified: Azure Fundamentals',
      code: 'AZ-900',
      issuer: 'Microsoft',
      image: '/images/certificate-placeholder.svg',
      verificationUrl: '',
    },
    {
      name: 'MongoDB Associate Developer Certification',
      code: '',
      issuer: 'MongoDB',
      image: '/images/certificate-placeholder.svg',
      verificationUrl: '',
    },
  ],
  education: [
    {
      degree: 'B.Tech · Computer Science and Engineering',
      institution: 'KL University, Vijayawada',
      period: '2027',
      result: 'CGPA: 8.31',
    },
    {
      degree: 'Intermediate',
      institution: 'Sasi Junior College, Velivennu',
      period: '2023',
      result: '835 / 1000',
    },
    {
      degree: '10th',
      institution: 'Sasi School, Kanuru',
      period: '2021',
      result: '592 / 600',
    },
  ],
}

export const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Certifications', 'certifications'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]
