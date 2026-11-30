const crypto = require('crypto');
const URL_ = () => (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const KEY = () => process.env.SUPABASE_SERVICE_KEY || '';
exports.sb = (path, opt = {}) => fetch(URL_() + path, Object.assign({}, opt, {
  headers: Object.assign({ apikey: KEY(), Authorization: 'Bearer ' + KEY() }, opt.headers || {})
}));
exports.SUPABASE_URL = URL_;
exports.isEditor = (req) => {
  const pw = String(req.headers['x-edit-password'] || ''), real = String(process.env.EDIT_PASSWORD || '');
  if (!real || !pw) return false;
  const a = crypto.createHash('sha256').update(pw).digest(), b = crypto.createHash('sha256').update(real).digest();
  return crypto.timingSafeEqual(a, b);
};
exports.PATH_OK = (p) => /^(plan\/master|sheets\/f[1-6]-(duct|refrig|elec))$/.test(p || '');
