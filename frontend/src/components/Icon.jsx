const PATHS = {
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z',
  bone: 'M7 10a2.5 2.5 0 1 1 2-4.3A2.5 2.5 0 1 1 13.3 4L20 10.7a2.5 2.5 0 1 1 1.3 4.3A2.5 2.5 0 1 1 17 17l-6.7-6.7A2.5 2.5 0 1 1 7 10z',
  footprint: 'M9 4a3 3 0 0 1 3 3c0 3-1 5-3 5S6 10 6 7a3 3 0 0 1 3-3z M6 15c2 0 6 1.5 6 4a3 3 0 0 1-6 0c0-2 0-4 0-4z M17 3a2 2 0 0 1 2 2c0 2-.7 3.5-2 3.5S15 7 15 5a2 2 0 0 1 2-2z',
  wheat: 'M12 22V10 M12 10C12 7 10 5 7 5c0 3 2 5 5 5z M12 10c0-3 2-5 5-5 0 3-2 5-5 5z M12 15c0-3-2-5-5-5 0 3 2 5 5 5z M12 15c0-3 2-5 5-5 0 3-2 5-5 5z',
  pyramid: 'M12 4L22 20H2L12 4z M12 4v16 M12 12l5 8',
  columns: 'M4 21h16 M5 21V10 M9.5 21V10 M14.5 21V10 M19 21V10 M3 10l9-6 9 6H3z',
  castle: 'M5 21V8l3 2V6h3v3h2V6h3v4l3-2v13H5z M10 21v-4a2 2 0 0 1 4 0v4',
  compass: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M15.5 8.5l-2 5-5 2 2-5 5-2z',
  factory: 'M3 21V10l6 4v-4l6 4V6h6v15H3z M7 17h.01 M12 17h.01 M17 17h.01',
  flame: 'M12 3c1 4-4 6-4 10a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-5-.3 1.2-1 2-2 2.5C13.5 8 13 5 12 3z',
  rocket: 'M12 15c5-4 7-9 7-12-3 0-8 2-12 7l-3 7 7-3z M9 12l3 3 M5 19c-1 1-1.5 2.5-1.5 2.5S5 21 6 20 M14 7h.01',
  globe: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M3 12h18 M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
  scale: 'M12 4v16 M7 20h10 M12 6H5m7 0h7 M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6z M19 6l-2.5 6a3.5 3.5 0 0 0 5 0L19 6z',
  radio: 'M5 12a7 7 0 0 1 14 0 M8 12a4 4 0 0 1 8 0 M12 12h.01 M12 15v6 M8 21h8',
  train: 'M6 3h12a2 2 0 0 1 2 2v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2z M4 11h16 M8 21l2-3 M16 21l-2-3 M8 15h.01 M16 15h.01',
  target: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10z M12 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2z',
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name] ?? PATHS.spark} />
    </svg>
  );
}
