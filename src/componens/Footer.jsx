import { FaFacebookF, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-success-subtle text-center py-4">
      <p className="mb-2 fw-bold">Follow Us</p>

      <div className="d-flex justify-content-center gap-4">
        <a
          href="https://www.facebook.com/profile.php?id=61577106285038"
          target="_blank"
          rel="noopener noreferrer"
          className="text-success fs-4 social facebook"
        >
          <FaFacebookF />
        </a>

        <a
          href="https://wa.me/201552682933"
          target="_blank"
          rel="noopener noreferrer"
          className="text-success fs-4 social whatsapp"
        >
          <FaWhatsapp />
        </a>
      </div>

      <p className="mt-3 text-muted small">
        © 2026 Naturina. All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;
