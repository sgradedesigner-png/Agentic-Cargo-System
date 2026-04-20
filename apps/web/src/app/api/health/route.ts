export async function GET() {
  return Response.json({
    service: "cargo-ai-web",
    status: "ok",
    timestamp: new Date().toISOString()
  });
}

