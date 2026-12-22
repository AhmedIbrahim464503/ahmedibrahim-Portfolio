/**
 * Vercel Serverless Live Resume Proxy (/api/resume)
 *
 * Zero-redeploy Google Drive Resume Sync:
 * Set GDRIVE_RESUME_FILE_ID (or VITE_GDRIVE_RESUME_ID) in your Vercel Project Environment Variables
 * to your Google Drive Resume File ID (shared as "Anyone with the link -> Viewer").
 * Whenever you upload a new version in Google Drive or overwrite via Google Drive Desktop,
 * every visitor immediately previews and downloads the latest PDF without a git push!
 *
 * Falls back cleanly to /Ahmed_Ibrahim_Resume.pdf when no Google Drive ID is configured.
 */
export default async function handler(req, res) {
  const fileId = process.env.GDRIVE_RESUME_FILE_ID || process.env.VITE_GDRIVE_RESUME_ID;
  const isDownload = req.query && req.query.download === "1";

  if (!fileId) {
    res.writeHead(302, { Location: "/Ahmed_Ibrahim_Resume.pdf" });
    res.end();
    return;
  }

  const driveUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;

  try {
    const upstream = await fetch(driveUrl, { redirect: "follow" });
    const contentType = upstream.headers.get("content-type") || "";

    if (!upstream.ok || !contentType.includes("pdf")) {
      res.writeHead(302, { Location: "/Ahmed_Ibrahim_Resume.pdf" });
      res.end();
      return;
    }

    const arrayBuffer = await upstream.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `${isDownload ? "attachment" : "inline"}; filename="Ahmed_Ibrahim_Resume.pdf"`
    );
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    res.status(200).send(buffer);
  } catch (_err) {
    res.writeHead(302, { Location: "/Ahmed_Ibrahim_Resume.pdf" });
    res.end();
  }
}
