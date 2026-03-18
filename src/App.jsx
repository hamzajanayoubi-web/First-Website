import React from "react";
import "./index.css";
import { FaCss3Alt, FaJs, FaReact, FaGit } from 'react-icons/fa';

export default function App() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    const offset = 70;
    const top = element.offsetTop - offset;
    window.scrollTo({ top: top, behavior: "smooth" });
  };

  const skills = [
    { name: 'CSS', icon: <FaCss3Alt size={40} color="#264de4" /> },
    { name: 'JavaScript', icon: <FaJs size={40} color="#f0db4f" /> },
    { name: 'React', icon: <FaReact size={40} color="#61DBFB" /> },
    { name: 'Git', icon: <FaGit size={40} color="#f1502f" /> },
  ];

  const projects = [
    { id: 1, name: 'Project 1', description: 'Short description here', img: 'https://kinsta.com/wp-content/uploads/2021/03/HTML-5-Badge-Logo-768x419.png' },
    { id: 2, name: 'Project 2', description: 'Short description here', img: 'https://1000logos.net/wp-content/uploads/2020/09/CSS-Logo-2011.png' },
    { id: 3, name: 'Project 3', description: 'Short description here', img: 'https://1000logos.net/wp-content/uploads/2020/09/CSS-Logo-2011.png'  },
  ];

  const accordionItems = [
    { title: 'lorem ipsum', content: 'lorem ipsum dolor sit amet' },
    { title: 'lorem ipsum', content: 'lorem ipsum dolor sit amet' },
    { title: 'lorem ipsum', content: 'lorem ipsum dolor sit amet' },
  ];

  const [openIndex, setOpenIndex] = React.useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="app">
      <nav className="navbar">
        {['home', 'about', 'skills', 'projects', 'contact'].map(item => (
          <button key={item} onClick={() => scrollTo(item)}>{item}</button>
        ))}
      </nav>

      <section id="home" className="section home">
        <h1>Hi, I'm <span>Idree</span></h1>
        <p>A Creative Web Developer</p>
        <div className="buttons">
          <button className="primary">Hire Me</button>
          <button onClick={() => scrollTo('contact')} className="outline">Contact</button>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>I am a passionate web developer with a focus on creating modern, responsive websites.</p>
      </section>

      <section id="skills" className="section">
        <h2>My Skills</h2>
        <div className="grid">
          {skills.map(skill => (
            <div key={skill.name} className="card skill-card">
              {skill.icon}
              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map(p => (
            <div key={p.id} className="card project-card hover">
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>FAQ / Accordion</h2>
        <div className="accordion">
          {accordionItems.map((item, index) => (
            <div key={index} className="accordion-item">
              <button className="accordion-title" onClick={() => toggleAccordion(index)}>
                {item.title}
              </button>
              {openIndex === index && <div className="accordion-content">{item.content}</div>}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <form className="form">
          <input placeholder="Your Name" />
          <input placeholder="Your Email" />
          <textarea placeholder="Message" />
          <button className="primary">Send</button>
        </form>
      </section>

      <footer>© 2026 All rights reserved</footer>
    </div>
  );
}