const crypto = require('crypto');
const URL_ = () => (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const KEY = () => process.env.SUPABASE_SERVICE_KEY || '';
exports.sb = (path, opt = {}) => fetch(URL_() + path, Object.assign({}, opt, {
  headers: Object.assign({ apikey: KEY(), Authorization: 'Bearer ' + KEY() }, opt.headers || {})
}));
exports.SUPABASE_URL = URL_;
// Edit password is stored as a SHA-256 hash (not plain text). If EDIT_PASSWORD is set in Vercel, it is ignored.
const PASSWORD_SHA256 = 'b4b2b89d93822a89679e7b539829b55da117a6a84d8b779ca463a5c3302cf771';
exports.isEditor = (req) => {
  const pw = String(req.headers['x-edit-password'] || '');
  if (!pw) return false;
  const a = crypto.createHash('sha256').update(pw).digest(), b = Buffer.from(PASSWORD_SHA256, 'hex');
  return crypto.timingSafeEqual(a, b);
};
exports.PATH_OK = (p) => /^(plan\/master|sheets\/f[1-6]-(duct|refrig|elec))$/.test(p || '');
