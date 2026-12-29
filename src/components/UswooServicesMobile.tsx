import Image from "next/image";

type Item = { title: string; desc: string; image?: string };

// 手机端：第一项大图占一整行，其余两项并排
export default function UswooServicesMobile({ items, pending }: { items: Item[]; pending: string }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:hidden">
      {items.map((o, i) => {
        const big = i === 0;
        return (
          <li key={i} className={big ? "col-span-2" : ""}>
            <div
              className={`relative overflow-hidden rounded-[10px] bg-[var(--slot-bg)] ${big ? "aspect-[16/10]" : "aspect-square"}`}
            >
              {o.image ? (
                <Image src={o.image} alt="" fill sizes={big ? "100vw" : "50vw"} className="object-cover" />
              ) : (
                <span className="flex h-full items-center justify-center text-xs text-[color:var(--slot-fg)]">
                  {pending}
                </span>
              )}
            </div>
            <p className="mt-3 text-xs t-faint">{String(i + 1).padStart(2, "0")}</p>
            <h3 className={`mt-1 leading-snug font-semibold ${big ? "text-lg" : "text-sm"}`}>{o.title}</h3>
            <p className={`mt-1.5 leading-relaxed text-ink-soft ${big ? "text-[0.9375rem]" : "text-sm"}`}>{o.desc}</p>
          </li>
        );
      })}
    </ul>
  );
}
