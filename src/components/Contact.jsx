import { profile } from "../data";

function Contact() {
  return (
    <section className="section">
      <h2 className="section__title">Get In Touch</h2>
      <p className="contact__intro">
        Open to opportunities, collaborations, and interesting problems.
        Reach out through any of these:
      </p>
      <div className="contact__grid">
        <a className="contact__card" href={`mailto:${profile.email}`}>
          <span className="contact__label">Email</span>
          <span className="contact__value">{profile.email}</span>
        </a>
        <a className="contact__card" href={`tel:+91${profile.phone}`}>
          <span className="contact__label">Phone</span>
          <span className="contact__value">+91 {profile.phone}</span>
        </a>
        <a
          className="contact__card"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact__label">LinkedIn</span>
          <span className="contact__value">/in/likhith2106</span>
        </a>
        <a
          className="contact__card"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact__label">GitHub</span>
          <span className="contact__value">@LikhithReddyS</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
