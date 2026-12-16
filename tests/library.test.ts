import references from '../lib/references.json'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { categories } from '../lib/categories'
import { group, lessons, lookup, search, tracks, updates } from '../lib/library'

test('目录和引用完整', () => {
  assert.equal(new Set(lessons.map((l) => l.slug)).size, lessons.length)
  assert.equal(categories.flatMap((c) => group(c.id)).length, lessons.length)
  for (const c of categories) assert.ok(group(c.id).length)
  for (const l of lessons) {
    for (const k of Object.values(l)) assert.ok(k.length, l.slug)
    for (const url of l.links) {
      assert.equal(new URL(url).protocol, 'https:')
      assert.ok(Object.hasOwn(references, url), url)
    }
    assert.equal(search(l.title)[0].slug, l.slug)
  }
  for (const t of tracks) for (const s of t.steps) assert.ok(lookup(s))
  for (const [, id, , , , i] of updates) assert.ok(lookup(id).links[i])
})
test('短缩写与单词内部片段分离', () => {
  for (const [term, skip] of [
    ['AI', 'async'],
    ['ts', 'stream'],
    ['JS', 'next'],
    ['rag', 'react-transitions'],
    ['vite', 'unit-test'],
  ])
    assert.ok(!search(term).some((l) => l.slug === skip), term)
})
test('标题、别名、跨字段和中英文组合检索', () => {
  for (const [term, id] of [
    ['Vue3', 'vue'],
    ['AI Agent', 'agent'],
    ['Ｖｉｔｅ', 'vite'],
    ['HTTP   缓存', 'cache'],
    ['TS', 'typescript'],
    ['  闭包  ', 'closures'],
    ['react19.3', 'react-transitions'],
    ['react hooks', 'react-hooks'],
    ['js闭包', 'closures'],
    ['协商缓存', 'cache'],
    ['nextjs', 'next'],
    ['微任务', 'event-loop'],
    ['useState', 'react-hooks'],
    ['flex', 'layout'],
    ['网络相关', 'http'],
  ])
    assert.equal(search(term)[0]?.slug, id, term)
})
test('筛选、无匹配和空白', () => {
  assert.deepEqual(search('   '), lessons)
  assert.equal(search('这个词并没有任何相关结果').length, 0)
  assert.equal(search('constructor').length, 0)
  assert.ok(search('ts').some((x) => x.slug === 'ts7'))
  assert.equal(search('   ', 'ai').length, group('ai').length)
  assert.equal(search('Vue', 'frameworks')[0].slug, 'vue')
  assert.equal(search('Three.js', 'ai').length, 0)
})
