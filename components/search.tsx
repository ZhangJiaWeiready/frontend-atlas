'use client'
import { startTransition, useEffect, useOptimistic, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search, X, ArrowUpRight, ArrowRight, BookOpen, SearchX } from 'lucide-react'
import { categories, categoryOf } from '@/lib/categories'
import { popular, search, type Lesson } from '@/lib/library'
import { Save, useIds } from './controls'

function SearchBar({
  onSearch,
  query = '',
  category = '',
  focus = false,
}: {
  onSearch?: (s: string) => void
  query?: string
  category?: string
  focus?: boolean
}) {
  // Keep an untrimmed draft during editing without losing spaces or the caret.
  const [draft, write] = useState<string>()
  const q = draft ?? query
  const [show, display] = useState(false)
  const [index, setIndex] = useState(-1)
  const [mac, setMac] = useState(true)
  const input = useRef<HTMLInputElement>(null)
  const router = useRouter()
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    if (focus) {
      const frame = requestAnimationFrame(() => input.current?.focus())
      return () => cancelAnimationFrame(frame)
    }
  }, [focus])
  const matches = show && !onSearch && q.trim() ? search(q) : []
  const open = !!(show && !onSearch && q.trim())
  const results = matches.slice(0, 5)
  function update(value: string) {
    write(value)
    setIndex(-1)
    display(true)
    onSearch?.(value)
  }
  function go() {
    const value = q.trim()
    display(false)
    if (onSearch) {
      onSearch(value)
      input.current?.blur()
      return
    }
    if (open && results[index]) router.push('/learn/' + results[index].slug)
    else router.push(value ? '/search?q=' + encodeURIComponent(value) : '/search')
  }
  return (
    <div
      className="search-wrap"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          display(false)
          setIndex(-1)
        }
      }}
    >
      <form
        action="/search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          go()
        }}
      >
        {category && <input type="hidden" name="category" value={category} />}
        <Search aria-hidden="true" size={23} strokeWidth={2.25} />
        <input
          ref={input}
          type="search"
          name="q"
          id="atlas-search"
          autoComplete="off"
          spellCheck={false}
          value={q}
          onBlur={() => {
            if (onSearch) write(undefined)
          }}
          placeholder="搜索知识点或技术关键词..."
          aria-label="搜索知识点"
          onFocus={() => display(true)}
          onChange={(e) => update(e.target.value)}
          aria-controls={open ? 'suggestions' : undefined}
          aria-activedescendant={open && index >= 0 ? 'suggestion-' + index : undefined}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === 'Escape') {
              e.preventDefault()
              setIndex(-1)
              display(false)
              input.current?.blur()
            }
            if (!onSearch && results.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
              e.preventDefault()
              const n = results.length
              setIndex(e.key === 'ArrowDown' ? (index + 1) % n : index <= 0 ? n - 1 : index - 1)
            }
          }}
        />
        {q ? (
          <button
            type="button"
            aria-label="清空搜索"
            className="erase"
            onClick={() => {
              update('')
              input.current?.focus()
            }}
          >
            <X size={18} />
          </button>
        ) : (
          <kbd>{mac ? '⌘ K' : 'Ctrl K'}</kbd>
        )}
        <button type="submit" className="submit">
          搜索
        </button>
      </form>
      {open && (
        <div className="suggestions" id="suggestions" onMouseDown={(e) => e.preventDefault()}>
          {results.map((l, i) => (
            <Link
              key={l.slug}
              id={'suggestion-' + i}
              className={index === i ? 'hot' : ''}
              onMouseEnter={() => setIndex(i)}
              href={'/learn/' + l.slug}
            >
              <BookOpen size={17} />
              <strong>{l.title}</strong>
              <small>{categoryOf(l.category).title}</small>
            </Link>
          ))}
          {results.length ? (
            <Link className="seeall" href={'/search?q=' + encodeURIComponent(q.trim())}>
              查看全部 {matches.length} 条结果 <ArrowRight size={16} />
            </Link>
          ) : (
            <p role="status">未找到相关知识点，试试更短的关键词或下方热门搜索。</p>
          )}
        </div>
      )}
    </div>
  )
}

export function HomeSearch() {
  return (
    <>
      <SearchBar />
      <div className="popular">
        <span>热门搜索</span>
        {popular.map((s) => (
          <Link key={s} href={'/search?q=' + encodeURIComponent(s)}>
            {s}
          </Link>
        ))}
      </div>
    </>
  )
}
export function Results({ list }: { list: Lesson[] }) {
  const { ids } = useIds('done')
  return (
    <div className="results">
      {list.map((l) => {
        const cat = categoryOf(l.category)
        return (
          <article key={l.slug}>
            <Link href={'/learn/' + l.slug}>
              <span className="tag" style={{ backgroundColor: cat.color }}>
                {cat.title}
              </span>
              <h2>
                {l.title}
                {ids.includes(l.slug) && <span className="finished">已学</span>}
              </h2>
              <p>{l.summary}</p>
            </Link>
            <Save id={l.slug} title={l.title} />
          </article>
        )
      })}
    </div>
  )
}
export function Library() {
  const params = useSearchParams()
  const focus = !!params.get('focus')
  // Keep rapid edits in sync while Next.js applies the new URL.
  const [{ q, category }, setFilters] = useOptimistic({
    q: params.get('q') ?? '',
    category: categories.find((c) => c.id === params.get('category'))?.id ?? '',
  })
  const list = search(q, category)
  function change(value: string, scope = category) {
    const next = new URLSearchParams()
    if (value.trim()) next.set('q', value.trim())
    if (scope) next.set('category', scope)
    startTransition(() => {
      setFilters({ q: value.trim(), category: scope })
      window.history.replaceState(null, '', next.size ? '/search?' + next : '/search')
    })
  }
  return (
    <>
      <SearchBar query={q} category={category} focus={focus} onSearch={change} />
      <form
        className="filters"
        aria-label="按方向筛选"
        action="/search"
        method="get"
        onSubmit={(event) => {
          const button = (event.nativeEvent as SubmitEvent).submitter
          if (!(button instanceof HTMLButtonElement)) return
          event.preventDefault()
          change(q, button.value)
        }}
      >
        {q.trim() && <input type="hidden" name="q" value={q.trim()} />}
        {[{ id: '', title: '全部' }, ...categories].map((c) => (
          <button
            key={c.id}
            type="submit"
            name="category"
            value={c.id}
            aria-pressed={category === c.id}
          >
            {c.title}
          </button>
        ))}
      </form>
      <p role="status" className="count">
        {q.trim() ? '搜索结果' : '知识点'} · {list.length} 条
      </p>
      {list.length ? (
        <Results list={list} />
      ) : (
        <div className="empty">
          <SearchX size={42} />
          <h2>没有符合条件的知识点</h2>
          <p>缩短关键词，或尝试其他技术方向。</p>
          <button className="pill" onClick={() => change('', '')}>
            清除搜索与筛选
          </button>
        </div>
      )}
    </>
  )
}
export function Bookmarks() {
  const { ids } = useIds('saved')
  const all = search('')
  const selected = ids.map((id) => all.find((l) => l.slug === id)).filter((l): l is Lesson => !!l)
  return selected.length ? (
    <Results list={selected} />
  ) : (
    <div className="empty">
      <BookOpen size={42} />
      <h2>还没有收藏知识点</h2>
      <p>点击知识点旁的书签，就能在这里找到它。</p>
      <Link className="pill" href="/search">
        浏览知识库 <ArrowUpRight size={17} />
      </Link>
    </div>
  )
}
