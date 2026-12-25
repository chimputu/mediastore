import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  Image as ImageIcon,
  LockKeyhole,
  Music2,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Video,
} from 'lucide-react';

const features = [
  {
    icon: Upload,
    number: '01',
    title: 'Bring it all together',
    description:
      'Upload photos, video, audio, and the files in between. One home for everything you want to keep.',
  },
  {
    icon: Search,
    number: '02',
    title: 'Find the moment',
    description:
      'A clean, searchable library makes it easy to get back to the file you need, right when you need it.',
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Keep it yours',
    description:
      'Your library is private to your account, with secure sign-in and cloud-backed file storage.',
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function LibraryPreview() {
  return (
    <div className="library-preview" aria-label="Preview of the MediaStore library">
      <div className="preview-topbar">
        <div className="preview-brand">
          <BrandMark />
          <span>MediaStore</span>
        </div>
        <div className="preview-avatar">K</div>
      </div>

      <div className="preview-content">
        <div className="preview-sidebar">
          <span className="preview-sidebar-label">LIBRARY</span>
          <div className="preview-nav-item preview-nav-active">
            <ImageIcon size={15} />
            <span>All files</span>
            <span className="preview-count">24</span>
          </div>
          <div className="preview-nav-item">
            <ImageIcon size={15} />
            <span>Images</span>
          </div>
          <div className="preview-nav-item">
            <Video size={15} />
            <span>Videos</span>
          </div>
          <div className="preview-nav-item">
            <Music2 size={15} />
            <span>Audio</span>
          </div>
          <div className="preview-storage">
            <div className="preview-storage-icon">
              <Cloud size={15} />
            </div>
            <span>Storage used</span>
            <strong>2.4 GB <small>of 10 GB</small></strong>
            <span className="preview-storage-track"><i /></span>
          </div>
        </div>

        <div className="preview-library">
          <div className="preview-library-heading">
            <div>
              <span className="preview-eyebrow">YOUR COLLECTION</span>
              <h3>All files <span>24</span></h3>
            </div>
            <button type="button" className="preview-upload">
              <Upload size={13} /> Upload
            </button>
          </div>

          <div className="preview-search"><Search size={13} /> Search your files</div>
          <div className="preview-tabs">
            <span className="preview-tab-active">Everything</span>
            <span>Images</span>
            <span>Videos</span>
          </div>

          <div className="preview-gallery">
            <div className="preview-photo photo-coast">
              <span className="photo-sun" />
              <span className="photo-horizon" />
              <span className="photo-shore" />
              <span className="photo-label">coastline.jpg</span>
            </div>
            <div className="preview-photo photo-desert">
              <span className="desert-sun" />
              <span className="desert-dune dune-back" />
              <span className="desert-dune dune-front" />
              <span className="photo-label">sunday drive.mp4 <Play size={10} fill="currentColor" /></span>
            </div>
            <div className="preview-photo photo-architecture">
              <span className="arch-sky" />
              <span className="arch-building" />
              <span className="arch-shadow" />
              <span className="photo-label">soft light.png</span>
            </div>
            <div className="preview-photo photo-green">
              <span className="green-stem stem-one" />
              <span className="green-stem stem-two" />
              <span className="green-leaf leaf-one" />
              <span className="green-leaf leaf-two" />
              <span className="photo-label">field notes.wav</span>
            </div>
          </div>
          <div className="preview-footer">
            <span><span className="status-dot" /> Your files, right where you left them</span>
            <span>Recently added <ArrowUpRight size={12} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="landing-page">
      <header className="landing-header">
        <Link className="landing-brand" href="/" aria-label="MediaStore home">
          <BrandMark />
          <span>media<span>store</span></span>
        </Link>
        <nav className="landing-nav" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#about">Our approach</a>
        </nav>
        <div className="landing-header-actions">
          <Link className="landing-sign-in" href="/sign-in">Sign in</Link>
          <Link className="landing-header-cta" href="/sign-up">
            Get started <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <section className="landing-hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span /> A calmer home for your media</div>
          <h1>Your files.<br /><span>Finally in</span><br /><em>their place.</em></h1>
          <p className="hero-description">
            Photos, videos, audio, and everything in between — gathered into one thoughtful,
            personal library. Easy to find. Yours to keep.
          </p>
          <div className="hero-actions">
            <Link className="hero-primary-cta" href="/sign-up">
              Make it yours <ArrowRight size={17} />
            </Link>
            <a className="hero-secondary-cta" href="#features">Take a look <span>↓</span></a>
          </div>
          <div className="hero-trust">
            <div className="trust-avatars" aria-hidden="true">
              <span>J</span><span>M</span><span>A</span>
            </div>
            <span><strong>A little more room to breathe.</strong><br />Your personal media library starts here.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-caption"><Sparkles size={13} /> A place for what matters</div>
          <LibraryPreview />
          <div className="floating-note note-private">
            <span className="floating-note-icon"><LockKeyhole size={15} /></span>
            <span><strong>Just yours</strong><small>Private by design</small></span>
            <Check size={14} className="note-check" />
          </div>
          <div className="floating-note note-cloud">
            <span className="cloud-icon"><Cloud size={18} /></span>
            <span><strong>All together</strong><small>One lovely library</small></span>
          </div>
          <div className="visual-index">01 <span>/</span> YOUR LIBRARY</div>
        </div>
      </section>

      <div className="landing-marquee" aria-label="One library for all your media">
        <div className="marquee-track">
          <span>PHOTOGRAPHS</span><i /><span>HOME VIDEOS</span><i /><span>VOICE NOTES</span><i />
          <span>THE LITTLE THINGS</span><i /><span>PHOTOGRAPHS</span><i /><span>HOME VIDEOS</span><i />
          <span>VOICE NOTES</span><i /><span>THE LITTLE THINGS</span><i />
        </div>
      </div>

      <section className="landing-features" id="features">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">LESS SCATTERED. MORE YOU.</span>
            <h2>A little order<br />goes a long way.</h2>
          </div>
          <p>
            MediaStore is made for the files that make up your life — without the clutter,
            without the hunt, and without losing sight of what matters.
          </p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, number, title, description }) => (
            <article className="feature-card" key={number}>
              <div className="feature-card-top">
                <span className="feature-icon"><Icon size={19} strokeWidth={1.7} /></span>
                <span className="feature-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="feature-rule" />
            </article>
          ))}
        </div>
      </section>

      <section className="landing-about" id="about">
        <div className="about-stamp"><BrandMark /><span>MADE FOR<br />YOUR MOMENTS</span></div>
        <div className="about-copy">
          <span className="section-eyebrow">A HOME, NOT JUST A HARD DRIVE</span>
          <h2>Because some files<br />are more than files.</h2>
          <p>
            The photo you meant to print. The video you always show. The voice note you
            can&apos;t bring yourself to delete. MediaStore gives every one of them a place.
          </p>
          <Link href="/sign-up" className="about-link">Start your library <ArrowUpRight size={15} /></Link>
        </div>
        <div className="about-quote">
          <span>“</span>
          <p>Everything worth keeping,<br />kept beautifully.</p>
          <i />
          <small>THE MEDIASTORE WAY</small>
        </div>
      </section>

      <section className="landing-cta">
        <div className="cta-decoration cta-decoration-one" />
        <div className="cta-decoration cta-decoration-two" />
        <span className="section-eyebrow">READY WHEN YOU ARE</span>
        <h2>Make room for<br /><em>what matters.</em></h2>
        <p>Your personal library is just around the corner.</p>
        <Link href="/sign-up" className="cta-button">Create your library <ArrowRight size={17} /></Link>
      </section>

      <footer className="landing-footer">
        <Link className="landing-brand" href="/" aria-label="MediaStore home">
          <BrandMark />
          <span>media<span>store</span></span>
        </Link>
        <span className="footer-note">A thoughtful place for all your media.</span>
        <div className="footer-links">
          <Link href="/sign-in">Sign in</Link>
          <Link href="/sign-up">Create account</Link>
        </div>
        <span className="footer-copyright">© MediaStore. All rights reserved.</span>
      </footer>
    </main>
  );
}
