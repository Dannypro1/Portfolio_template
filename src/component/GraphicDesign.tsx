const logoFiles = [
  'binary hub re1.png',
  'icon h.png',
  'icon hi [Recovered].png',
  'icon i.png',
  'sample1.png',
  'tekinova hub.png',
  'tekinova.png',
  'UMUTUN1.png',
  'UMUTUNGO.png',
  'umutungo2.png',
  'UMUTUNGOBOX.png'
];

const posterFiles = [
  'Artboard 2 copy 2.png',
  'Artboard 2 copy 3.png',
  'Artboard 2 copy.png',
  'Artboard 3.png',
  'DIPOLAR.png',
  'intro_kinya8.png',
  'gaspard.jpg',
  'qu1.png',
  'Screenshot_20260403_225213_com.twitter.android.jpg',
  'Screenshot_20260403_225235_com.twitter.android.jpg',
  'Screenshot_20260404_120204_com.instagram.android.jpg',
  'Screenshot_20260404_120223_com.instagram.android.jpg',
  'WOMENSDAY.png'
];

const uiuxFiles = [
  'digital ticket-1.png',
  'digital ticket.png',
  'event.png',
  'Events.png',
  'Handingpage.png',
  'Login.png',
  'networking-1.png',
  'networking.png',
  'next.png',
  'signup.png',
  'web.png',
  'venue-Details-1.png',
  'venue-Details.png',
  'venue.png'
];

const fileUrl = (folder: string, file: string) => `/${folder}/${encodeURIComponent(file)}`;

import { useMemo, useState } from 'react';
import { FiDownload, FiHeart, FiEye } from 'react-icons/fi';

const GraphicDesign = () => {
  const [activePreview, setActivePreview] = useState<{ src: string; alt: string } | null>(null);
  const [likes, setLikes] = useState<Record<string, boolean>>({});

  const galleries = useMemo(
    () => [
      { id: 'logos', title: 'Logos & Branding', files: logoFiles, folder: 'Logos_branding' },
      { id: 'posters', title: 'Posters & Social', files: posterFiles, folder: 'Poster_social' },
      { id: 'uiux', title: 'UI/UX Design', files: uiuxFiles, folder: 'UI_UX' }
    ],
    []
  );

  const toggleLike = (key: string) => {
    setLikes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="graphic-design" className="graphic-portfolio">
      <div className="graphic-portfolio__inner">
        <div className="graphic-portfolio__header">
          <span className="graphic-portfolio__badge">Graphic Design</span>
          <h2>Graphic Design Portfolio</h2>
          <p>
            A focused showcase of branding, posters, and UI/UX work. Hover a category to
            preview the design at its natural proportions.
          </p>
        </div>

        <div className="graphic-portfolio__categories">
          <article className="gd-card" style={{ animationDelay: '0ms' }}>
            <div className="gd-thumb">
              <img src={fileUrl('Logos_branding', 'tekinova.png')} alt="Branding preview" />
            </div>
            <span className="gd-pill">Logos & Branding</span>
            <h3>Identity Systems</h3>
            <p>Logo marks, brand guides, and visual systems designed for clarity and recognition.</p>
            <a className="gd-link" href="#logos">View all designs</a>
          </article>

          <article className="gd-card" style={{ animationDelay: '120ms' }}>
            <div className="gd-thumb">
              <img src={fileUrl('Poster_social', 'WOMENSDAY.png')} alt="Poster preview" />
            </div>
            <span className="gd-pill">Posters & Social</span>
            <h3>Campaign Visuals</h3>
            <p>High-impact posters and social graphics optimized for attention and clarity.</p>
            <a className="gd-link" href="#posters">View all designs</a>
          </article>

          <article className="gd-card" style={{ animationDelay: '240ms' }}>
            <div className="gd-thumb">
              <img src={fileUrl('UI_UX', 'Handingpage.png')} alt="UI/UX preview" />
            </div>
            <span className="gd-pill">UI/UX Design</span>
            <h3>Digital Experiences</h3>
            <p>Interface concepts and product flows built for intuitive, modern experiences.</p>
            <a className="gd-link" href="#uiux">View all designs</a>
          </article>
        </div>

        {galleries.map((gallery) => (
          <div key={gallery.id} id={gallery.id} className="graphic-portfolio__gallery">
            <div className="graphic-portfolio__gallery-header">
              <h3>{gallery.title}</h3>
              <span>{gallery.files.length} designs</span>
            </div>
            <div className={`gd-grid ${gallery.id !== 'posters' ? 'gd-grid--contain' : ''}`}>
              {gallery.files.map((file) => {
                const src = fileUrl(gallery.folder, file);
                const liked = likes[src];
                return (
                  <div key={file} className="gd-item">
                    <button
                      className="gd-preview-btn"
                      type="button"
                      onClick={() => setActivePreview({ src, alt: file })}
                      aria-label={`Preview ${file}`}
                    >
                      <img src={src} alt={file} />
                      <span className="gd-preview-label">
                        <FiEye /> Preview
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {activePreview && (
        <div className="gd-lightbox" role="dialog" aria-modal="true" onClick={() => setActivePreview(null)}>
          <div className="gd-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gd-lightbox__close"
              onClick={() => setActivePreview(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <img src={activePreview.src} alt={activePreview.alt} />
            <div className="gd-lightbox__actions">
              <a className="gd-action" href={activePreview.src} download>
                <FiDownload /> Download
              </a>
              <button
                type="button"
                className={`gd-action ${likes[activePreview.src] ? 'is-liked' : ''}`}
                onClick={() => toggleLike(activePreview.src)}
              >
                <FiHeart /> {likes[activePreview.src] ? 'Liked' : 'Like'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GraphicDesign;
