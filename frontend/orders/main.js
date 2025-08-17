Auth.requireLoginOrRedirect();

const who = document.getElementById('who');
who.textContent = `${Auth.username()} (${Auth.userId()})`;

const sel = document.getElementById('selProduct');
const qty = document.getElementById('qty');
const add = document.getElementById('add');
const cartBody = document.getElementById('cartBody');
const totalEl = document.getElementById('total');
const place = document.getElementById('place');
const orderMsg = document.getElementById('orderMsg');
const reload = document.getElementById('reload');
const ordersBody = document.getElementById('ordersBody');
const toastEl = document.getElementById('toast');

let products = [];
let cart = [];

function toast(text){
  if(!toastEl) return;
  toastEl.textContent = text;
  toastEl.style.display = 'block';
  setTimeout(()=> toastEl.style.display = 'none', 3500);
}

function renderCart(){
  cartBody.innerHTML='';
  let total=0;
  cart.forEach((it,idx)=>{
    const sub = it.price * it.quantity;
    total += sub;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${it.quantity}</td><td>${it.price}</td><td>${sub.toFixed(2)}</td>
                    <td><button data-i="${idx}">Eliminar</button></td>`;
    cartBody.appendChild(tr);
  });
  totalEl.textContent = total.toFixed(2);
  cartBody.querySelectorAll('button').forEach(b=>{
    b.addEventListener('click', ()=>{ cart.splice(Number(b.dataset.i),1); renderCart(); });
  });
}

async function loadProducts(){
  const r = await fetch(API.PRODUCTS);
  products = await r.json();
  sel.innerHTML='';
  products.forEach(p=>{
    const o = document.createElement('option');
    o.value = p._id;
    o.textContent = `${p.name} ($${p.price})`;
    o.dataset.price = p.price;
    o.dataset.name = p.name;
    sel.appendChild(o);
  });
}

add.addEventListener('click', ()=>{
  const opt = sel.options[sel.selectedIndex];
  const item = {
    productId: opt.value,
    name: opt.dataset.name,
    price: Number(opt.dataset.price),
    quantity: Math.max(1, Number(qty.value)||1)
  };
  cart.push(item);
  renderCart();
});

place.addEventListener('click', async ()=>{
  orderMsg.textContent='';
  if(cart.length===0){ orderMsg.textContent='Carrito vacío'; orderMsg.className='err'; return; }

  const payload = { userId: Auth.userId(), username: Auth.username(), products: cart };
  try{
    const r = await fetch(API.ORDERS, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    const j = await r.json();
    if(!r.ok) throw new Error(j.error || 'Error creando la orden');

    orderMsg.textContent = `Orden creada. Total: $${j.order.total}`;
    orderMsg.className='ok';
    
    try{
      await fetch(`${API.NOTIFY}/order`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          userId: Auth.userId(),
          username: Auth.username(),
          total: j.order.total
        })
      });
      toast(`Notificación: Usuario ${Auth.username()} (${Auth.userId()}) hizo un pedido de $${j.order.total}.`);
    }catch{}

    cart = [];
    renderCart();
    await listOrders();
  }catch(err){
    orderMsg.textContent = err.message;
    orderMsg.className='err';
  }
});

async function listOrders(){
  const r = await fetch(`${API.ORDERS}/${Auth.userId()}`);
  const items = await r.json();
  ordersBody.innerHTML='';
  items.forEach(o=>{
    const tr = document.createElement('tr');
    const when = new Date(o.createdAt).toLocaleString();
    const itemsTxt = o.products.map(p=>`${p.name} x${p.quantity} ($${p.price})`).join(', ');
    tr.innerHTML = `<td>${when}</td><td>${itemsTxt}</td><td>$${o.total.toFixed(2)}</td>`;
    ordersBody.appendChild(tr);
  });
}

loadProducts();
listOrders();
