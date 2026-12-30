/** Partnership 页 Our Strengths 的手机版：图标卡片 */
const icons = [
  // 受众
  <path key="a" d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6 6 0 0 1 3 5.5" />,
  // 业务
  <path key="b" d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" />,
  // 社群
  <path key="c" d="M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM11 7.5 6.5 16M13 7.5l4.5 8.5M7.5 18.5h9" />,
];

const tints = [
  "bg-[#eef0fa] text-[#282f83]",
  "bg-[#eef6f1] text-[#1f6b4a]",
  "bg-[#fbf1ea] text-[#9a4f22]",
];

function Icon({ i }: { i: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[i % icons.length]}
    </svg>
  );
}

export default function StrengthsMobile({
  items,
}: {
  items: { title: string; desc: string }[];
}) {
  return (
    <ul className="mt-6 grid gap-3 md:hidden">
      {items.map((it, i) => (
        <li
          key={it.title}
          className="rounded-[20px] border border-line bg-white p-5"
        >
          <div className="flex items-center gap-3">
            <span className={`rounded-xl p-2 ${tints[i % tints.length]}`}>
              <Icon i={i} />
            </span>
            <h3 className="font-bold leading-snug">{it.title}</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed t-muted">{it.desc}</p>
        </li>
      ))}
    </ul>
  );
}
