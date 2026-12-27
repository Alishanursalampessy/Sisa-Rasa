// Model bisa diganti lewat environment tanpa mengubah kode.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
// Kirim satu pertanyaan ke Gemini dan baca jawabannya sebagai JSON. Hanya untuk server.
export async function tanyaGemini(instruksi, pertanyaan) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
        body: JSON.stringify({
            system_instruction: { parts: [{ text: instruksi }] },
            contents: [{ parts: [{ text: pertanyaan }] }],
            generationConfig: { responseMimeType: "application/json" },
        }),
        signal: AbortSignal.timeout(25_000),
    });
    if (!res.ok) throw new Error(`Gemini menolak permintaan (${res.status})`);
    const jawaban = await res.json();
    return JSON.parse(jawaban.candidates[0].content.parts.map((p) => p.text ?? "").join(""));
}