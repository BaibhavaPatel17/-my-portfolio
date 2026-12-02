
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import './App.css'

const sections = [
  { id: 'highlights', title: 'Highlights' },
  { id: 'about', title: 'About Me' },
  { id: 'academic', title: 'Academic Foundation' },
  { id: 'experience', title: 'Professional Experience' },
  { id: 'pgdm-journey', title: 'PGDM Journey' },
  { id: 'learning-team', title: 'My Learning Team' },
  { id: 'projects', title: 'Featured Projects' },
  { id: 'impact', title: 'CSR & Social Impact' },
  { id: 'skills', title: 'Skills' },
  { id: 'certifications', title: 'Certificates & Training' },
  { id: 'reflection', title: 'Reflection & Goals' },
  { id: 'contact', title: 'Contact' },
]

const highlightItems = [
  {
    number: '01',
    category: 'Competition Win',
    title: 'Internal Smart India Hackathon (ISIH) — Winner',
    description: 'Winner in 2023 and 2024.',
    icon: 'trophy',
  },
  {
    number: '02',
    category: 'Work Experience',
    title: 'Professional Experience at Mu Sigma',
    description:
      'Completed approximately six months of full-time experience as a Decision Scientist.',
    icon: 'briefcase',
  },
  {
    number: '03',
    category: 'Project Contribution',
    title: 'Independent Dashboard Development',
    description:
      'Independently developed two dashboards from scratch during the CSR internship at Muthoot Finance.',
    icon: 'chart',
  },
  {
    number: '04',
    category: 'Leadership',
    title: 'Event Coordination',
    description:
      'Served as an event coordinator, contributing to the planning and execution of college sports events and technology competitions.',
    icon: 'users',
  },
  {
    number: '05',
    category: 'Participation',
    title: 'Best Management Team — Finalist',
    description:
      'Participated in the Marian Institute of Management “Best Management Team” event, where the team reached the final round.',
    icon: 'award',
  },
]

const educationItems = [
  {
    id: 'pgdm',
    number: '01',
    level: 'POSTGRADUATE',
    period: '2026 – Present',
    degree: 'Post Graduate Diploma in Management',
    institution: 'Muthoot Business School',
    accent: 'terracotta',
    icon: 'graduation',
    reflection: 'This phase is helping me understand how businesses operate beyond technology. It is developing my understanding of management, leadership, strategic thinking and how decisions influence organisational performance.',
  },
  {
    id: 'B Tech',
    number: '02',
    level: 'UNDERGRADUATE',
    period: '2021 – 2025',
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Technology',
    institution: 'Amity University, Chhattisgarh',
    score: '8.03 / 10 CGPA',
    accent: 'navy',
    icon: 'book',
    reflection: 'My engineering journey developed my technical foundation and problem-solving abilities. Working on projects, participating in hackathons and exploring programming taught me to approach challenges logically and turn ideas into practical solutions.,'
  },
  {
    id: 'class12',
    number: '03',
    level: 'HIGHER SECONDARY',
    period: '2019 – 2021',
    degree: 'Class XII — CBSE',
    specialization: 'Science and Information Technology',
    institution: 'Zenith Lions Gurukul',
    score: '94%',
    accent: 'sage',
    icon: 'school',
    reflection:'This phase strengthened my academic discipline and analytical foundation. Studying Science and Information Technology helped me develop curiosity towards technology and prepared me for my engineering journey.',
  },
  {
    id: 'class10',
    number: '04',
    level: 'SECONDARY',
    period: '2019',
    degree: 'Class X — CBSE',
    institution: 'Hind Zinc Vidyalaya',
    score: '86%',
    accent: 'sand',
    icon: 'award',
    reflection:'This was an important foundation in my learning journey. It helped me develop discipline, consistency and the habit of learning, which became important throughout my later academic experiences.',
  },
]

const experienceItems = [
  {
    id: 'mu-sigma',
    number: '01',
    category: 'CORPORATE EXPERIENCE',
    period: 'October 2025 – March 2026',
    role: 'Decision Scientist',
    company: 'Mu Sigma',
    location: 'Bangalore, India',
    duration: 'Approximately six months of full-time experience',
    accent: 'navy',
    tools: ['Power BI', 'Advanced Excel', 'SQL', 'Python', 'React'],

    workedOn: [
      'Applied analytical thinking and problem-solving skills to real business questions.',
      'Worked with data using SQL and Python for querying, cleaning, manipulation and analysis.',
      'Developed dashboards using Power BI and Advanced Excel to visualize data and support decision-making.',
      'Gained hands-on exposure to React for developing interactive user interfaces.'
    ],

    contributions: [
      'Developed dashboards to present data in a structured and meaningful way.',
      'Supported data analysis and visualization activities using analytical tools.',
      'Applied technical knowledge to business-oriented problem-solving tasks.'
    ],

    learned: [
      'Developed a structured approach to analytical thinking and problem-solving.',
      'Understood how data visualization can support business decisions.',
      'Strengthened my understanding of SQL, Python, Excel and Power BI in a professional environment.',
      'Gained exposure to corporate workflows, collaboration and professional communication.'
    ],

    reflection:
      'My experience at Mu Sigma was my first full-time corporate exposure. Coming from a computer science background, it helped me understand how technical skills and analytical thinking can be applied to real business questions. It strengthened my problem-solving approach and gave me a clearer perspective on working in a professional, data-driven environment.'
  },

  {
    id: 'muthoot-internship',
    number: '02',
    category: 'INTERNSHIP',
    period: '4 June – 21 August',
    role: 'CSR Intern',
    company: 'Muthoot Finance',
    location: 'Head Office, Kochi',
    duration: 'Pre-PGDM internship',
    accent: 'terracotta',
    tools: ['React', 'Python', 'Excel', 'Supabase'],

    workedOn: [
      'Completed a pre-PGDM internship in the Corporate Social Responsibility department after receiving admission to Muthoot Business School.',
      'Worked with existing departmental data to understand CSR projects and operational activities.',
      'Explored how dashboards and data-monitoring tools can support CSR operations.',
      'Participated in CSR initiatives and project-related field visits.'
    ],

    contributions: [
      'Independently developed two dashboards from scratch to monitor CSR projects and operational activities.',
      'Used React, Python and Excel to work with departmental data.',
      'Used Supabase for data storage during dashboard development.',
      'Contributed to making CSR information easier to organize, monitor and understand through dashboards.'
    ],

    learned: [
      'Understood the role and functioning of a Corporate Social Responsibility department.',
      'Learned to translate departmental requirements into practical dashboard solutions.',
      'Gained exposure to CSR project monitoring and field-level activities.',
      'Recognized how technology and data can support social-impact initiatives.'
    ],

    reflection:
      'My CSR internship helped me connect my technical background with a broader organizational purpose. Developing two dashboards independently gave me an opportunity to understand real departmental requirements and create practical solutions. It also introduced me to the social-impact side of business and helped me see how technology can contribute beyond conventional corporate applications.'
  },

  {
    id: 'work-integrated',
    number: '03',
    category: 'CURRENT ROLE',
    period: '2026 – Present',
    role: 'Work-Integrated Learning',
    company: 'Muthoot Finance',
    location: 'CSR Department',
    duration: 'Ongoing alongside PGDM studies',
    accent: 'sage',
    tools: [
      'CSR Programme Planning',
      'Field Visits',
      'Stakeholder Coordination',
      'Social Impact'
    ],

    workedOn: [
      'Developing a deeper understanding of CSR activities, project implementation and social-impact initiatives.',
      'Working alongside fellow work-integrated learning participants to independently plan and work towards conducting a CSR programme.',
      'Participating in field visits to understand community needs and CSR initiatives.',
      'Contributing to Sneha Sancharini, an initiative supporting persons with disabilities through the provision of electric wheelchairs for those who cannot afford them.',
      'Being involved in the planning and execution of employee and community-oriented CSR events.'
    ],

    contributions: [
      'Working with fellow participants to plan and coordinate a CSR programme through our own initiative.',
      'Contributing to Sneha Sancharini, which aims to make electric wheelchairs accessible to people with disabilities who cannot afford them.',
      'Participated in organizing and conducting a Children s Day celebration.',
      'Contributed to a grand event recognizing ASHA workers, where incentives, bags and awards were provided to appreciate and encourage their contributions.',
      'Participated in field visits and programme-related activities to support CSR implementation.'
    ],

    learned: [
      'Developed a deeper understanding of how CSR initiatives are planned, coordinated and implemented.',
      'Learned that successful social-impact programmes require community understanding, planning and stakeholder coordination.',
      'Gained practical exposure to event management, programme execution and field-level engagement.',
      'Understood the importance of recognizing and appreciating people who contribute to community welfare.',
      'Started connecting PGDM concepts such as planning, teamwork, leadership and coordination with real organizational activities.'
    ],

    reflection:
      'My ongoing work-integrated learning experience is helping me understand CSR beyond its theoretical meaning. Being involved in programme planning, field visits, Sneha Sancharini and community-oriented events has shown me the effort required to turn an initiative into meaningful action. Working with my fellow participants has also given me opportunities to take initiative, coordinate activities and understand the importance of teamwork. This experience is helping me connect my technical background with management, social responsibility and real-world organizational practices.'
  }
]


