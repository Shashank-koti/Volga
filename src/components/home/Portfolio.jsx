import AnimatedSection from '../common/AnimatedSection';
import { pageWidth, sectionSpacing, sectionBar, outlineButton } from '../../styles/volga';
import { portfolioProjects } from '../../data/projects';

const reference = '/images/volga-portfolio-reference.jpeg';

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-white [border-bottom:1px_solid_var(--brand-line)] [&_.section-bar_p]:mt-2"
      aria-labelledby="portfolio-title"
    >
      <div className={`${pageWidth} ${sectionSpacing}`}>
        <div className={sectionBar}>
          <div>
            <h2 id="portfolio-title">Our Portfolio</h2>
            <p>Selected solar projects and clients across India.</p>
          </div>
          <a href="#/projects" className={outlineButton}>Explore Our Projects</a>
        </div>
        <AnimatedSection
          as="ul"
          stagger={70}
          margin="0px"
          amount={0.12}
          className="grid grid-cols-3 gap-[15px] portfolio-tablet:grid-cols-2 portfolio-phone:grid-cols-1"
        >
          {portfolioProjects.map(({ name, logo }) => {
            const [x, y, width, height] = logo;
            const scale = Math.min(160 / width, 64 / height, 1.35);
            return (
              <li
                key={name}
                className="flex min-h-[120px] items-center justify-center [padding:clamp(20px,2.5vw,32px)] [border:1px_solid_var(--brand-line)] [border-top:2px_solid_#d8a7a8] rounded-lg bg-white shadow-[0_4px_16px_#21141408]"
              >
                <svg
                  className="block overflow-hidden"
                  viewBox={`${x} ${y} ${width} ${height}`}
                  width={Math.round(width * scale)}
                  height={Math.round(height * scale)}
                  role="img"
                  aria-label={name}
                >
                  <image href={reference} width="870" height="495" />
                </svg>
              </li>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
