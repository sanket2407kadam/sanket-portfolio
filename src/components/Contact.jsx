import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const email = "sanket2407kadam@gmail.com";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(
      `From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section section-contact" id="contact">
      <div className="page-container">
        <div className="contact-layout">
          <div className="contact-copy">
            <span className="section-kicker">Let’s connect</span>
            <h2 className="section-title">Have a project or opportunity in mind?</h2>
            <p className="section-description">
              I’m open to connecting with recruiters, teams, and fellow
              developers. Send a note and let’s start a conversation.
            </p>

            <a className="contact-email" href={`mailto:${email}`}>
              <span className="contact-email-icon"><FiMail aria-hidden="true" /></span>
              <span>
                <small>Email me at</small>
                <strong>{email}</strong>
              </span>
              <FiArrowUpRight className="contact-email-arrow" aria-hidden="true" />
            </a>

            <div className="contact-socials">
              <a
                href="https://github.com/sanket2407kadam"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FiGithub /> <span>GitHub</span> <FiArrowUpRight />
              </a>
              <a
                href="https://www.linkedin.com/in/sanket-kadam2004"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <FiLinkedin /> <span>LinkedIn</span> <FiArrowUpRight />
              </a>
            </div>
          </div>

          <form className="contact-form glass-panel" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <p className="form-note">Your default email app will open to send your message.</p>
            <label>
              Your name
              <input autoComplete="name" name="name" placeholder="How should I address you?" required />
            </label>
            <label>
              Your email
              <input
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
            <label>
              Message
              <textarea name="message" placeholder="Tell me a little about it..." required rows="4" />
            </label>
            <button className="button button-primary form-submit" type="submit">
              Open email to send <FiArrowUpRight aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
