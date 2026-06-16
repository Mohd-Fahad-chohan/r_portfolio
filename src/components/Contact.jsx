import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Contact
        </h2>

        <div className="space-y-5 text-lg">
          <p><FaEnvelope className="inline mr-3" /> fahadchouhan382@gmail.com</p>
          <p><FaPhone className="inline mr-3" /> +91 7374803773</p>
          <p><FaLinkedin className="inline mr-3" /> linkedin.com/in/mohd-fahad</p>
        </div>
      </div>
    </section>
  );
}