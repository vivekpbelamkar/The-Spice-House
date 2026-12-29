// Replace this empty value with the restaurant's verified WhatsApp number,
// using country code and digits only (no +, spaces or dashes).
const WHATSAPP_NUMBER = "";
const liveContact = /^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER);

// Edit this list to change dishes, categories, descriptions and prices.
const menu = [
 {name:"Butter Chicken",price:299,category:"Mains",diet:"Non-vegetarian",description:"Tandoor-grilled chicken in a silky tomato and butter gravy.",image:"butter-chicken.jpg"},
 {name:"Chicken Dum Biryani",price:249,category:"Rice & breads",diet:"Non-vegetarian",description:"Fragrant basmati, tender chicken and slow-cooked spices.",image:"biryani.jpg"},
 {name:"Paneer Tikka",price:229,category:"Starters",diet:"Vegetarian",description:"Charred paneer, peppers and onions with mint chutney.",image:"paneer.jpg"},
 {name:"Dal Makhani",price:219,category:"Mains",diet:"Vegetarian",description:"Black lentils simmered with cream and warm spices.",image:"dal-makhani.jpg"},
 {name:"Garlic Naan",price:69,category:"Rice & breads",diet:"Vegetarian",description:"Fluffy tandoor bread brushed with garlic butter.",image:"garlic-naan.jpg"},
 {name:"Gulab Jamun",price:99,category:"Desserts & drinks",diet:"Vegetarian",description:"Warm milk dumplings in cardamom-scented syrup.",image:"gulab-jamun.jpg"},
 {name:"Mango Lassi",price:119,category:"Desserts & drinks",diet:"Vegetarian",description:"Chilled mango and yoghurt, gently sweetened.",image:"mango-lassi.jpg"},
 {name:"Onion Pakora",price:149,category:"Starters",diet:"Vegetarian",description:"Golden onion fritters with a tangy dipping chutney.",image:"onion-pakora.jpg"}
];
// The cart stores only dish names and quantities, not customer details.
const CART_KEY = "spice-house-cart-v1";
const MAX_QUANTITY = 99;
let cart = Object.create(null);
try {
 const saved = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
 for (const d of menu) {
  const quantity = saved?.[d.name];
  if (Number.isInteger(quantity) && quantity > 0) cart[d.name] = Math.min(quantity,MAX_QUANTITY);
 }
} catch { /* Storage can be unavailable in private browsing. */ }
const money = amount => "₹" + amount.toLocaleString("en-IN");
const countItems = () => menu.reduce((sum,d)=>sum+(cart[d.name]||0),0);
const totalPrice = () => menu.reduce((sum,d)=>sum+d.price*(cart[d.name]||0),0);
function changeQuantity(name,change) {
 const dish = menu.find(d=>d.name===name);
 if (!dish) return;
 const quantity = Math.max(0,Math.min(MAX_QUANTITY,(cart[name]||0)+change));
 if (quantity) cart[name] = quantity;
 else delete cart[name];
 storeAndRender();
 document.querySelector("#cart-announcement").textContent = name + ": " + quantity + " in your cart.";
}
function storeAndRender(){
 try { localStorage.setItem(CART_KEY,JSON.stringify(cart)); } catch {}
 renderCart();
}
const filters=document.querySelector("#filters"), dishes=document.querySelector("#dishes");
const categories=["All dishes",...new Set(menu.map(d=>d.category)),"Vegetarian"];
let current="All dishes";
function showMenu(category){
 current=category;
 filters.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.textContent===category)));
 dishes.replaceChildren();
 const items=menu.filter(d=>category==="All dishes" || d.category===category || (category==="Vegetarian" && d.diet==="Vegetarian"));
 for(const d of items){
  const item=document.createElement("article");item.className="dish"+(d.image?"":" simple");
  if(d.image){const img=document.createElement("img");img.src=d.image;img.alt=d.name;img.loading="lazy";item.append(img);}
  const body=document.createElement("div");body.className="dish-body";
  const top=document.createElement("div");top.className="dish-top";
  const title=document.createElement("h3");title.textContent=d.name;
  const price=document.createElement("span");price.className="price";price.textContent="₹"+d.price;top.append(title,price);
  const desc=document.createElement("p");desc.textContent=d.description;
  const tag=document.createElement("span");tag.className="tag";tag.textContent=d.diet;
  const actions=document.createElement("div"); actions.className="dish-actions";
  const indicator=document.createElement("span");indicator.className="quantity-indicator";indicator.dataset.dish=d.name;
  indicator.textContent=cart[d.name] ? "In cart" : "";
  const add=document.createElement("button");add.type="button";add.className="button small";add.textContent="Add to cart";add.setAttribute("aria-label","Add "+d.name+" to cart");add.dataset.addDish=d.name;add.hidden=!!cart[d.name];
  add.addEventListener("click",()=>changeQuantity(d.name,1));
  const controls=document.createElement("div");
  controls.className="qty-controls";
  controls.dataset.menuQuantity=d.name;
  controls.setAttribute("role","group");
  controls.setAttribute("aria-label",d.name+" quantity");
  const minus=quantityButton(d,-1,"menu"), plus=quantityButton(d,1,"menu");
  const value=document.createElement("span");
  value.dataset.menuValue=d.name;
  value.textContent=cart[d.name]||0;
  controls.hidden=!cart[d.name];
  controls.append(minus,value,plus);
  actions.append(indicator,add,controls);body.append(top,desc,tag,actions);item.append(body);dishes.append(item);
 }
}
for(const cat of categories){const b=document.createElement("button");b.type="button";b.className="filter";b.textContent=cat;b.addEventListener("click",()=>showMenu(cat));filters.append(b);}
showMenu(current);

