export const portfolio = {
  name: 'Kabilesh.R',
  initials: 'KR',
  title: 'Aspiring Database Developer | B.E. CSE Student',
  location: 'Tharamangalam, Salem, Tamil Nadu, India',
  email: 'kabileshkabi3121@gmail.com',
  bio: "Hi, I'm Kabilesh R, an aspiring database developer from Tharamangalam, Salem, Tamil Nadu. I'm learning how to design databases, write SQL queries, and manage data using MySQL and PostgreSQL. I enjoy solving problems with data, and I'm improving my skills every day through practice and small projects. I'm looking for an internship or entry-level opportunity where I can learn, grow, and contribute to a team.",
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sri Ramakrishna Engineering College',
    year: '1st year',
  },
  links: {
    github: 'https://github.com/kabi3121',
    linkedin: 'https://www.linkedin.com/in/kabilesh-r-9995a7439',
  },
  hero: {
    roles: ['Aspiring Database Developer', 'SQL Learner', 'Python Enthusiast'],
    intro:
      'A curious database developer in the making, building a strong foundation in SQL, Python, and thoughtful data design.',
    query: "SELECT * FROM skills\nWHERE passion = 'data';",
  },
  skills: [
    {
      category: 'Languages',
      icon: 'code',
      items: [
        { name: 'Python', level: 'Learning' },
        { name: 'SQL', level: 'Learning' },
      ],
    },
    {
      category: 'Databases',
      note: 'Learning',
      icon: 'database',
      items: [
        { name: 'MySQL', level: 'Learning' },
        { name: 'PostgreSQL', level: 'Learning' },
        { name: 'SQLite', level: 'Learning' },
      ],
    },
    {
      category: 'Database concepts',
      icon: 'layers',
      items: [
        { name: 'Database Design', level: 'Learning' },
        { name: 'ER Diagrams', level: 'Learning' },
        { name: 'Normalization', level: 'Learning' },
        { name: 'Joins and Subqueries', level: 'Learning' },
        { name: 'Indexing', level: 'Learning' },
        { name: 'Basic Query Optimization', level: 'Learning' },
      ],
    },
    {
      category: 'Python libraries',
      icon: 'chart',
      items: [
        { name: 'Pandas', level: 'Learning' },
        { name: 'NumPy', level: 'Learning' },
        { name: 'SQLAlchemy', level: 'Learning' },
        { name: 'Matplotlib', level: 'Learning' },
      ],
    },
    {
      category: 'Tools',
      icon: 'wrench',
      items: [
        { name: 'Git', level: 'Learning' },
        { name: 'GitHub', level: 'Comfortable' },
        { name: 'VS Code', level: 'Comfortable' },
        { name: 'Antigravity', level: 'Learning' },
        { name: 'Vercel', level: 'Learning' },
        { name: 'LinkedIn', level: 'Comfortable' },
      ],
    },
  ],
  // Replace these clearly marked starter projects with your own when ready.
  projects: [
    {
      title: 'Student Management Database',
      description:
        'PLACEHOLDER — A relational database concept for organizing student profiles, courses, and academic records.',
      tags: ['SQL', 'Database Design', 'MySQL'],
      github: '#',
      live: '#',
      icon: 'database',
      number: '01',
    },
    {
      title: 'Library Management System',
      description:
        'PLACEHOLDER — A SQL-based system concept for tracking books, members, loans, and due dates.',
      tags: ['SQL', 'PostgreSQL', 'ER Diagrams'],
      github: '#',
      live: '#',
      icon: 'book',
      number: '02',
    },
    {
      title: 'Sales Data Analysis',
      description:
        'PLACEHOLDER — An exploration of sales data using Python and SQL to find useful trends and summaries.',
      tags: ['Python', 'SQL', 'Pandas'],
      github: '#',
      live: '#',
      icon: 'chart',
      number: '03',
    },
  ],
  experience: [
    {
      title: 'Currently Learning',
      date: 'RIGHT NOW',
      description:
        'Building my foundations in SQL, database design, and Python through regular practice and small projects.',
      icon: 'book',
    },
    {
      title: 'Open to Internships',
      date: 'NEXT CHAPTER',
      description:
        'Looking for an opportunity to learn from a team, contribute thoughtfully, and grow into a dependable database developer.',
      icon: 'sparkles',
    },
    {
      title: 'Certifications & achievements',
      date: 'COMING SOON',
      description:
        'Certifications and achievements coming soon.',
      icon: 'award',
    },
  ],
  contact: {
    heading: "Let's build something meaningful",
    message:
      'Have an opportunity, a project idea, or advice for someone getting started with data? I would love to hear from you.',
  },
}