function HighlightIcon({ type }) {
  const icons = {
    trophy: (
      <>
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
        <path d="M8 6H5v2a4 4 0 0 0 4 4" />
        <path d="M16 6h3v2a4 4 0 0 1-4 4" />
        <path d="M12 13v4" />
        <path d="M8 21h8M10 17h4" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        <path d="m3 8 6-4 6 5 7-6" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="m8.2 13-1 8 4.8-2.5 4.8 2.5-1-8" />
        <path d="m10 8 1.5 1.5L14 7" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedExperience, setSelectedExperience] = useState(null)
  const [selectedEducation, setSelectedEducation] = useState(null)
  const [showSemesterScores, setShowSemesterScores] = useState(false)

  const navigateTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    setActiveSection(id)
    setMenuOpen(false)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    const allSections = document.querySelectorAll('main section[id]')
    allSections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio">

      {/* Navigation */}
      <header className="navbar">

        <button
          className="nav-logo"
          onClick={() => navigateTo('home')}
          aria-label="Go to home"
        >
          BP<span>.</span>
        </button>

        <nav className="nav-links">
          <button
            className={activeSection === 'about' ? 'active' : ''}
            onClick={() => navigateTo('about')}
          >
            About
          </button>

          <button
            className={activeSection === 'experience' ? 'active' : ''}
            onClick={() => navigateTo('experience')}
          >
            Experience
          </button>

          <button
            className={activeSection === 'projects' ? 'active' : ''}
            onClick={() => navigateTo('projects')}
          >
            Projects
          </button>

          <button
            className={activeSection === 'contact' ? 'active' : ''}
            onClick={() => navigateTo('contact')}
          >
            Contact
          </button>
        </nav>

        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        {menuOpen && (
          <div className="menu-panel">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => navigateTo(section.id)}
              >
                {section.title}
              </button>
            ))}
          </div>
        )}

      </header>

      <main>

        {/* Introduction */}
        <motion.section
          id="home"
          className="hero section"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="hero-content">

            <div className="hero-text">

              <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

              <h1>
                Baibhava
                <br />
                Patel<span>.</span>
              </h1>

              <p className="hero-subtitle">
                PGDM Candidate <span>·</span> Business Analytics
                <span> · </span>Decision Science
              </p>

              <p className="hero-tagline">
                Turning Data into Decisions and Ideas into Impact.
              </p>

              <p className="hero-description">
                I'm a PGDM student at Muthoot Business School with a
                background in Computer Science and Technology, experience
                as a Decision Scientist at Mu Sigma, and hands-on dashboard
                development in the CSR department at Muthoot Finance.
                I enjoy applying analytics and structured problem-solving
                to real business and social challenges.
              </p>

              <div className="hero-actions">

                <button
                  className="primary-button"
                  onClick={() => navigateTo('projects')}
                >
                  Explore My Projects <span>↗</span>
                </button>

                <button
                  className="text-button"
                  onClick={() => navigateTo('contact')}
                >
                  Get in Touch <span>↗</span>
                </button>

              </div>

              <p className="hero-location">
                MANAGEMENT <span>·</span> ANALYTICS <span>·</span> IMPACT
              </p>

            </div>

            <div className="hero-visual">

              <div className="portrait-frame">
  <img
    src="/image%20folder/Profile%20Picture%20(ME).jpeg"
    alt="Baibhava Patel"
    className="hero-profile-image"
  />
