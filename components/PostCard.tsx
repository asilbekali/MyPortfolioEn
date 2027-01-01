import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

const preview = (p: Post) => (p.body.length > 140 ? `${p.body.slice(0, 140).replace(/\s+\S*$/, "")}…` : p.body);

export default function PostCard({ post }: { post: Post }) {
  const cover = post.media[0];
  return (
    <article className="post">
      <Link href={`/blog/${post.id}`}>
        {cover && (
          <div className="post-cover">
            {cover.type === "video" ? (
              <video src={`${cover.url}#t=0.1`} preload="metadata" muted playsInline aria-label="Video" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover.url} alt="" loading="lazy" width={cover.width} height={cover.height} />
            )}
            {cover.type === "video" && <span>Video</span>}
            {cover.type === "photo" && post.media.length > 1 && <span>{post.media.length} photos</span>}
          </div>
        )}
        <time dateTime={new Date(post.date).toISOString()}>{formatDate(post.date)}</time>
        <h3>{post.title || preview(post) || "Photo"}</h3>
        {post.title && post.body && <p>{preview(post)}</p>}
      </Link>
    </article>
  );
}
