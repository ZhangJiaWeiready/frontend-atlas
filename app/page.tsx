import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { categories } from '@/lib/categories'
import { lessons, updates } from '@/lib/library'
import { HomeSearch } from '@/components/search'
import { Illustration } from '@/components/art'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-main">
            <h1>
              前端
              <span>
                知识库
                <svg
                  className="swash"
                  aria-hidden="true"
                  viewBox="0 0 228 24"
                  preserveAspectRatio="none"
                >
                  <path d="M3 10Q74 -2 223 4l-4 4 8 3-6 5 4 4Q133 13 3 24l4-5-7-4Z" />
                </svg>
              </span>
              <svg
                className="rays"
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="round"
              >
                <path d="m6 20 5-16m8 24 19-16m-9 29 15-3" />
              </svg>
            </h1>
            <p>
              从基础到前沿，系统学习前端开发的 <strong>{categories.length}</strong> 个技术方向。
            </p>
            <HomeSearch />
          </div>
          <Image
            priority
            unoptimized
            src="/buddy.svg"
            alt="手拿编程书的小电脑"
            className="buddy"
            width={522}
            height={340}
          />
        </div>
      </section>
      <section className="wrap catalog">
        <div className="section-header">
          <h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 36 34"
              width="33"
              fill="#ffcf3e"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinejoin="round"
            >
              <g transform="rotate(-7 18 17)">
                <rect x="3" y="3" width="12" height="12" rx="3" />
                <rect x="21" y="3" width="12" height="12" rx="3" />
                <rect x="3" y="21" width="12" height="11" rx="3" />
                <rect x="21" y="21" width="12" height="11" rx="3" />
              </g>
            </svg>
            知识分类
          </h2>
          <Link href="/search">
            全部 {lessons.length} 个知识点 <ArrowRight size={18} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link
              href={'/category/' + c.id}
              key={c.id}
              className="category"
              style={{ backgroundColor: c.color }}
            >
              <div>
                <Illustration category={c} />
                <ArrowUpRight size={23} strokeWidth={2.15} />
              </div>
              <h3>{c.title}</h3>
              <p>
                {c.topics.split(' · ').map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap digest">
        <div className="section-header">
          <h2>12 月技术动态</h2>
          <Link href="/updates">
            查看月报 <ArrowRight size={18} />
          </Link>
        </div>
        {updates.slice(0, 4).map(([date, id, name, kind]) => (
          <Link className="digest-link" key={id} href={'/learn/' + id}>
            <time>{date}</time>
            {name}
            <small>{kind}</small>
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </section>
    </>
  )
}
