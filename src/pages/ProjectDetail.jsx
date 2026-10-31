import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import projects from '../data/projectsData';
import imageSizes from '../data/imageSizes.json';

const sectionFade = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function useInView(ref) {
  const observer = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    observer.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.dataset.visible = 'true';
          entry.target.dispatchEvent(new Event('in-view'));
          observer.current?.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    observer.current.observe(ref.current);
    return () => observer.current?.disconnect();
  }, [ref]);
}

function FadeInSection({ children, className = '' }) {
  const ref = useRef(null);
  useInView(ref);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      variants={sectionFade}
    >
      {children}
    </motion.div>
  );
}

/* ─── Figure sizing ─── */

// Each image is sized so that it and its caption fit on one screen: the height
// budget is the small viewport height minus the fixed header (80px), breathing
// room and a caption. `size` sets the hierarchy — key images get the full
// budget, supporting diagrams less. Ratios come from imageSizes.json, which
// scripts/image-sizes.js regenerates before `npm start` and `npm run build`.
const HEIGHT = {
  full: 'calc(100svh - 12rem)',
  medium: 'min(calc(100svh - 12rem), 36rem)',
  small: 'min(calc(100svh - 14rem), 26rem)',
};
const WIDTH = { full: '100%', medium: '64rem', small: '44rem' };
const ROW_HEIGHT = {
  full: 'calc(100svh - 13rem)',
  medium: 'min(calc(100svh - 13rem), 30rem)',
  small: 'min(calc(100svh - 14rem), 22rem)',
};
const ROW_WIDTH = { full: '100%', medium: '72rem', small: '56rem' };

function ratioOf(src) {
  const size = imageSizes[src];
  return size ? size[0] / size[1] : 1.5;
}

const sizeKey = (size, fallback = 'full') => (HEIGHT[size] ? size : fallback);

function Img({ src, alt, className }) {
  const size = imageSizes[src];
  return (
    <img
      src={src}
      alt={alt}
      width={size?.[0]}
      height={size?.[1]}
      loading="lazy"
      className={`block h-auto ${className}`}
    />
  );
}

function Caption({ children, className = '' }) {
  return (
    <figcaption className={`font-inter text-[13px] leading-5 text-ink-70 ${className}`}>
      {children}
    </figcaption>
  );
}

/* ─── Section renderers ─── */

// The caption sits beside the image when there is room, otherwise below it.
function ImageSection({ src, alt, size, caption }) {
  const s = sizeKey(size);
  const width = `min(100%, ${WIDTH[s]}, calc(${HEIGHT[s]} * ${ratioOf(src)}))`;
  return (
    <FadeInSection className="w-full">
      <figure className="flex flex-wrap items-end gap-x-8 gap-y-3">
        <div className="flex-none" style={{ width }}>
          <Img src={src} alt={alt} className="w-full" />
        </div>
        {caption && <Caption className="min-w-0 max-w-xl flex-[1_1_15rem]">{caption}</Caption>}
      </figure>
    </FadeInSection>
  );
}

// Two to four images on one baseline: each grows in proportion to its aspect
// ratio so all share one height, and the row narrows so that height stays
// within the size budget. Below `md` the images stack.
function JustifiedRow({ images, size, gap, labels = false }) {
  const height = ROW_HEIGHT[size];
  const ratios = images.map((img) => ratioOf(img.src));
  const total = ratios.reduce((sum, r) => sum + r, 0);
  const gaps = `${(images.length - 1) * gap}rem`;
  return (
    <div
      className={`grid gap-y-6 md:flex md:max-w-[var(--row-max)] md:items-start ${
        images.length === 4 ? 'grid-cols-2' : 'grid-cols-1'
      }`}
      style={{
        '--row-max': `min(${ROW_WIDTH[size]}, calc(${height} * ${total} + ${gaps}))`,
        columnGap: `${gap}rem`,
      }}
    >
      {images.map((img, i) => (
        <figure key={img.src} className="min-w-0 md:[flex:var(--grow)_1_0%]" style={{ '--grow': ratios[i] }}>
          <Img
            src={img.src}
            alt={img.alt}
            className="max-h-[calc(100svh-12rem)] w-auto max-w-full md:max-h-none md:w-full"
          />
          {img.caption &&
            (labels ? (
              <figcaption className="mt-2 font-inter text-[11px] font-medium uppercase tracking-wider text-ink-70">
                {img.caption}
              </figcaption>
            ) : (
              <Caption className="mt-3">{img.caption}</Caption>
            ))}
        </figure>
      ))}
    </div>
  );
}

