import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, HeartHandshake } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-hero">
          <div><div className="eyebrow">Who we are</div><h1>Property guidance built around trust.</h1><p>Openland Links Ltd is a professional real estate company helping clients buy, sell and invest in land and other properties across Kenya.</p></div>
          <img src="/assets/aboutphoto.jpg" alt="Openland Links property landscape" />
        </div>

        <div className="about-intro">
          <SectionHeading eyebrow="Our story" title="Helping people move from interest to ownership." text="Our approach is simple: present opportunities clearly, help buyers understand the property and make the process more approachable. Our current office presence is in Kombani, Kwale." />
          <div className="about-quote">“Your land. Your investment. Your future.”</div>
        </div>

        <div className="values-grid">
          <div><Target /><h3>Our mission</h3><p>Connect buyers with practical property opportunities while providing professional and transparent guidance.</p></div>
          <div><Eye /><h3>Our vision</h3><p>Become a trusted property partner for people building homes, businesses and long-term wealth through land.</p></div>
          <div><HeartHandshake /><h3>Our promise</h3><p>Listen first, communicate clearly and support clients through the steps required to pursue ownership.</p></div>
        </div>

        <div className="about-banner">
          <div><div className="eyebrow">Ready to start?</div><h2>Let's find land that fits your future.</h2></div>
          <Link className="btn btn-primary" to="/contact">Talk to Openland Links <ArrowRight /></Link>
        </div>
      </div>
    </section>
  );
}
