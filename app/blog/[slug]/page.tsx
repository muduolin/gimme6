import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, type PostSlug } from "../posts";

export async function generateStaticParams() { return Object.keys(posts).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const post = posts[slug as PostSlug]; return post ? { title: post.title, description: post.intro } : {}; }

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = posts[slug as PostSlug]; if (!post) notFound();
  return <main className="shell article"><Link className="back" href="/blog">← All journal notes</Link><p className="eyebrow" style={{marginTop:48}}>{post.category}</p><h1>{post.title}</h1><p className="meta">{post.read} · Gimme6 editorial</p><div className="article-body"><p>{post.intro}</p>{post.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div></main>;
}
