import { get, put, del, list } from '@vercel/blob';
const OPT = { access: 'private' };
export async function readJSON(path) {
  try {
    const r = await get(path, { ...OPT, useCache: false });
    return r?.stream ? await new Response(r.stream).json() : null;
  } catch (e) { if (e?.name === 'BlobNotFoundError') return null; throw e; }
}
export const writeJSON = (path, data, overwrite = true) =>
  put(path, JSON.stringify(data), { ...OPT, allowOverwrite: overwrite, contentType: 'application/json' });
export const remove = path => del(path);
export const listPaths = async prefix => (await list({ prefix, limit: 100 })).blobs.map(b => b.pathname);
