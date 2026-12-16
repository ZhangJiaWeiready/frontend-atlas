import { connection } from 'next/server'
import { Library } from '@/components/search'
export const metadata = { title: '知识库' }
export default async function Page() {
  // Render the requested filters in the initial HTML, including without JavaScript.
  await connection()
  return (
    <div className="wrap internal">
      <h1>知识库</h1>
      <Library />
    </div>
  )
}
