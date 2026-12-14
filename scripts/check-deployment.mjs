const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key,
  VITE_MOTUS_WHATSAPP_NUMBER: phone } = process.env;

if (url && (!URL.canParse(url) || new URL(url).protocol !== 'https:')) {
  throw new Error('Set VITE_SUPABASE_URL to the HTTPS project URL in Vercel.');
}
if (key && !key.startsWith('sb_publishable_')) {
  throw new Error('Set VITE_SUPABASE_PUBLISHABLE_KEY to a Supabase publishable key.');
}
if (!url || !key) {
  console.warn('Building the website with online booking disabled. Set both Supabase variables to enable it.');
}
if (phone && !/^[1-9]\d{7,14}$/.test(phone)) {
  throw new Error('Use international digits only for VITE_MOTUS_WHATSAPP_NUMBER.');
}
