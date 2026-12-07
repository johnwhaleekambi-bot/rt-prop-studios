const TELEGRAM = "https://t.me/Rtpropstudios";
// Add your WhatsApp number in international format (digits only) below to enable WhatsApp ordering.
const WHATSAPP_NUMBER = "";
const PAYPAL_EMAIL_OR_LINK = ""; // Add your PayPal.me link or PayPal email before publishing.
let cart = [];
const $ = (s) => document.querySelector(s);
const money = (n) => "$" + Number(n).toLocaleString("en-US");
$("#year").textContent = new Date().getFullYear();

function openCart(){ $("#cartDrawer").classList.add("open"); $("#cartOverlay").classList.add("open"); }
function closeCart(){ $("#cartDrawer").classList.remove("open"); $("#cartOverlay").classList.remove("open"); }
$("#cartOpen").addEventListener("click",openCart);
$("#cartClose").addEventListener("click",closeCart);
$("#cartOverlay").addEventListener("click",closeCart);
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));

function renderCart(){
  $("#cartCount").textContent = cart.reduce((s,i)=>s+i.qty,0);
  $("#cartTotal").textContent = money(cart.reduce((s,i)=>s+i.price*i.qty,0));
  $("#cartItems").innerHTML = cart.length ? cart.map((i,n)=>`<div class="cart-item"><div><strong>${i.name}</strong><small>${money(i.price)} each</small></div><div class="qty-controls"><button data-dec="${n}" aria-label="Decrease quantity">−</button><b>${i.qty}</b><button data-inc="${n}" aria-label="Increase quantity">+</button><button data-remove="${n}" aria-label="Remove item">×</button></div></div>`).join("") : '<p class="cart-empty">Your cart is empty.</p>';
  $("#cartItems").querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{cart[+b.dataset.inc].qty++;renderCart()});
  $("#cartItems").querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const i=cart[+b.dataset.dec];i.qty--;if(i.qty<1)cart.splice(+b.dataset.dec,1);renderCart()});
  $("#cartItems").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);renderCart()});
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
document.querySelectorAll(".add-button[data-name]").forEach(b=>b.addEventListener("click",()=>{const name=b.dataset.name,price=Number(b.dataset.price);const found=cart.find(i=>i.name===name);found?found.qty++:cart.push({name,price,qty:1});renderCart();toast("ADDED TO YOUR CART")}));

function sendMessage(message){
  const encoded=encodeURIComponent(message);
  if(WHATSAPP_NUMBER){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`,"_blank","noopener");}
  else {window.open(`${TELEGRAM}?text=${encoded}`,"_blank","noopener");}
}
$("#customForm").addEventListener("submit",e=>{
  e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());
  sendMessage(`Hello RT Prop Studios, I would like a custom order.\nName: ${d.name}\nContact: ${d.contact}\nItem: ${d.item}\nBudget: ${d.budget||"Not specified"}\nDesign details: ${d.details}`);
});
$("#checkoutButton").addEventListener("click",()=>{
  if(!cart.length){toast("YOUR CART IS EMPTY");return}
  const lines=cart.map(i=>`${i.qty} x ${i.name} — ${money(i.price*i.qty)}`).join("\n");
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  sendMessage(`Hello RT Prop Studios, I would like to inquire about this order:\n${lines}\nEstimated subtotal: ${money(total)}\nPlease confirm availability, final price and shipping to my country before I make payment.`);
});
renderCart();
