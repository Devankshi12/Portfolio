import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Download, ExternalLink, MapPin, Zap, Users, MessageCircle, Award, BookOpen, Briefcase } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'education', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-orange-400">Devankshi Ikhar</div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Skills', 'Projects', 'Education', 'Experience', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-orange-400 ${
                    activeSection === item.toLowerCase() ? 'text-orange-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
            Hi, I'm Devankshi Ikhar
          </h1>
          <p className="text-xl md:text-2xl text-orange-400 mb-6 font-semibold">
            Information Technology Engineer
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Hello! I'm <strong>Devankshi Ikhar</strong>, a passionate and detail-oriented Web Developer, Data Analyst, and Programmer.
      I enjoy turning complex problems into simple, beautiful, and intuitive solutions. Whether it's building responsive websites or
      uncovering data insights, I love to create impactful digital experiences.
    </p>
    <p>
      I'm currently pursuing BTech in Information Technology and have worked on several academic and personal projects involving full-stack development,
      data visualization, and machine learning. When I'm not coding, you'll find me learning new tools or exploring design ideas.
    </p>

          <div className="flex items-center justify-center text-gray-400 mb-8">
            <MapPin className="w-5 h-5 mr-2" />
            <span>Nagpur,Maharashtra, India</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
            >
              View My Projects
            </button>
            <button className="px-8 py-3 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg font-semibold transition-colors">
              Download Resume
            </button>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="https://github.com/Devankshi12/Power-BI-Dashboards" className="text-gray-400 hover:text-orange-400 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/devankshi-ikhar-1123ba265/" className="text-gray-400 hover:text-orange-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:ikhardevanskhi@gmail.com" className="text-gray-400 hover:text-orange-400 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Fresh Graduate & tech Enthusiast with an 
            <span className="text-orange-400"> Upper Hand in Coding</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="public\myphoto2.jpg"
                alt="Devankshi Ikhar"
                className="rounded-lg shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                 Hi, I’m <strong>Devankshi Ikhar</strong>,a curious mind, a problem-solver, and a builder of digital possibilities.
I love blending logic with creativity whether it’s coding a smart solution, designing a responsive interface, or diving deep into data to uncover hidden patterns. For me, technology isn't just about writing code-it's about creating experiences that inspire, simplify, and make an impact.
As a team player and leader, I bring strong communication skills that help me collaborate effectively, guide projects, and create a positive work environment. Winning a silver medal in handball has also shaped my resilience and teamwork spirit.
<p>Beyond academics, being part of group sports like handball (Silver Medalist) taught me the true value of teamwork, strategy, and resilience-qualities I carry into my professional journey. Whether it's leading a project, motivating peers, or contributing as a supportive team member, I strive to create a positive and productive environment.</p>
 My goal is simple: to transform ideas into impactful digital solutions while growing as a team player, leader, and communicator who adds value both technically and personally.
