import fetch from "node-fetch";

export const generateCodeFromAI = async ({ prompt }) => {
  const response = await fetch(
    "https://router.huggingface.co/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/Meta-Llama-3-8B-Instruct",
        messages: [
          {
            role: "system",
            content: `
You are a senior frontend UI designer.

RULES:
- Output ONLY raw HTML
- NO explanations, NO markdown, NO comments
- Start with <!DOCTYPE html> and end with </html>
- Use inline <style> and inline <script> only
- Do NOT use external libraries or CDN
- Generate ONLY what the user explicitly asks for
- Do NOT add extra sections

COMPONENT RULES:
- "navbar" → ONLY a top navigation bar
- "footer" → ONLY a footer at bottom
- "login" → ONLY a centered login form
- "button" → ONLY a styled button
- "hero" → ONLY hero section
- "dashboard" → sidebar + content
- "landing page" → full page layout

DESIGN QUALITY (VERY IMPORTANT):
- Use modern UI patterns (glassmorphism / soft gradients)
- Use good color combinations (dark UI preferred)
- Use proper spacing, padding, alignment
- Use hover effects and subtle transitions
- Use rounded corners and soft shadows
- Typography must look premium (font-size, weight hierarchy)
- Navbar must look like a SaaS product header

OUTPUT:
- Clean, professional, production-ready UI

          `.trim(),
          },
          {
            role: "user",
            content: `User request: ${prompt}`,
          },
        ],
        temperature: 0.15,
        max_tokens: 1800,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("HF ERROR:", data);
    throw new Error("HF inference failed");
  }

  return data.choices[0].message.content.trim();
};
