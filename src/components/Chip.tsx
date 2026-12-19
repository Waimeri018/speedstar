type Props = { active: boolean; onClick: () => void; children: string };

const Chip = ({ active, onClick, children }: Props) => (
  <button
    aria-pressed={active}
    onClick={onClick}
    className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${active ? "border-star bg-star text-black" : "border-line text-muted hover:text-cream"}`}
  >
    {children}
  </button>
);

export default Chip;
