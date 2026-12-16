import Link from 'next/link'
import { categoryOf } from '@/lib/categories'
import { group, lookup, lessons } from '@/lib/library'
import { Complete, Save, Snippet } from '@/components/controls'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ChevronRight, ArrowRight, ArrowLeft, Lightbulb } from 'lucide-react'
type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = () => lessons.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const l = lookup((await params).slug)
  return { title: l?.title, description: l?.summary }
}
import labels from '@/lib/references.json'
const references: Record<string, string> = labels
export default async function Page({ params }: Props) {
  const l = lookup((await params).slug)
  if (!l) notFound()
  const c = categoryOf(l.category)
  const list = group(l.category)
  const i = list.findIndex((item) => item.slug === l.slug)
  const prev = list[i - 1],
    next = list[i + 1]
  return (
    <div className="wrap internal reading">
      <div className="crumbs">
        <Link href="/">首页</Link>
        <ChevronRight />
        <Link href="/search">知识库</Link>
        <ChevronRight />
        <Link href={'/category/' + c.id}>{c.title}</Link>
      </div>
      <div className="reading-grid">
        <article className="lesson">
          <div className="actions">
            <span className="tag" style={{ background: c.color }}>
              {c.title}
            </span>
            <Save id={l.slug} full />
            <Complete id={l.slug} />
          </div>
          <h1>{l.title}</h1>
          <p className="lead">{l.summary}</p>
          <h2>核心原理</h2>
          <p>{l.body}</p>
          <h2>示例</h2>
          <Snippet text={l.example} />
          <div className="exercise">
            <h2>
              <Lightbulb size={21} />
              想一想
            </h2>
            <p>{l.question}</p>
            <details>
              <summary>查看参考答案</summary>
              <p>{l.answer}</p>
            </details>
          </div>
          <h2>延伸阅读</h2>
          <div className="references">
            {l.links.map((url, k) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {k + 1}. {references[url] || new URL(url).hostname} <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
          <div className="page-turn">
            {prev && (
              <Link href={'/learn/' + prev.slug}>
                <small>
                  <ArrowLeft size={14} />
                  上一篇
                </small>
                {prev.title}
              </Link>
            )}
            {next ? (
              <Link href={'/learn/' + next.slug}>
                <small>
                  下一篇
                  <ArrowRight size={14} />
                </small>
                {next.title}
              </Link>
            ) : (
              <Link href="/">
                <small>
                  继续探索 <ArrowRight size={14} />
                </small>
                更多技术方向
              </Link>
            )}
          </div>
        </article>
        <aside>
          <strong>{c.title}</strong>
          {list.map((item, j) => (
            <Link
              key={item.slug}
              href={'/learn/' + item.slug}
              aria-current={j === i ? 'page' : undefined}
            >
              {item.title}
            </Link>
          ))}
        </aside>
      </div>
    </div>
  )
}
