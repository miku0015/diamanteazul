/* js/script.js */ (function(){ // Simple cart implementation using localStorage const CART_KEY = 'diamante_cart_v1'; function loadCart(){ try{return JSON.parse(localStorage.getItem(CART_KEY))||[];}catch(e){return []} } function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartUI()} function updateCartUI(){ const cart = loadCart(); const count = cart.reduce((s,i)=>s+i.qty,0); const els = document.querySelectorAll('#cart-count, #cart-count-2, #cart-count-3, #cart-count-4'); els.forEach(el=>{if(el) el.textContent = count}); // update modal lists if present const list = document.getElementById('cart-items') || document.getElementById('cart-items-2'); const totalEl = document.getElementById('cart-total') || document.getElementById('cart-total-2'); if(list){list.innerHTML = ''; let total = 0; cart.forEach(item=>{ const li = document.createElement('li'); li.textContent = ${item.name} — R$ ${Number(item.price).toFixed(2)} x ${item.qty}; list.appendChild(li); total += item.price * item.qty; }); if(totalEl) totalEl.textContent = Total: R$ ${total.toFixed(2)}; } }

function addToCart(id,name,price){ const cart = loadCart(); const found = cart.find(i=>i.id===id); if(found){found.qty += 1} else {cart.push({id,name,price:Number(price),qty:1})} saveCart(cart); }

// attach click handlers to products document.addEventListener('click', function(e){ const prod = e.target.closest('.product'); if(prod){ const id = prod.dataset.id; const name = prod.dataset.name; const price = prod.dataset.price; if(id && name && price){ addToCart(id,name,price); alert(${name} adicionado ao carrinho.); } } });

// Cart modal toggles function setupCartButtons(){ const btns = document.querySelectorAll('#cart-btn, #cart-btn-2, #cart-btn-3, #cart-btn-4'); btns.forEach(btn=>{ if(!btn) return; btn.addEventListener('click', function(){ const modal = document.getElementById('cart-modal') || document.getElementById('cart-modal-2'); if(!modal) return; const shown = modal.getAttribute('aria-hidden') === 'false'; modal.setAttribute('aria-hidden', !shown); modal.style.display = shown ? 'none' : 'block'; updateCartUI(); }); });

// close/clear buttons
const clear = document.getElementById('clear-cart-btn') || document.getElementById('clear-cart-btn-2');
if(clear) clear.addEventListener('click', ()=>{localStorage.removeItem(CART_KEY);updateCartUI()});
const close = document.getElementById('close-cart-btn') || document.getElementById('close-cart-btn-2');
if(close) close.addEventListener('click', ()=>{const m=document.getElementById('cart-modal')||document.getElementById('cart-modal-2'); if(m){m.setAttribute('aria-hidden','true');m.style.display='none'}});

}

// VIP form submit document.addEventListener('DOMContentLoaded', function(){ updateCartUI(); setupCartButtons(); const vipForm = document.getElementById('vip-form'); if(vipForm){ vipForm.addEventListener('submit', function(ev){ ev.preventDefault(); // gather and show a simple confirmation (in real site, submit to server) const data = new FormData(vipForm); const obj = {}; for(const [k,v] of data.entries()){ obj[k]=v } alert('Cadastro VIP recebido. Obrigado, ' + (obj.nome||'cliente') + '!'); vipForm.reset(); }); } });

})();