const toggle=document.querySelector(".mobile-toggle"),nav=document.querySelector("#nav");
function closeNav(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav();});

const dateInput=document.querySelector("#date"), timeInput=document.querySelector("#time");
function bengaluruNow(){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
 const get=k=>parts.find(p=>p.type===k).value;
 return {date:get("year")+"-"+get("month")+"-"+get("day"),time:get("hour")+":"+get("minute")};
}
dateInput.min=bengaluruNow().date;
function fillTimes(){
 const now=bengaluruNow();const selected=timeInput.value;
 timeInput.replaceChildren(new Option("Select time",""));
 for(let h=11;h<=21;h++)for(let m of [0,30]){
  let value=String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");
  if(dateInput.value===now.date && value<=now.time)continue;
  timeInput.add(new Option((h%12||12)+":"+String(m).padStart(2,"0")+(h>=12?" pm":" am"),value));
 }
 if([...timeInput.options].some(o=>o.value===selected))timeInput.value=selected;
}
dateInput.addEventListener("change",fillTimes);fillTimes();
const form=document.querySelector("#booking"), feedback=document.querySelector("#feedback");
function openWhatsApp(message){window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}
if(liveContact){
 document.querySelector("#booking-mode").textContent="Your enquiry will open in WhatsApp. Send it to the restaurant yourself. Only the restaurant can confirm availability.";
 document.querySelector("#booking-button").textContent="Continue to WhatsApp";
 document.querySelector("#contact-text").textContent="WhatsApp: +"+WHATSAPP_NUMBER;
}
form.addEventListener("submit",e=>{
 e.preventDefault();feedback.hidden=false;
 const data=Object.fromEntries(new FormData(form));const now=bengaluruNow();
 if(data.name.trim().length<2 || !/^\+?[0-9 ()-]+$/.test(data.phone) || data.phone.replace(/\D/g,"").length<10 || data.phone.replace(/\D/g,"").length>15){feedback.textContent="Please enter a valid name and phone number (10 to 15 digits).";return;}
 if(!data.date || !data.time || !data.guests || data.date<now.date || (data.date===now.date && data.time<=now.time)){feedback.textContent="Please select a future date and time in Bengaluru.";fillTimes();return;}
 const msg="Hello The Spice House, I'd like to enquire about a table.\nName: "+data.name.trim()+"\nPhone: "+data.phone+"\nDate: "+data.date+"\nTime: "+data.time+" IST\nGuests: "+data.guests+(data.notes.trim()?"\nNotes: "+data.notes.trim():"");
 if(liveContact){feedback.textContent="Continue in WhatsApp to send your enquiry. Your table is not confirmed.";openWhatsApp(msg);}
 else{feedback.textContent="Demo enquiry preview (not sent)\n\n"+msg+"\n\nNo reservation has been made.";}
});
document.querySelector("#whatsapp").addEventListener("click",()=>{
 if(liveContact)openWhatsApp("Hello The Spice House, I'd like to enquire about your restaurant.");
 else document.querySelector("#contact-status").textContent="Demo mode: a real business WhatsApp number must be configured first.";
});

