export const dynamic = "force-dynamic";

/** Liveness probe for Docker and Coolify. */
export function GET() {
  return Response.json(
    { status: "ok", uptime: Math.round(process.uptime()), timestamp: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
