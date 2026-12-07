/**
 * 途美保险详情页 Hero 插画：盾牌 + 保险卡 + 医药箱。
 * 配色取自 OSSCINS 品牌素材（薰衣草底、长春花蓝、深靛蓝）；以后有正式照片可换成 ImageSlot。
 */
export default function InsuranceArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label="Health insurance shield, insurance card and medical kit"
      className={className}
    >
      <defs>
        <linearGradient id="ins-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1f2fd" />
          <stop offset="1" stopColor="#dde1fa" />
        </linearGradient>
        <linearGradient id="ins-shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8c95f0" />
          <stop offset="1" stopColor="#5a64d8" />
        </linearGradient>
        <linearGradient id="ins-kit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a84ec" />
          <stop offset="1" stopColor="#5c66da" />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill="url(#ins-bg)" />

      {/* 背景细线与圆点，呼应参考图里的线框元素 */}
      <g fill="none" stroke="#b9bff4" strokeWidth="1.5">
        <circle cx="200" cy="230" r="150" />
        <circle cx="200" cy="230" r="112" strokeDasharray="4 8" />
        <path d="M300 70 l22 -14 l22 14 v26 h-44 z" />
      </g>
      <circle cx="74" cy="96" r="7" fill="#aab1f3" />
      <circle cx="340" cy="320" r="5" fill="#aab1f3" />
      <circle cx="58" cy="300" r="4" fill="#c9cdf7" />

      {/* 保险卡（盾牌后方，倾斜） */}
      <g transform="rotate(-12 250 200)">
        <rect x="180" y="140" width="170" height="108" rx="14" fill="#ffffff" />
        <rect x="180" y="140" width="170" height="30" rx="14" fill="#4b56c8" />
        <rect x="180" y="156" width="170" height="14" fill="#4b56c8" />
        <rect x="198" y="186" width="34" height="24" rx="5" fill="#dfe2fb" />
        <rect x="244" y="190" width="86" height="7" rx="3.5" fill="#c9cdf7" />
        <rect x="244" y="204" width="58" height="7" rx="3.5" fill="#dfe2fb" />
        <rect x="198" y="224" width="132" height="7" rx="3.5" fill="#eef0fd" />
      </g>

      {/* 地面阴影 */}
      <ellipse cx="190" cy="424" rx="140" ry="16" fill="#c4c9f5" opacity="0.6" />

      {/* 盾牌 */}
      <path
        d="M170 120 L254 152 V232 C254 296 216 338 170 360 C124 338 86 296 86 232 V152 Z"
        fill="#3f49b8"
        transform="translate(8 10)"
        opacity="0.35"
      />
      <path
        d="M170 120 L254 152 V232 C254 296 216 338 170 360 C124 338 86 296 86 232 V152 Z"
        fill="url(#ins-shield)"
      />
      <path
        d="M170 140 L236 165 V232 C236 284 206 318 170 338 Z"
        fill="#ffffff"
        opacity="0.14"
      />
      <path
        d="M134 236 L160 262 L210 206"
        fill="none"
        stroke="#ffffff"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 医药箱（左下，参考图二的蓝色手提箱） */}
      <g>
        <path d="M66 344 v-14 a10 10 0 0 1 10 -10 h36 a10 10 0 0 1 10 10 v14" fill="none" stroke="#4b56c8" strokeWidth="8" />
        <rect x="40" y="340" width="108" height="80" rx="12" fill="url(#ins-kit)" />
        <rect x="40" y="340" width="108" height="16" rx="8" fill="#8c95f0" />
        <rect x="86" y="366" width="16" height="42" rx="3" fill="#ffffff" />
        <rect x="73" y="379" width="42" height="16" rx="3" fill="#ffffff" />
      </g>

      {/* 右下小对话泡：医疗十字 */}
      <g>
        <circle cx="300" cy="378" r="34" fill="#ffffff" />
        <path d="M282 404 l-8 16 l20 -10 z" fill="#ffffff" />
        <rect x="294" y="362" width="12" height="32" rx="3" fill="#6c78e6" />
        <rect x="284" y="372" width="32" height="12" rx="3" fill="#6c78e6" />
      </g>
    </svg>
  );
}
