// Bendera digambar sebagai SVG, bukan emoji, karena Windows tidak punya font
// emoji bendera dan akan menampilkannya sebagai dua huruf ("GB", "ID").
const flags = {
  id: (
    <svg className="language-flag" viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="60" height="20" fill="#ce1126" />
      <rect y="20" width="60" height="20" fill="#fff" />
    </svg>
  ),
  en: (
    <svg className="language-flag" viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <clipPath id="language-flag-en-clip">
        <path d="M30 20h30v20zv20H30zH0V20zV0h30z" />
      </clipPath>
      <path d="M0 0v40h60V0z" fill="#012169" />
      <path d="M0 0l60 40m0-40L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40m0-40L0 40" clipPath="url(#language-flag-en-clip)" stroke="#c8102e" strokeWidth="5.5" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13.5" />
      <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="8" />
    </svg>
  ),
};

export default function FlagIcon({ locale }) {
  return flags[locale] ?? null;
}
