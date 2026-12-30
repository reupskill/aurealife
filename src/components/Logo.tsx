/** The ring and peak on its own. */
export function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="4.2" r="2.8" fill="#12A28F" />
    </svg>
  );
}

export function Logo() {
  return <><Mark />aurea</>;
}
