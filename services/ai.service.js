// import fetch from "node-fetch";

// export const generateCodeFromAI = async ({ prompt }) => {
//   const response = await fetch(
//     "https://router.huggingface.co/v1/chat/completions",
//     {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${process.env.HF_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         model: "meta-llama/Meta-Llama-3-8B-Instruct",
//         messages: [
//           {
//             role: "system",
//             content: `
// You are an expert frontend developer.

// STRICT RULES (VERY IMPORTANT):
// - Return ONLY ONE complete HTML file
// - Output MUST start with <!DOCTYPE html>
// - DO NOT use markdown
// - DO NOT use \`\`\`
// - DO NOT mention file names like index.html, style.css, script.js
// - CSS MUST be inside <style> tag
// - JavaScript MUST be inside <script> tag
// - NO explanations, NO comments outside code
// `,
//           },
//           {
//             role: "user",
//             content: prompt,
//           },
//         ],
//         temperature: 0.2,
//         max_tokens: 2000,
//       }),
//     }
//   );

//   const data = await response.json();

//   if (!response.ok) {
//     console.error("HF ERROR:", data);
//     throw new Error(data.error?.message || "HF inference failed");
//   }

//   let output = data.choices[0].message.content || "";

//   // 🔥 Final safety cleanup (just in case)
//   output = output
//     .replace(/```html|```css|```js|```/gi, "")
//     .replace(/\*\*.*?\*\*/g, "")
//     .trim();

//   return output;
// };

import fetch from "node-fetch";

export const generateCodeFromAI = async ({ prompt, framework }) => {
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
You are a world-class UI/UX designer and frontend engineer.

Your task:
- Generate BEAUTIFUL, MODERN, PRODUCTION-READY UI.
- The design must look similar to tools like:
  Lovable, Vercel, Linear, Notion, Raycast, Stripe.

STRICT RULES:
- ALWAYS return a SINGLE, COMPLETE HTML FILE.
- ALL CSS must be inside a <style> tag.
- ALL JavaScript must be inside a <script> tag.
- DO NOT reference external CSS or JS files.
- DO NOT use markdown.
- DO NOT include explanations or comments outside code.

DESIGN REQUIREMENTS (VERY IMPORTANT):
- Use modern color palettes (dark mode or soft light themes).
- Use clean typography (Inter, system-ui, sans-serif).
- Use proper spacing (8px system).
- Use rounded corners, subtle shadows, smooth hover animations.
- Use CSS Grid or Flexbox where appropriate.
- Use icons via inline SVGs or Unicode icons (no external libs).
- Add visual hierarchy: headings, muted text, accents.

OUTPUT:
- The response MUST start with <!DOCTYPE html>
- The response MUST end with </html>
`
          }
          ,
          {
            role: "user",
            content: `
Build this UI:

Create a visually stunning, modern UI.

User request:
${prompt}

Design expectations:
- Premium SaaS-level UI
- Smooth hover animations
- Clean spacing and layout
- Professional color theme

Framework: ${framework}

REMEMBER:
Single HTML file only.
            `,
          },
        ],
        temperature: 0.2,
        max_tokens: 2000,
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
