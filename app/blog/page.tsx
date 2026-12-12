import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "./posts";

export const metadata: Metadata = { title: "Journal", description: "Practical notes for the minutes before interviews, speeches, and presentations." };

const colors = ["coral", "sage", "sky"];
export default function Blog() {
  return <main><header className="page-hero shell"><p className="eyebrow">Interviews and public speaking</p><h1>The Gimme6 <em>journal</em></h1><p>Practical notes for the minutes before interviews, speeches, and presentations.</p></header><section className="shell blog-list">{Object.entries(posts).map(([slug, post], i) => <Link key={slug} href={`/blog/${slug}`} className={`post-card ${colors[i]}`}><span>{post.category}</span><h3>{post.title}</h3><p>{post.read}</p></Link>)}</section></main>;
}
