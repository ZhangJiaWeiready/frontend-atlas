export const categories = [
  {
    id: 'basics',
    title: '前端基础',
    topics: 'HTML · CSS · JavaScript · TS',
    color: '#fff1c4',
    accent: '#ffca32',
  },
  {
    id: 'frameworks',
    title: '前端框架',
    topics: 'React · Vue · Angular · Svelte',
    color: '#e1f0ff',
    accent: '#79b4ff',
  },
  {
    id: 'browser',
    title: '网络与浏览器',
    topics: 'HTTP · DNS · 缓存 · 浏览器原理',
    color: '#def6e8',
    accent: '#63d6ad',
  },
  {
    id: 'ai',
    title: 'AI 工程化',
    topics: 'LLM · RAG · Agent · MCP',
    color: '#efe6ff',
    accent: '#b897f6',
  },
  {
    id: 'tools',
    title: '前端工程化',
    topics: 'Vite · 构建工具 · CI/CD',
    color: '#ffe6da',
    accent: '#ff9973',
  },
  {
    id: 'style',
    title: 'CSS 与交互',
    topics: '响应式布局 · 动画 · Web API',
    color: '#fbe5f0',
    accent: '#fa95c1',
  },
  {
    id: 'performance',
    title: '性能优化',
    topics: 'Web Vitals · 加载 · 渲染优化',
    color: '#e9f4d4',
    accent: '#acd96c',
  },
  {
    id: 'server',
    title: '全栈开发',
    topics: 'Node.js · Next.js · Astro · BFF',
    color: '#e0f3f8',
    accent: '#72d1e5',
  },
  {
    id: 'quality',
    title: '测试与质量',
    topics: 'Vitest · Playwright · 可访问性',
    color: '#ede9ff',
    accent: '#ae9af6',
  },
  {
    id: 'architecture',
    title: '架构与设计',
    topics: '组件库 · 设计系统 · 微前端',
    color: '#fff1cf',
    accent: '#ffc755',
  },
  {
    id: 'cross',
    title: '跨端开发',
    topics: 'React Native · Electron · 小程序',
    color: '#dff6ed',
    accent: '#66d8c6',
  },
  {
    id: 'graphics',
    title: '图形与可视化',
    topics: 'Canvas · SVG · Three.js · WebGPU',
    color: '#ffe5df',
    accent: '#ff9480',
  },
] as const
export type Category = (typeof categories)[number]
export function categoryOf(id: string) {
  return categories.find((c) => c.id === id)!
}
