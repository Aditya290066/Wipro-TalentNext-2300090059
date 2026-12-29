export default function AboutPage() {
  return (
    <section className="page-card">
      <h1>About This Portal</h1>
      <p className="lead">
        Built as part of the Wipro TalentNext Phase 2 lab series to practice structuring multi-page React applications.
      </p>
      <div className="info-box">
        <h3>Why Exercise 02 upgrades to React Router</h3>
        <p>
          State-based tabs work visually, but the browser URL never updates, bookmarks do not work, and the browser Back
          button leaves the app. Exercise 02 solves this with <code>react-router-dom</code>.
        </p>
      </div>
    </section>
  );
}
