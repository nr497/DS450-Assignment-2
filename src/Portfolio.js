import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "",
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
        },
        {
          project_image: "",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
        },
      ]
    };
  }

  render() {
    return (
      //Use this section to list your projects dynamically from state using the map function
      <section id="portfolio" className="portfolio-section">
        <div className="portfolio-container">
          <h2 className="portfolio-title">My Portfolio</h2>

          <div className="portfolio-content">
            {this.state.projects.map((project, index) => (
              <div className="portfolio-block">
                <p className='project-image'>{project.project_image}Project Image</p>
                <h3 className='project-title'>{project.title}</h3>
                <p className='project-description'>{project.description}</p>
                <div className="skill-list">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="skill-item">{tech}</span>
                  ))}
                </div>
                <div className="links">
                  <a href="#" className="link-demo">Live Demo</a>
                  <a href="#" className="link-code">View Code</a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  }
}

export default Portfolio;