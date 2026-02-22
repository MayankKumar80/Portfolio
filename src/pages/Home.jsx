export default function Home (){
    return(
        <section className="home">
            <h1>Hi , I'm Mayank 👋👋 </h1>
            <p>Backend & Full Stack Developer | React | Node | AI Enthusiast</p>
            <h2>Skills</h2>
            <ul className="skills">
                <li>React</li>
                <li>Node.js</li>
                <li>Express</li>
                <li>Mongo DB</li>
                <li>Docker bacics</li>
            </ul>
            <h2>Projects</h2>
            <div className="projects">
                <div className="project-card">
                    <h3>Digital Health Record System</h3>
                    <p>Migrant health management using blockchain & AI</p>
                </div>

                <div className="project-card">
                    <h3>Portfolio Website</h3>
                    <p>Built using Vite + React</p>
                </div>
            </div>

        </section>
    )
}