const { SUPABASE_URL } = require('./_lib');
module.exports = (req, res) => {
  const id = String(req.query.id || '');
  if (!/^[\w.\-]+$/.test(id)) return res.status(400).end();
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.redirect(302, SUPABASE_URL() + '/storage/v1/object/public/drawings/' + id);
};
