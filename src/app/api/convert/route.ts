export async function POST(req: Request) {
  const data = await req.formData().catch(() => null);
  const file = data?.get("file");
  if (
    !file ||
    typeof file === "string" ||
    !file.type.startsWith("image/") ||
    !file.size
  ) {
    return Response.json({ error: "Select an image" }, { status: 400 });
  }

  const appId = process.env.MATHPIX_APP_ID;
  const appKey = process.env.MATHPIX_APP_KEY;
  if (!appId || !appKey) {
    return Response.json({ error: "Conversion unavailable" }, { status: 503 });
  }

  const body = new FormData();
  body.append("file", file);
  body.append(
    "options_json",
    JSON.stringify({
      math_inline_delimiters: ["$", "$"],
      rm_spaces: true,
    }),
  );

  try {
    const response = await fetch("https://api.mathpix.com/v3/text", {
      method: "POST",
      headers: { app_id: appId, app_key: appKey },
      body,
      signal: AbortSignal.timeout(30000),
    });
    if (response.ok) {
      const result = await response.json();
      if (typeof result?.text === "string") {
        return Response.json({ text: result.text });
      }
    }
  } catch {
    // Keep provider details and credentials out of client responses.
  }
  return Response.json({ error: "Unable to convert image" }, { status: 502 });
}
