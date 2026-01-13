import { GoogleGenAI } from "@google/genai";
import { CopywritingRequest } from '../types';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCopywriting = async (request: CopywritingRequest): Promise<string> => {
  const model = "gemini-3-flash-preview";

  const prompt = `
    Bertindaklah sebagai ahli pemasaran digital dan copywriter profesional Indonesia.
    Tugas Anda adalah membuat materi promosi (copywriting) yang menarik untuk produk afiliasi berikut:
    
    Nama Produk: ${request.productName}
    Deskripsi Produk: ${request.productDescription}
    
    Target Platform: ${request.platform}
    Gaya Bahasa (Tone): ${request.tone}
    
    Instruksi Khusus:
    1. Gunakan Bahasa Indonesia yang natural dan persuasif.
    2. Sertakan Call to Action (CTA) yang kuat di akhir.
    3. Jika untuk TikTok/Instagram, sertakan hashtag yang relevan.
    4. Jika untuk WhatsApp, buat format yang mudah dibaca (paragraf pendek).
    5. Fokus pada manfaat (benefits) bukan hanya fitur.
    
    Hasil yang diharapkan hanya teks copywriting saja, tanpa pengantar lain.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
        topK: 40,
      }
    });

    return response.text || "Maaf, gagal membuat konten saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan saat menghubungi AI. Pastikan API Key valid.";
  }
};

export const askMentorAI = async (question: string): Promise<string> => {
    const model = "gemini-3-flash-preview";
    
    const prompt = `
      Anda adalah "Mentor Kampung", seorang pembimbing bisnis online yang ramah, bijaksana, dan sangat mengerti pasar Indonesia.
      Jawablah pertanyaan dari seorang pemula afiliasi ini dengan bahasa yang mudah dimengerti, menyemangati, dan taktis.
      
      Pertanyaan: ${question}
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });
        return response.text || "Maaf, Mentor sedang istirahat sebentar.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Gagal terhubung ke Mentor AI.";
    }
}