import { assetPath } from './asset-path';
const collections = [
  {
    title: 'Architectural mouldings',
    description: 'Cornices, wall panels and skirtings',
    image: 'hero',
    alt: 'A living room framed by decorative ceiling mouldings',
    width: 1500,
    height: 1000,
    path: 'our-products/architectural-mouldings/',
  },
  {
    title: 'Decorative paints',
    description: 'Mineral and textured wall finishes',
    image: 'paints',
    alt: 'Layered mineral textures across a painted wall',
    width: 768,
    height: 512,
    path: 'our-products/decorative-paints/',
  },
  {
    title: 'Natural stone',
    description: 'Marble and travertine',
    image: 'stone',
    alt: 'Close detail of the grain and variation in stone tiles',
    width: 768,
    height: 512,
    path: 'our-products/natural-stones/',
  },
];

const otherRanges = [
  ['Interior & exterior paints', 'caparol/'],
  ['Roof windows', 'our-products/roof-windows/'],
  ['Light tunnels', 'our-products/light-tunnels/'],
  ['Loft ladders', 'our-products/loft-ladders/'],
];

export default function MaterialIndex() {
  return (
    <section className="collection" id="collection" tabIndex={-1} aria-labelledby="collection-title">
      <div className="content collection-inner">
        <header className="collection-heading">
          <p className="eyebrow">Product collections</p>
          <h2 id="collection-title">The material <em>library.</em></h2>
          <a className="text-link" href="https://classic-mouldings.com/our-products/">All products</a>
        </header>

        <ul className="material-gallery">
          {collections.map((material) => (
            <li key={material.path} className="material-card">
              <a href={'https://classic-mouldings.com/' + material.path}>
                <div className="material-media">
                  <img
                    src={assetPath(material.image + '.webp')}
                    alt={material.alt}
                    width={material.width}
                    height={material.height}
                    loading="lazy"
                  />
                </div>
                <div className="material-caption">
                  <h3>{material.title}</h3>
                  <p>{material.description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <nav className="product-index" aria-label="More product collections">
          <span className="eyebrow">More collections</span>
          {otherRanges.map(([title, path]) => (
            <a key={path} href={'https://classic-mouldings.com/' + path}>{title}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}
