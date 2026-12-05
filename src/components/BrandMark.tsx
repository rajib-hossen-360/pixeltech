export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`bm-brand ${dark ? 'bm-brand-dark' : ''}`}>
      <span className="bm-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.5 6.5H18.2C22 6.5 24.4 8.75 24.4 12.1C24.4 15.45 22 17.7 18.2 17.7H12.8V24C12.8 24.83 12.13 25.5 11.3 25.5H9.5C8.67 25.5 8 24.83 8 24V8C8 7.17 8.67 6.5 9.5 6.5ZM12.8 10.6V13.6H17.7C19.1 13.6 19.9 13 19.9 12.1C19.9 11.2 19.1 10.6 17.7 10.6H12.8Z"
            fill="currentColor"
          />
          <rect x="15.2" y="20.6" width="3.8" height="3.8" rx="1.1" fill="#eafd96" opacity="0.7" />
          <rect x="20.3" y="20.6" width="4.1" height="4.1" rx="1.2" fill="#ffffff" />
        </svg>
      </span>
      <span className="bm-wordmark">
        Pixel<span className="bm-wordmark-accent">tech</span>
      </span>
    </span>
  );
}
