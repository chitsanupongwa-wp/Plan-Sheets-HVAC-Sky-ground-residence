const { sb, isEditor } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!isEditor(req)) return res.status(401).json({ error: 'unauthorized' });
  const id = String((req.body || {}).id || '');
  if (!/^\d+-[0-9a-f]+\.(pdf|png|jpg|webp)$/.test(id)) return res.json({ ok: true });
  try { await sb('/storage/v1/object/drawings/' + id, { method: 'DELETE' }); } catch (e) {}
  res.json({ ok: true });
};
