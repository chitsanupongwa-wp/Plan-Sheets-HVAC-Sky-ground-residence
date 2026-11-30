const crypto = require('crypto');
const { sb, isEditor, SUPABASE_URL } = require('./_lib');
const EXT = { 'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!isEditor(req)) return res.status(401).json({ error: 'unauthorized' });
  const ext = EXT[(req.body || {}).type];
  if (!ext) return res.status(400).json({ error: 'type' });
  const id = Date.now() + '-' + crypto.randomBytes(6).toString('hex') + '.' + ext;
  try {
    const r = await sb('/storage/v1/object/upload/sign/drawings/' + id, { method: 'POST' });
    if (!r.ok) return res.status(502).json({ error: 'storage' });
    const j = await r.json();
    const u = String(j.url || '');
    const uploadUrl = /^https?:/.test(u) ? u : SUPABASE_URL() + '/storage/v1' + (u.startsWith('/') ? '' : '/') + u;
    res.json({ id, uploadUrl });
  } catch (e) { res.status(500).json({ error: 'server' }); }
};
