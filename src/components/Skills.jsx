import { skillGroups } from "../data";

function Skills() {
  return (
    <section className="section">
      <h2 className="section__title">Skills</h2>
      <div className="skills">
        {skillGroups.map((group) => (
          <div className="skills__group" key={group.category}>
            <h3 className="skills__category">{group.category}</h3>
            <div className="skills__chips">
              {group.skills.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
