import type { Metadata } from 'next'
import Link from 'next/link'
import { posts } from '@/lib/blog'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  return (
    <>
      <section className="pt-40 pb-20 border-b border-[#2e2d29]">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-medium text-[#f97316] uppercase tracking-[0.3em] mb-6">Blog</p>
          <h1 className="font-display text-6xl md:text-7xl font-light text-[#f0ebe0] leading-tight">
            From the kitchen
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Featured post */}
          <Link href={`/blog/${posts[0].slug}`} className="group block mb-16 pb-16 border-b border-[#2e2d29]">
            <div className="grid md:grid-cols-2 gap-12 items-end">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-medium text-[#f97316] uppercase tracking-widest">{posts[0].category}</span>
                  <span className="text-xs text-[#8a8070]">{posts[0].readTime}</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-light text-[#f0ebe0] leading-tight mb-6 group-hover:text-[#f97316] transition-colors">
                  {posts[0].title}
                </h2>
                <p className="text-[#8a8070] leading-relaxed mb-8">{posts[0].excerpt}</p>
                <div className="flex items-center gap-2 text-sm text-[#c8c0ae] group-hover:text-[#f97316] transition-colors">
                  Read article
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl bg-[#1c1b18] border border-[#2e2d29] flex items-end p-8">
                <p className="font-display text-xs text-[#8a8070] uppercase tracking-widest">{posts[0].date}</p>
              </div>
            </div>
          </Link>

          {/* Remaining posts */}
          <div className="grid md:grid-cols-2 gap-12">
            {posts.slice(1).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <div className="aspect-[16/9] rounded-2xl bg-[#1c1b18] border border-[#2e2d29] mb-6 flex items-end p-6">
                  <span className="text-xs font-medium text-[#f97316] uppercase tracking-widest">{post.category}</span>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs text-[#8a8070]">{post.date}</span>
                  <span className="text-xs text-[#8a8070]">{post.readTime}</span>
                </div>
                <h2 className="font-display text-2xl font-medium text-[#f0ebe0] mb-3 group-hover:text-[#f97316] transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-sm text-[#8a8070] leading-relaxed">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
