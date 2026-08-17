export const profile = {
  name: "Sree Likhith Reddy Sanapareddy",
  title: "AI/ML Student & Developer",
  tagline:
    "Building intelligent systems with deep learning, generative models, and real-world ML deployments.",
  email: "2300031148cse3@gmail.com",
  phone: "9063906465",
  linkedin: "https://www.linkedin.com/in/likhith2106",
  github: "https://github.com/LikhithReddyS",
};

export const skillGroups = [
  {
    category: "Core ML/AI",
    skills: [
      "Python",
      "TensorFlow/Keras",
      "Scikit-learn",
      "Convolutional Neural Networks (CNN)",
      "Generative Adversarial Networks (GAN)",
      "OpenCV",
      "Pandas",
      "NumPy",
      "LangChain",
      "Random Forest",
    ],
  },
  {
    category: "Data & Analysis",
    skills: ["SQL", "Matplotlib", "Tableau"],
  },
  {
    category: "Frameworks & APIs",
    skills: ["FastAPI", "Streamlit", "Groq API"],
  },
  {
    category: "Databases & Tools",
    skills: [
      "MySQL",
      "Git/GitHub",
      "Postman",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
    ],
  },
  {
    category: "Platforms",
    skills: ["Zoho Creator", "Mendix", "ServiceNow"],
  },
  {
    category: "Languages",
    skills: ["HTML/CSS", "C"],
  },
  {
    category: "Concepts",
    skills: [
      "OOP",
      "REST API Design",
      "Agile/Scrum",
      "Debugging/Troubleshooting",
      "Documentation",
    ],
  },
];

export const projects = [
  {
    title: "AI Placement Assistant",
    subtitle: "ML-powered placement readiness tool",
    description:
      "Built an ATS scoring engine using TF-IDF for keyword matching, combined with a Random Forest classifier and Groq API (Llama 3.3 70B) to generate personalized placement readiness feedback. Deployed live on Streamlit Cloud.",
    tech: ["Python", "Scikit-learn", "TF-IDF", "Random Forest", "Groq API", "Streamlit"],
    link: "https://ai-placement-assistant.streamlit.app",
  },
  {
    title: "Real-Time Face Emotion Detection",
    subtitle: "CNN-based facial emotion recognition system",
    description:
      "Developed a real-time emotion detection system using TensorFlow and CNN architectures, with OpenCV for face detection and preprocessing. Deployed live on Netlify.",
    tech: ["TensorFlow", "CNN", "OpenCV"],
    link: "https://advancedemotiondetector.netlify.app",
  },
  {
    title: "DocMind AI",
    subtitle: "RAG-based document intelligence assistant",
    description:
      "Built a Retrieval-Augmented Generation (RAG) system using LangChain and FastAPI to enable context-aware question answering over uploaded documents.",
    tech: ["LangChain", "FastAPI", "RAG"],
    link: null,
  },
  {
    title: "Traffic Sign Recognition",
    subtitle: "CNN-based image classification on GTSRB dataset",
    description:
      "Trained a CNN model on the German Traffic Sign Recognition Benchmark (GTSRB) dataset, achieving ~88% classification accuracy across sign categories.",
    tech: ["CNN", "TensorFlow", "GTSRB"],
    link: null,
  },
  {
    title: "AI-Powered Fake Image Detection",
    subtitle: "GAN-based synthetic image detection",
    description:
      "Explored detection of AI-generated images by studying and implementing multiple GAN architectures (DCGAN, StyleGAN, CycleGAN) to understand generative artifacts and build detection heuristics.",
    tech: ["GAN", "DCGAN", "StyleGAN", "CycleGAN"],
    link: null,
  },
  {
    title: "Vanilla GAN Signature Generator",
    subtitle: "Generative model for synthetic signature creation",
    description:
      "Implemented a vanilla GAN architecture from scratch to generate synthetic handwritten signature images, exploring generator-discriminator training dynamics.",
    tech: ["GAN", "Python", "PyTorch/TensorFlow"],
    link: "https://github.com/LikhithReddyS/Vanilla-GAN-Signature-Generator",
  },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Engineering (AI/ML Specialization)",
    org: "KL University, Vijayawada",
    period: "07/2023 — 05/2027 (expected)",
    location: "Vijayawada, Andhra Pradesh, India",
    description: "CGPA: 8.65/10.",
  },
  {
    title: "Intermediate (Class XII), MPC",
    org: "Sri Chaitanya Junior College",
    period: "2021 — 2023",
    location: "Andhra Pradesh, India",
    description: "Scored 90.8%, AP Board.",
  },
  {
    title: "SSC (Class X)",
    org: "Sri Chaitanya Techno School",
    period: "2020 — 2021",
    location: "Andhra Pradesh, India",
    description: "Scored 99.3%, AP Board.",
  },
];
