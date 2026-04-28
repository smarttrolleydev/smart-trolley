export async function GET() {
  const TOKEN = "mp1D_AZD6PVfucyVJsRIhbmKBb3LWSIO";

  try {
    await fetch(
      `https://blynk.cloud/external/api/update?token=${TOKEN}&V2=1`
    );

    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false });
  }
}