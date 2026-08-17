import { projects } from "../data";

function Projects() {
  return (
    <section className="section">
      <h2 className="section__title">Projects</h2>
      <div className="projects__grid">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <div className="card__body">
              <h3 className="card__title">{p.title}</h3>
              <p className="card__subtitle">{p.subtitle}</p>
              <p className="card__description">{p.description}</p>
              <div className="card__tech">
                {p.tech.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {p.link && (
              <a
                className="card__link"
                href={
                  p.link.startsWith("http") ? p.link : `https://${p.link}`
                }
                target="_blank"
                rel="noreferrer"
              >
                View Project &rarr;
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