function ImagePairSection({ left, right, size }) {
  return (
    <FadeInSection className="w-full">
      <JustifiedRow images={[left, right]} size={sizeKey(size)} gap={1.5} />
    </FadeInSection>
  );
}

function TextSection({ heading, body }) {
  return (
    <FadeInSection className="grid w-full grid-cols-1 gap-4 md:grid-cols-[160px_minmax(0,1fr)] md:gap-8">
      {heading ? (
        <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40 md:pt-1">
          {heading}
        </p>
      ) : (
        <div />
      )}
      <div className="max-w-[640px]">
        {body.split('\n\n').map((para, i) => (
          <p
            key={i}
            className="font-inter text-[15px] leading-7 text-ink-70 [&:not(:first-child)]:mt-4"
          >
            {para}
          </p>
        ))}
      </div>
    </FadeInSection>
  );
}

// Image and text side by side on one screen: the image column is as wide as
// the height budget allows (at most 58%, or 50% for panoramic images so the
// text keeps a readable measure), the text takes the rest.
function ImageTextSideSection({ type, image, heading, body, size }) {
  const isImageLeft = type === 'image-left-text-right';
  const ratio = ratioOf(image.src);
  const media = `min(${ratio >= 2 ? 50 : 58}%, calc(${HEIGHT[sizeKey(size)]} * ${ratio}))`;
  const columns = isImageLeft ? `${media} minmax(0, 1fr)` : `minmax(0, 1fr) ${media}`;

  const imageMarkup = (
    <figure className="w-full">
      <Img
        src={image.src}
        alt={image.alt}
        className="max-h-[calc(100svh-12rem)] w-auto max-w-full md:max-h-none md:w-full"
      />
      {image.caption && <Caption className="mt-3">{image.caption}</Caption>}
    </figure>
  );

  const textMarkup = (
    <div className="flex flex-col gap-4">
      {heading && (
        <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
          {heading}
        </p>
      )}
      <div className="max-w-[500px]">
        {body.split('\n\n').map((para, i) => (
          <p
            key={i}
            className="font-inter text-[15px] leading-7 text-ink-70 [&:not(:first-child)]:mt-4"
          >
            {para}
          </p>
        ))}
      </div>
    </div>
  );

  return (
    <FadeInSection className="w-full">
      <div
        className="grid grid-cols-1 items-center gap-8 md:gap-10 md:[grid-template-columns:var(--columns)] lg:gap-16"
        style={{ '--columns': columns }}
      >
        {isImageLeft ? (
          <>
            {imageMarkup}
            {textMarkup}
          </>
        ) : (
          <>
            {/* Mobile ordering: text top, image bottom */}
            {textMarkup}
            {imageMarkup}
          </>
        )}
      </div>
    </FadeInSection>
  );
}

