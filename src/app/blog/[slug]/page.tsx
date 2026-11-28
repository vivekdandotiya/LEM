import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, getPostBySlug } from '@/data/posts';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { ArrowLeft, Clock, User, Calendar, ArrowUpRight, Sparkles, ArrowRight } from 'lucide-react';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const blogCovers: Record<string, string> = {
  'modern-organic-search-architecture': '/images/subservices/seo/on-page-seo-after.jpg',
  'meta-creative-diversity-strategy': '/images/subservices/ppc/campaign-strategy-after.jpg',
  'editorial-social-brand-equity': '/images/subservices/social/content-planning-after.jpg',
  'engineering-performance-first-web-experiences': '/images/subservices/web/nextjs-apps-after.jpg',
  SEO: '/images/subservices/seo/on-page-seo-after.jpg',
  Ads: '/images/subservices/ppc/campaign-strategy-after.jpg',
  Social: '/images/subservices/social/content-planning-after.jpg',
  Web: '/images/subservices/web/nextjs-apps-after.jpg',
  Email: '/images/subservices/email/targeted-campaigns-after.jpg',
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${post.title} — Perspective`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const coverImg =
    blogCovers[post.slug] || blogCovers[post.category] || '/images/pages/P12-blog-featured-16x9.webp';

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : 1))
    .slice(0, 2);

  return (
    <main className="relative overflow-hidden pt-28 sm:pt-36 pb-24 sm:pb-32 bg-[#0B0B0B] text-white select-none min-h-screen">
      <MetallicEnvironment />
      <article className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-grotesk tracking-wider uppercase text-[#A1A1A1] hover:text-[#C8FF32] mb-8 transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Return to publications</span>
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <span className="px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#C8FF32]/30 text-xs font-grotesk font-semibold text-[#C8FF32]">
            {post.category}
          </span>
          <span className="text-xs font-mono text-[#777777]">Perspective</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-[1.06] mb-6">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-[#A1A1A1] pb-8 border-b border-white/[0.09] font-mono mb-10">
          <span className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#C8FF32]" /> {post.author} ({post.authorRole})
          </span>
          <span>·</span>
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#777777]" /> {post.date}
          </span>
          <span>·</span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#777777]" /> {post.readTime}
          </span>
        </div>

        <div className="w-full aspect-[16/9] relative rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-white/[0.09] bg-[#171717] mb-12">
          <Image
            src={coverImg}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="py-4 space-y-8 text-base sm:text-lg text-[#E5E5E5] leading-relaxed font-sans">
          {post.content.map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}

          <div className="my-10 p-8 sm:p-10 rounded-[20px] bg-[#171717] border-l-4 border-[#C8FF32] text-white italic font-display text-xl sm:text-2xl leading-snug">
            “When organic search authority and high-retention creative testing operate under one unified architecture, client customer acquisition costs compound permanently.”
          </div>

          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white pt-6">
            Implementing Strategic Continuity
          </h2>

          <p className="leading-relaxed text-[#A1A1A1]">
            The transition from disconnected ad-hoc testing to a consistent, documented growth model requires clear focus across your leadership team. When every creative iteration is tested systematically against unit margins, marketing ceases to be an expense and transforms into a predictable growth engine.
          </p>
        </div>

        <div className="my-16 p-8 sm:p-12 rounded-[24px] bg-[#171717] border border-white/[0.09] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 shadow-[0_20px_60px_rgba(0,0,0,0.40)]">
          <div>
            <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#C8FF32] block mb-2 font-semibold">
              Commercial Alignment
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2">
              Scale Your Digital Momentum
            </h3>
            <p className="text-sm text-[#A1A1A1] max-w-md leading-relaxed">
              Speak directly with our senior growth architects to evaluate your search visibility and creative performance.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2.5 text-sm shrink-0"
          >
            <span>Book Strategy Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="pt-12 border-t border-white/[0.09]">
          <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#777777] block mb-6 font-semibold">
            Adjacent Perspectives
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="p-6 rounded-[20px] bg-[#171717] border border-white/[0.09] hover:border-[#C8FF32]/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-grotesk uppercase tracking-wider text-[#C8FF32] block mb-2 font-semibold">
                    {related.category}
                  </span>
                  <h4 className="text-lg font-display font-bold text-white group-hover:text-[#C8FF32] transition-colors leading-snug mb-2">
                    {related.title}
                  </h4>
                  <p className="text-xs text-[#A1A1A1] line-clamp-2 leading-relaxed">
                    {related.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#777777] font-mono">
                  <span>{related.readTime}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8FF32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
