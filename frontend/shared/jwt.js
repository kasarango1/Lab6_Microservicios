window.decodeJwt = function(token){
  const parts = token.split('.');
  if(parts.length !== 3) return null;

  const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const json = atob(base64);
  try { return JSON.parse(json); } catch { return null; }
};
