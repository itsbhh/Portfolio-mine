import { Container, Row, Col } from "react-bootstrap";
import TrackVisibility from "react-on-screen";
import "animate.css";

const experience = [
  {
  role: "Founder's Office Intern - Strategy & Execution",
  org: "Orbitra Technologies (Trrip) · B2B2C Travel SaaS",
  dur: "Jan 2026 – Oct 2026",
  bullets: [
    "Led end-to-end execution of Support Tickets, Itinerary, and core post-booking modules serving 1500+ travel agents, improving operational efficiency and reducing support dependency.",
    "Delivered 10+ product features across the Agent Portal, Partner Portal, and Traveler App with an average turnaround of under 2 weeks by driving product discovery, PRDs, user stories, developer collaboration, QA, and launch.",
    "Defined product roadmaps and collaborated with cross-functional teams to prioritize AI Voucher, Dashboard, Live Location, Payment gateway and customer experience enhancements using data-driven KPIs."
  ],
  tags: [
    "Product Strategy",
    "Roadmapping",
    "PRD",
    "Feature Priority",
    "Stakeholder Management",
    "Agile",
    "Execution"
  ]
},
{
  role: "Product Intern",
  org: "Orbitra Technologies (Trrip) · B2B2C Travel SaaS",
  dur: "Dec 2025 – Jan 2026",
  bullets: [
    "Owned the end-to-end product lifecycle of the Post Trip Connect feature for 500+ travel agents, from user research and PRD creation to developer handoff and beta launch.",
    "Conducted competitor benchmarking, A/B experimentation, and developed AI-assisted product frameworks to support feature prioritization and strategic product decisions.",
    "Worked closely with engineering and business teams to transform customer needs into scalable product solutions."
  ],
  tags: [
    "Product Management",
    "A/B Testing",
    "Competitive Analysis",
    "PRD",
    "User Research",
    "Agent Acquisition"
  ]
},
{
  role: "Software Engineering Intern",
  org: "Thales Group · Defense & Aerospace Technology",
  dur: "Jun 2025 – Jul 2025",
  bullets: [
    "Designed and deployed a cloud-native microservices application using Java, Quarkus, Docker, Cassandra, and Kubernetes within a three-day development sprint.",
    "Applied containerization and distributed architecture principles to build scalable and production-ready backend services.",
"Contributed to Agile sprint planning." ],
  tags: [
    "Java",
    "Microservices",
    "Docker",
    "Kubernetes",
    "Cassandra",
    "Maven",
    "Quarkus"
  ]
},
{
  role: "Business Leadership Programme Intern - Operations Team",
  org: "Outlook Group · Publishing",
  dur: "May 2025 – Jul 2025",
  bullets: [
    "Analyzed business and operational datasets to identify workflow bottlenecks and recommend process improvements.",
    "Delivered data-backed insights that supported operational decision-making and efficiency initiatives.",
    "Analyzed business datasets using Python to identify workflow inefficiencies, uncover operational trends, and support data-driven decision-making."
  ],
  tags: [
    "Business Analysis",
    "Operations",
    "Data Analytics"
  ]
},
{
  role: "Full Stack Developer Intern",
  org: "Snappikart Techlabs · E-Commerce ",
  dur: "Jan 2025 – Mar 2025",
  bullets: [
    "Built and deployed production-ready MERN applications with secure authentication and responsive user interfaces.",
    "Collaborated across the development lifecycle, from database design to frontend implementation and deployment."
  ],
  tags: [
    "MERN Stack",
    "Authentication",
    "MongoDB",
    "React",
    "AI"
  ]
},
{
  role: "Open Source Contributor",
  org: "GirlScript Summer of Code (GSSoC) '24 Extended",
  dur: "Oct 2024 – Nov 2024",
  bullets: [
    "Contributed to open-source repositories and ranked among the top 6% of 3,918 contributors through consistent code contributions and community collaboration."
  ],
  tags: [
    "Open Source",
    "Git",
    "Collaboration"
  ]
}
];

export const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <Container>
        <Row>
          <Col xs={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <div className="exp-head">
                    <h2>Experience</h2>
                    <p>
                Every experience in my journey leaves behind more than results ; it builds perspective, resilience, and purpose.
                    </p>
                  </div>
                </div>
              )}
            </TrackVisibility>

            <div className="timeline">
              {experience.map((e, idx) => {
                
                const side = idx % 2 === 0 ? "tl-left" : "tl-right";
                return (
                  <TrackVisibility key={idx}>
                    {({ isVisible }) => (
                      <div
                        className={
                          "tl-item " +
                          side +
                          (isVisible ? " animate__animated animate__fadeInUp" : "")
                        }
                      >
                        <div className="tl-dot"></div>
                        <div className="tl-card">
                          <div className="tl-card-head">
                            <div>
                              <div className="tl-role">{e.role}</div>
                              <div className="tl-org">{e.org}</div>
                            </div>
                            <div className="tl-dur">{e.dur}</div>
                          </div>
                          <ul>
                            {e.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                          <div className="tl-tags">
                            {e.tags.map((t, i) => (
                              <span key={i}>{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </TrackVisibility>
                );
              })}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};