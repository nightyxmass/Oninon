import { useEffect, useState, type ReactElement } from 'react';
import { Logo } from './Logo';
import { playCloseSound, playStartupSound } from '../lib/startupSound';

// Simple home page for the website. The full app still opens at /#explore.
const GITHUB_LINK = 'https://github.com/nightyxmass/Oninon';
const TIKTOK_LINK = 'https://www.tiktok.com/@oninon_app?_r=1&_t=ZG-9CXQRb7KJaj';
const DISCORD_LINK = 'https://discord.gg/ZPVNMmGH4P';
const DOWNLOAD_LINK = 'https://github.com/nightyxmass/Oninon/releases/latest';

type DockItem = {
  key: string;
  label: string;
  href: string;
  icon: ReactElement;
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16.6 5.82c-.8-.5-1.3-1.4-1.4-2.4h-3.1v12.5c0 1.3-1.1 2.4-2.4 2.4s-2.4-1.1-2.4-2.4 1.1-2.4 2.4-2.4c.3 0 .5 0 .8.1V9.5c-.3 0-.5-.1-.8-.1-3 0-5.5 2.5-5.5 5.5S7 20.4 10 20.4s5.5-2.5 5.5-5.5V9.4c1.2.9 2.7 1.4 4.3 1.4V7.7c-1.2 0-2.3-.6-3.2-1.9z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19.5 5.4A17 17 0 0 0 15.3 4l-.5 1.1a15.7 15.7 0 0 0-5.6 0L8.7 4a17 17 0 0 0-4.2 1.4C1.9 9.4 1.2 13.3 1.5 17.1a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.1 12.1 0 0 0 10.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3-11.7zM8.7 14.8c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9.9 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9.9 1.9 2.1-.8 2.1-1.9 2.1z" />
    </svg>
  );
}

const DOCK_ITEMS: DockItem[] = [
  { key: 'download', label: 'Download', href: DOWNLOAD_LINK, icon: <Logo size={44} /> },
  { key: 'github', label: 'GitHub', href: GITHUB_LINK, icon: <GitHubIcon /> },
  { key: 'tiktok', label: 'TikTok', href: TIKTOK_LINK, icon: <TikTokIcon /> },
  { key: 'discord', label: 'Discord', href: DISCORD_LINK, icon: <DiscordIcon /> },
];

export function WebLanding() {
  const [bouncing, setBouncing] = useState<string | null>(null);

  useEffect(() => {
    // Play the Windows Vista start-up sound when the website opens.
    // If the browser blocks sound at first, it plays on the first click or key press.
    playStartupSound(true);

    // Play the shutdown sound when the page closes.
    // Browsers may cut this sound short when a page closes.
    window.addEventListener('pagehide', playCloseSound);
    return () => window.removeEventListener('pagehide', playCloseSound);
  }, []);

  // Bounce the icon when clicked, like a Mac dock. The link opens in a new tab.
  const handleClick = (key: string) => () => setBouncing(key);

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
      </div>
      <nav className="web-dock" aria-label="Links">
        {DOCK_ITEMS.map((item, index) => (
          <a
            key={item.key}
            className={`web-dock-item${bouncing === item.key ? ' is-bouncing' : ''}`}
            style={{ animationDelay: `${0.35 + index * 0.08}s` }}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            onClick={handleClick(item.key)}
            onAnimationEnd={() => setBouncing(null)}
          >
            <span className="web-dock-tip">{item.label}</span>
            <span className="web-dock-icon">{item.icon}</span>
          </a>
        ))}
      </nav>
    </main>
  );
}
