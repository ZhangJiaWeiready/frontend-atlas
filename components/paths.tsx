'use client'
import Link from 'next/link'
import { tracks, lookup } from '@/lib/library'
import { useIds } from './controls'
import { ArrowUpRight, CircleCheck } from 'lucide-react'
export function Paths() {
  const { ids } = useIds('done')
  return (
    <div className="tracks">
      {tracks.map(({ title, subtitle, steps }, i) => (
        <section key={title}>
          <div style={{ background: ['#fff1c4', '#e1f0ff', '#def6e8', '#efe6ff'][i] }}>
            <span>
              {steps.filter((id) => ids.includes(id)).length} / {steps.length}
            </span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          {steps.map((id, k) => (
            <Link key={id} href={'/learn/' + id}>
              {ids.includes(id) ? (
                <CircleCheck aria-label="已学完" size={19} color="#24a375" />
              ) : (
                <small>{String(k + 1).padStart(2, '0')}</small>
              )}
              {lookup(id).title}
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </section>
      ))}
    </div>
  )
}
