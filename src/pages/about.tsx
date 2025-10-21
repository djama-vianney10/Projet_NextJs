import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  const experiences = [
    { year: "2025", title: "Stage Ministère de la Défense", desc: "Développement d'un outil de gestion de maintenance avec Django et Python." },
    { year: "2024", title: "Formation Full-Stack", desc: "Apprentissage approfondi de Next.js, React, Bootstrap et Tailwind." },
  ];

  return (
    <>
      <Navbar />
      <section className="bg-dark text-light pt-5 min-vh-100">
        <div className="container">
          <h1 className="text-center mb-5 fw-bold" data-aos="fade-up">À propos de moi</h1>
          <p className="text-center mb-5" data-aos="fade-up" data-aos-delay="200">
            Je suis un développeur Full-Stack passionné par les technologies web modernes. J'aime créer des applications performantes et esthétiques.
          </p>

          <div className="row justify-content-center">
            {experiences.map((exp, i) => (
              <div key={i} className="col-md-6 mb-4" data-aos="fade-up" data-aos-delay={i*200}>
                <div className="card bg-secondary text-light shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">{exp.year} - {exp.title}</h5>
                    <p className="card-text">{exp.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
