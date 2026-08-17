import { Link } from "react-router-dom";
import { profile } from "../data";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__eyebrow">Hi, I'm</p>
        <h1 className="hero__name">{profile.name}</h1>
        <h2 className="hero__title">{profile.title}</h2>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/projects">
            View Projects
          </Link>
          <Link className="btn btn--ghost" to="/contact">
            Get In Touch
          </Link>
        </div>
        <div className="hero__socials">
          <a href={`mailto:${profile.email}`} aria-label="Email">
            Email
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
