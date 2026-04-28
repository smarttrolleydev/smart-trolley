export async function GET() {
  const TOKEN = "mp1D_AZD6PVfucyVJsRIhbmKBb3LWSIO";

  try {
    await fetch(
      `https://blynk.cloud/external/api/update?token=${TOKEN}&V3=1`
    );

    await fetch(
      `https://blynk.cloud/external/api/update?token=${TOKEN}&V3=0`
    );

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ success: false });
  }
}