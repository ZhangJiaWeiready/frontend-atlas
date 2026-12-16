import { Bookmarks } from '@/components/search'
export const metadata = { title: '我的收藏' }
export default function Page() {
  return (
    <div className="wrap internal">
      <h1>我的收藏</h1>
      <p className="intro">收藏和学习进度保存在当前浏览器中。</p>
      <Bookmarks />
    </div>
  )
}
