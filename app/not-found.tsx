import SiteHeader from "../components/site/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader context="404" />
      <main>
        <section className="notfound">
          <p className="caps">ERROR 404</p>
          <h1 className="head">THIS PAGE ISN&rsquo;T HERE.</h1>
          <p className="notfound__fine fineprint">The link may be old, or the page may have moved. Everything else is one of these three.</p>
          <div className="notfound__links">
            <a href="/">HOME</a>
            <a href="/work">CASE STUDIES</a>
            <a href="/#contact">CONTACT</a>
          </div>
        </section>
      </main>
      <footer>
        <span>&copy; 2026 OBENEWA ADU</span>
        <span>MARKETING / PAID MEDIA / DEVELOPMENT</span>
        <a href="/">BACK TO HOME</a>
      </footer>
    </>
  );
}
