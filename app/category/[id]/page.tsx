import Link from 'next/link'
import { categories, categoryOf } from '@/lib/categories'
import { group } from '@/lib/library'
import { Results } from '@/components/search'
import { Illustration } from '@/components/art'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
type Props = { params: Promise<{ id: string }> }
export const generateStaticParams = () => categories.map(({ id }) => ({ id }))
export async function generateMetadata({ params }: Props) {
  return { title: categoryOf((await params).id)?.title }
}
export default async function Page({ params }: Props) {
  const c = categoryOf((await params).id)
  if (!c) notFound()
  const list = group(c.id)
  return (
    <div className="wrap internal">
      <div className="crumbs">
        <Link href="/">首页</Link>
        <ChevronRight />
        <Link href="/search">知识库</Link>
      </div>
      <div className="category-title" style={{ background: c.color }}>
        <Illustration category={c} />
        <div>
          <h1>{c.title}</h1>
          <p>{c.topics}</p>
        </div>
        <b>{list.length} 个知识点</b>
      </div>
      <Results list={list} />
    </div>
  )
}
