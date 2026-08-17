import { education } from "../data";

function Education() {
  if (!education.length) return null;

  return (
    <section className="section">
      <h2 className="section__title">Education & Experience</h2>
      <div className="timeline">
        {education.map((item) => (
          <div className="timeline__item" key={item.title + item.org}>
            <div className="timeline__marker" />
            <div className="timeline__content">
              <div className="timeline__head">
                <h3>{item.title}</h3>
                <span className="timeline__period">{item.period}</span>
              </div>
              <p className="timeline__org">
                {item.org}
                {item.location && (
                  <span className="timeline__location"> · {item.location}</span>
                )}
              </p>
              {item.description && (
                <p className="timeline__desc">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
