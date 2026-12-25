'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  Files,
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
    icon: Files,
    number: '01',
    title: 'One home for every format',
    description:
      'Keep photos, videos, audio, and other files together instead of scattered across folders and devices.',
  },
  {
    icon: Search,
    number: '02',
    title: 'Find things without the hunt',
    description:
      'Search by file name, then filter by images, video, or audio. Switch between grid and list views.',
  },
  {
    icon: Cloud,
    number: '03',
    title: 'Know what you have',
    description:
      'See your storage use at a glance. Your library includes up to 500 MB, with the limit visible as you upload.',
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: 'A personal space',
    description:
      'Sign in to a library associated with your account, preview your media, and remove files when you choose.',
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
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [5, -5]), {
    stiffness: 150,
    damping: 24,
    mass: 0.7,
  });
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-6, 6]), {
    stiffness: 150,
    damping: 24,
    mass: 0.7,
  });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      className="library-preview"
      aria-label="Preview of the MediaStore library"
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 1100,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="preview-topbar">
        <div className="preview-brand">
          <BrandMark />
          <span>MediaStore</span>
        </div>
        <div className="preview-avatar">K</div>
      </div>

      <div className="preview-content">
        <div className="preview-sidebar">
          <span className="preview-sidebar-label">SAMPLE LIBRARY</span>
          <div className="preview-nav-item preview-nav-active">
            <ImageIcon size={15} />
            <span>All files</span>
            <span className="preview-count">04</span>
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
            <span>Example usage</span>
            <strong>120 MB <small>of 500 MB</small></strong>
            <span className="preview-storage-track"><i /></span>
          </div>
        </div>

        <div className="preview-library">
          <div className="preview-library-heading">
            <div>
              <span className="preview-eyebrow">A SAMPLE COLLECTION</span>
              <h3>All files <span>04</span></h3>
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
            <motion.div className="preview-photo photo-coast" whileHover={reduceMotion ? undefined : { scale: 1.035, z: 8 }} transition={{ type: 'spring', stiffness: 280, damping: 20 }}>
              <span className="photo-sun" />
              <span className="photo-horizon" />
              <span className="photo-shore" />
              <span className="photo-label">coastline.jpg</span>
            </motion.div>
            <motion.div className="preview-photo photo-desert" whileHover={reduceMotion ? undefined : { scale: 1.035, z: 8 }} transition={{ type: 'spring', stiffness: 280, damping: 20 }}>
              <span className="desert-sun" />
              <span className="desert-dune dune-back" />
              <span className="desert-dune dune-front" />
              <span className="photo-label">sunday drive.mp4 <Play size={10} fill="currentColor" /></span>
            </motion.div>
            <motion.div className="preview-photo photo-architecture" whileHover={reduceMotion ? undefined : { scale: 1.035, z: 8 }} transition={{ type: 'spring', stiffness: 280, damping: 20 }}>
              <span className="arch-sky" />
              <span className="arch-building" />
              <span className="arch-shadow" />
              <span className="photo-label">soft light.png</span>
            </motion.div>
            <motion.div className="preview-photo photo-green" whileHover={reduceMotion ? undefined : { scale: 1.035, z: 8 }} transition={{ type: 'spring', stiffness: 280, damping: 20 }}>
              <span className="green-stem stem-one" />
              <span className="green-stem stem-two" />
              <span className="green-leaf leaf-one" />
              <span className="green-leaf leaf-two" />
              <span className="photo-label">field notes.wav</span>
            </motion.div>
          </div>
          <div className="preview-footer">
            <span><span className="status-dot" /> Your files, right where you left them</span>
            <span>Recently added <ArrowUpRight size={12} /></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="landing-page">
      <motion.header
        className="landing-header"
        initial={reduceMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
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
      </motion.header>

      <section className="landing-hero">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
        >
          <div className="hero-kicker"><span /> A calmer home for your media</div>
          <h1>Your files.<br /><span>Finally in</span><br /><em>their place.</em></h1>
          <p className="hero-description">
            Bring photos, videos, audio, and other files into one personal library.
            Find them by name, browse by type, and see your storage at a glance.
          </p>
          <div className="hero-actions">
            <Link className="hero-primary-cta" href="/sign-up">
              Make it yours <ArrowRight size={17} />
            </Link>
            <a className="hero-secondary-cta" href="#features">Take a look <span>↓</span></a>
          </div>
          <div className="hero-trust">
            <span className="hero-check"><Check size={12} /></span>
            <span><strong>Simple to start. Easy to keep organized.</strong><br />A personal library for the files you care about.</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-caption"><Sparkles size={13} /> A place for what matters</div>
          <LibraryPreview />
          <motion.div
            className="floating-note note-private"
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="floating-note-icon"><LockKeyhole size={15} /></span>
            <span><strong>Just yours</strong><small>Private by design</small></span>
            <Check size={14} className="note-check" />
          </motion.div>
          <motion.div
            className="floating-note note-cloud"
            animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <span className="cloud-icon"><Cloud size={18} /></span>
            <span><strong>All together</strong><small>One lovely library</small></span>
          </motion.div>
          <div className="visual-index">01 <span>/</span> YOUR LIBRARY</div>
        </motion.div>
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
            <span className="section-eyebrow">WHY MEDIASTORE</span>
            <h2>Everything you need.<br />Nothing in the way.</h2>
          </div>
          <p>
            A straightforward alternative to scattered folders: bring your media together,
            find it quickly, and stay in control of your personal library.
          </p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, number, title, description }, index) => (
            <motion.article
              className="feature-card"
              key={number}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -5, rotateX: -1.5, rotateY: 1.5 }}
              style={{ transformPerspective: 700, transformStyle: 'preserve-3d' }}
            >
              <div className="feature-card-top">
                <span className="feature-icon"><Icon size={19} strokeWidth={1.7} /></span>
                <span className="feature-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="feature-rule" />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="landing-about" id="about">
        <div className="about-stamp"><BrandMark /><span>LESS SEARCHING<br />MORE KEEPING</span></div>
        <div className="about-copy">
          <span className="section-eyebrow">MADE FOR REAL-LIFE FILES</span>
          <h2>Your media,<br />without the mess.</h2>
          <p>
            From family photos to project clips and audio notes, keep your everyday media
            in one place that feels simple to use.
          </p>
          <Link href="/sign-up" className="about-link">Start your library <ArrowUpRight size={15} /></Link>
        </div>
        <div className="about-benefits">
          <div className="about-benefit"><span><Check size={14} /></span><p><strong>Browse your way</strong><small>Grid or list view, with filters for media type.</small></p></div>
          <div className="about-benefit"><span><Check size={14} /></span><p><strong>Preview before you open</strong><small>See images and play supported media in your library.</small></p></div>
          <div className="about-benefit"><span><Check size={14} /></span><p><strong>Stay in control</strong><small>Track your 500 MB storage allowance and manage files.</small></p></div>
        </div>
      </section>

      <section className="landing-cta">
        <div className="cta-decoration cta-decoration-one" />
        <div className="cta-decoration cta-decoration-two" />
        <span className="section-eyebrow">READY WHEN YOU ARE</span>
        <h2>Make room for<br /><em>what matters.</em></h2>
        <p>Start with one upload. Build a library that feels like yours.</p>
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
