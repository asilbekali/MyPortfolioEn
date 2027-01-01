import Admin from "@/components/admin/Admin";
import Login from "@/components/admin/Login";
import { adminReady, isAdmin } from "@/lib/admin";
import { readList } from "@/lib/library";
import { getPostsSafely, onVercelBlob } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <Login ready={adminReady()} />;
  const [posts, lab, books] = await Promise.all([getPostsSafely(), readList("lab"), readList("books")]);
  return <Admin posts={posts} lab={lab} books={books} bigVideos={onVercelBlob()} />;
}
