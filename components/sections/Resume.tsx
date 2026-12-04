import SectionTitle from "@/components/SectionTitle";
import { EDUCATION, EXPERIENCE, SITE_CONFIG } from "@/data/site";
import type { TimelineItem } from "@/lib/types";

function DownloadIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 3V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 21H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: 4 }}>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div
          className="timeline-item"
          key={`${item.company}-${item.period}-${item.position}`}
          data-aos="fade-up"
          data-aos-delay={item.delay}
        >
          <div className="timeline-left">
            <h4 className="company">{item.company}</h4>
            <span className="period">{item.period}</span>
          </div>

          <div className="timeline-dot" />

          <div className="timeline-right">
            <h3 className="position">{item.position}</h3>

            <p className="description">{item.description}</p>

            {item.achievements && item.achievements.length > 0 ? (
              <>
                <span
                  style={{
                    display: "inline-block",
                    marginBottom: 8,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#f97316",
                  }}
                >
                  Key achievements
                </span>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {item.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      style={{ display: "flex", gap: 10, marginBottom: 8, color: "inherit" }}
                    >
                      <span style={{ color: "#f97316", display: "inline-flex" }}>
                        <TrophyIcon />
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="resume section">
      <SectionTitle
        title="Resume"
        description="A summary of my professional experience, education, and practical training in digital marketing and business communication."
      />

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row">
          <div className="col-12">
            <div className="resume-wrapper">
              {/* Work Experience */}
              <div className="resume-block" data-aos="fade-up">
                <h2>Work Experience</h2>

               
                <Timeline items={EXPERIENCE} />
              </div>

              {/* Education and Training */}
              <div className="resume-block" data-aos="fade-up" data-aos-delay="100">
                <h2>Education &amp; Training</h2>

                

                <Timeline items={EDUCATION} />
              </div>
            </div>
          </div>
        </div>

        {/* Resume Download Button */}
        <div
          style={{ display: "flex", justifyContent: "center", marginBottom: "55px" }}
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <a
            href={SITE_CONFIG.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Sarah-Nkansah-Full-Resume.pdf"
            aria-label="Download Sarah Nkansah's full resume"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              minHeight: "52px",
              padding: "14px 28px",
              borderRadius: "999px",
              backgroundColor: "#f97316",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: 700,
              lineHeight: 1,
              textDecoration: "none",
              boxShadow: "0 10px 24px rgba(249, 115, 22, 0.25)",
              transition: "transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease",
            }}
          >
            <DownloadIcon />
            <span> Download C.V</span>
          </a>
        </div>
      </div>
    </section>
  );
}