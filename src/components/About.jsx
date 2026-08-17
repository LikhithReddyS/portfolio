function About() {
  return (
    <section className="section">
      <h2 className="section__title">About</h2>
      <div className="about__content">
        <p>
          I'm an AI/ML enthusiast who enjoys turning research ideas &mdash;
          from convolutional networks to generative adversarial models
          &mdash; into working, deployed products. My work spans computer
          vision, generative AI, and applied NLP, with a focus on shipping
          things people can actually use, not just notebooks that run once.
        </p>
        <p>
          I like building end-to-end: training the model, wrapping it in an
          API, and putting it in front of a real UI. Recent projects include
          a placement-readiness scorer powered by an LLM, a real-time
          emotion detector, and a document-aware RAG assistant.
        </p>
      </div>
    </section>
  );
}

export default About;
