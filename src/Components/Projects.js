import ProjectCard from "./ProjectCard";

        const Projects = () => {
            const projectData = [
                {
                    title: "Todo App",
                    description: "A simple task management application built with React and localStorage."
                },
                {
                    title: "Weather Dashboard",
                    description: "Real-time weather information using a weather API with React."
                },
                {
                    title: "Portfolio Website",
                    description: "A responsive portfolio website built with React and CSS."
                }
            ];
            return (
                <section id="projects">
                    <h2 style={{ marginBottom: '2rem', color: '#2c3e50' }}>My Projects</h2>
                    <div className="projects">
                        {projectData.map((project, index) => (
                            <ProjectCard
                                key={index}
                                title={project.title}
                                description={project.description}
                            />
                        ))}
                    </div>
                </section>
            );
        }; 

export default Projects;