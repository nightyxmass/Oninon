import { useEffect } from 'react';
import { Logo } from './Logo';
import { playStartupSound } from '../lib/startupSound';

// Simple home page for the website. The full app still opens at /#explore.
const GITHUB_LINK = 'https://github.com/nightyxmass/Oninon';
const TIKTOK_LINK = 'https://www.tiktok.com/@oninon_app?_r=1&_t=ZG-9CXQRb7KJaj';
const DISCORD_LINK = 'https://discord.gg/ZPVNMmGH4P';
const DOWNLOAD_LINK = 'https://github.com/nightyxmass/Oninon/releases/latest';

export function WebLanding() {
  // Play the Windows Vista start-up sound when the website opens.
  // If the browser blocks sound at first, it plays on the first click or key press.
  useEffect(() => {
    playStartupSound(true);
  }, []);

  return (
    <main className="web-landing">
      <div className="web-landing-bg" aria-hidden="true">
        <span className="web-landing-blob web-landing-blob-1" />
        <span className="web-landing-blob web-landing-blob-2" />
        <span className="web-landing-blob web-landing-blob-3" />
        <span className="web-landing-blob web-landing-blob-4" />
      </div>
      <div className="web-landing-card">
        <Logo size={68} />
        <h1>oninon</h1>
        <p>Animated wallpaper maker and live desktop studio.</p>
        <nav className="web-landing-links" aria-label="Links">
          <a className="web-landing-button" href={DOWNLOAD_LINK} target="_blank" rel="noreferrer">
            Download
          </a>
          <a href={GITHUB_LINK} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={TIKTOK_LINK} target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a href={DISCORD_LINK} target="_blank" rel="noreferrer">
            Discord
          </a>
        </nav>
      </div>
    </main>
  );
}
