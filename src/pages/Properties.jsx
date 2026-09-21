import { useState, useMemo } from "react";
import { SlidersHorizontal, Search } from "lucide-react";
import { useCms } from "../context/CmsContext";
import PropertyCard from "../components/PropertyCard";
import SectionHeading from "../components/SectionHeading";

export default function Properties() {
  const { properties } = useCms();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Extract unique locations dynamically from current inventory
  const filterOptions = useMemo(() => {
    const locations = new Set();
    properties.forEach((p) => {
      if (p.county) locations.add(p.county);
      if (p.area) locations.add(p.area);
    });
    // Fallback if none provided
    if (locations.size === 0) {
      locations.add("Kwale");
      locations.add("Kombani");
    }
    return ["All", ...Array.from(locations)];
  }, [properties]);

  const visible = properties.filter((p) => {
    const matchesFilter =
      filter === "All" ||
      p.location.toLowerCase().includes(filter.toLowerCase()) ||
      (p.county && p.county.toLowerCase().includes(filter.toLowerCase())) ||
      (p.area && p.area.toLowerCase().includes(filter.toLowerCase()));

    const matchesSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <section className="page">
      <div className="container">
        <div className="page-hero">
          <div>
            <div className="eyebrow">Property opportunities</div>
            <h1>Find your next piece of land.</h1>
            <p>Browse our current opportunities and contact us for availability, site visits and the next steps.</p>
          </div>
          <img src="/assets/houseforsale.jpg" alt="Property opportunity" />
        </div>

        <SectionHeading 
          eyebrow="Available now" 
          title="Current listings" 
          text="The catalogue below is based on the verified property portfolio managed by Openland Links." 
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
          <div className="filter-row" style={{ margin: 0 }}>
            <SlidersHorizontal size={18} />
            {filterOptions.map((item) => (
              <button
                key={item}
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div style={{ position: "relative", minWidth: "240px" }}>
            <input
              type="text"
              placeholder="Search listings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 14px 8px 34px",
                border: "1px solid var(--line)",
                borderRadius: "30px",
                fontSize: "13px",
                outline: "none"
              }}
            />
            <Search size={15} style={{ position: "absolute", left: "12px", top: "10px", color: "var(--muted)" }} />
          </div>
        </div>

        {visible.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", background: "var(--sand)", borderRadius: "8px" }}>
            <h3>No properties found matching your criteria</h3>
            <p style={{ color: "var(--muted)" }}>Try clearing filters or search terms.</p>
            <button className="btn btn-primary" onClick={() => { setFilter("All"); setSearch(""); }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="property-grid">
            {visible.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