function ImageRowSection({ images, aspect, size }) {
  // Up to four drawings keep their proportions on one baseline.
  if (aspect === 'original' && images.length <= 4) {
    return (
      <FadeInSection className="w-full">
        <JustifiedRow images={images} size={sizeKey(size, 'small')} gap={1} labels />
      </FadeInSection>
    );
  }

  // Longer sets become an index of square crops.
  return (
    <FadeInSection className="w-full">
      <div className="grid max-w-[64rem] grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
        {images.map((img) => (
          <figure key={img.src} className="w-full text-center">
            <div className="aspect-square w-full overflow-hidden bg-subtle">
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover" loading="lazy" />
            </div>
            {img.caption && (
              <figcaption className="mt-2 font-inter text-[11px] font-medium uppercase tracking-wider text-ink-70">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </FadeInSection>
  );
}

function QuoteSection({ body, attribution }) {
  return (
    <FadeInSection className="w-full border-l-2 border-ink py-2 pl-6 md:pl-10">
      <blockquote className="max-w-[640px] font-inter text-[18px] font-medium leading-8 tracking-tight text-ink md:text-[22px] md:leading-9">
        "{body}"
      </blockquote>
      {attribution && (
        <p className="mt-4 font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
          {attribution}
        </p>
      )}
    </FadeInSection>
  );
}

const MEDIA = new Set(['image', 'image-pair', 'image-row']);

// An intro text sits close to the media it introduces; other sections get room.
function sectionSpacing(prev, section) {
  if (!prev) return '';
  return prev.type === 'text' && MEDIA.has(section.type) ? 'mt-8 md:mt-10' : 'mt-20 md:mt-28';
}

function renderSection(section) {
  switch (section.type) {
    case 'image':
      return (
        <ImageSection
          src={section.src}
          alt={section.alt}
          size={section.size}
          caption={section.caption}
        />
      );
    case 'image-pair':
      return (
        <ImagePairSection
          left={section.left}
          right={section.right}
          size={section.size}
        />
      );
    case 'image-row':
      return (
        <ImageRowSection
          images={section.images}
          aspect={section.aspect}
          size={section.size}
        />
      );
    case 'text':
      return (
        <TextSection
          heading={section.heading}
          body={section.body}
        />
      );
    case 'image-left-text-right':
    case 'text-left-image-right':
      return (
        <ImageTextSideSection
          type={section.type}
          image={section.image}
          heading={section.heading}
          body={section.body}
          size={section.size}
        />
      );
    case 'quote':
      return (
        <QuoteSection
          body={section.body}
          attribution={section.attribution}
        />
      );
    default:
      return null;
  }
}

/* ─── Main Page ─── */

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
        <div className="text-center">
          <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
            Project not found
          </p>
          <Link
            to="/projects"
            className="mt-4 inline-block border border-ink px-6 py-3 font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  const isResearch = project.category === 'Research';
  const filteredList = projects.filter((p) =>
    isResearch ? p.category === 'Research' : p.category !== 'Research'
  );
  const currentIndex = filteredList.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? filteredList[currentIndex - 1] : null;
  const nextProject =
    currentIndex < filteredList.length - 1 ? filteredList[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-paper pb-24 pt-28 text-ink md:pt-32">
      {/* ── Header ── */}
      <section className="mx-auto w-full max-w-site px-6 md:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => navigate(isResearch ? '/research' : '/projects')}
          className="mb-8 inline-flex items-center gap-2 font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40 transition-colors hover:text-ink"
        >
          <span>&larr;</span>
          <span>{isResearch ? 'Back to Research' : 'All Projects'}</span>
        </button>

        <div className="grid grid-cols-1 gap-6 border-b border-line pb-8 md:grid-cols-[160px_minmax(0,1fr)] md:gap-8">
          <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-accent md:pt-2">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(filteredList.length).padStart(2, '0')}
          </p>
          <div>
            <h1 className="font-inter text-4xl font-medium tracking-tight text-ink md:text-6xl">
              {project.title}
            </h1>
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
              <div>
                <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                  Year
                </p>
                <p className="mt-1 font-inter text-sm text-ink">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                  Program
                </p>
                <p className="mt-1 font-inter text-sm text-ink">
                  {project.program}
                </p>
              </div>
              <div>
                <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                  Location
                </p>
                <p className="mt-1 font-inter text-sm text-ink">
                  {project.location}
                </p>
              </div>
              {project.team && (
                <div>
                  <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                    Team
                  </p>
                  <p className="mt-1 font-inter text-sm text-ink">
                    {project.team}
                  </p>
                </div>
              )}
              {project.role && (
                <div>
                  <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                    Role
                  </p>
                  <p className="mt-1 font-inter text-sm text-ink">
                    {project.role}
                  </p>
                </div>
              )}
              {project.recognition?.length > 0 && (
                <div>
                  <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                    Recognition
                  </p>
                  <ul className="mt-1 space-y-1">
                    {project.recognition.map((item) => (
                      <li key={item} className="font-inter text-sm text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Sections ── */}
      <section className="mx-auto mt-12 flex w-full max-w-site flex-col px-6 md:mt-16 md:px-10 lg:px-16">
        {project.sections.map((section, i) => (
          <div key={i} className={sectionSpacing(project.sections[i - 1], section)}>
            {renderSection(section)}
          </div>
        ))}
      </section>

      {/* ── Prev / Next Navigation ── */}
      <nav className="mx-auto mt-24 w-full max-w-site border-t border-line px-6 pt-8 md:px-10 lg:px-16">
        <div className="flex items-start justify-between">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group text-left"
            >
              <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                &larr; Previous
              </p>
              <p className="mt-2 font-inter text-sm font-medium text-ink transition-colors group-hover:text-accent">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
          {nextProject ? (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group text-right"
            >
              <p className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                Next &rarr;
              </p>
              <p className="mt-2 font-inter text-sm font-medium text-ink transition-colors group-hover:text-accent">
                {nextProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </main>
  );
}
