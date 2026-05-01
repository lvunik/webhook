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

export async function POST(request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress =
      forwardedFor?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    const contentType = request.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await request.json()
      : await request.text();

    console.log("Webhook received from IP:", ipAddress);
    console.log("Webhook payload:", payload);

    return Response.json(
      {
        ok: true,
        ipAddress,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Webhook handler failed:", error);

    return Response.json(
      {
        ok: false,
        error: "Invalid webhook request",
      },
      { status: 400 },
    );
  }
}
