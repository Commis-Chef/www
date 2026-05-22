import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { posts, getPost } from '@/lib/blog'

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const paragraphs = post.body.split('\n\n')

  return (
    <>
      <section className="pt-40 pb-16 border-b border-[#2e2d29]">
        <div className="max-w-3xl mx-auto px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs text-[#8a8070] hover:text-[#f97316] transition-colors mb-12 uppercase tracking-widest">
            ← Blog
          </Link>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-xs font-medium text-[#f97316] uppercase tracking-widest">{post.category}</span>
            <span className="text-xs text-[#8a8070]">{post.date}</span>
            <span className="text-xs text-[#8a8070]">{post.readTime}</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light text-[#f0ebe0] leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      <article className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <p className="font-display text-xl text-[#c8c0ae] leading-relaxed mb-12 italic">{post.excerpt}</p>
          <div className="border-t border-[#2e2d29] pt-12 space-y-6">
            {paragraphs.map((para, i) => {
              if (para.startsWith('## ')) {
                return (
                  <h2 key={i} className="font-display text-3xl font-light text-[#f0ebe0] pt-6">
                    {para.replace('## ', '')}
                  </h2>
                )
              }
              if (para.startsWith('**') && para.endsWith('**')) {
                return (
                  <p key={i} className="font-medium text-[#f0ebe0]">
                    {para.replace(/\*\*/g, '')}
                  </p>
                )
              }
              if (para.startsWith('---')) {
                return <hr key={i} />
              }
              return (
                <p key={i} className="text-[#c8c0ae] leading-relaxed" dangerouslySetInnerHTML={{
                  __html: para.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#f0ebe0]">$1</strong>')
                }} />
              )
            })}
          </div>
        </div>
      </article>

      <section className="py-16 border-t border-[#2e2d29] bg-[#1c1b18]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-display text-3xl font-light text-[#f0ebe0] mb-6">Ready to cook what you have?</p>
          <a href="#" className="inline-flex items-center justify-center bg-[#f97316] text-[#141412] font-medium px-8 py-4 rounded-full hover:bg-[#f97316]/90 transition-all text-sm tracking-wide">
            Get started free
          </a>
        </div>
      </section>
    </>
  )
}
