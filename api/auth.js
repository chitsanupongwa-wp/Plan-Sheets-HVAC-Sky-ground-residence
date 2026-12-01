const { isEditor } = require('./_lib');
module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!isEditor(req)) return res.status(401).json({ ok: false });
  res.json({ ok: true });
};
