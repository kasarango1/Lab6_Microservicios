Auth.requireLoginOrRedirect();

const who = document.getElementById('who');
const form = document.getElementById('formProduct');
const msg = document.getElementById('prodMsg');
const body = document.getElementById('tblBody');
const reload = document.getElementById('btnReload');

who.textContent = `${Auth.username()} (${Auth.userId()})`;

async function list(){
  body.innerHTML = '';
  const r = await fetch(API.PRODUCTS);
  const items = await r.json();
  items.forEach(p=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${p.name}</td><td>${p.description||''}</td><td>${p.price}</td><td>${p.stock}</td>`;
    body.appendChild(tr);
  });
}

form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  msg.textContent='';
  const data = Object.fromEntries(new FormData(form).entries());
  data.price = Number(data.price);
  data.stock = Number(data.stock);
  try{
    const r = await fetch(API.PRODUCTS, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    const j = await r.json();
    if(!r.ok) throw new Error(j.error || 'Error creando producto');
    msg.textContent = `Creado: ${j.name}`;
    msg.className='ok';
    form.reset();
    await list();
  }catch(err){
    msg.textContent = err.message;
    msg.className='err';
  }
});

reload.addEventListener('click', list);
list();
