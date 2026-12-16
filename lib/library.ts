import lessons from './lessons.json'
import { categoryOf } from './categories'

export { lessons }
export type Lesson = (typeof lessons)[number]
export const lookup = (slug: string) => lessons.find((l) => l.slug === slug)!
export const group = (id: string) => lessons.filter((l) => l.category === id)
export const popular = ['React', 'TypeScript', 'Vue', 'HTTP 缓存', 'AI Agent']
export const tracks = [
  {
    title: '零基础入门',
    subtitle: '从第一张页面开始，完成一个能筛选和响应点击的列表。',
    steps: [
      'semantic-html',
      'box-model',
      'layout',
      'closures',
      'dom',
      'event-loop',
      'async',
      'typescript',
    ],
  },
  {
    title: '现代前端应用',
    subtitle: '搭建一套支持缓存、服务端渲染和自动测试的应用。',
    steps: ['react-hooks', 'components', 'query', 'ssr', 'next', 'unit-test', 'playwright', 'ci'],
  },
  {
    title: '从网络到性能',
    subtitle: '追踪页面从发出请求到响应交互的每一步。',
    steps: ['dns', 'http', 'cache', 'render', 'vitals', 'image', 'inp', 'worker'],
  },
  {
    title: 'AI 应用工程',
    subtitle: '从流式消息出发，给知识问答应用加入检索和工具调用。',
    steps: ['stream', 'streaming-ui', 'rag', 'agent', 'mcp', 'gen-ui', 'evals'],
  },
]
export const updates = [
  [
    '12.15',
    'next',
    'Next.js 16.5.2',
    '修复版',
    '16.5 支持随生产构建生成包分析报告。已有 16.5 项目可优先核对最新补丁，再评估构建与缓存变化。',
    1,
  ],
  [
    '12.15',
    'vite',
    'State of JS 2026 调查结果公布',
    '社区',
    '本轮调查中，Vite 的使用率首次超过 webpack。可以对照掘金的实测案例，在自己的项目里比较构建耗时。',
    3,
  ],
  [
    '12.14',
    'temporal',
    'Safari 27.3 加入 Temporal',
    '稳定版',
    '从日历日期和绝对时刻的区别入手，学习跨时区转换。为存量浏览器保留兼容策略。',
    0,
  ],
  [
    '12.14',
    'css-modern',
    '媒体元素伪类进入 Baseline',
    '平台',
    'web.dev 发布 11 月平台回顾。用 :playing 等伪类根据播放状态设置样式，为旧浏览器保留基础外观。',
    0,
  ],
  [
    '12.14',
    'hover',
    '掘金实战 · 悬停时标签为什么会跳动',
    '社区',
    '一个容易忽略的交互细节。按钮显隐改变标签宽度，可能触发反复换行。用预留空间来解决。',
    0,
  ],
  [
    '12.11',
    'vue',
    'Vue 3.6.0-rc.19',
    '候选版',
    '稳定项目可继续参考 3.5.47。计划升级的项目可在独立分支验证编译插件与组件兼容性。',
    2,
  ],
  [
    '12.10',
    'playwright',
    'Playwright 1.66',
    '稳定版',
    '按错误信息设置不同的重试策略。把环境故障与持续出现的断言失败分开分析。',
    0,
  ],
  [
    '12.10',
    'astro',
    'Astro 7.5',
    '稳定版',
    '构建产物更容易迁移。内容站可以从局部水合开始，学习如何减少浏览器脚本。',
    0,
  ],
  [
    '12.09',
    'rn',
    'React Native 0.89',
    '稳定版',
    '新项目默认采用 Swift Package Manager。结合新钩子 useAppState 梳理应用前后台状态。',
    0,
  ],
  [
    '12.08',
    'devtools-agent',
    'Chrome DevTools 上下文批注',
    '工具',
    '把反馈关联到具体的页面元素或网络请求，让编程助手获得更准确的上下文。',
    0,
  ],
  [
    '12.04',
    'ts7',
    'TypeScript 7.1 RC',
    '候选版',
    '新增 es2026 目标与库声明。升级之前先验证类型检查结果，再单独核对目标运行时。',
    1,
  ],
  [
    '12.02',
    'webmcp',
    'Shopify 的 WebMCP 实践',
    '实验性',
    'Chrome 开发者博客介绍了网页如何为助手提供结构化工具。相关能力仍在试验中，需保留常规交互路径。',
    0,
  ],
  [
    '12.02',
    'next',
    '在 Next.js 里试用 Go 路由',
    '实验性',
    '16.5 提供实验性的 route.go 支持。可以用小型示例了解不同语言的路由处理方式。',
    2,
  ],
] as const

