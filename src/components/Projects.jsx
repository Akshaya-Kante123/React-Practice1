import "./Projects.css"

export default function Project()
{
    return(
        
        <div className="projects">
      <h1>My Projects 💻</h1>

      <div className="project-card">
        <h3>School Management System</h3>
        <p>
          Developed a modular School Management System using Java and Object-Oriented 
          Programming principles to manage student, teacher, fees, and report data.Implemented
          scalable class structures using Encapsulation, Inheritance, and Abstraction. Utilized
          ArrayList for efficient data storage and retrieval, improving data organization and maintainability
          of the application.
        </p>
        <span>Tech Stack: Java, OOP, ArrayList, Git, GitHub</span>
      </div>

      <div className="project-card">
        <h3>BLDC Motor Speed Control using Solar PV</h3>
        <p>
          Designed and simulated a Solar PV-based BLDC motor speed control
          system using MATLAB/Simulink. Improved system efficiency using
          optimization and control techniques.
        </p>
        <span>Tech Stack: MATLAB/Simulink</span>
      </div>

      <h1 className="problem-solving-title">Problem Solving 🚀</h1>

      <div className="project-card">
        <h3>Java Problem Solving Practice</h3>
        <p>
          Solved 50+ coding problems in Java covering Arrays, Strings,
          Linked Lists, Stacks, and Fundamental Data Structures to improve
          algorithmic thinking and logical problem-solving skills.
        </p>
        <span>Focus Areas: Java, DSA, Problem Solving</span>
      </div>
    </div>
    )
    
}