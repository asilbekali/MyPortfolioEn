import { issueSignedToken } from "@vercel/blob";
import { handleUploadPresigned, type HandleUploadPresignedBody } from "@vercel/blob/client";
import { allowed } from "@/lib/admin";
import { onVercelBlob, saveMedia } from "@/lib/posts";

const KINDS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "video/mp4": "mp4", "video/quicktime": "mov" };
const VIDEO = 150 * 1024 * 1024;

/**
 * Two ways in. A picture is small, so it comes here (PUT). A video is too big for a Vercel function,
 * so the browser asks for a signed address (POST) and sends it straight to Blob storage.
 */
export async function PUT(request: Request) {
  if (!(await allowed(request))) return Response.json({ error: "Please log in again.", login: true }, { status: 401 });
  const q = new URL(request.url).searchParams;
  const post = q.get("post") || "";
  const n = Number(q.get("n"));
  const type = request.headers.get("content-type") || "";
  if (!/^g?\d{1,20}$/.test(post) || !Number.isInteger(n) || n < 1 || !KINDS[type]) return Response.json({ error: "Wrong file." }, { status: 400 });
  try {
    return Response.json({ url: await saveMedia(post, n, KINDS[type], Buffer.from(await request.arrayBuffer()), type) });
  } catch (error) {
    console.error("Upload failed", error);
    return Response.json({ error: "The file was not saved." }, { status: 502 });
  }
}

export async function POST(request: Request) {
  if (!(await allowed(request))) return Response.json({ error: "Please log in again.", login: true }, { status: 401 });
  if (!onVercelBlob()) return Response.json({ error: "No Blob store" }, { status: 503 });
  try {
    const answer = await handleUploadPresigned({
      body: (await request.json()) as HandleUploadPresignedBody,
      request,
      getSignedToken: async (pathname) => {
        if (!/^blog\/media\/g?\d{1,20}\/\d{1,20}\.(mp4|mov)$/.test(pathname)) throw new Error("Wrong name");
        const limits = { allowedContentTypes: ["video/mp4", "video/quicktime"], maximumSizeInBytes: VIDEO };
        return {
          token: await issueSignedToken({ pathname, operations: ["put"], validUntil: Date.now() + 30 * 60 * 1000, ...limits }),
          urlOptions: { ...limits, cacheControlMaxAge: 31_536_000 },
        };
      },
    });
    return Response.json(answer);
  } catch (error) {
    console.error("Video address failed", error);
    return Response.json({ error: "The video was not accepted." }, { status: 400 });
  }
}
