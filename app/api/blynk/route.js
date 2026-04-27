export async function GET() {

  const TOKEN = "mp1D_AZD6PVfucyVJsRIhbmKBb3LWSIO";

  const urls = [
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V0`,
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V1`,
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V4`,
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V5`,
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V6`,
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V7`,
    `https://blynk.cloud/external/api/get?token=${TOKEN}&V8`
  ];

  try {
    const responses = await Promise.all(urls.map(url => fetch(url)));

    const data = await Promise.all(responses.map(res => res.text()));

    return Response.json({
      total: data[0],
      product: data[1],
      items: data.slice(2)
    });

  } catch (error) {
    return Response.json({ error: "Failed to fetch" });
  }
}