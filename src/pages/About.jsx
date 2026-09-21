import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { useCms } from "../context/CmsContext";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  const { siteConfig } = useCms();
  const about = siteConfig.about;

  return (
    <section className="page">
      <div className="container">
        <div className="page-hero">
          <div>
            <div className="eyebrow">{about.eyebrow || "Who we are"}</div>
            <h1>{about.heroTitle || "Property guidance built around trust."}</h1>
            <p>{about.heroDescription || "Openland Links Ltd is a professional real estate company helping clients buy, sell and invest in land across Kenya."}</p>
          </div>
          <img src={about.heroImage || "/assets/aboutphoto.jpg"} alt="Openland Links property landscape" />
        </div>

        {/* Statistics Strip */}
        {about.stats && about.stats.length > 0 && (
          <div 
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${about.stats.length}, 1fr)`,
              gap: "20px",
              background: "var(--sand)",
              padding: "35px 25px",
              borderRadius: "8px",
              margin: "-40px 0 60px",
              textAlign: "center"
            }}
          >
            {about.stats.map((st, i) => (
              <div key={i}>
                <div style={{ fontSize: "28px", fontWeight: "900", color: "var(--green)" }}>{st.value}</div>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--muted)", marginTop: "4px" }}>{st.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="about-intro">
          <SectionHeading 
            eyebrow={about.storyEyebrow || "Our story"} 
            title={about.storyTitle || "Helping people move from interest to ownership."} 
            text={about.storyText || "Our approach is simple: present opportunities clearly, help buyers understand the property and make the process more approachable."} 
          />
          <div className="about-quote">{about.quote || "“Your land. Your investment. Your future.”"}</div>
        </div>

        <div className="values-grid">
          <div>
            <Target />
            <h3>Our mission</h3>
            <p>{about.mission}</p>
          </div>
          <div>
            <Eye />
            <h3>Our vision</h3>
            <p>{about.vision}</p>
          </div>
          <div>
            <HeartHandshake />
            <h3>Our promise</h3>
            <p>{about.promise}</p>
          </div>
        </div>

        <div className="about-banner">
          <div>
            <div className="eyebrow">{about.bannerEyebrow || "Ready to start?"}</div>
            <h2>{about.bannerTitle || "Let's find land that fits your future."}</h2>
          </div>
          <Link className="btn btn-primary" to="/contact">
            Talk to Openland Links <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
