import Image from "next/image";

const icons = [
  // 团队
  "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6 6 0 0 1 3 5.5",
  // 想法
  "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3Z",
  // 协作解决问题
  "M5 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H5v-4a2 2 0 1 0 0-4V7Z",
];

/** About 页 Our Culture 的手机版：一张大照片 + 三条图标要点 */
export default function CultureMobile({
  image,
  points,
}: {
  image: string;
  points: string[];
}) {
  return (
    <div className="mt-6 md:hidden">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <ul className="mt-3 divide-y divide-line">
        {points.map((p, i) => (
          <li key={p} className="flex items-center gap-3.5 py-4 font-medium">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-7 w-7 shrink-0 text-[#282f83]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icons[i % icons.length]} />
            </svg>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
