export async function GET() {
  try {
    const TOKEN = "mp1D_AZD6PVfucyVJsRIhbmKBb3LWSIO";

    const [v0, v4, v5, v6, v7, v8] = await Promise.all([
      fetch(`https://blynk.cloud/external/api/get?token=${TOKEN}&V0`).then(r => r.text()),
      fetch(`https://blynk.cloud/external/api/get?token=${TOKEN}&V4`).then(r => r.text()),
      fetch(`https://blynk.cloud/external/api/get?token=${TOKEN}&V5`).then(r => r.text()),
      fetch(`https://blynk.cloud/external/api/get?token=${TOKEN}&V6`).then(r => r.text()),
      fetch(`https://blynk.cloud/external/api/get?token=${TOKEN}&V7`).then(r => r.text()),
      fetch(`https://blynk.cloud/external/api/get?token=${TOKEN}&V8`).then(r => r.text()),
    ]);

    const items = [v4, v5, v6, v7, v8]
      .map(i => i.replace(/"/g, "").trim())
      .filter(i => i && i !== "0");

    return Response.json({
      total: Number(v0) || 0,
      items
    });

  } catch (err) {
    return Response.json({
      total: 0,
      items: [],
      error: err.message
    });
  }
}