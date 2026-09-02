export default function BlobBackground() {
  return (
    <div className="blob-field" aria-hidden="true">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      <div className="blob blob-d" />
      <span className="sparkle" style={{ top: "18%", left: "22%" }}>
        ✦
      </span>
      <span className="sparkle" style={{ top: "62%", left: "82%", animationDelay: "-1.2s" }}>
        ✦
      </span>
      <span className="sparkle" style={{ top: "78%", left: "12%", animationDelay: "-2s" }}>
        ✦
      </span>
    </div>
  );
}
