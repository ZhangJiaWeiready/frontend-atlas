import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="empty">
      <h1>没有找到这个页面</h1>
      <Link className="pill" href="/search">
        搜索知识库
      </Link>
    </div>
  )
}
