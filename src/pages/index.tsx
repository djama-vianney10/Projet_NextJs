import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="d-flex flex-column flex-md-row align-items-center justify-content-center vh-100 text-center text-md-start">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 animate__animated animate__fadeInLeft">
              <h1 className="display-4 fw-bold">Salut, je suis <span className="text-info">Vianney</span></h1>
              <p className="lead mt-3">Développeur Full-Stack passionné par la création d’expériences web modernes et intuitives.</p>
              <a href="/projects" className="btn btn-info btn-lg mt-3">Voir mes projets</a>
            </div>
            <div className="col-md-6 mt-5 mt-md-0 animate__animated animate__fadeInRight">
              <Image
                src="/images/profile.jpg"
                alt="Vianney"
                width={300}
                height={300}
                className="rounded-circle border border-3 border-info shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