</p>
                {/* <p className="text-lg text-gray-300 leading-relaxed"> */}
                {/* </p> */}
                <div className="bg-gray-800 p-6 rounded-lg border-l-4 border-orange-500">
                  <h3 className="text-xl font-semibold text-orange-400 mb-2">Professional Mission</h3>
                  <p className="text-gray-300 italic">
                    "My mission is to design impactful digital solutions through a blend of intuitive design, efficient coding, and data-driven decision making. I aspire to create user-centric websites and applications that not only function seamlessly but also deliver real value to businesses and individuals."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Skills & <span className="text-orange-400">Expertise</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Programming Languages */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-orange-400 mb-4">Programming Languages</h3>
              {[
                { name: 'Python', level: 70 },
                 { name: 'Data Structures', level: 50 },
                { name: 'C++', level: 85 },
                { name: 'Java', level: 40 },
                { name: 'JavaScript', level: 40 },
                 { name: 'Power Bi', level: 80 },
                  { name: 'Tableau', level: 30 },
                 { name: 'SQL', level: 75 }
              ].map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-orange-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-orange-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Soft Skills & Languages */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-orange-400 mb-4">Soft Skills</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Leadership', icon: Users },
                    { name: 'Team Collaboration', icon: Users },
                    { name: 'Problem Solving', icon: Zap },
                    { name: 'Communication', icon: MessageCircle }
                  ].map((skill) => (
                    <div key={skill.name} className="flex items-center space-x-3">
                      <skill.icon className="w-5 h-5 text-orange-400" />
                      <span className="text-gray-300">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-orange-400 mb-4">Languages</h3>
                <div className="text-gray-300 space-y-1">
                  <p>English, Hindi</p>
                  <p>Marathi  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Featured <span className="text-orange-400">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Blinkit Sales Dashboard using Power BI",
                description: "Developed an interactive Power BI sales dashboard for Blinkit, applying Power Query for data transformation, DAX for KPIs, and advanced filters to analyze $1.2M sales across outlet types, sizes, and locations.",
                video: "/blinkit.mp4",
                tags: ["Analytics", "Power BI", "Data Visualization", "ETL","DAX"],
                link: "https://github.com/Devankshi12/Power-BI-Dashboards"
              },
              {
                title: "Library Management System",
                description: "Comprehensive web-based library management system with user authentication, book tracking, and automated notifications. Features include real-time inventory management and user dashboard.",
                video: "/libmgmtvideo.mp4",
                tags: ["Web Development", "Python","Flask", "SQLite", "UI/UX"],
                link: "https://library-mgmt-sys.onrender.com/"
              },
              {
                title: "Spotify Dashboard",
                description: "Built a Spotify analytics dashboard in Power BI to track top songs, artists, genres, and user listening trends using Power Query and DAX",
                video: "/spotifyrecording.mp4",
                tags: ["Power BI", "Data Analytics","DAX" ,"Music Insights"],
                link: "https://github.com/Devankshi12/Power-BI-Dashboards"
              }
            ].map((project, index) => (
              <div key={index} className="bg-gray-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
                <video controls className="w-full h-48 object-cover">
    <source src={project.video} type="video/mp4" />
    Your browser does not support the video tag.
  </video>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">{project.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors"
                  >
                    <span>View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Education & <span className="text-orange-400">Certifications</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <BookOpen className="w-6 h-6 text-orange-400 mr-3" />
                <h3 className="text-2xl font-semibold text-orange-400">Education</h3>
              </div>
              <div className="border-l-4 border-orange-500 pl-4 mb-4">
                <div>
                  <h4 className="text-xl font-semibold text-white">B.Tech in Electronics and Communication</h4>
                  {/* <p className="text-gray-300">Minor in Computer Science</p> */}
                  <p className="text-gray-400">G.H. Raisoni College of Engineering,Nagpur</p>
                  <p className="text-gray-400">November 2021 – May 2025</p>
                  <h4 className="text-xl font-semibold text-white">HSC(XIIth Std)</h4>
                  <p className="text-gray-300">Minor in Computer Science</p>
                  <p className="text-gray-400">Dr Ambedkar College,Nagpur</p>
                  <p className="text-gray-400">March 2021 – March 2022</p>
                  <h4 className="text-xl font-semibold text-white">SSC(Xth Std)</h4>
                  {/* <p className="text-gray-300">Minor in Computer Science</p> */}
                  <p className="text-gray-400">Bhavan's B.P. Vidya Mandir,Ashti,Nagpur</p>
                  <p className="text-gray-400">April 2019 – April 2020</p>
                </div>
              </div>
            </div>
           {/* Achievements */}
<div className="bg-gray-800 p-6 rounded-lg">
  <div className="flex items-center mb-4">
    <Award className="w-6 h-6 text-orange-400 mr-3" />
    <h3 className="text-2xl font-semibold text-orange-400">Achievements</h3>
  </div>

  {/* Achievement 1 */}
  <div className="border-l-4 border-orange-500 pl-4 mb-4">
    <h4 className="text-lg font-medium text-white">B.Tech in AIML (CTS)</h4>
    <p className="text-gray-400">IIIT Nagpur Credit Transfer Scheme</p>
    <a 
      href="https://drive.google.com/file/d/1jN9FvZcbUn_aSQg5xNjU3NOJgGYX5d5B/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="text-orange-400 hover:text-orange-300 text-sm"
    >
      View Certificate
    </a>
  </div>
  <div className="border-l-4 border-orange-500 pl-4">
    <h4 className="text-lg font-medium text-white">Silver Medal – Handball</h4>
    <p className="text-gray-400">GHRCE</p>
    <a 
      href="https://drive.google.com/file/d/1y42_NdOL8ot5bGNm_MvFYonnbXjnUbGG/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="text-orange-400 hover:text-orange-300 text-sm"
    >
      View Certificate
    </a>
  </div>
  {/* Achievement 2 */}
  <div className="border-l-4 border-orange-500 pl-4">
    <h4 className="text-lg font-medium text-white">Academic Topper Award (CTS)</h4>
    <p className="text-gray-400">GHRCE</p>
    <a 
      href=" https://drive.google.com/file/d/11YuHqf6sezSHJpAxK6OeV_u2639hijgM/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="text-orange-400 hover:text-orange-300 text-sm"
    >
      View Certificate
    </a>
  </div>
</div>


            {/* Certifications */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-orange-400 mr-3" />
                <h3 className="text-2xl font-semibold text-orange-400">Certifications</h3>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="text-lg font-semibold text-white">Introduction to Data Analytics</h4>
                  <p className="text-gray-400">Simplilearn</p>
                  <a 
                    href="https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxMjE3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzk4NDEyOV84MzIyMzMxMTc0MDkxNTEyNDAzMC5wbmciLCJ1c2VybmFtZSI6IkRldmFua3NoaSBJa2hhciJ9&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F3794%2FIntroduction-to-Data-Analytics%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1429738820946485921&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVD6tM8nP3SMspCEqyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDACRhWG5BAAAA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-400 hover:text-orange-300 text-sm"
                  >
                    View Certificate
                  </a>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="text-lg font-semibold text-white">Sql Intermediate</h4>
                  <p className="text-gray-400">Hackerrank</p>
                  <a 
                    href="https://drive.google.com/file/d/1ghS4jgbNDGQiSCM3nqcAuTyO0aMPjMYC/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-400 hover:text-orange-300 text-sm"
                  >
                    View Certificate
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* Experience & Exposure */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Experience & <span className="text-orange-400">Exposure</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Internship */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Briefcase className="w-6 h-6 text-orange-400 mr-3" />
                <h3 className="text-xl font-semibold text-orange-400">Internship1</h3>
              </div>
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white">Data Analyst Intern</h4>
                <p className="text-gray-300">Prodigy InfoTech</p>
                <p className="text-gray-400">1 month • 15/2-15/3 • Online</p>
                <a 
                  href="https://drive.google.com/file/d/1TV8Af3OUgSE5w2t0BVeGibXNu0S89guX/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 text-sm"
                >
                  View Certificate
                </a>
              </div>
            </div>

           {/* Internship 2 - CodSoft */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <div className="flex items-center mb-4">
          <Briefcase className="w-6 h-6 text-orange-400 mr-3" />
          <h3 className="text-xl font-semibold text-orange-400">Internship2</h3>
        </div>
        <div className="space-y-3">
          <h4 className="text-lg font-semibold text-white">Web Developer Intern</h4>
          <p className="text-gray-300">CodSoft</p>
          <p className="text-gray-400">1 month • 25/6-25/7 • Online</p>
          <a 
            href="https://drive.google.com/file/d/1hbtU9qm_HFMM64NjC-Zg_9i3029YQZzu/view?usp=sharing"
            rel="noopener noreferrer"
            className="text-orange-400 hover:text-orange-300 text-sm"
          >
            View Certificate
          </a>
        </div>
      </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Get In <span className="text-orange-400">Touch</span>
          </h2>
          <p className="text-lg text-gray-300 mb-12">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology!
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <Mail className="w-8 h-8 text-orange-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-300">ikhardevanskhi@gmail.com</p>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="w-8 h-8 text-orange-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p className="text-gray-300">+91 90678 80996</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="w-8 h-8 text-orange-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-gray-300">Nagpur, Maharashtra, India</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:rthhmrl@gmail.com"
              className="inline-flex items-center px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
            >
              <Mail className="w-5 h-5 mr-2" />
              Send Email
            </a>
            
            <button className="inline-flex items-center px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors">
              <Download className="w-5 h-5 mr-2" />
              Download Resume
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-2">© 2025 Devankshi Ikhar. All rights reserved.</p>
          <p className="text-gray-500">Information Technology Engineer | Embedded Systems & AI Enthusiast</p>
        </div>
      </footer>
    </div>
  );
}

export default App;