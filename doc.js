const { sb, isEditor, PATH_OK } = require('./_lib');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const p = String(req.query.p || '');
      if (!PATH_OK(p)) return res.status(400).json({ error: 'bad path' });
      const r = await sb('/rest/v1/plan_docs?path=eq.' + encodeURIComponent(p) + '&select=data');
      if (!r.ok) return res.status(502).json({ error: 'db' });
      const rows = await r.json();
      return res.json(rows.length ? { exists: true, data: rows[0].data } : { exists: false });
    }
    if (req.method === 'POST') {
      if (!isEditor(req)) return res.status(401).json({ error: 'unauthorized' });
      const { p, data } = req.body || {};
      if (!PATH_OK(p) || typeof data !== 'object' || data === null) return res.status(400).json({ error: 'bad body' });
      const r = await sb('/rest/v1/plan_docs?on_conflict=path', {
        method: 'POST',
        headers: { 'content-type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({ path: p, data, updated_at: new Date().toISOString() })
      });
      if (!r.ok) return res.status(502).json({ error: 'db' });
      return res.json({ ok: true });
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({ error: 'server' }); }
};