// Shopping cart and order checkout
const cartItems=document.querySelector("#cart-items");
const orderForm=document.querySelector("#order-form");
const orderFeedback=document.querySelector("#order-feedback");
const previewOrder=document.querySelector("#preview-order");
const whatsappOrder=document.querySelector("#whatsapp-order");
const clearCart=document.querySelector("#clear-cart");

function quantityButton(d,change,location="cart"){
 const button=document.createElement("button");
 button.type="button";button.textContent=change===1?"+":"−";
 if(location==="menu"){
  button.dataset.menuDish=d.name;button.dataset.menuChange=String(change);
 }else{
  button.dataset.cartDish=d.name;button.dataset.cartChange=String(change);
 }
 button.setAttribute("aria-label",(change===1?"Increase ":"Decrease ")+d.name+" quantity");
 button.disabled=change===1 && cart[d.name]>=MAX_QUANTITY;
 button.addEventListener("click",()=>changeQuantity(d.name,change));
 return button;
}
function renderCart(){
 const active=document.activeElement;
 const focusDish=active?.dataset?.cartDish;
 const focusChange=active?.dataset?.cartChange;
 const menuFocusDish=active?.dataset?.addDish || active?.dataset?.menuDish;
 const menuFocusChange=active?.dataset?.menuChange || "1";
 cartItems.replaceChildren();
 for(const d of menu){
  const quantity=cart[d.name]||0;
  if(!quantity)continue;
  const row=document.createElement("div");row.className="cart-item";
  const img=document.createElement("img");img.src=d.image;img.alt="";
  const info=document.createElement("div");info.className="cart-item-info";
  const title=document.createElement("strong");title.className="cart-item-name";title.textContent=d.name;
  const unit=document.createElement("span");unit.className="cart-unit";unit.textContent=money(d.price)+" each";
  const controls=document.createElement("div");controls.className="qty-controls";
  controls.setAttribute("role","group");controls.setAttribute("aria-label",d.name+" quantity");
  const minus=quantityButton(d,-1), plus=quantityButton(d,1);
  const value=document.createElement("span");value.textContent=quantity;
  controls.append(minus,value,plus);info.append(title,unit,controls);
  const line=document.createElement("strong");line.className="cart-item-total";line.textContent=money(d.price*quantity);
  row.append(img,info,line);cartItems.append(row);
 }
 const count=countItems(),total=totalPrice();
 document.querySelectorAll("[data-cart-count]").forEach(el=>{el.textContent=count;});
 document.querySelectorAll(".quantity-indicator").forEach(el=>{el.textContent=cart[el.dataset.dish]?"In cart":"";});
 document.querySelectorAll("[data-add-dish]").forEach(el=>{el.hidden=!!cart[el.dataset.addDish];});
 document.querySelectorAll("[data-menu-quantity]").forEach(el=>{el.hidden=!cart[el.dataset.menuQuantity];});
 document.querySelectorAll("[data-menu-value]").forEach(el=>{el.textContent=cart[el.dataset.menuValue]||0;});
 document.querySelectorAll("[data-menu-dish]").forEach(el=>{
  const q=cart[el.dataset.menuDish]||0;
  el.disabled=el.dataset.menuChange==="1" ? q>=MAX_QUANTITY : q===0;
 });
 if(menuFocusDish){
  const buttons=[...dishes.querySelectorAll("[data-add-dish],[data-menu-dish]")];
  const target=cart[menuFocusDish]
   ? buttons.find(b=>b.dataset.menuDish===menuFocusDish && b.dataset.menuChange===menuFocusChange&&!b.disabled)
     || buttons.find(b=>b.dataset.menuDish===menuFocusDish&&!b.disabled)
   : buttons.find(b=>b.dataset.addDish===menuFocusDish);
  if(target && target!==active)target.focus({preventScroll:true});
 }
 document.querySelector("#cart-empty").hidden=count>0;
 clearCart.hidden=count===0;
 document.querySelector("#cart-strip").hidden=count===0;
 document.querySelector("#cart-strip-count").textContent=count+(count===1?" item":" items");
 document.querySelector("#cart-strip-total").textContent=money(total);
 document.querySelector("#cart-subtotal").textContent=money(total);
 document.querySelector("#cart-total").textContent=money(total);
 previewOrder.disabled=count===0;
 whatsappOrder.disabled=count===0 || !liveContact;
 orderFeedback.hidden=true;
 if(focusDish){
  const buttons=[...cartItems.querySelectorAll("button")];
  const same=buttons.find(b=>b.dataset.cartDish===focusDish && b.dataset.cartChange===focusChange && !b.disabled);
  (same || buttons[0] || document.querySelector("#cart .text-link"))?.focus({preventScroll:true});
 }
}
clearCart.addEventListener("click",()=>{
 cart=Object.create(null);storeAndRender();
 document.querySelector("#cart-announcement").textContent="Cart cleared.";
 document.querySelector("#cart .text-link").focus({preventScroll:true});
});
orderForm.addEventListener("input",()=>{orderFeedback.hidden=true;});
function getOrderMessage(){
 if(countItems()===0)return null;
 if(!orderForm.reportValidity())return null;
 const data=Object.fromEntries(new FormData(orderForm));
 if(data.name.trim().length<2){
  orderFeedback.hidden=false;orderFeedback.textContent="Please enter a name with at least two letters.";return null;
 }
 const lines=menu.filter(d=>cart[d.name]).map(d=>d.name+" × "+cart[d.name]+" = "+money(d.price*cart[d.name]));
 return "Hello The Spice House, I'd like to enquire about a takeaway order.\nName: "+data.name.trim()+"\n\n"+lines.join("\n")+"\n\nEstimated total: "+money(totalPrice())+(data.notes.trim()?"\nNotes: "+data.notes.trim():"");
}
orderForm.addEventListener("submit",event=>{
 event.preventDefault();
 const message=getOrderMessage();
 if(!message)return;
 orderFeedback.hidden=false;
 orderFeedback.textContent="Demo checkout preview (not sent)\n\n"+message+"\n\nNo order has been placed and no payment has been collected.";
});
whatsappOrder.addEventListener("click",()=>{
 if(!liveContact)return;
 const message=getOrderMessage();
 if(!message)return;
 openWhatsApp(message+"\nPlease confirm availability and final charges.");
 orderFeedback.hidden=false;orderFeedback.textContent="Continue in WhatsApp to send this enquiry. Your order is not confirmed.";
});
if(liveContact)document.querySelector("#order-mode").textContent="WhatsApp opens a prepared enquiry. Send it yourself and wait for the restaurant to confirm.";
renderCart();
