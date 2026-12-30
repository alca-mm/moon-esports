/** The motif of the team crest: a moth in front of the crescent moon. */
export default function MoonMark() {
  return (
    <svg className="moon-mark" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M15.2 1A15 15 0 1 0 30.6 19.6 13.4 13.4 0 1 1 15.2 1z" />
      <g transform="rotate(14 20 14.5)">
        <path d="M19.4 14.2C17.6 9.4 13.6 7 9.6 7.4c.2 4.6 3.4 8.6 9.8 8.6zM20.6 14.2C22.4 9.4 26.4 7 30.4 7.4c-.2 4.6-3.4 8.6-9.8 8.6z" />
        <path d="M19.4 16.8c-4 .1-6.4 1.9-6.2 5.4 3.6.3 5.8-1.5 6.2-5.4zM20.6 16.8c4 .1 6.4 1.9 6.2 5.4-3.6.3-5.8-1.5-6.2-5.4z" />
        <path d="M19.3 11.6h1.4v10l-.7 1.6-.7-1.6z" />
        <path d="M19.7 11.6C19.5 9.4 18.5 8 17.1 7.3M20.3 11.6C20.5 9.4 21.5 8 22.9 7.3" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round" />
      </g>
    </svg>
  );
}
