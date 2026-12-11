const clip = (s, n) => String(s || "").slice(0, n);

exports.handler = async (event) => {
  const json = (code, obj) => ({ statusCode: code, headers: { "Content-Type": "application/json" }, body: JSON.stringify(obj) });
  if (event.httpMethod !== "POST") return json(405, { error: "POST kerak" });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json(500, { error: "ANTHROPIC_API_KEY sozlanmagan" });

  let w;
  try { w = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "noto'g'ri so'rov" }); }
  const h = clip(w.h, 12);
  if (!h) return json(400, { error: "so'z yo'q" });

  const prompt =
`Siz xitoy tili o'qituvchisisiz. O'zbek tilida (lotin yozuvida) javob bering, qisqa va sodda.
So'z: ${h} (${clip(w.p, 40)})
Inglizcha: ${clip(w.e, 200)}
Lug'atdagi o'zbekcha tarjima (mashina tarjimasi, xato bo'lishi mumkin): ${clip(w.u, 200)}

Quyidagini yozing:
1) To'g'ri o'zbekcha ma'nosi (lug'atdagi tarjima xato bo'lsa, shuni ayting).
2) Qanday ishlatilishi, 1-2 gap.
3) Ikkita misol gap: xitoycha, pinyin, o'zbekcha.
Belgilar (markdown) ishlatmang.`;

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 500, messages: [{ role: "user", content: prompt }] }),
    });
    const d = await r.json();
    if (!r.ok) return json(502, { error: "AI xatosi" });
    const text = (d.content || []).filter(b => b.type === "text").map(b => b.text).join("\n").trim();
    return json(200, { text });
  } catch {
    return json(502, { error: "AI bilan ulanib bo'lmadi" });
  }
};
