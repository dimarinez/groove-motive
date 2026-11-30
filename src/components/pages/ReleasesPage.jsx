import { releases } from '../../data/releases.js';
import { releaseLinks } from '../../lib/releaseLinks.js';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import Footer from '../Footer';
import appleMusicIcon from '../../assets/Apple_Music_icon.svg';
import * as analytics from '../../lib/analytics.js';

export default function ReleasesPage() {

  useEffect(() => {
    // Page enter animation with linear easing
    gsap.fromTo('.releases-page .page-content', 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'Power2.out' }
    );

    // Sequential animation for release cards (one after another)
    gsap.fromTo('.releases-page .release-card',
      { opacity: 0, y: 30, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.8, 
        stagger: 0.3, 
        delay: 0.5,
        ease: 'none' 
      }
    );
  }, []);

  return (
    <div className="page releases-page" data-nav-theme="light">
      <div className="page-content">
        <div className="page-container">
          <div className="page-header">
            <span className="page-kicker">02 · The catalog</span>
            <h1 className="page-title">Releases</h1>
            <p className="page-subtitle">Forward-thinking electronic music from Groove Motive Records.</p>
          </div>

          <div className="releases-grid">
            {releases.map((release) => (
              <div 
                key={release.id} 
                className={`release-card ${release.buyUrl ? 'is-actionable' : 'is-preview-only'}`}
                onClick={() => {
                  if (!release.buyUrl) return;
                  analytics.trackPurchaseByTrack(release.title, release.artist, release.buyUrl, 'releases_page');
                  window.open(release.buyUrl, '_blank', 'noopener,noreferrer');
                }}
                style={{ cursor: release.buyUrl ? 'pointer' : 'default' }}
              >
                <div className="release-artwork">
                  <img src={release.cover} alt={`${release.title} by ${release.artist}`} />
                  <div className="release-overlay"></div>
                  <div className="release-hover-ui" aria-hidden="true">
                    <span>{release.buyUrl ? 'Open release' : 'New release'}</span>
                    <span>{release.buyUrl ? '↗' : '●'}</span>
                  </div>
                </div>
                
                <div className="release-info">
                  <div className="release-meta">
                    <span className="release-id">{release.id}</span>
                    <span className="release-date">{release.date}</span>
                  </div>
                  <h3 className="release-title">{release.title}</h3>
                  <p className="release-artist">{release.artist}</p>
                  <p className="release-description">{release.title} by {release.artist} on Groove Motive Records™.</p>
                  <div className="release-store-searches">
                    {releaseLinks(release).filter(link => !link.direct).map(link => (
                      <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>Search on {link.name} ↗</a>
                    ))}
                  </div>
                  
                  <div className="release-links">
                    {!release.buyUrl && release.previewUrl && (
                      <audio controls preload="none" src={release.previewUrl} aria-label={`Preview ${release.title}`} onClick={(e) => e.stopPropagation()} style={{ width: '100%' }} />
                    )}
                    {release.buyUrl && (
                      <a 
                        href={release.buyUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="buy-link"
                        onClick={(e) => {
                          e.stopPropagation();
                          analytics.trackPurchaseByTrack(release.title, release.artist, release.buyUrl, 'releases_page_buy_link');
                        }}
                      >
                        Buy Now
                      </a>
                    )}
                    <div className="streaming-links">
                      {release.appleMusic && (
                        <a
                          href={release.appleMusic}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="streaming-link apple-music"
                          title="Listen on Apple Music"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img src={appleMusicIcon} alt="Apple Music" />
                        </a>
                      )}
                      {release.spotify && (
                        <a
                          href={release.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="streaming-link spotify"
                          title="Listen on Spotify"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
