import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/header'
import './globals.css'

export const metadata: Metadata = {
  title: { default: '前端图鉴 · 前端知识库', template: '%s · 前端图鉴' },
  description:
    '涵盖前端基础、框架、网络、AI 工程化等 12 个技术方向的中文知识库，提供代码示例、练习和可追溯的阅读资料。',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('atlas-theme')==='dark'?'dark':'light'}catch{}",
          }}
        />
        <a className="skip" href="#main">
          跳至正文
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <span>
              前端图鉴 <span>·</span> 2026 年 12 月版
            </span>
            <Link href="/updates">资料核对至 2026.12.16</Link>
          </div>
        </footer>
      </body>
    </html>
  )
}
