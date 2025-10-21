import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />
      <section className="pt-5 bg-dark text-light min-vh-100 d-flex justify-content-center align-items-center">
        <div className="container">
          <h1 className="text-center mb-5" data-aos="fade-up">Contactez-moi</h1>
          <form className="mx-auto" style={{ maxWidth: "600px" }} data-aos="fade-up" data-aos-delay="200">
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Nom" />
            </div>
            <div className="mb-3">
              <input type="email" className="form-control" placeholder="Email" />
            </div>
            <div className="mb-3">
              <textarea className="form-control" placeholder="Message" rows={4}></textarea>
            </div>
            <button className="btn btn-info w-100 fw-bold">Envoyer</button>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}
