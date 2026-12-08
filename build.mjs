import { mkdir, copyFile, cp } from 'node:fs/promises';
// Publish only browser assets. Server code and environment files stay private.
await mkdir('public', { recursive: true });
for (const file of ['index.html','style.css','app.js','characters.js','avatars.js','shinecon.js','README.md']) {
  await copyFile(file, `public/${file}`);
}
await cp('vendor', 'public/vendor', { recursive: true });
await cp('assets', 'public/assets', { recursive: true });
console.log('Browser assets built in public/. AI endpoint: /api/chat');
