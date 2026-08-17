import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import SectionHeading from "../components/SectionHeading";

export default function Properties() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? properties : properties.filter((p) => p.location.includes(filter));

  return (
    <section className="page">
      <div className="container">
        <div className="page-hero">
          <div><div className="eyebrow">Property opportunities</div><h1>Find your next piece of land.</h1><p>Browse our current opportunities and contact us for availability, site visits and the next steps.</p></div>
          <img src="/assets/houseforsale.jpg" alt="Property opportunity" />
        </div>
        <SectionHeading eyebrow="Available now" title="Current listings" text="The catalogue below is based on the current property information provided to Openland Links." />
        <div className="filter-row">
          <SlidersHorizontal size={18} />
          {["All", "Kwale", "Kombani"].map((item) => (
            <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <div className="property-grid">{visible.map((p) => <PropertyCard key={p.id} property={p} />)}</div>
      </div>
    </section>
  );
}
