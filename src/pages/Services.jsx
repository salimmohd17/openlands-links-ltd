import { FileCheck2, Home, LandPlot, SearchCheck, WalletCards } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const services = [
  [LandPlot, "Land sales", "Explore land opportunities for residential, agricultural, commercial and investment purposes."],
  [SearchCheck, "Property sourcing", "Tell us what you are looking for and our team can help identify suitable opportunities."],
  [FileCheck2, "Ownership guidance", "We help buyers understand property information and the practical steps involved in pursuing ownership."],
  [Home, "Residential opportunities", "Find land suited to building a family home, holiday home or future residential project."],
  [WalletCards, "Investment guidance", "Consider location, use, accessibility and long-term potential when evaluating a land investment."]
];

export default function Services() {
  return (
    <section className="page">
      <div className="container">
        <div className="simple-hero"><div className="eyebrow">What we do</div><h1>Real estate services with a human touch.</h1><p>Whether you are buying your first plot or looking for an investment opportunity, we make the journey easier to understand.</p></div>
        <div className="service-grid">{services.map(([Icon, title, text]) => <article className="service-card" key={title}><Icon /><h3>{title}</h3><p>{text}</p><span>Learn more →</span></article>)}</div>
        <div className="service-note"><strong>Important:</strong> Always conduct independent due diligence, verify ownership documents and obtain appropriate legal advice before completing a property transaction.</div>
      </div>
    </section>
  );
}