const normalize = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[.。·\s_\-/]/g, '')
// 短技术名优先完整匹配，避免把 AI 匹配到 await，或将 JS 匹配到 Next.js。
const shortNames = new Set([
  'ai',
  'ts',
  'js',
  'rag',
  'vite',
  'rn',
  'git',
  'ssr',
  'csr',
  'dom',
  'go',
  'esm',
  'api',
  'css',
  'ui',
  'vue',
  'node',
])
const synonyms = new Map(
  Object.entries({
    网络相关: '网络与浏览器',
    网络基础: '网络与浏览器',
    前端网络: '网络与浏览器',
    javascript基础: 'javascript',
    人工智能: 'ai工程化',
    前端性能: '性能优化',
    前端测试: '测试与质量',
    前端架构: '架构与设计',
    数据可视化: '图形与可视化',
    vuejs: 'vue',
    reactjs: 'react',
    nodejs: 'node',
    css3: 'css',
  }),
)
const index = lessons.map((l) => {
  const category = categoryOf(l.category).title
  const content = [
    l.body,
    l.example,
    l.question,
    l.answer,
    ...updates.filter((u) => u[1] === l.slug).map((u) => u[2]),
  ].join(' ')
  const words = new Set(
    [l.title, l.summary, category, ...l.keywords, content]
      .join(' ')
      .toLowerCase()
      .match(/[a-z]+/g),
  )
  return {
    l,
    title: normalize(l.title),
    category: normalize(category),
    tags: l.keywords.map(normalize),
    description: normalize(l.summary),
    content: normalize(content),
    words,
  }
})
function rank(x: (typeof index)[number], term: string): number {
  const t = synonyms.get(term) ?? term
  if (x.title === t || x.l.slug === t) return 120
  if (x.title.startsWith(t) && (!shortNames.has(t) || x.words.has(t))) return 105
  if (x.title.includes(t) && x.tags.includes(t)) return 98
  if (x.tags.includes(t)) return 95
  if (t === 'js' || t === 'ts') {
    const name = t === 'js' ? 'javascript' : 'typescript'
    return x.title.includes(name) || x.tags.includes(name) ? 75 : 0
  }
  if (shortNames.has(t)) {
    if (!x.words.has(t)) return 0
    if (!x.title.includes(t) && !x.category.includes(t)) return 38
  }
  if (x.title.includes(t)) return 82
  if (x.category.includes(t)) return 55
  if (x.tags.some((k) => k.includes(t))) return 45
  return x.description.includes(t) ? 30 : x.content.includes(t) ? 12 : 0
}
export function search(query: string, category = '') {
  const pool = category ? index.filter((x) => x.l.category === category) : index
  if (!query.trim()) return pool.map((x) => x.l)
  const full = normalize(query)
  const normalized = synonyms.get(full) ?? query.normalize('NFKC').toLowerCase()
  const terms = normalized
    .split(/[\s,，、]+|(?<=[a-z0-9])(?=[\p{Script=Han}])|(?<=[\p{Script=Han}])(?=[a-z0-9])/u)
    .map(normalize)
    .filter(Boolean)
  if (!terms.length) return []
  return pool
    .map((x) => {
      const exact = x.title === full ? 1000 : 0
      const points = terms.map((t) => rank(x, t))
      const score =
        exact ||
        (points.includes(0) ? 0 : points.reduce((a, b) => a + b, 0) + (x.title.includes(full) ? 35 : 0))
      return { l: x.l, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.l)
}
