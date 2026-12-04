const categories = [
  {
    icon: "🐟",
    title: "Catfish Production",
    description:
      "Learn stocking, fingerling selection, feeding routines, growth management and harvesting techniques.",
  },
  {
    icon: "💧",
    title: "Water Quality",
    description:
      "Understand dissolved oxygen, pH, ammonia, temperature and practical pond water management.",
  },
  {
    icon: "🌾",
    title: "Fish Nutrition",
    description:
      "Explore feed ingredients, feed formulation, feeding rates and feed conversion ratio.",
  },
  {
    icon: "🏗️",
    title: "Pond Management",
    description:
      "Compare tarpaulin, concrete and earthen ponds. Learn how to manage your production environment.",
  },
  {
    icon: "📊",
    title: "Farm Finance",
    description:
      "Understand production budgets, operating expenses, profit calculations and business planning.",
  },
  {
    icon: "🔬",
    title: "Fish Health",
    description:
      "Recognise common fish health problems and learn practical prevention and management principles.",
  },
];

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="/" className="logo">
            Pond<span>Ledger</span>
          </a>

          <nav className="nav-links">
            <a href="/">Home</a>
            <a href="/blog">Blog</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <span className="hero-label">
                AQUACULTURE KNOWLEDGE FOR MODERN FARMERS
              </span>

              <h1>
                Farm Smarter.
                <br />
                Calculate Better.
                <br />
                Harvest Profitably.
              </h1>

              <p>
                Real numbers, water science, and profitable harvests
                for modern catfish farmers. Get practical knowledge
                to make better decisions at every stage of production.
              </p>

              <a href="/blog" className="button-primary">
                Explore Farming Guides →
              </a>

              <a href="/about" className="button-secondary">
                Discover PondLedger
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>Everything You Need to Farm Better</h2>
              <p>
                From selecting quality fingerlings to calculating
                production costs, PondLedger helps you understand
                the practical side of catfish farming.
              </p>
            </div>

            <div className="category-grid">
              {categories.map((category) => (
                <article
                  className="category-card"
                  key={category.title}
                >
                  <div className="category-icon">
                    {category.icon}
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section featured-section">
          <div className="container">
            <div className="featured-box">
              <span className="hero-label">
                PRACTICAL FARMING KNOWLEDGE
              </span>

              <h2>Knowledge That Makes Farm Decisions Easier</h2>

              <p>
                Successful fish farming requires more than feeding
                fish and waiting for harvest. It requires understanding
                stocking density, water quality, nutrition, mortality,
                feed conversion and production expenses.
              </p>

              <p>
                PondLedger is being built to make these subjects
                easier to understand through practical guides,
                calculations and useful farming resources.
              </p>

              <a href="/blog" className="text-link">
                Explore our learning resources →
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="newsletter">
              <h2>Build a More Knowledgeable Fish Farm</h2>

              <p>
                Explore practical aquaculture information designed
                to help Nigerian fish farmers improve their production
                knowledge and make informed business decisions.
              </p>

              <a href="/blog" className="button-primary">
                Read Farming Articles →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-content">
            <div>
              <a href="/" className="logo" style={{ color: "white" }}>
                Pond<span>Ledger</span>
              </a>

              <p className="footer-description">
                Real numbers, water science, and profitable harvests
                for modern catfish farmers.
              </p>
            </div>

            <div className="footer-links">
              <a href="/">Home</a>
              <a href="/blog">Blog</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </div>
          </div>

          <div className="footer-bottom">
            © {new Date().getFullYear()} PondLedger. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}