</div>

              <div className="portrait-caption">
                <span>01 / INTRODUCTION</span>
                <span>BAIBHAVA PATEL</span>
              </div>

            </div>

          </div>

          {/* Portfolio Focus Areas */}
          <div className="focus-strip">

            <div className="focus-item">
              <span className="focus-number">01</span>
              <h3>Analytics</h3>
              <p>Understanding data</p>
            </div>

            <div className="focus-item">
              <span className="focus-number">02</span>
              <h3>Decisions</h3>
              <p>Solving problems</p>
            </div>

            <div className="focus-item">
              <span className="focus-number">03</span>
              <h3>Impact</h3>
              <p>Creating value</p>
            </div>

          </div>

          <button
            className="scroll-indicator"
            onClick={() => navigateTo('highlights')}
          >
            SCROLL TO EXPLORE <span>↓</span>
          </button>

        </motion.section>

        {/* Remaining portfolio sections */}
        {sections.map((section, index) => (
          <motion.section
            key={section.id}
            id={section.id}
            className="content-section section"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >

            {section.id === 'highlights' ? (

              /* HIGHLIGHTS SECTION */
              <div className="highlights-container">

                <div className="section-heading highlights-heading">
                  <p className="eyebrow">ACHIEVEMENTS & LEADERSHIP</p>
                  <h2>Highlights<span>.</span></h2>
                  <p className="highlights-intro">
                    Milestones, experiences and contributions that have shaped
                    my academic and professional journey.
                  </p>
                </div>

                <div className="highlights-grid">
                  {highlightItems.map((item) => (
                    <motion.article
                      className="highlight-card"
                      key={item.number}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                    >

                      <div className="highlight-icon">
                        <HighlightIcon type={item.icon} />
                      </div>

                      <p className="highlight-category">
                        {item.category}
                      </p>

                      <h3>{item.title}</h3>

                      <p className="highlight-description">
                        {item.description}
                      </p>

                    </motion.article>
                  ))}
                </div>

              </div>

            ) : section.id === 'about' ? (

              /* ABOUT ME SECTION */
              <div className="about-container">

                <div className="about-main-card">

                  <div className="about-heading">
                    <p className="eyebrow">GET TO KNOW ME</p>
                    <h2>About Me<span>.</span></h2>
                    <p>
                      A little about my background, interests and aspirations.
                    </p>
                  </div>

                  {/* CARD 1 - ABOUT MYSELF */}
                  <div className="about-inner-card">

                    <p className="about-card-number">
                      01 / ABOUT MYSELF
                    </p>

                    <h3>Who I Am</h3>

                    <p>
                      I am a PGDM student at Muthoot Business School with a
                      B.Tech background in Computer Science and Engineering
                      from Amity University Chhattisgarh. My academic journey
                      has helped me build an interest in technology, analytical
                      thinking and understanding how businesses work.
                    </p>

                    <p>
                      I have approximately six months of professional experience
                      at Mu Sigma, where I gained exposure to data analysis and
                      problem-solving. I also completed a CSR internship at
                      Muthoot Finance, where I worked on project documentation,
                      data verification and independent dashboard development.
                    </p>

                    <p>
                      Currently, I am pursuing my PGDM and exploring how
                      management knowledge, business analytics and technology
                      can come together to solve practical business challenges.
                    </p>

                  </div>

                  {/* CARD 2 - AREAS OF INTEREST */}
                  <div className="about-inner-card">

                    <p className="about-card-number">
                      02 / AREAS OF INTEREST
                    </p>

                    <h3>What Interests Me</h3>

                    <div className="about-interest-tags">
                      {[
                        'Business Analytics',
                        'Decision Science',
                        'Data Visualisation',
                        'Strategic Management',
                        'CSR & Social Impact',
                        'Technology',
                      ].map((interest) => (
                        <span
                          className="about-interest-tag"
                          key={interest}
                        >
                          {interest}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* CARD 3 - CAREER OBJECTIVE */}
                  <div className="about-inner-card">

                    <p className="about-card-number">
                      03 / CAREER OBJECTIVE
                    </p>

                    <h3>Where I Aspire to Go</h3>

                    <p>
                      My objective is to build a career at the intersection of
                      business management, analytics and technology. I aim to
                      develop the ability to turn complex information into
                      meaningful insights, support informed decisions and
                      contribute to solutions that create measurable value
                      for organisations and society.
                    </p>

                  </div>

                </div>

              </div>

            
            ) : section.id === 'academic' ? (

              /* ACADEMIC FOUNDATION SECTION */
              <div className="academic-container">

                <div className="academic-heading">
                  <p className="eyebrow">MY LEARNING JOURNEY</p>
                  <h2>Academic Foundation<span>.</span></h2>
                  <p>
                    The educational milestones that have shaped my
                    knowledge, skills and perspective.
                  </p>
                </div>

                <div className="academic-grid">

                  {educationItems.map((item) => (
                    <motion.article
                      key={item.id}
                      className={`academic-card ${item.accent} ${
                        item.id === 'btech' ? 'clickable' : ''
                      }`}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                      onClick={
                        item.id === 'btech'
                          ? () => {
                              setSelectedEducation(item)
                              setShowSemesterScores(false)
                            }
                          : undefined
                      }
                      role={item.id === 'btech' ? 'button' : undefined}
                      tabIndex={item.id === 'btech' ? 0 : undefined}
                      onKeyDown={
                        item.id === 'btech'
                          ? (event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault()
                                setSelectedEducation(item)
                                setShowSemesterScores(false)
                              }
                            }
                          : undefined
                      }
                    >

                      
<div className="academic-card-top">

  <div className="academic-card-identity">

    <div className="academic-icon">
      {item.icon === 'graduation' && '🎓'}
      {item.icon === 'book' && '📘'}
      {item.icon === 'school' && '🏫'}
      {item.icon === 'award' && '🏅'}
    </div>

    <p className="academic-level">
      {item.level}
    </p>

  </div>

  <span className="academic-number">
    {item.number}
  </span>

</div>


                      <p className="academic-period">{item.period}</p>

                      <h3>{item.degree}</h3>

                      {item.specialization && (
                        <p className="academic-specialization">
                          {item.specialization}
                        </p>
                      )}

                      <p className="academic-institution">
                        {item.institution}
                      </p>

                      {item.score && (
                        <span className="academic-score">
                          {item.score}
                        </span>
                      )}
                      <div className="academic-reflection">

  <p className="academic-reflection-label">
    WHAT THIS PHASE TAUGHT ME
  </p>

  <p className="academic-reflection-text">
    {item.reflection}
  </p>

</div>

                      {item.id === 'btech' && (
                        <p className="academic-explore">
                          Explore academic details <span>↗</span>
                        </p>
                      )}

                    </motion.article>
                  ))}

                </div>

              </div>


          
            ) : section.id === 'experience' ? (

              /* PROFESSIONAL EXPERIENCE SECTION */
              <div className="experience-container">

                {!selectedExperience ? (
                  <>
                    <div className="experience-heading">
                      <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
                      <h2>Where I've Worked<span>.</span></h2>
                      <p>
                        Corporate experience, a CSR internship, and an ongoing
                        work-integrated learning role.
                      </p>
                    </div>

                    <div className="experience-main-grid">
                      {experienceItems.map((item, i) => (
                        <motion.article
                          key={item.id}
                          className={`experience-main-card ${item.accent} ${item.id === 'mu-sigma' ? 'featured' : ''}`}
                          initial={{ opacity: 0, y: 25 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.12, duration: 0.5 }}
                        >
                          <p className="experience-category">
                            {item.number} / {item.category}
                          </p>

                          <p className="experience-period">{item.period}</p>

                          <h3>{item.role}</h3>

                          <h4>{item.company}</h4>

                          <p className="experience-location">{item.location}</p>

                          <p className="experience-duration">{item.duration}</p>

                          <div className="experience-tools">
                            {item.tools.map(tool => (
                              <span key={tool}>{tool}</span>
                            ))}
                          </div>

                          <button
                            className="experience-explore"
                            onClick={() => setSelectedExperience(item)}
                          >
                            Explore My Experience <span>↗</span>
                          </button>
                        </motion.article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="experience-detail">

                    <button
                      className="experience-back"
                      onClick={() => setSelectedExperience(null)}
                    >
                      ← Back to Professional Experience
                    </button>

                    <div className="experience-detail-heading">
                      <p className="eyebrow">{selectedExperience.category}</p>
                      <h2>{selectedExperience.role}<span>.</span></h2>
                      <h3>{selectedExperience.company}</h3>
                      <p>
                        {selectedExperience.period} · {selectedExperience.location}
                      </p>
                    </div>

                    <div className="experience-detail-grid">

                      <motion.article
                        className="experience-detail-card work-card"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <span className="experience-detail-number">01</span>
                        <h3>What I Worked On</h3>
                        <ul>
                          {selectedExperience.workedOn.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </motion.article>

                      <motion.article
                        className="experience-detail-card contribution-card"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                      >
                        <span className="experience-detail-number">02</span>
                        <h3>My Contributions</h3>
                        <ul>
                          {selectedExperience.contributions.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </motion.article>

                      <motion.article
                        className="experience-detail-card learning-card"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      >
                        <span className="experience-detail-number">03</span>
                        <h3>What I Learned</h3>
                        <ul>
                          {selectedExperience.learned.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </motion.article>

                      <motion.article
                        className="experience-detail-card reflection-card"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                      >
                        <span className="experience-detail-number">04</span>
                        <h3>My Reflection</h3>
                        <p>{selectedExperience.reflection}</p>
                      </motion.article>

                    </div>
                  </div>
                )}

              </div>
              

            
            ) : section.id === 'pgdm-journey' ? (
  <>
    {/* PGDM JOURNEY SECTION HEADING */}
    <div className="section-heading">
      <p className="eyebrow">
        {String(index + 2).padStart(2, '0')} / PORTFOLIO
      </p>

      <h2>{section.title}</h2>

      <p className="placeholder-text">
        This section will be developed with your content.
      </p>
    </div>

    {/* PGDM CONTENT CONTAINER */}
    <div className="pgdm-container">

      {/* INTRODUCTION CARD */}
      <motion.div
        className="pgdm-intro-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow">MY MANAGEMENT JOURNEY</p>

        <h2>From Technology to Management<span>.</span></h2>

        <p className="pgdm-intro-text">
          A journey of learning, adapting, collaborating and
          understanding business beyond technology.
        </p>

        <div className="pgdm-intro-footer">
          <span>MUTHOOT BUSINESS SCHOOL</span>
          <span>2026 – PRESENT</span>
        </div>
      </motion.div>

      {/* FOUR LEARNING CARDS */}
      <div className="pgdm-learning-grid">

        <article className="pgdm-learning-card classroom-card">
          <span className="pgdm-card-number">01</span>
          <h3>Classroom Learning</h3>
          <p>
            Exploring subjects such as Accounting, Marketing,
            Organizational Behaviour and Business Analytics,
            while developing an understanding of management concepts.
          </p>
        </article>

        <article className="pgdm-learning-card leadership-card">
          <span className="pgdm-card-number">02</span>
          <h3>Leadership &amp; Teamwork</h3>
          <p>
            Learning through Leadership Lab, communication
            activities, group discussions and collaborative
            classroom experiences.
          </p>
        </article>

        <article className="pgdm-learning-card practical-card">
          <span className="pgdm-card-number">03</span>
          <h3>Practical Application</h3>
          <p>
            Applying classroom concepts through case studies,
            presentations, projects and business problem-solving
            activities.
          </p>
        </article>

        <article className="pgdm-learning-card growth-card">
          <span className="pgdm-card-number">04</span>
          <h3>Personal Growth</h3>
          <p>
            Building confidence, improving communication,
            developing a management mindset and becoming
            more comfortable with new challenges.
          </p>
        </article>

      </div>

      {/* BEYOND THE CLASSROOM */}
      <motion.div
        className="pgdm-beyond-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow">BEYOND THE CLASSROOM</p>

        <h3>Caligo – Best Management Team</h3>

        <p className="pgdm-event-institution">
          Marian Institute of Management
        </p>

        <span className="pgdm-event-tag">
          Finalist · Team participation
        </span>

        <p className="pgdm-event-description">
          After joining the PGDM at Muthoot Business School,
          I participated in the Caligo Best Management Team event
          at Marian Institute of Management. Our team reached
          the final round.
        </p>

        <div className="pgdm-event-images">
          <div className="pgdm-event-image-card">
            <img
              src="/image%20folder/Caligo%20event%20pic%201.jfif"
              alt="Caligo event photograph 1"
            />
          </div>

          <div className="pgdm-event-image-card">
            <img
              src="/image%20folder/Caligo%20event%20pic%202.jfif"
              alt="Caligo event photograph 2"
            />
          </div>
        </div>

        <div className="pgdm-reflection">
          <p className="eyebrow">MY REFLECTION</p>
          <p>
            Taking part in the event and reaching the final round
            gave me an opportunity to apply my PGDM learning in a
            team setting. It reinforced for me that management
            challenges benefit from collaboration, clear
            communication, and bringing different perspectives
            together.
          </p>
        </div>

      </motion.div>

    </div>
  </>
  

            
              ) : section.id === 'projects' ? (
  <>
    
<div className="projects-container">

  <div className="projects-intro">
    <p className="projects-eyebrow">MY WORK & EXPLORATIONS</p>
    <h2>Featured Projects</h2>
    <p>
      A collection of projects combining technology, analytics,
      and practical problem-solving.
    </p>
  </div>

  <div className="projects-list">

    {/* PROJECT 01 */}
    <div className="project-card project-card-1">

      <div className="project-content">

        <p className="project-category">01 / CSR ANALYTICS</p>

        <h3>CSR Project Tracking Dashboard</h3>

        <div className="project-detail">
          <h4>ABOUT THE PROJECT</h4>
          <p>
            An independently developed dashboard to help the CSR
            department monitor projects and responsibilities.
          </p>
        </div>

        <div className="project-detail">
          <h4>MY CONTRIBUTIONS</h4>
          <p>
            Independently handled the complete development process,
            from collecting and cleaning project data to designing
            and developing the final dashboard. Created features
            for project tracking, status monitoring, responsibility
            identification, and data organization.
          </p>
        </div>

        <div className="project-detail">
          <h4>WHAT I LEARNED</h4>
          <p>
            Translating business requirements into useful dashboard
            solutions, preparing reliable data, and presenting
            information in a way that supports monitoring and analysis.
          </p>
        </div>

        <div className="project-detail">
          <h4>TECHNOLOGIES &amp; SKILLS</h4>
          <div className="project-tech">
            <span>React</span>
            <span>Python</span>
            <span>Excel</span>
            <span>Supabase</span>
          </div>
        </div>

      </div>

      <div className="project-image">
        <img src="/image%20folder/Project%20tracker%20dashboard.png" alt="CSR Project Tracking Dashboard" />
        <p>PROJECT SCREENSHOT · LANDSCAPE VIEW</p>
      </div>

    </div>


    {/* PROJECT 02 */}
    <div className="project-card project-card-2 image-left">

      <div className="project-content">

        <p className="project-category">02 / OPERATIONAL ANALYTICS</p>

        <h3>CSR Mobile Blood Testing Van Monitoring Dashboard</h3>

        <div className="project-detail">
          <h4>ABOUT THE PROJECT</h4>
          <p>
            Independently developed a dashboard from scratch to
            monitor the activities and operational performance
            of mobile blood testing vans associated with CSR operations.
          </p>
        </div>

        <div className="project-detail">
          <h4>MY CONTRIBUTIONS</h4>
          <p>
            Collected, cleaned, and organized operational data.
            Developed features to track vehicle-wise costs, testing
            output, and the number of camps conducted. Replaced a
            largely Excel-based analysis process with a centralized
            dashboard, making it easier for the department to review
            operations, analyse performance, and support decision-making.
          </p>
        </div>

        <div className="project-detail">
          <h4>WHAT I LEARNED</h4>
          <p>
            Identifying process inefficiencies, converting spreadsheet-based
            workflows into interactive dashboards, and using operational
            metrics to support faster and more informed decisions.
          </p>
        </div>

        <div className="project-detail">
          <h4>TECHNOLOGIES &amp; SKILLS</h4>
          <div className="project-tech">
            <span>React</span>
            <span>Python</span>
            <span>Excel</span>
            <span>Supabase</span>
          </div>
        </div>

      </div>

      <div className="project-image">
        <img src="/image%20folder/Mobile%20vehcile%20dashboard.png" alt="CSR Mobile Blood Testing Van Monitoring Dashboard" />
        <p>PROJECT SCREENSHOT · LANDSCAPE VIEW</p>
      </div>

    </div>


    {/* PROJECT 03 */}
    <div className="project-card project-card-3">

      <div className="project-content">

        <p className="project-category">03 / APPLIED AI</p>

        <h3>Hand Sign Recognition Using AI — Sign Language to Text</h3>

        <div className="project-detail">
          <h4>ABOUT THE PROJECT</h4>
          <p>
            Developed an AI-based application that recognizes hand
            signs and converts them into readable text, helping
            facilitate communication between individuals who use
            sign language and people who may not understand it.
          </p>
        </div>

        <div className="project-detail">
          <h4>MY CONTRIBUTIONS</h4>
          <p>
            Worked as part of a team, contributing to hand-sign
            data collection, dataset cleaning, and preparation.
            Participated in testing the trained model with different
            hand-sign inputs and evaluating its recognition results.
          </p>
        </div>

        <div className="project-detail">
          <h4>WHAT I LEARNED</h4>
          <p>
            Understanding the importance of data quality in machine
            learning, testing trained models, and exploring how
            computer vision can address real-world accessibility challenges.
          </p>
        </div>

        <div className="project-detail">
          <h4>TECHNOLOGIES &amp; SKILLS</h4>
          <div className="project-tech">
            <span>Python</span>
            <span>Computer Vision</span>
            <span>AI / ML</span>
            <span>Data Cleaning</span>
            <span>Model Testing</span>
          </div>
        </div>

      </div>

      <div className="project-image">
        <img src="/image%20folder/Hand%20sign%20recognition.png" alt="Hand Sign Recognition Using AI" />
        <p>PROJECT SCREENSHOT · LANDSCAPE VIEW</p>
      </div>

    </div>


    {/* PROJECT 04 */}
    <div className="project-card project-card-4 image-left">

      <div className="project-content">

        <p className="project-category">04 / DEEP LEARNING</p>

        <h3>Retro Color — Colorizing Old Photographs Using Autoencoder</h3>

        <div className="project-detail">
          <h4>ABOUT THE PROJECT</h4>
          <p>
            A deep learning project focused on adding colour to
            black-and-white photographs using an autoencoder-based
            approach.
          </p>
        </div>

        <div className="project-detail">
          <h4>MY CONTRIBUTIONS</h4>
          <p>
            Contributed to the coding and implementation of the
            project as part of a team. Worked on the development
            workflow and participated in testing the application
            and evaluating the generated colourized images.
          </p>
        </div>

        <div className="project-detail">
          <h4>WHAT I LEARNED</h4>
          <p>
            Understanding encoder-decoder architectures, working
            with image-processing techniques, exploring the Lab
            colour space, and applying deep learning to visual problems.
          </p>
        </div>

        <div className="project-detail">
          <h4>TECHNOLOGIES &amp; SKILLS</h4>
          <div className="project-tech">
            <span>Python</span>
            <span>TensorFlow</span>
            <span>OpenCV</span>
            <span>Autoencoders</span>
            <span>Deep Learning</span>
          </div>
        </div>

      </div>

      <div className="project-image">
        <img src="/image%20folder/Retro%20Image%20project.png" alt="Retro Color photograph colorization project" />
        <p>PROJECT SCREENSHOT · LANDSCAPE VIEW</p>
      </div>

    </div>

  </div>

</div>

  </>
) : section.id === 'impact' ? (
  <>

    <div className="csr-container">

      {/* CSR INTRODUCTION */}
      <div className="csr-intro">
        <p className="csr-eyebrow">CSR &amp; COMMUNITY ENGAGEMENT</p>

        <h2>Impact in the Field</h2>

        <p>
          Field-level exposure to CSR initiatives — understanding how
          projects are planned, monitored, and delivered in ways that
          serve communities.
        </p>
      </div>


      {/* PHASE 01 */}
      <div className="csr-phase">

        <div className="csr-phase-heading">
          <p className="csr-phase-number">PHASE 01</p>
          <h3>CSR Internship</h3>
          <p>Field Visits &amp; Community Initiatives</p>
        </div>


        {/* EVENT 01 */}
        <div className="csr-event csr-event-1">

          <div className="csr-event-heading">
            <p className="csr-event-number">01 / COMMUNITY SUPPORT</p>
            <h3>Every Bag Carry a Dream</h3>
          </div>

          <div className="csr-photo-gallery">
            <div className="csr-photo csr-photo-large">
              <img
                src="/image%20folder/Every%20bag%20carry%20a%20dream%20pic%201.jpeg"
                alt="School bag distribution during Every Bag Carry a Dream"
              />
              <p>School bag distribution</p>
            </div>

            <div className="csr-photo csr-photo-small">
              <img
                src="/image%20folder/Every%20bag%20carry%20a%20dream%20pic%202.jpeg"
                alt="Students and colleagues at the Every Bag Carry a Dream initiative"
              />
              <p>Students and colleagues</p>
            </div>
          </div>

          <div className="csr-event-description">
            <h4>ABOUT THE INITIATIVE</h4>
            <p>
              During my CSR internship, I visited this initiative and
              participated in activities intended to encourage children
              to attend school and support students who could not afford
              essential school supplies.
            </p>
          </div>

          <div className="csr-event-highlights">
            <h4>MY PARTICIPATION</h4>
            <ul>
              <li>
                Participated in the distribution of school bags to
                students who could not afford them.
              </li>
              <li>Distributed tiffin boxes to young children.</li>
              <li>
                Supported the initiative's goal of encouraging school
                attendance and helping children access basic school essentials.
              </li>
            </ul>
          </div>

          <div className="csr-reflection">
            <h4>MY REFLECTION</h4>
            <p>
              Seeing the initiative at close range helped me connect
              CSR plans with the everyday needs they are meant to address.
              It made me reflect on the importance of shaping support
              around people's real circumstances, so practical help can
              encourage children to stay engaged with school.
            </p>
          </div>

        </div>


        {/* EVENT 02 */}
        <div className="csr-event csr-event-2">

          <div className="csr-event-heading">
            <p className="csr-event-number">02 / FIELD VISIT</p>
            <p className="csr-event-location">
              Sports Authority of India (SAI), Alappuzha
            </p>
            <h3>Muthoot Rowing Club — Requirements Understanding</h3>
          </div>

          <div className="csr-photo-gallery">
            <div className="csr-photo csr-photo-large">
              <img
                src="/image%20folder/muthoot%20rowing%20pic%201.jpeg"
                alt="Visit to the Sports Authority of India in Alappuzha"
              />
              <p>SAI administrative office visit</p>
            </div>

            <div className="csr-photo csr-photo-small">
              <img
                src="/image%20folder/muthoot%20rowing%20pic%202.jpeg"
                alt="Field visit for Muthoot Rowing Club requirements"
              />
              <p>Field-level exposure</p>
            </div>
          </div>

          <div className="csr-event-description">
            <h4>ABOUT THE VISIT</h4>
            <p>
              As part of a team involving a co-intern and senior colleagues,
              I visited the Sports Authority of India (SAI) in Alappuzha
              to understand and analyze requirements related to establishing
              a rowing club under the Muthoot Rowing Club initiative.
            </p>
          </div>

          <div className="csr-event-highlights">
            <h4>KEY HIGHLIGHTS</h4>
            <ul>
              <li>Field visit and stakeholder-oriented learning.</li>
              <li>Understanding project requirements.</li>
              <li>Collaborative analysis with colleagues.</li>
              <li>
                Exposure to planning and operational considerations
                for a sports-related initiative.
              </li>
            </ul>
          </div>

          <div className="csr-reflection">
            <h4>MY REFLECTION</h4>
            <p>
              The visit reminded me that community-facing projects begin
              with careful listening. Working with my co-intern and senior
              colleagues to understand the requirements showed me why
              stakeholder needs, teamwork, and practical planning matter
              before implementation.
            </p>
          </div>

        </div>

      </div>


      {/* PHASE 02 */}
      <div className="csr-phase">

        <div className="csr-phase-heading">
          <p className="csr-phase-number">PHASE 02</p>
          <h3>Work-Integrated Learning</h3>
          <p>Muthoot Finance · CCD &amp; CSR Department</p>
        </div>


        {/* EVENT 03 */}
        <div className="csr-event csr-event-3">

          <div className="csr-event-heading">
            <p className="csr-event-number">03 / EMPLOYEE &amp; FAMILY ENGAGEMENT</p>
            <p className="csr-event-location">Muthoot Finance Head Office</p>
            <h3>Children's Day Celebration — Bringing Young Minds to the Workplace</h3>
          </div>

          <div className="csr-event-description">
            <h4>ABOUT THE INITIATIVE</h4>
            <p>
              The initiative invited employees to bring their children
              into the workplace, offering them a chance to see where
              their parents work and experience a little of the professional
              environment. Through a small celebration, interaction, and
              the distribution of gifts and educational materials, the day
              created an opportunity for family inclusion and shared memories.
            </p>
          </div>

          <div className="csr-event-highlights">
            <h4>KEY HIGHLIGHTS</h4>
            <ul>
              <li>
                Children had an opportunity to explore the corporate workplace.
              </li>
              <li>
                A small celebration brought children and employees together
                for fun and interaction.
              </li>
              <li>Gifts and educational materials were distributed.</li>
              <li>
                Employees shared a special workplace experience with their children.
              </li>
            </ul>
          </div>

          <div className="csr-reflection">
            <h4>MY REFLECTION</h4>
            <p>
              Being part of this celebration helped me understand how
              workplace initiatives can create meaningful connections
              beyond professional responsibilities. Seeing employees
              share their work environment with their children highlighted
              the value of family inclusion and a supportive workplace culture.
              It reminded me that even small celebrations can create lasting
              memories and strengthen a sense of belonging.
            </p>
          </div>

        </div>


        {/* EVENT 04 */}
        <div className="csr-event csr-event-4">

          <div className="csr-event-heading">
            <p className="csr-event-number">04 / COMMUNITY RECOGNITION</p>
            <p className="csr-event-location">
              Muthoot Finance Head Office · Ernakulam
            </p>
            <h3>Honouring ASHA Workers — Recognising Community Healthcare Contributions</h3>
          </div>

          <div className="csr-photo-gallery">
            <div className="csr-photo csr-photo-large">
              <img
                src="/image%20folder/asaha%20day%20pic%201.jpeg"
                alt="ASHA workers recognition programme at Muthoot Finance"
              />
              <p>ASHA workers recognition programme</p>
            </div>

            <div className="csr-photo csr-photo-small">
              <img
                src="/image%20folder/Asha%20day%20pic%202.jpeg"
                alt="Recognition and appreciation of ASHA workers"
              />
              <p>Appreciating frontline workers</p>
            </div>
          </div>

          <div className="csr-event-description">
            <h4>ABOUT THE INITIATIVE</h4>
            <p>
              The appreciation and recognition programme welcomed
              approximately 250 ASHA workers from Ernakulam to acknowledge
              their contributions to community healthcare. Motivational
              interactions, monetary incentives, bags, and awards made
              the gathering a meaningful expression of appreciation for
              frontline workers whose dedication supports society.
            </p>
          </div>

          <div className="csr-event-highlights">
            <h4>KEY HIGHLIGHTS</h4>
            <ul>
              <li>
                Approximately 250 ASHA workers from Ernakulam were invited.
              </li>
              <li>
                Motivational interactions and appreciation recognised their service.
              </li>
              <li>Monetary incentives and bags were distributed.</li>
              <li>
                Awards were presented to recognise their contributions.
              </li>
            </ul>
          </div>

          <div className="csr-reflection">
            <h4>MY REFLECTION</h4>
            <p>
              This programme helped me appreciate the dedication of
              frontline healthcare workers who play an important role
              in supporting communities. Seeing their contributions
              being recognised reinforced my understanding that CSR
              is not only about providing assistance, but also about
              acknowledging the people who create a positive impact
              in society. It highlighted the importance of appreciation,
              dignity, and meaningful community engagement.
            </p>
          </div>

        </div>

      </div>

    </div>

  </>

) : section.id === 'skills' ? (
  <div className="skills-container">

    {/* Skills Introduction */}
    <div className="skills-intro">
      <p className="skills-eyebrow">SKILLS & CAPABILITIES</p>
      <h2>What I Bring to the Table</h2>
      <p>
        A focused mix of management strengths, analytical thinking,
        and practical tools for supporting informed decisions.
      </p>
    </div>

    {/* Zigzag Skills Cards */}
    <div className="skills-zigzag">

  
      
{/* Card 01 - Management */}
<div className="skill-card skill-card-1">

  <div className="skill-card-top">
    <div className="skill-heading">
      <span className="skill-number">01.</span>
      <h3>Management & Soft Skills</h3>
    </div>

    <svg viewBox="0 0 48 48" className="skill-icon">
      <circle cx="18" cy="15" r="7" />
      <path d="M5 39c0-8 5-13 13-13s13 5 13 13" />
      <circle cx="34" cy="17" r="5" />
      <path d="M34 27c6 0 10 4 10 10" />
    </svg>
  </div>

  <p className="skill-card-description">
    Leading people, collaborating effectively, and approaching
    challenges with clarity.
  </p>

  <div className="skill-tags">
    <span>Leadership</span>
    <span>Teamwork</span>
    <span>Management</span>
    <span>Critical Thinking</span>
    <span>Public Speaking</span>
    <span>Problem-Solving</span>
  </div>

</div>


{/* Card 02 - Business Analytics */}
<div className="skill-card skill-card-2">

  <div className="skill-card-top">
    <div className="skill-heading">
      <span className="skill-number">02.</span>
      <h3>Business Analytics & Reporting</h3>
    </div>

    <svg viewBox="0 0 48 48" className="skill-icon">
      <path d="M6 41V7M6 41h37" />
      <rect x="12" y="25" width="7" height="16" rx="1" />
      <rect x="24" y="16" width="7" height="25" rx="1" />
      <rect x="36" y="8" width="7" height="33" rx="1" />
    </svg>
  </div>

  <p className="skill-card-description">
    Turning data into meaningful insights that support
    informed business decisions.
  </p>

  <div className="skill-tags">
    <span>Logical Reasoning</span>
    <span>Statistics</span>
    <span>Power BI</span>
    <span>Advanced Excel</span>
    <span>SQL</span>
    <span>Data Analysis & Visualization</span>
  </div>

</div>


{/* Card 03 - Technology */}
<div className="skill-card skill-card-3">

  <div className="skill-card-top">
    <div className="skill-heading">
      <span className="skill-number">03.</span>
      <h3>Technology & Tools</h3>
    </div>

    <svg viewBox="0 0 48 48" className="skill-icon">
      <path d="M17 12L5 24l12 12M31 12l12 12-12 12M27 7l-6 34" />
    </svg>
  </div>

  <p className="skill-card-description">
    Applying technical knowledge to build solutions
    and work with technology.
  </p>

  <div className="skill-tags">
    <span>Python</span>
    <span>React</span>
    <span>JavaScript</span>
    <span>Git</span>
  </div>

</div>

</div>
</div>



) : section.id === 'certifications' ? (

  <div className="certifications-section">

    <div className="section-heading">
      <p className="eyebrow">CREDENTIALS & ACHIEVEMENTS</p>
      <h2>Certifications</h2>
      <p>
        A collection of professional experiences, technical learning,
        and opportunities that have contributed to my growth.
      </p>
    </div>

    <div className="certifications-grid">

      {/* 01 - Muthoot Finance */}
      <div className="certificate-card certificate-muthoot">
        <div className="certificate-image">
          <img src="/image%20folder/muthoot%20finance%20internship%20certificate%20.jpeg" alt="Muthoot Finance CSR Internship Certificate" />
        </div>
        <div className="certificate-info">
          <span className="certificate-number">01 / PROFESSIONAL EXPERIENCE</span>
          <h3>Muthoot Finance</h3>
          <p className="certificate-subtitle">CSR Department</p>
          <p>
            Practical exposure to CSR operations, project monitoring,
            documentation, and social impact initiatives.
          </p>
        </div>
      </div>

      {/* 02 - Marian Institute of Management */}
      <div className="certificate-card">
        <div className="certificate-image">
          <img src="/image%20folder/Caligo%20certificate.png" alt="Marian Institute of Management Best Management Team Event Certificate" />
        </div>
        <div className="certificate-info">
          <span className="certificate-number">02 / EVENT PARTICIPATION</span>
          <h3>Marian Institute of Management</h3>
          <p className="certificate-subtitle">Best Management Team Event</p>
          <p>
            Participated in the management team event and reached
            the final round with my team.
          </p>
        </div>
      </div>

      {/* 03 - Helium */}
      <div className="certificate-card">
        <div className="certificate-image">
          <img src="/image%20folder/Helium%20certificate.png" alt="Helium Python Boot Camp Completion Certificate" />
        </div>
        <div className="certificate-info">
          <span className="certificate-number">03 / TECHNICAL LEARNING</span>
          <h3>Helium</h3>
          <p className="certificate-subtitle">Python Boot Camp</p>
          <p>
            Completed a boot camp focused on developing foundational
            programming knowledge in Python.
          </p>
        </div>
      </div>

      {/* 04 - ISRO */}
      <div className="certificate-card">
        <div className="certificate-image">
          <img src="/image%20folder/Isro%20certificate.png" alt="ISRO START Training Participation Certificate" />
        </div>
        <div className="certificate-info">
          <span className="certificate-number">04 / SPACE SCIENCE</span>
          <h3>ISRO</h3>
          <p className="certificate-subtitle">
            Space Science and Technology Awareness Training (START)
          </p>
          <p>
            Participated in an online training programme exploring
            space science and technology.
          </p>
        </div>
      </div>

      {/* 05 - Coursera */}
      <div className="certificate-card">
        <div className="certificate-image">
          <img src="/image%20folder/Coursera%20certificate.png" alt="Coursera Programming for Everybody Certificate" />
        </div>
        <div className="certificate-info">
          <span className="certificate-number">05 / ONLINE COURSE</span>
          <h3>Coursera</h3>
          <p className="certificate-subtitle">
            Programming for Everybody (Getting Started with Python)
          </p>
          <p>
            Completed coursework covering programming fundamentals
            and the basics of Python.
          </p>
        </div>
      </div>

      {/* 06 - Canvas Cycle */}
      <div className="certificate-card certificate-canvas">
        <div className="certificate-image">
          <img src="/image%20folder/canvas%20cycle%20certificate.png" alt="Canvas Cycle Web Development Internship Certificate" />
        </div>
        <div className="certificate-info">
          <span className="certificate-number">06 / PROFESSIONAL EXPERIENCE</span>
          <h3>Canvas Cycle</h3>
          <p className="certificate-subtitle">Web Development Internship</p>
          <p>
            Gained practical exposure to web development through
            hands-on internship experience.
          </p>
        </div>
      </div>

    </div>

  </div>

) : section.id === 'reflection' ? (

  <div className="reflection-section">

    {/* Section Heading */}
    <div className="section-heading">
      <p className="eyebrow">REFLECTION & GOALS</p>
      <h2>Looking Back, Planning Ahead</h2>
      <p>
        Understanding my growth, developing my capabilities,
        and defining my professional direction.
      </p>
    </div>


    {/* 01 - Personal Reflection */}
    <div className="reflection-card personal-reflection-card">

      <div className="reflection-card-heading">
        <div>
          <span className="reflection-label">01 · REFLECTION</span>
          <h3>Personal Reflection</h3>
          <p>Looking Back, Planning Ahead</p>
        </div>

        <div className="reflection-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5V4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 7h8M8 10h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      <div className="reflection-divider"></div>

      <div className="personal-reflection-grid">

        <div className="reflection-point">
          <h4>A broader perspective</h4>
          <p>
            Moving from a technical background to management has
            helped me understand business beyond technology.
          </p>
        </div>

        <div className="reflection-point">
          <h4>Connecting two disciplines</h4>
          <p>
            My B.Tech strengthened analytical thinking and
            problem-solving, while my PGDM is developing my
            understanding of business strategy, finance,
            marketing, and operations.
          </p>
        </div>

        <div className="reflection-point">
          <h4>Learning beyond solutions</h4>
          <p>
            Projects, case studies, and teamwork have taught me
            to consider business objectives, customer needs,
            and organisational impact.
          </p>
        </div>

        <div className="reflection-point">
          <h4>Continuous growth</h4>
          <p>
            I have recognised the importance of adaptability,
            communication, collaboration, and lifelong learning.
          </p>
        </div>

      </div>
    </div>


    {/* 02 - Development Priorities */}
    <div className="reflection-card development-card">

      <div className="reflection-card-heading">
        <div>
          <span className="reflection-label">02 · DEVELOPMENT</span>
          <h3>My Development Priorities</h3>
        </div>

        <div className="reflection-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M3 17l6-6 4 4 8-9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 6h6v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      <div className="reflection-divider"></div>

      <div className="reflection-list">

        <div className="reflection-list-item">
          <span className="reflection-number">01</span>
          <div>
            <h4>Business Knowledge</h4>
            <p>
              Strengthen my understanding of finance, marketing,
              operations, and strategic management.
            </p>
          </div>
        </div>

        <div className="reflection-list-item">
          <span className="reflection-number">02</span>
          <div>
            <h4>Analytical Skills</h4>
            <p>
              Develop expertise in business analytics,
              data visualisation, and data-driven decision-making.
            </p>
          </div>
        </div>

        <div className="reflection-list-item">
          <span className="reflection-number">03</span>
          <div>
            <h4>Professional Skills</h4>
            <p>
              Improve communication, presentation, leadership,
              and project management abilities.
            </p>
          </div>
        </div>

        <div className="reflection-list-item">
          <span className="reflection-number">04</span>
          <div>
            <h4>Practical Exposure</h4>
            <p>
              Learn through live projects, certifications,
              internships, and industry interactions.
            </p>
          </div>
        </div>

      </div>
    </div>


    {/* 03 - Career Direction */}
    <div className="reflection-card career-direction-card">

      <div className="reflection-card-heading">
        <div>
          <span className="reflection-label">03 · CAREER DIRECTION</span>
          <h3>Where I See Myself Going</h3>
        </div>

        <div className="reflection-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
          </svg>
        </div>
      </div>

      <div className="reflection-divider"></div>

      <div className="reflection-list">

        <div className="reflection-list-item">
          <span className="reflection-number">01</span>
          <div>
            <h4>Short-term goal</h4>
            <p>
              Build a strong foundation in business management,
              analytics, and technology.
            </p>
          </div>
        </div>

        <div className="reflection-list-item">
          <span className="reflection-number">02</span>
          <div>
            <h4>Career interests</h4>
            <p>
              Business Analyst, Technology Consultant,
              Product Manager, and IT Project Manager.
            </p>
          </div>
        </div>

        <div className="reflection-list-item">
          <span className="reflection-number">03</span>
          <div>
            <h4>Long-term vision</h4>
            <p>
              Bridge the gap between business and technology
              by translating business requirements into effective,
              technology-driven solutions.
            </p>
          </div>
        </div>

        <div className="reflection-list-item">
          <span className="reflection-number">04</span>
          <div>
            <h4>Ultimate aspiration</h4>
            <p>
              Grow into a well-rounded professional who can
              contribute to strategic decisions, lead teams,
              and support organisational growth.
            </p>
          </div>
        </div>

      </div>
    </div>


    {/* Closing Statement */}
    <div className="reflection-closing-card">

      <span>MY DIRECTION FORWARD</span>

      <h3>
        Connecting Technology with Business.
        Creating Value Through Decisions.
      </h3>

      <p>
        Bringing technology and management together to solve
        meaningful business challenges.
      </p>

    </div>

  </div>

) : section.id === 'contact' ? (

  <div className="contact-container">

    {/* Contact Introduction */}
    <div className="contact-intro">
      <span className="contact-eyebrow">LET'S CONNECT</span>

      <h2>Let's build something useful.</h2>

      <p>
        I'm open to opportunities in data science, AI/ML,
        analytics, and technology roles. Feel free to reach out.
      </p>
    </div>

    {/* Main Email Banner */}
    <div className="contact-banner">

      <span className="contact-banner-label">
        HAVE A PROJECT OR OPPORTUNITY?
      </span>

      <h3>I'd love to hear from you.</h3>

      <a
        href="mailto:baibhavapatel90@gmail.com"
        className="contact-email-button"
      >
        Send an Email <span>↗</span>
      </a>

    </div>

    {/* Contact Cards */}
    <div className="contact-grid">

      {/* Email */}
      <a
        href="mailto:baibhavapatel90@gmail.com"
        className="contact-card contact-card-sage"
      >
        <span className="contact-icon">✉</span>
        <span className="contact-card-label">EMAIL</span>
        <h4>baibhavapatel90@gmail.com</h4>
        <span className="contact-card-arrow">↗</span>
      </a>

      {/* Phone */}
      <a
        href="tel:+918260923073"
        className="contact-card contact-card-terracotta"
      >
        <span className="contact-icon">☎</span>
        <span className="contact-card-label">PHONE</span>
        <h4>+91 8260920373</h4>
        <span className="contact-card-arrow">↗</span>
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/baibhava-patel-33303829b/"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-card contact-card-blue"
      >
        <span className="contact-icon">in</span>
        <span className="contact-card-label">LINKEDIN</span>
        <h4>baibhava-patel</h4>
        <span className="contact-card-arrow">↗</span>
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/BaibhavaPatel17"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-card contact-card-sage"
      >
        <span className="contact-icon">⌘</span>
        <span className="contact-card-label">GITHUB</span>
        <h4>BaibhavaPatel17</h4>
        <span className="contact-card-arrow">↗</span>
      </a>

    </div>

    {/* Footer */}
    <footer className="contact-footer">

      <div className="contact-footer-top">

        <div>
          <h3>Baibhava Patel</h3>
          <p>
            PGDM Candidate | Business Analytics | Decision Science |
            CSR & Social Impact
          </p>
        </div>

        <div className="contact-footer-connect">
          <span>CONNECT</span>

          <div>
            <a href="mailto:baibhavapatel90@gmail.com">
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/baibhava-patel-33303829b/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/BaibhavaPatel17"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

      </div>

      <div className="contact-footer-bottom">
        <span>
          © 2026 Baibhava Patel. All rights reserved.
        </span>

        <span className="contact-tagline">
          Transforming data into insights.
        </span>
      </div>

    </footer>

  </div>

) : section.id === 'learning-team' ? (

  <div className="learning-team-container">

    {/* Section Heading */}
    <div className="learning-team-heading">
      <p className="learning-team-eyebrow">LEARNING TEAM</p>
      <h2>My Learning Team</h2>
    </div>

    {/* Team Introduction */}
    <div className="learning-team-intro">

      <div className="harmonie-logo">
        <img src="/image%20folder/Harmonie%20team%20logo.jpeg" alt="HARMONIE learning team logo" />
      </div>

      <div className="harmonie-description">
        <span className="learning-team-eyebrow">
          OUR LEARNING TEAM
        </span>

        <h3>HARMONIE</h3>

        <p>
          At Muthoot Business School, students are divided into
          learning teams to encourage collaboration, peer learning,
          and collective development. Our team, HARMONIE, represents
          the idea of bringing different perspectives, experiences,
          and strengths together. We support one another, exchange
          knowledge, share responsibilities, and work collaboratively
          through academic activities, assignments, presentations,
          and other learning experiences.
        </p>
      </div>

    </div>

    <div className="learning-team-divider"></div>

    {/* Team Members */}
    <div className="learning-members-grid">

      <div className="learning-member-card">
        <div className="learning-member-top">
          <span>MEMBER 01</span>
          <span className="learning-you-badge">You</span>
        </div>

        <h4>Baibhava Patel</h4>
        <p>Technology / Computer Science</p>

        <div className="learning-member-link">
          <a
            href="https://www.linkedin.com/in/baibhava-patel-33303829b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn profile ↗
          </a>
        </div>
      </div>

      <div className="learning-member-card">
        <div className="learning-member-top">
          <span>MEMBER 02</span>
        </div>

        <h4>Caleb Shaji</h4>
        <p>Technology / Computer Science</p>

        <div className="learning-member-link">
          <span>Profile link to be added ↗</span>
        </div>
      </div>

      <div className="learning-member-card">
        <div className="learning-member-top">
          <span>MEMBER 03</span>
        </div>

        <h4>Madhav Manoj</h4>
        <p>Finance</p>

        <div className="learning-member-link">
          <span>Profile link to be added ↗</span>
        </div>
      </div>

      <div className="learning-member-card">
        <div className="learning-member-top">
          <span>MEMBER 04</span>
        </div>

        <h4>Arpan Mondal</h4>
        <p>BBA</p>

        <div className="learning-member-link">
          <span>Profile link to be added ↗</span>
        </div>
      </div>

      <div className="learning-member-card">
        <div className="learning-member-top">
          <span>MEMBER 05</span>
        </div>

        <h4>Arunima A S</h4>
        <p>Psychology</p>

        <div className="learning-member-link">
          <span>Profile link to be added ↗</span>
        </div>
      </div>

    </div>

    {/* Different Strengths, Shared Growth */}
    <div className="learning-team-strengths">

      <div className="learning-strength-heading">
        <span className="learning-strength-icon">♧</span>
        <span>DIFFERENT STRENGTHS, SHARED GROWTH</span>
      </div>

      <div className="learning-strength-content">

        <p>
          Our different academic backgrounds help us approach
          problems from multiple perspectives. Technology
          contributes analytical and technical thinking,
          psychology brings an understanding of people and
          behaviour, BBA offers business and management
          perspectives, and finance adds financial understanding
          and decision-making perspectives.
        </p>

        <p className="learning-strength-closing">
          We learn from one another, help each other overcome
          challenges, and grow together as a team.
        </p>

      </div>

    </div>

  </div>

) : (

              /* PLACEHOLDER FOR OTHER SECTIONS */
              <div className="section-heading">

                <p className="eyebrow">
                  {String(index + 2).padStart(2, '0')} / PORTFOLIO
                </p>

                <h2>{section.title}</h2>

                <p className="placeholder-text">
                  This section will be developed with your content.
                </p>

              </div>
            )}



        

          </motion.section>
        ))}
        {/* B.TECH DETAILS MODAL */}
        {selectedEducation && (
          <div
            className="academic-modal-overlay"
            onClick={() => setSelectedEducation(null)}
          >
            <motion.div
              className="academic-modal"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="academic-modal-close"
                onClick={() => setSelectedEducation(null)}
                aria-label="Close popup"
              >
                ×
              </button>

              <p className="eyebrow">UNDERGRADUATE EDUCATION</p>

              <h2>{selectedEducation.degree}<span>.</span></h2>

              <p className="academic-modal-specialization">
                {selectedEducation.specialization}
              </p>

              <div className="academic-modal-details">
                <p>
                  <strong>Institution</strong>
                  {selectedEducation.institution}
                </p>

                <p>
                  <strong>Duration</strong>
                  {selectedEducation.period}
                </p>

                <p>
                  <strong>Final CGPA</strong>
                  {selectedEducation.score}
                </p>
              </div>

              <button
                className="semester-toggle-button"
                onClick={() => setShowSemesterScores(!showSemesterScores)}
              >
                {showSemesterScores
                  ? 'Hide semester scores'
                  : 'Explore semester-wise scores'}
                <span>{showSemesterScores ? '−' : '↗'}</span>
              </button>

              {showSemesterScores && (
                <div className="semester-scores">
                  <h3>Semester-wise Performance</h3>

                  <div className="semester-table-wrapper">
                    <table className="semester-table">
                      <thead>
                        <tr>
                          <th>Semester</th>
                          <th>SGPA</th>
                          <th>CGPA</th>
                        </tr>
                      </thead>

                      <tbody>
                        {Array.from({ length: 8 }, (_, index) => (
                          <tr key={index}>
                            <td>Semester {index + 1}</td>
                            <td>8.03</td>
                            <td>8.03</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}


      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Baibhava Patel</p>

        <button onClick={() => navigateTo('home')}>
          BACK TO TOP ↑
        </button>
      </footer>

    </div>
  )
}

export default App
