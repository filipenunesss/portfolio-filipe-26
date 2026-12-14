export function FlagBR() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-full w-full">
      <rect width="20" height="20" fill="#009C3B" />
      <path d="M10 3.2 18 10 10 16.8 2 10Z" fill="#FFDF00" />
      <circle cx="10" cy="10" r="3.6" fill="#002776" />
      <path d="M6.5 9.3a7 7 0 0 1 7 1.6" stroke="#fff" strokeWidth="0.7" fill="none" />
    </svg>
  );
}

export function FlagUS() {
  const stripes = Array.from({ length: 7 }, (_, i) => (
    <rect key={i} y={i * (20 / 6.5)} width="20" height={20 / 13} fill="#B22234" />
  ));
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-full w-full">
      <rect width="20" height="20" fill="#fff" />
      {stripes}
      <rect width="9" height={20 * (7 / 13)} fill="#3C3B6E" />
      {[2, 4.5, 7].flatMap((x) =>
        [2, 4.5, 7, 9.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.6" fill="#fff" />),
      )}
    </svg>
  );
}
