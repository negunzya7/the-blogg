import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';
export const runtime = 'nodejs';
let queue = Promise.resolve();
export async function POST(request) {
  let email;
  try { email = (await request.json()).email?.trim().toLowerCase(); } catch {}
  if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: 'Enter a valid email address.' }, { status: 400 });
  const save = queue.then(async () => {
    const dir = join(process.cwd(), '.data');
    const file = join(dir, 'subscribers.json');
    await mkdir(dir, { recursive: true });
    let subscribers = [];
    try { subscribers = JSON.parse(await readFile(file, 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (subscribers.includes(email)) return 'This email is already registered.';
    subscribers.push(email);
    await writeFile(file + '.tmp', JSON.stringify(subscribers, null, 2), { mode: 0o600 });
    await rename(file + '.tmp', file);
    return 'Your email has been registered.';
  });
  queue = save.catch(() => {});
  try { return Response.json({ message: await save }); } catch { return Response.json({ error: 'Unable to save your email right now.' }, { status: 500 }); }
}
