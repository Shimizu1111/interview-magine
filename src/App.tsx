import { useState, useEffect } from "react";
import "./App.css";

const articles = [
  {
    id: 1,
    category: "Startup",
    title: "ゼロから始めた、だからこそ見えた景色がある",
    excerpt:
      "大企業を辞めてスタートアップを立ち上げた理由。資金も人脈もない中で、最初の1年をどう乗り越えたのか。",
    name: "田中 誠一",
    role: "CEO / TechVenture Inc.",
  },
  {
    id: 2,
    category: "Growth",
    title: "売上10億を超えてから、経営者として変わったこと",
    excerpt:
      "事業のフェーズが変わると、求められるリーダーシップも変わる。成長期の組織で起きた変化と、その対処法。",
    name: "佐藤 美咲",
    role: "代表取締役 / GrowthLab株式会社",
  },
  {
    id: 3,
    category: "Philosophy",
    title: "利益よりも大切にしていること",
    excerpt:
      "「社会に価値を届ける」という信念を貫いた結果、売上は後からついてきた。その経営哲学に迫る。",
    name: "山本 健太郎",
    role: "Founder / SocialGood Co.",
  },
];

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Header */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-logo">Interview Magine</div>
        <nav>
          <ul className="header-nav">
            <li>
              <a href="#featured">Featured</a>
            </li>
            <li>
              <a href="#articles">Articles</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#subscribe">Subscribe</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <div className="hero-content">
          <span className="hero-issue">Vol.01 — 2026 Summer</span>
          <h1 className="hero-title">
            The Visionary
            <br />
            <em>Founders</em>
          </h1>
          <p className="hero-subtitle">
            未来を切り拓く起業家たちの物語。
            <br />
            挑戦の裏側にある思考と哲学を、深く掘り下げるインタビューマガジン。
          </p>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* Featured Interview */}
      <section className="featured" id="featured">
        <div className="featured-grid">
          <div className="featured-image">
            <div className="featured-image-placeholder">PHOTO</div>
          </div>
          <div className="featured-body">
            <span className="featured-category">Featured Interview</span>
            <h2 className="featured-title">
              「失敗は、成功の前借りだと思っている」
            </h2>
            <p className="featured-excerpt">
              3度の事業失敗を経て、4度目の挑戦でユニコーン企業を築いた起業家。
              その道のりは決して平坦ではなかった。逆境の中で見出した独自の経営哲学と、
              次世代の起業家へのメッセージを語る。
            </p>
            <div className="featured-meta">
              <span>鈴木 大輝</span>
              <span className="featured-meta-dot" />
              <span>CEO / NextWave Technologies</span>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="articles" id="articles">
        <div className="articles-header">
          <div>
            <span className="section-label">Latest Interviews</span>
            <h2 className="section-title">Stories</h2>
          </div>
          <a href="#" className="read-more">
            View All <span className="read-more-arrow" />
          </a>
        </div>
        <div className="articles-grid">
          {articles.map((article) => (
            <article key={article.id} className="article-card">
              <div className="article-image">
                <div className="article-image-inner">
                  <span className="article-image-text">
                    {String(article.id).padStart(2, "0")}
                  </span>
                </div>
                <span className="article-number">
                  No.{String(article.id).padStart(2, "0")}
                </span>
              </div>
              <span className="article-category">{article.category}</span>
              <h3 className="article-title">{article.title}</h3>
              <p className="article-excerpt">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="quote-section">
        <div className="quote-inner">
          <div className="quote-mark">"</div>
          <p className="quote-text">
            起業とは、世界に対して
            <br />
            「こうあるべきだ」と提案すること。
          </p>
          <span className="quote-author">— Interview Magine</span>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="about-inner">
          <span className="section-label">About</span>
          <h2 className="section-title">Interview Magine とは</h2>
          <div className="section-divider" />
          <p className="about-text">
            Interview Magine
            は、起業家・経営者の「思考」と「哲学」にフォーカスした
            インタビューマガジンです。表面的な成功談ではなく、
            その裏側にある葛藤、決断、信念を深く掘り下げ、
            次の挑戦者たちへのインスピレーションを届けます。
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="subscribe">
        <div className="cta-inner">
          <h2 className="cta-title">Stay Inspired</h2>
          <p className="cta-text">
            最新のインタビュー記事を、メールでお届けします。
          </p>
          <form
            className="cta-form"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <input
              type="email"
              className="cta-input"
              placeholder="your@email.com"
            />
            <button type="submit" className="cta-button">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">Interview Magine</div>
        <span className="footer-copy">&copy; 2026 Interview Magine. All rights reserved.</span>
      </footer>
    </>
  );
}

export default App;
