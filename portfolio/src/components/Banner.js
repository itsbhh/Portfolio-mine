import { useState, useEffect } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import {
  FaLinkedin,
  FaGithub,
  FaLaptopCode,
  FaEnvelope,
} from "react-icons/fa";
import { ArrowRightCircle, BriefcaseFill } from "react-bootstrap-icons";
import "animate.css";
import TrackVisibility from "react-on-screen";
import aboutImg from "../assets/img/meee.jpg";

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const [showModal, setShowModal] = useState(false);

  const toRotate = [
    "Aspiring Product Manager",
    "Product & UX Researcher",
    "Product Manager Intern",
    "Product Thinker",
    "Web Designer",
    "UI/UX Designer",
  ];

  const period = 2000;

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const tick = () => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];

    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta((prevDelta) => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum((prev) => prev + 1);
      setDelta(500);
    }
  };

  useEffect(() => {
    const ticker = setInterval(() => {
      tick();
    }, delta);

    return () => {
      clearInterval(ticker);
    };
  }, [text, delta, isDeleting, loopNum]);

  return (
    <section className="banner" id="home">
      <Container>

        {/* ================= HERO ================= */}

        <Row className="align-items-center">

          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible
                      ? "animate__animated animate__fadeIn"
                      : ""
                  }
                >

                  <h1>
                    Hi! I'm Bhawna Anand
                    <br />

                    <span
                      className="txt-rotate"
                      data-period="1000"
                      data-rotate='[
                        "Aspiring Product Manager",
                        "Product & UX Researcher",
                        "Product Manager Intern",
                        "Product Thinker",
                        "Web Designer",
                        "UI/UX Designer"
                      ]'
                    >
                      <span className="wrap">{text}</span>
                    </span>
                  </h1>


                  <p>
                    I started out writing MERN code, shipping full-stack
                    apps, debugging at 2am, and learning what "done"
                    actually means. Somewhere along the way, I became more
                    interested in{" "}
                    <em
                      style={{
                        fontStyle: "normal",
                        color: "#6A2153",
                        fontWeight: 700,
                      }}
                    >
                      why
                    </em>{" "}
                    we were building a feature than how to build it. That
                    curiosity took me into Product Management, where I now
                    research problems, write PRDs, and turn ambiguity into
                    a shipped roadmap with the engineering instincts of
                    someone who's actually written the code.
                  </p>


                  {/* ================= ACTION BUTTONS ================= */}

                  <div className="banner-actions">

                    <button className="resume-button">
                      <a
                        href="https://docs.google.com/document/d/15M5WHqijnv17va9Xavrvp3fwLXaZFCyWIPEqpjS353o/edit?usp=sharing"
                        download="Bhawna_Resume"
                      >
                        View My Resume
                      </a>
                    </button>


                    <a
                      href="#freelance"
                      className="hire-me-button"
                    >
                      <BriefcaseFill size={16} />
                      Hire Me
                    </a>


                    <button onClick={handleShow}>
                      Let's Connect
                      <ArrowRightCircle size={25} />
                    </button>

                  </div>

                </div>
              )}
            </TrackVisibility>
          </Col>


          {/* ================= PROFILE IMAGE ================= */}

          <Col
            xs={12}
            md={6}
            xl={5}
            className="d-flex justify-content-center"
          >
            <img
              src={aboutImg}
              alt="Bhawna Anand"
              className="banner-img"
            />
          </Col>

        </Row>


        {/* ================= ABOUT ME ================= */}

        <section id="about" className="about-me">

          <Row>
            <Col xs={12}>

              <div className="about-copy">

                <h2>About Me</h2>

                <p>
                  I'm a Computer Science Engineering graduate with
                  specialization in AI &amp; ML, currently pursuing my
                  Master's in Computer Science and Engineering. My journey
                  began with software engineering, where I worked on MERN
                  development, defense-tech microservices, and AI/ML
                  projects, giving me a strong technical foundation.
                  Most recently, as a Founder's Office Intern at a
                  travel-tech startup, I worked on competitor research,
                  PRDs, user flows, feature discovery, and roadmap
                  planning, collaborating closely with engineering to
                  build products that balance user needs with technical
                  feasibility.
                </p>


                {/* ================= ABOUT INFO ================= */}

                <div className="about-info-grid">


                  {/* Currently */}

                  <div className="about-info-card">

                    <span className="about-info-label">
                      Work Experience
                    </span>

                    <span className="about-info-value">
                      Founder's Office Intern (Strategy &amp; Execution),
                      Orbitra Technologies (Trrip)
                    </span>

                  </div>


                  {/* Education */}

                  <div className="about-info-card">

                    <span className="about-info-label">
                      Education
                    </span>

                    <span className="about-info-value">

                      M.Tech, Computer Science Engineering
                      <br />

                      Sarala Birla University
                      (2026 – Present)

                      <br />
            

                    </span>

                  </div>


                  {/* Languages */}

                  <div className="about-info-card">

                    <span className="about-info-label">
                      Languages
                    </span>

                    <span className="about-info-value">
                      English &amp; Hindi (Fluent), Korean
                      (Elementary), French (Beginner)
                    </span>

                  </div>


                  {/* Notable Project */}

                  <div className="about-info-card">

                    <span className="about-info-label">
                      Notable Project
                    </span>

                    <span className="about-info-value">

                      <a
                        className="sky"
                        href="https://avia-ai.vercel.app/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        EduWizard + Avia AI
                      </a>

                    </span>

                    <span className="about-info-sub">
                      AI-powered learning &amp; career platform.
                    </span>

                  </div>

                </div>


                {/* ================= LINKEDIN ================= */}

                <div className="linkedin-card-wrapper">

                  <a
                    href="https://www.linkedin.com/in/bhawnaanand/details/recommendations/"
                    target="_blank"
                    rel="noreferrer"
                    className="linkedin-card"
                  >

                    <div>

                      <h4>
                        What People Say About Me
                      </h4>

                      <p>
                        Read recommendations from colleagues, mentors,
                        and leaders I've collaborated with across
                        product, engineering, and research.
                      </p>

                    </div>

                    <FaLinkedin className="linkedin-icon" />

                  </a>

                </div>

              </div>

            </Col>
          </Row>

        </section>


        {/* ================= LET'S CONNECT MODAL ================= */}

        <Modal
          show={showModal}
          onHide={handleClose}
          centered
        >

          <div className="model">

            <Modal.Header closeButton>

              <Modal.Title>
                Let's Connect
              </Modal.Title>

            </Modal.Header>


            <Modal.Body
              style={{
                background:
                  "linear-gradient(27deg, #fcfcfcbb, #955ba3)",
                color: "black",
              }}
            >

              <div className="social-links">


                {/* Email */}

                <div className="social-link">

                  <a
                    href="mailto:anandbhawna40@gmail.com"
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    anandbhawna40@gmail.com
                    <FaEnvelope size={20} />
                  </a>

                </div>


                {/* LinkedIn */}

                <div className="social-link">

                  <a
                    href="https://www.linkedin.com/in/bhawnaanand"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                    <FaLinkedin size={20} />
                  </a>

                </div>


                {/* GitHub */}

                <div className="social-link">

                  <a
                    href="https://github.com/itsbhh"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                    <FaGithub size={20} />
                  </a>

                </div>


                {/* LeetCode */}

                <div className="social-link">

                  <a
                    href="https://leetcode.com/itsbhh"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LeetCode
                    <FaLaptopCode size={20} />
                  </a>

                </div>

              </div>

            </Modal.Body>

          </div>

        </Modal>

      </Container>
    </section>
  );
};