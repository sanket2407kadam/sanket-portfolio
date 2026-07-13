import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <>
      <style>{`
        #contact{
          padding:100px 8%;
          background:#f8fafc;
        }

        .contact-title{
          text-align:center;
          font-size:42px;
          font-weight:700;
          color:#2563eb;
          margin-bottom:50px;
        }

        .contact-container{
          max-width:1100px;
          margin:auto;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
          gap:40px;
        }

        .contact-info,
        .contact-card{
          background:#fff;
          padding:35px;
          border-radius:15px;
          box-shadow:0 10px 30px rgba(0,0,0,.08);
        }

        .contact-info h3,
        .contact-card h3{
          color:#2563eb;
          margin-bottom:25px;
          font-size:24px;
        }

        .info{
          display:flex;
          align-items:center;
          gap:15px;
          margin-bottom:22px;
          color:#374151;
          font-size:16px;
        }

        .info svg{
          font-size:22px;
          color:#2563eb;
        }

        .social-icons{
          display:flex;
          gap:18px;
          margin-top:25px;
        }

        .social-icons a{
          width:48px;
          height:48px;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#2563eb;
          color:#fff;
          border-radius:10px;
          font-size:20px;
          transition:.3s;
        }

        .social-icons a:hover{
          background:#1d4ed8;
          transform:translateY(-4px);
        }

        .contact-card p{
          color:#4b5563;
          line-height:1.8;
          margin-bottom:30px;
        }

        .contact-btn{
          display:flex;
          justify-content:center;
          align-items:center;
          gap:10px;
          width:100%;
          padding:15px;
          margin-bottom:18px;
          border-radius:10px;
          text-decoration:none;
          font-size:17px;
          font-weight:600;
          transition:.3s;
        }

        .github-btn{
          background:#111827;
          color:#fff;
        }

        .github-btn:hover{
          background:#000;
          transform:translateY(-3px);
        }

        .linkedin-btn{
          background:#0A66C2;
          color:#fff;
        }

        .linkedin-btn:hover{
          background:#004182;
          transform:translateY(-3px);
        }

        @media(max-width:768px){

          #contact{
            padding:70px 5%;
          }

          .contact-title{
            font-size:32px;
          }

          .contact-container{
            grid-template-columns:1fr;
          }

        }

      `}</style>

      <section id="contact">

        <h2 className="contact-title">
          Contact Me
        </h2>

        <div className="contact-container">

          {/* Left Side */}

          <div className="contact-info">

            <h3>Let's Connect</h3>

            <div className="info">
              <FaEnvelope />
              <span>
                sanket2407kadam@gmail.com
              </span>
            </div>

            <div className="info">
              <FaMapMarkerAlt />
              <span>
                Mumbai, Maharashtra, India
              </span>
            </div>

            <div className="social-icons">

              <a
                href="https://github.com/sanket2407kadam"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sanket-kadam2004"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div className="contact-card">

            <h3>Connect With Me</h3>

            <p>
              Thank you for visiting my portfolio. I'm always open to
              connecting with recruiters, developers, and professionals.
              Feel free to explore my projects on GitHub or connect with
              me on LinkedIn.
            </p>

            <a
              href="https://github.com/sanket2407kadam"
              target="_blank"
              rel="noreferrer"
              className="contact-btn github-btn"
            >
              <FaGithub />
              Visit GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sanket-kadam2004"
              target="_blank"
              rel="noreferrer"
              className="contact-btn linkedin-btn"
            >
              <FaLinkedin />
              Connect on LinkedIn
            </a>

          </div>

        </div>

      </section>
    </>
  );
}

export default Contact;