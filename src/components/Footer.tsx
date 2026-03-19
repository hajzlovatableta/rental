export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between px-6 md:px-10 lg:px-14 py-4"
      style={{ backgroundColor: '#EDEAE4' }}
    >
      {/* Logo */}
      <a href="#" className="flex items-center flex-shrink-0">
        <svg width="30" height="22" viewBox="0 0 36 28" fill="none">
          <path d="M2 14L10 4H18L10 14L18 24H10L2 14Z" fill="#111111" />
          <path d="M18 4H26L34 14L26 24H18L26 14L18 4Z" fill="#111111" fillOpacity="0.35" />
        </svg>
      </a>

      {/* Copyright */}
      <p className="text-[#777] text-[10px] font-['Inter'] text-center">
        &copy;2023 Dominik Bagona. All rights reserved.
      </p>

      {/* Social icons */}
      <div className="flex items-center gap-3.5">
        {/* X / Twitter */}
        <a href="#" aria-label="Twitter" className="text-[#666] hover:text-[#111] transition-colors">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        {/* Instagram */}
        <a href="#" aria-label="Instagram" className="text-[#666] hover:text-[#111] transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
          </svg>
        </a>
        {/* TikTok */}
        <a href="#" aria-label="TikTok" className="text-[#666] hover:text-[#111] transition-colors">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
          </svg>
        </a>
        {/* LinkedIn */}
        <a href="#" aria-label="LinkedIn" className="text-[#666] hover:text-[#111] transition-colors">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.73a1.77 1.77 0 110-3.54 1.77 1.77 0 010 3.54zM20 19h-3v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.97V19h-3V8h2.88v1.5h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59V19z" />
          </svg>
        </a>
      </div>
    </footer>
  )
}
