import { Component } from 'react';
import './About.css';

class About extends Component {
  constructor(props) {
    super(props);
    this.state = {
      skills: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Node.js', 'Git'],
    };
  }

  render() {
    return (
      <section id="about" className="about-section">
        <div className="about-container">
          <h2 className="about-title">About Me</h2>

          <div className="about-content">
            <p className="image-placeholder">Your Photo</p>
            <div className="about-info">
              <p className="about-bio">Hello! I'm a passionate developer with a love for creating innovative solutions and beautiful user experiences. I enjoy working with modern technologies and constantly learning new skills.</p>
              <p className="about-bio">With a background in computer science and a keen eye for design, I strive to bridge the gap between functionality and aesthetics in every project I work on.</p>
              <h3 className="skills-title">Skills & Technologies</h3>
              <div className="skill-list">
                {this.state.skills.map((skill, index) => (
                  <span key={index} className="skill-item">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default About;