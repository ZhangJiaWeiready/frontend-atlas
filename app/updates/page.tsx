import { updates, lookup } from '@/lib/library'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
export const metadata = { title: '2026 年 12 月技术月报' }
export default function Page() {
  return (
    <div className="wrap internal report">
      <h1>
        技术月报 <em>2026.12</em>
      </h1>
      <p className="intro">
        截至 12 月 16 日，精选 GitHub、掘金、技术周刊与官方发布中的 {updates.length}{' '}
        条学习线索。日期以来源标注为准。
      </p>
      {updates.map(([day, id, title, type, body, index]) => (
        <article key={title}>
          <time dateTime={'2026-' + day.replace('.', '-')}>{day}</time>
          <div>
            <span
              className="tag"
              style={{
                background:
                  type === '实验性' || type === '候选版'
                    ? '#ffe4ce'
                    : type === '社区'
                      ? '#e5ecff'
                      : '#def6e8',
              }}
            >
              {type}
            </span>
            <h2>{title}</h2>
            <p>{body}</p>
            <div>
              <Link href={'/learn/' + id}>
                学习知识点 <ArrowRight size={16} />
              </Link>
              <a href={lookup(id).links[index]} target="_blank" rel="noopener noreferrer">
                阅读原文 <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
