'use client'
import { useSyncExternalStore, useState } from 'react'
import { Bookmark, Check, Circle, CircleCheck, Copy } from 'lucide-react'
function subscribe(fn: () => void) {
  window.addEventListener('storage', fn)
  window.addEventListener('atlas', fn)
  return () => {
    window.removeEventListener('storage', fn)
    window.removeEventListener('atlas', fn)
  }
}
const temporary = new Map<string, string>()
function read(key: string) {
  if (temporary.has(key)) return temporary.get(key)!
  try {
    return localStorage.getItem(key) || '[]'
  } catch {
    return '[]'
  }
}
function parse(s: string) {
  try {
    const a = JSON.parse(s)
    if (Array.isArray(a)) return a.filter((v): v is string => typeof v === 'string')
  } catch {}
  return [] as string[]
}
export function useIds(kind: 'done' | 'saved') {
  const key = 'atlas-' + kind
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => '[]',
  )
  function change(id: string) {
    const a = parse(read(key))
    const next = JSON.stringify(a.includes(id) ? a.filter((x) => x !== id) : [id, ...a])
    try {
      localStorage.setItem(key, next)
      temporary.delete(key)
    } catch {
      temporary.set(key, next)
    }
    window.dispatchEvent(new Event('atlas'))
  }
  return { ids: parse(value), change }
}
export function Save({ id, full = false, title = '' }: { id: string; full?: boolean; title?: string }) {
  const { ids, change } = useIds('saved')
  const active = ids.includes(id)
  const label = active ? '已收藏' : '收藏'
  return (
    <button
      className={full ? 'pill save' : 'icon-btn save'}
      title={active ? '取消收藏' : '收藏'}
      aria-pressed={active}
      onClick={() => change(id)}
      aria-label={label + title}
    >
      <Bookmark size={19} fill={active ? '#ffc52e' : 'none'} />
      {full && label}
    </button>
  )
}
export function Complete({ id }: { id: string }) {
  const { ids, change } = useIds('done')
  const active = ids.includes(id)
  return (
    <button className="pill complete" onClick={() => change(id)} aria-pressed={active}>
      {active ? <CircleCheck size={18} /> : <Circle size={18} />}
      {active ? '已学完' : '标记为已学'}
    </button>
  )
}
export function Snippet({ text }: { text: string }) {
  const [state, setState] = useState('复制')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('已复制')
    } catch {
      setState('请手动复制')
    }
    setTimeout(() => setState('复制'), 2000)
  }
  return (
    <div className="code">
      <div>
        <i />
        <i />
        <i />
        <button onClick={copy}>
          {state === '已复制' ? <Check size={15} /> : <Copy size={15} />}
          {state}
        </button>
      </div>
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
    </div>
  )
}
