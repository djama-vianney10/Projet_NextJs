import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

const projects = [
  { title: "Gestion Atelier", img: "/images/project1.jpg", desc: "Application Django pour gérer les ateliers de maintenance." },
  { title: "Portfolio", img: "/images/project2.jpg", desc: "Site web personnel avec Next.js et Bootstrap." },
  { title: "E-commerce", img: "/images/project3.jpg", desc: "Plateforme de vente complète avec gestion de produits." },
];

export default function Projects() {
  return (
    <>
      <Navbar />
      <section className="pt-5 bg-dark text-light min-vh-100">
        <div className="container py-5">
          <h1 className="text-center mb-5 fw-bold" data-aos="fade-up">Mes Projets</h1>
          <div className="row g-4">
            {projects.map((p, i) => (
              <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i*200}>
                <div className="card shadow-sm h-100 border-0">
                  <Image src={p.img} alt={p.title} width={400} height={250} className="card-img-top"/>
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{p.title}</h5>
                    <p className="card-text">{p.desc}</p>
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
