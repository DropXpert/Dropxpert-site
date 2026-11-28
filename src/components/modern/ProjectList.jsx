import { motion } from 'motion/react';
import './ProjectList.css';

const ProjectList = ({ projects = [] }) => {
  return (
    <div className="proj-list">
      {projects.map((project, index) => (
        <motion.article
          key={project.id}
          id={project.id}
          className="proj-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="proj-item__main">
            <div className="proj-item__top">
              <div className="proj-item__identity">
                {project.logo ? (
                  <img className="proj-item__logo" src={project.logo} alt={`${project.name} logo`} />
                ) : (
                  <div className="proj-item__logo proj-item__logo--glyph">{project.name.charAt(0)}</div>
                )}
                <div>
                  <div className="proj-item__title-line">
                    <h3 className="proj-item__name">{project.name}</h3>
                    <span className="proj-item__status">{project.status}</span>
                  </div>
                  <p className="proj-item__meta">
                    {project.role} · {project.period} · <span>{project.url}</span>
                  </p>
                </div>
              </div>
            </div>

            <p className="proj-item__tagline">{project.tagline}</p>
            <p className="proj-item__desc">{project.description}</p>
            <p className="proj-item__role">
              <strong>My contribution:</strong> {project.contribution}
            </p>
          </div>

          <div className="proj-item__aside">
            <span className="proj-item__aside-label">Key Deliverables &amp; Outcomes</span>
            <ul className="proj-item__features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default ProjectList;
