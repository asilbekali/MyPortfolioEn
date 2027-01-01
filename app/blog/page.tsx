import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import PostCard from "@/components/PostCard";
import { contact } from "@/data/content";
import { getPosts } from "@/lib/posts";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Blog",
  description: "Notes, photos and videos from Asilbek Abdugafforov.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <Nav />
      <main id="main" className="wrap blog">
        <h1>Blog</h1>
        {posts.length ? (
          <div className="posts">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        ) : (
          <p className="empty">
            First post coming soon. Follow me on <a href={contact.instagram.href}>Instagram</a>.
          </p>
        )}
      </main>
      <Footer plain />
    </>
  );
}
