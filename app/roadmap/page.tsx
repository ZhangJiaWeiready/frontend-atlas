import { Paths } from '@/components/paths'
export const metadata = { title: '学习路线' }
export default function Page() {
  return (
    <div className="wrap internal">
      <h1>学习路线</h1>
      <p className="intro">按顺序阅读并在知识点页点击「标记为已学」。进度保存在当前浏览器中。</p>
      <Paths />
    </div>
  )
}
