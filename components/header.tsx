'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react'

const links = [
  ['/', '首页'],
  ['/search', '知识库'],
  ['/roadmap', '学习路线'],
  ['/updates', '技术月报'],
]
export function Header() {
  const path = usePathname()
  const router = useRouter()
  const [dark, toggle] = useState(false)
  const [opened, open] = useState(false)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    toggle(document.documentElement.dataset.theme === 'dark')
    function shortcut(e: KeyboardEvent) {
      if (e.key === 'Escape') open(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        const field = document.querySelector<HTMLInputElement>('#atlas-search')
        if (field) {
          field.focus()
          field.select()
        } else router.push('/search?focus=1')
      }
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) open(false)
    }
    document.addEventListener('pointerdown', outside)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('keydown', shortcut)
      document.removeEventListener('pointerdown', outside)
    }
  }, [router])
  useEffect(() => {
    open(false)
  }, [path])
  function theme() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    toggle(!dark)
    try {
      localStorage.setItem('atlas-theme', next)
    } catch {}
  }
  return (
    <header ref={header} className="site-header">
      <div className="wrap bar">
        <Link className="brand" href="/" onClick={() => open(false)}>
          <Image alt="" src="/icon.svg" width={39} height={39} unoptimized />
          前端图鉴
        </Link>
        <nav className={opened ? 'expanded' : ''} aria-label="主导航">
          {links.map(([url, name]) => (
            <Link
              key={url}
              href={url}
              onClick={() => open(false)}
              aria-current={
                path === url || (url === '/search' && /^\/(category|learn)\//.test(path))
                  ? 'page'
                  : undefined
              }
            >
              {name}
              {url === '/updates' && <i />}
            </Link>
          ))}
        </nav>
        <div className="tools">
          {path !== '/' && path !== '/search' && (
            <Link className="icon-btn" aria-label="搜索知识点" href="/search?focus=1">
              <Search size={21} />
            </Link>
          )}
          <Link
            href="/bookmarks"
            aria-current={path === '/bookmarks' ? 'page' : undefined}
            aria-label="我的收藏"
            className="marks"
          >
            <Bookmark size={19} />
            <span>我的收藏</span>
          </Link>
          <b />
          <button
            aria-label={dark ? '切换浅色模式' : '切换深色模式'}
            className="icon-btn"
            onClick={theme}
          >
            {dark ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <button
            className="mobile-nav icon-btn"
            aria-expanded={opened}
            aria-label="导航菜单"
            onClick={() => open(!opened)}
          >
            {opened ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
