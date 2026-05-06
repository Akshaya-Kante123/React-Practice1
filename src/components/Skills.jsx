import "./Skills.css"
export default function Skills()
{
    return(
        <div className="skills">
            <h1>My Skills 🚀</h1>

            <div className="skill-category">
                 <h3>Programming Languages</h3>
                 <p>Java, Python (Basics)</p>
            </div>

            <div className="skill-category">
                 <h3>Core Concepts</h3>
                 <p>Object-Oriented Programming, Data Structures, Problem Solving</p>
            </div>

            <div className="skill-category">
                 <h3>Web Technologies</h3>
                 <p>HTML, CSS, JavaScript, React.js</p>
            </div>

            <div className="skill-category">
                <h3>Database</h3>
                <p>MySQL (SELECT, JOIN, GROUP BY)</p>
            </div>

            <div className="skill-category">
                <h3>Tools</h3>
                <p>Git, GitHub, Eclipse, VS Code, SQL Workbench</p>
            </div>
        </div>
    )
    
}