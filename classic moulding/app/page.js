import { assetPath } from './asset-path';
import ChapterScroll from './chapter-scroll';
import MaterialIndex from './material-index';
import SiteHeader from './site-header';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <ChapterScroll
          hero={
            <section className="hero" aria-labelledby="hero-title">
              <div className="hero-inner">
                <div className="hero-copy">
                  <div>
                    <p className="eyebrow">Classic Mouldings · Kenya</p>
                    <h1 id="hero-title">Interiors, <em>in detail.</em></h1>
                  </div>
                  <div className="hero-details">
                    <p className="hero-intro">Architectural mouldings, decorative paints and natural stone. Explore finishes for your next project.</p>
                    <div className="hero-actions">
                      <a className="button button-light" href="#collection">Explore products</a>
                      <a className="quiet-link" href="#showrooms">Visit a showroom</a>
                    </div>
                  </div>
                </div>
                <div className="hero-visual">
                  <img className="hero-panorama" src={assetPath('lobby.webp')} alt="Sunlit entrance lobby with a sweeping staircase and tall windows" width="1400" height="679" fetchPriority="high" />
                  <div className="hero-sample">
                    <a href="https://classic-mouldings.com/our-products/architectural-mouldings/wall-panels-2/">
                      <img src={assetPath('mouldings.webp')} alt="" width="680" height="680" />
                      <span>Explore wall panels</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          }
          library={<MaterialIndex />}
          projects={
            <section className="projects" aria-labelledby="projects-title">
              <div className="content project-spread">
                <header className="project-intro">
                  <p className="eyebrow">Project archive</p>
                  <h2 id="projects-title">Selected <br />spaces.</h2>
                  <a className="text-link" href="https://classic-mouldings.com/our-projects/">View project gallery</a>
                </header>
                <a className="project-feature" href="https://classic-mouldings.com/our-projects/swahili-beach-mombasa/">
                  <div className="project-visual">
                    <img src={assetPath('swahili.webp')} width="768" height="631" loading="lazy" alt="Stone columns and arches at Swahili Beach Hotel" />
                  </div>
                  <div className="project-caption">
                    <h3>Swahili Beach Hotel</h3>
                    <p>Hospitality</p>
                  </div>
                </a>
                <ul className="project-index">
                  <li>
                    <a href="https://classic-mouldings.com/our-projects/art-cafe-capital-centre/">
                      <img src={assetPath('artcaffe.webp')} width="768" height="576" loading="lazy" alt="Textured walls in the Artcaffé dining room at Capital Center" />
                      <div><h3>Artcaffé, Capital Center</h3><p>Dining</p></div>
                    </a>
                  </li>
                  <li>
                    <a href="https://classic-mouldings.com/our-projects/sankara/">
                      <img src={assetPath('sankara.webp')} width="599" height="399" loading="lazy" alt="Warm timber detailing in the Sankara Hotel dining room" />
                      <div><h3>Sankara Hotel</h3><p>Hospitality</p></div>
                    </a>
                  </li>
                </ul>
              </div>
            </section>
          }
        />


        <section className="partners" aria-labelledby="partners-title">
          <div className="content partners-inner">
            <h2 className="eyebrow" id="partners-title">Our manufacturing partners</h2>
            <ul className="partner-logos">
              <li><img src={assetPath('orac.webp')} alt="Orac" loading="lazy" /></li>
              <li><img src={assetPath('efesus.webp')} alt="Efesus Stone" loading="lazy" /></li>
              <li><img src={assetPath('velux.webp')} alt="VELUX" loading="lazy" /></li>
              <li><img src={assetPath('fakro.webp')} alt="FAKRO" loading="lazy" /></li>
            </ul>
          </div>
        </section>

        <section className="showroom" id="showrooms" tabIndex={-1} aria-labelledby="showrooms-title">
          <div className="content showroom-inner">
            <header className="showroom-intro">
              <h2 id="showrooms-title">Visit a showroom.</h2>
              <p>Compare colours and textures in person and talk through the details of your project.</p>
            </header>
            <div className="showroom-image">
              <img src={assetPath('showcase.webp')} width="1500" height="1000" loading="lazy" alt="A furnished living room with ceiling beams and a textured feature wall" />
            </div>
            <div className="showroom-directory">
              <ul className="locations">
                <li>
                  <div><h3>Main showroom</h3><p>Mombasa Road</p></div>
                  <a className="text-link" href="https://goo.gl/maps/HdB1PBkr7DimESnG6" aria-label="Directions to the Mombasa Road showroom">Directions</a>
                </li>
                <li>
                  <div><h3>Nanyuki showroom</h3><p>Kenyatta Avenue</p></div>
                  <a className="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=Classic+Mouldings+Kenyatta+Avenue+Nanyuki" aria-label="Find the Nanyuki showroom on Google Maps">Directions</a>
                </li>
              </ul>
              <a className="text-link showroom-tour" href="https://classic-mouldings.com/mombasa-road-360/">Take the Mombasa Road virtual tour</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact" tabIndex={-1}>
        <div className="content footer-content">
          <div className="footer-top">
            <div>
              <p className="eyebrow">Contact Classic Mouldings</p>
              <h2>Tell us about your project.</h2>
            </div>
            <a className="button button-light" href="mailto:sales@classic-mouldings.com">Email sales</a>
          </div>
          <div className="footer-details">
            <div>
              <h3>Sales enquiries</h3>
              <a href="tel:+254721123123">+254 721 123 123</a>
              <a href="tel:+254707123123">+254 707 123 123</a>
              <a href="mailto:sales@classic-mouldings.com">sales@classic-mouldings.com</a>
            </div>
            <div>
              <h3>Opening hours</h3>
              <p>Mon–Fri 8:30 am–5:00 pm</p>
              <p>Sat 9:00 am–12:30 pm</p>
            </div>
            <nav aria-label="More from Classic Mouldings">
              <h3>Explore</h3>
              <a href="https://classic-mouldings.com/about-us/">About us</a>
              <a href="https://classic-mouldings.com/designcoffee/">Design &amp; Coffee</a>
              <a href="https://classic-mouldings.com/careers/">Careers</a>
              <a href="https://classic-mouldings.com/contact-us/">Contact page</a>
            </nav>
          </div>
          <div className="footer-base">
            <span>Classic Mouldings Ltd</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
