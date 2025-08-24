        const ProjectCard = ({ title, description }) => {
            return (
                <div className="project-card">
                    <div className="project-image">
                        {title}
                    </div>
                    <div className="project-content">
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </div>
                </div>
            );
        };

export default ProjectCard;