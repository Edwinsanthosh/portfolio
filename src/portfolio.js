import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, Code, Database, Cpu, Brain, ChevronDown, ChevronUp } from "lucide-react";

export default function Portfolio() {
  const [projects] = useState([
    {
      title: "Project Management Portal",
      description: "A portal for students to manage and submit projects.",
      link: "#",
    },
    {
      title: "AI Music Bot",
      description: "AI-powered bot that composes music from text input.",
      link: "#",
    },
    {
      title: "Farmers App",
      description: "A mobile app connecting farmers, dealers, and customers.",
      link: "#",
    },
  ]);

  const [showAllCerts, setShowAllCerts] = useState(false);

  const certifications = [
    { title: "React Developer", icon: <Code size={18} />, description: "Certified in building modern React applications." },
    { title: "Node.js Developer", icon: <Cpu size={18} />, description: "Backend development using Node.js." },
    { title: "SQL & MongoDB", icon: <Database size={18} />, description: "Database design and management with SQL & NoSQL." },
    { title: "DSA Intermediate", icon: <Brain size={18} />, description: "Strong understanding of algorithms and data structures." },
    { title: "Python Developer", icon: <Code size={18} />, description: "Experience in Python for automation and backend." },
  ];

  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Edwin's Portfolio</h1>
        <div className="flex gap-4">
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h2 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:1}} className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I'm Edwin 👋
        </motion.h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl">
          Student | Developer | Innovator. I love building impactful projects using React, AI, and full-stack development.
        </p>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-16 bg-white">
        <h3 className="text-3xl font-bold mb-6">About Me</h3>
        <p className="max-w-3xl text-gray-700 leading-relaxed mb-6">
          I'm a student passionate about technology, problem-solving, and creating solutions that can make a difference. I have experience in web development, mobile apps, and AI-based projects.
        </p>

        {/* Academics */}
        <div className="mb-8">
          <h4 className="text-2xl font-semibold mb-4">Academics</h4>
          <ul className="list-disc list-inside text-gray-700">
            <li>Bachelor of Technology in Computer Science (Ongoing)</li>
            <li>Completed coursework in Software Engineering, DBMS, and Operating Systems</li>
            <li>Active participant in coding competitions and hackathons</li>
          </ul>
        </div>

        {/* Skills */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-50 rounded-xl p-6 shadow">
            <h4 className="text-xl font-semibold mb-3">Technical Skills</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><Code size={18} className="text-blue-600" /> React, React Native, Tailwind CSS</li>
              <li className="flex items-center gap-2"><Code size={18} className="text-green-600" /> JavaScript, Python</li>
              <li className="flex items-center gap-2"><Database size={18} className="text-purple-600" /> SQL, MongoDB</li>
              <li className="flex items-center gap-2"><Brain size={18} className="text-pink-600" /> DSA (Intermediate)</li>
            </ul>
          </div>
          <div className="bg-gray-50 rounded-xl p-6 shadow">
            <h4 className="text-xl font-semibold mb-3">Strengths</h4>
            <ul className="space-y-2 text-gray-700">
              <li>Quick Learner & Adaptable</li>
              <li>Innovative Problem Solver</li>
              <li>Strong Communication Skills</li>
              <li>Leadership & Teamwork</li>
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-8">
          <h4 className="text-2xl font-semibold mb-4">Certifications</h4>
          <div className="grid md:grid-cols-2 gap-6">
            {(showAllCerts ? certifications : certifications.slice(0,2)).map((cert, index) => (
              <div key={index} className="bg-white border rounded-xl shadow p-4 flex items-start gap-3">
                <div className="text-blue-600">{cert.icon}</div>
                <div>
                  <h5 className="font-semibold text-lg">{cert.title}</h5>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowAllCerts(!showAllCerts)}
            className="mt-4 flex items-center gap-2 text-blue-600 hover:underline"
          >
            {showAllCerts ? <><ChevronUp size={18}/> Show Less</> : <><ChevronDown size={18}/> Show More</>}
          </button>
        </div>

        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
        >
          <Download size={18} /> Download Resume
        </a>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-16 bg-gray-100">
        <h3 className="text-3xl font-bold mb-8">Projects</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a href={project.link} className="text-blue-600 font-medium hover:underline">
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-16 bg-white text-center">
        <h3 className="text-3xl font-bold mb-6">Contact</h3>
        <p className="text-gray-700 mb-6">Let's connect! Reach out to me via email or socials below:</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6 mt-10">
        <p>© {new Date().getFullYear()} Edwin. All rights reserved.</p>
      </footer>
    </div>
  );
}
