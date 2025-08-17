const regForm = document.getElementById('formRegister');
const logForm = document.getElementById('formLogin');
const regMsg = document.getElementById('regMsg');
const logMsg = document.getElementById('logMsg');

if (Auth.isLogged()) {
  location.href = '../index.html';
}

regForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  regMsg.textContent = '';
  const data = Object.fromEntries(new FormData(regForm).entries());
  try{
    const r = await fetch(`${API.AUTH}/register`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    const j = await r.json();
    if(!r.ok) throw new Error(j.error || 'Error registrando');
    regMsg.textContent = j.message || 'Registrado';
    regMsg.className = 'ok';
  }catch(err){
    regMsg.textContent = err.message;
    regMsg.className = 'err';
  }
});

logForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  logMsg.textContent = '';
  const data = Object.fromEntries(new FormData(logForm).entries());
  try{
    const r = await fetch(`${API.AUTH}/login`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    const j = await r.json();
    if(!r.ok) throw new Error(j.error || 'Credenciales inválidas');
    Auth.save(j);
    
    const params = new URLSearchParams(location.search);
    const next = params.get('next');
    if (next) {
      location.href = next;
    } else {
      location.href = '../index.html';
    }
  }catch(err){
    logMsg.textContent = err.message;
    logMsg.className = 'err';
  }
});
