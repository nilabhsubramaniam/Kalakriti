import Image from 'next/image';

/** Keep the approved emblem; render the Hindi wordmark as crisp, accessible text. */
export default function HindiBrand({ footer = false }: { footer?: boolean }) {
  return <span className={`kk-hindi-brand${footer ? ' kk-hindi-brand--footer' : ''}`} lang="hi" role="img" aria-label="कलाकृति — शिल्प, संस्कृति, समुदाय">
    <Image className="kk-hindi-brand-emblem" src="/brand/kalakriti-emblem.webp" alt="" width={1254} height={1254} sizes={footer ? "84px" : "(min-width: 1200px) 76px, (min-width: 768px) 64px, (min-width: 641px) 48px, 36px"} priority={!footer} />
    <strong aria-hidden="true">कलाकृति</strong>
    <small aria-hidden="true">शिल्प · संस्कृति · समुदाय</small>
  </span>;
}
