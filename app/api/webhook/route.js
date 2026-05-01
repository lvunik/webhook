export async function GET(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ipAddress =
    forwardedFor?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  console.log("Client IP:", ipAddress);

  return Response.json({
    ipAddress,
  });
}
