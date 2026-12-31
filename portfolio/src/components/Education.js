import { Container, Row, Col } from "react-bootstrap";
import TrackVisibility from "react-on-screen";
import "animate.css";

export const Education = () => {
  return (
    <section className="edu-section" id="education">
      <Container>
        <Row>
          <Col xs={12}>

            {/* Section Heading */}
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible
                      ? "animate__animated animate__fadeIn"
                      : ""
                  }
                >
                  <div className="exp-head">
                    <h2>Education & Languages</h2>
                    <p>The foundation.</p>
                  </div>
                </div>
              )}
            </TrackVisibility>


            <div className="edu-grid">

              {/* =========================================
                  EDUCATION ROW
                  M.Tech First | B.Tech Second
              ========================================= */}

              <div className="education-row">

                {/* ================= M.TECH ================= */}
                <TrackVisibility>
                  {({ isVisible }) => (
                    <div
                      className={
                        "edu-card" +
                        (isVisible
                          ? " animate__animated animate__fadeInUp"
                          : "")
                      }
                    >

                      <div className="edu-card-top">

                        <div className="edu-badge">
                          Master's Degree
                        </div>

                        <div className="edu-gpa">
                          <b>—</b>
                          <span>CGPA</span>
                        </div>

                      </div>


                      <h3>Master of Technology</h3>


                      <div className="edu-spec">
                        Computer Science and Engineering
                      </div>


                      <div className="edu-org">
                        <b>Sarala Birla University,</b>
                        <br />
                        Ranchi, Jharkhand, India
                      </div>


                      <div className="edu-meta-row">

                        <span className="edu-chip">
                          2026 – Present
                        </span>

                        <span className="edu-chip">
                          Coding Club Core Member
                        </span>

                      </div>

                    </div>
                  )}
                </TrackVisibility>


                {/* ================= B.TECH ================= */}
                <TrackVisibility>
                  {({ isVisible }) => (
                    <div
                      className={
                        "edu-card" +
                        (isVisible
                          ? " animate__animated animate__fadeInUp"
                          : "")
                      }
                    >

                      <div className="edu-card-top">

                        <div className="edu-badge">
                          Bachelor's Degree
                        </div>

                        <div className="edu-gpa">
                          <b>8.90</b>
                          <span>CGPA</span>
                        </div>

                      </div>


                      <h3>Bachelor of Technology</h3>


                      <div className="edu-spec">
                        Computer Science and Engineering
                        <br />
                        
                      </div>


                      <div className="edu-org">
                         <b>Sarala Birla University,</b>
                        <br />
                        Ranchi, Jharkhand, India
                      </div>


                      <div className="edu-meta-row">

                        <span className="edu-chip">
                          2022 – 2026
                        </span>
                        <span className="edu-chip">
                          Specialization: AI &amp; ML
                        </span>

                        <span className="edu-chip">
                          UC Berkeley BISP Exchange
                        </span>

                        <span className="edu-chip">
                          NPTEL Star Award
                        </span>

                        <span className="edu-chip">
                          Core Member of 3 Clubs
                        </span>

                      </div>

                    </div>
                  )}
                </TrackVisibility>

              </div>


              {/* =========================================
                  LANGUAGES
                  CENTERED BELOW EDUCATION
              ========================================= */}

              <div className="language-row">

                <TrackVisibility>
                  {({ isVisible }) => (
                    <div
                      className={
                        "lang-card" +
                        (isVisible
                          ? " animate__animated animate__fadeInUp"
                          : "")
                      }
                    >

                      <h4>Languages</h4>


                      <div className="lang-list">

                        {/* English */}
                        <div className="lang-row">

                          <span className="lang-name">
                            English
                          </span>

                          <div className="lang-bar">
                            <i
                              style={{
                                width: "100%",
                              }}
                            ></i>
                          </div>

                          <span className="lang-level">
                            Fluent
                          </span>

                        </div>


                        {/* Hindi */}
                        <div className="lang-row">

                          <span className="lang-name">
                            Hindi
                          </span>

                          <div className="lang-bar">
                            <i
                              style={{
                                width: "100%",
                              }}
                            ></i>
                          </div>

                          <span className="lang-level">
                            Fluent
                          </span>

                        </div>


                        {/* Korean */}
                        <div className="lang-row">

                          <span className="lang-name">
                            Korean
                          </span>

                          <div className="lang-bar">
                            <i
                              style={{
                                width: "35%",
                              }}
                            ></i>
                          </div>

                          <span className="lang-level">
                            Elementary
                          </span>

                        </div>


                        {/* French */}
                        <div className="lang-row">

                          <span className="lang-name">
                            French
                          </span>

                          <div className="lang-bar">
                            <i
                              style={{
                                width: "20%",
                              }}
                            ></i>
                          </div>

                          <span className="lang-level">
                            Beginner
                          </span>

                        </div>

                      </div>

                    </div>
                  )}
                </TrackVisibility>

              </div>

            </div>

          </Col>
        </Row>
      </Container>
    </section>
  );
};