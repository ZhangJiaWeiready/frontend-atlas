import { Category } from '@/lib/categories'
const ink = '#191915'
const fill = '#fffef7'
const icons = {
  basics: (
    <g transform="rotate(-7 40 36)">
      <rect x="12" y="13" width="57" height="47" rx="6" fill={ink} />
      <rect x="9" y="9" width="57" height="47" rx="6" fill={fill} />
      <path d="M9 22v-7q0-6 6-6h45q6 0 6 6v7Z" />
      <path
        d="M16 16h.4m5 0h.4m5 0h.4m18 0h14M28 31l-8 7 8 7m19-14 8 7-8 7M41 28l-7 20"
        strokeWidth="3.4"
      />
      <path d="M71 4v8m-4-4h8" />
    </g>
  ),
  frameworks: (
    <g>
      <path d="m8 43 30-15 30 15-30 17Z" fill={ink} transform="translate(2 4)" />
      <path d="m8 43 30-15 30 15v5L38 64 8 48Z" />
      <path d="m8 43 30-15 30 15-30 16Z" fill={fill} />
      <path d="M8 32 38 17 68 32v5L38 53 8 37Z" fill={ink} />
      <path d="M8 32 38 17 68 32 38 48Z" fill={fill} />
      <path d="M8 21 38 6 68 21v5L38 42 8 26Z" />
      <path d="M8 21 38 6 68 21 38 37Z" />
      <path d="m24 19 14-7m24-9v9m-4-4h8M6 54l-2 4" strokeWidth="2.3" />
    </g>
  ),
  browser: (
    <g transform="rotate(17 37 35)">
      <circle cy="35" cx="37" r="26" />
      <ellipse cx="37" cy="35" rx="12" ry="26" fill="none" />
      <path d="M11 35h52M15 21q22 9 44 0M15 49q22-9 44 0" fill="none" />
      <path d="M14 28C-7 41 7 51 41 41 72 32 77 19 59 21" fill="none" strokeWidth="3" />
      <path d="M57 18h9v-9 9h8-8v8Z" fill={ink} />
      <circle cx="15" cy="10" r="3.2" fill={fill} />
    </g>
  ),
  ai: (
    <g transform="rotate(6 40 36)">
      <path d="M34 22V9" />
      <circle cx="34" cy="7" r="4" />
      <rect x="4" y="31" width="68" height="16" rx="5" />
      <rect x="12" y="20" width="53" height="38" rx="12" fill={ink} />
      <rect x="10" y="17" width="54" height="38" rx="12" fill={fill} />
      <rect x="16" y="24" width="42" height="24" rx="9" />
      <path d="M27 32v7m20-7v7" strokeWidth="4.6" />
      <path d="M33 39q4 5 8 0" fill="none" strokeWidth="2.3" />
      <path d="M54 9q7-1 8-8 1 7 8 8-7 1-8 8-1-7-8-8Z" />
    </g>
  ),
  tools: (
    <g transform="rotate(-8 38 36)">
      <path d="M24 21v-4q0-6 6-6h16q6 0 6 6v5h-7v-5H31v5Z" fill={fill} />
      <rect x="10" y="23" width="58" height="36" rx="5" fill={ink} />
      <rect x="8" y="20" width="58" height="36" rx="5" />
      <path d="M8 36h58M8 40h58" />
      <path d="M19 33h8v12h-8zm28 0h8v12h-8z" fill={fill} />
      <path d="M33 27h9" />
    </g>
  ),
  style: (
    <g transform="rotate(-12 40 34)">
      <path d="M12 44C0 16 43-2 62 20q12 18-7 30c-8 4-8-7-16-1-4 4 8 11-6 12-9 0-18-8-21-17Z" />
      {[
        [20, 33],
        [28, 22],
        [42, 17],
        [55, 26],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={fill} />
      ))}
      <path d="m37 58 25-26q5-5 8 0 1 2-3 6L42 62l-10 2Z" fill={fill} />
      <path d="m37 58 5 4m17-26 5 5" />
    </g>
  ),
  performance: (
    <g>
      <path d="M8 51a31 31 0 1 1 60 0Z" fill={ink} transform="translate(1 4)" />
      <path d="M8 51a31 31 0 1 1 60 0Z" />
      <path d="M16 51a23 23 0 1 1 44 0Z" fill={fill} />
      <path d="M16 41h5m2-14 4 5m11-11v6m17 14h5" />
      <path d="m34 42 22-18-14 23q-5 7-9 1-2-3 1-6Z" />
    </g>
  ),
  server: (
    <g transform="rotate(5 38 34)">
      {[8, 26, 44].map((y, i) => (
        <g key={y}>
          <rect x="13" y={y + 2} width="53" height="16" rx="4" fill={ink} />
          <rect x="10" y={y} width="53" height="16" rx="4" fill={i === 1 ? fill : undefined} />
          <path d={'M18 ' + (y + 8) + 'h1m6 0h1m18 0h12'} strokeWidth="3.5" />
        </g>
      ))}
    </g>
  ),
  quality: (
    <g transform="rotate(-7 38 31)">
      <rect x="13" y="9" width="43" height="51" rx="6" />
      <path d="M22 22h24M22 31h18M22 40h10" />
      <circle cx="50" cy="39" r="15" fill={fill} />
      <path d="m61 51 9 10" strokeWidth="7" />
      <path d="m43 39 5 5 9-10" fill="none" />
    </g>
  ),
  architecture: (
    <g>
      <path d="M37 15v20H14v18m23-18h24v18M37 35v18" fill="none" />
      {[
        [27, 5],
        [4, 45],
        [27, 45],
        [50, 45],
      ].map(([x, y], i) => (
        <rect x={x} y={y} width="20" height="15" rx="3" key={i} fill={i === 2 ? fill : undefined} />
      ))}
    </g>
  ),
  cross: (
    <g>
      <rect x="5" y="11" width="54" height="38" rx="5" />
      <path fill={fill} d="M11 17h42v25H11Z" />
      <path d="M32 49v8M20 57h20" strokeWidth="5" />
      <rect x="43" y="23" width="25" height="38" rx="4" />
      <path d="M52 29h7m-4 26h1" />
    </g>
  ),
  graphics: (
    <g transform="rotate(-6 38 34)">
      <rect x="9" y="10" width="58" height="48" rx="5" fill={fill} />
      <path d="m9 48 15-18 13 13 13-21 17 25v6q0 5-5 5H14q-5 0-5-5Z" />
      <circle cx="26" cy="21" r="5" />
    </g>
  ),
}
export function Illustration({ category }: { category: Category }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 76 68"
      className="illustration"
      fill={category.accent}
      stroke={ink}
      strokeWidth={2.8}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {icons[category.id]}
    </svg>
  )
}
