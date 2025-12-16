import { F as head, x as ensure_array_like, y as attr } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer) {
  let cartItems = [
    {
      id: "high-protein-ketchup",
      name: "High Protein Ketchup",
      price: 499,
      quantity: 2,
      image: "/images/products/ketchup.png"
    }
  ];
  let promoCode = "";
  let promoApplied = false;
  let promoDiscount = 0;
  let subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let shipping = subtotal >= 1e3 ? 0 : 99;
  let total = subtotal + shipping - promoDiscount;
  head("k7hhd7", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Shopping Cart - Flivo</title>`);
    });
  });
  $$renderer.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><h1 class="text-3xl lg:text-4xl font-bold text-white mb-8">Shopping Cart</h1> `);
  if (cartItems.length > 0) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<div class="grid lg:grid-cols-3 gap-8"><div class="lg:col-span-2 space-y-4"><!--[-->`);
    const each_array = ensure_array_like(cartItems);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      $$renderer.push(`<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-xl p-6 border border-[#3d3d3d] flex flex-col sm:flex-row gap-6"><div class="w-24 h-24 bg-[#1a1a1a] rounded-xl flex items-center justify-center flex-shrink-0"><div class="w-16 h-20 bg-gradient-to-b from-[#c84d2a] to-[#a03d20] rounded-xl flex items-center justify-center"><span class="text-white text-xs font-bold">F</span></div></div> <div class="flex-1"><div class="flex justify-between items-start"><div><h3 class="text-lg font-bold text-white">${escape_html(item.name)}</h3> <p class="text-[#a0a0a0] text-sm mt-1">High Protein, Zero Sugar</p></div> <button class="text-[#666] hover:text-[#c84d2a] transition-colors" aria-label="Remove item"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div> <div class="flex items-center justify-between mt-4"><div class="flex items-center bg-[#1a1a1a] rounded-lg border border-[#3d3d3d]"><button class="px-3 py-2 text-white hover:bg-[#3d3d3d] rounded-l-lg transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg></button> <span class="px-4 py-2 text-white font-medium">${escape_html(item.quantity)}</span> <button class="px-3 py-2 text-white hover:bg-[#3d3d3d] rounded-r-lg transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg></button></div> <div class="text-right"><div class="text-xl font-bold text-white">₹${escape_html(item.price * item.quantity)}</div> <div class="text-[#666] text-sm">₹${escape_html(item.price)} each</div></div></div></div></div>`);
    }
    $$renderer.push(`<!--]--> <a href="/shop" class="inline-flex items-center gap-2 text-[#7a9b3d] hover:text-[#8fb04a] font-medium mt-4"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18"></path></svg> Continue Shopping</a></div> <div class="lg:col-span-1"><div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-xl p-6 border border-[#3d3d3d] sticky top-24"><h2 class="text-xl font-bold text-white mb-6">Order Summary</h2> <div class="mb-6"><label class="text-[#a0a0a0] text-sm mb-2 block">Promo Code</label> <div class="flex gap-2"><input type="text"${attr("value", promoCode)} placeholder="Enter code"${attr("disabled", promoApplied, true)} class="flex-1 bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-2 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] disabled:opacity-50"/> <button${attr("disabled", promoApplied, true)} class="bg-[#3d3d3d] hover:bg-[#4d4d4d] text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50">Apply</button></div> `);
    {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--></div> <div class="space-y-3 mb-6"><div class="flex justify-between text-[#a0a0a0]"><span>Subtotal</span> <span>₹${escape_html(subtotal)}</span></div> `);
    {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--> <div class="flex justify-between text-[#a0a0a0]"><span>Shipping</span> <span>${escape_html(shipping === 0 ? "Free" : `₹${shipping}`)}</span></div> `);
    if (subtotal < 1e3) {
      $$renderer.push("<!--[-->");
      $$renderer.push(`<p class="text-[#d4af37] text-sm">Add ₹${escape_html(1e3 - subtotal)} more for free shipping!</p>`);
    } else {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--> <hr class="border-[#3d3d3d]"/> <div class="flex justify-between text-white text-xl font-bold"><span>Total</span> <span>₹${escape_html(total)}</span></div></div> `);
    Button($$renderer, {
      href: "/checkout",
      fullWidth: true,
      size: "lg",
      children: ($$renderer2) => {
        $$renderer2.push(`<!---->Proceed to Checkout`);
      }
    });
    $$renderer.push(`<!----> <div class="flex items-center justify-center gap-2 mt-4 text-[#666] text-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg> Secure checkout</div></div></div></div>`);
  } else {
    $$renderer.push("<!--[!-->");
    $$renderer.push(`<div class="text-center py-16"><div class="w-24 h-24 bg-[#2d2d2d] rounded-full flex items-center justify-center mx-auto mb-6"><svg class="w-12 h-12 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg></div> <h2 class="text-2xl font-bold text-white mb-2">Your cart is empty</h2> <p class="text-[#a0a0a0] mb-8">Looks like you haven't added anything to your cart yet.</p> `);
    Button($$renderer, {
      href: "/shop",
      size: "lg",
      children: ($$renderer2) => {
        $$renderer2.push(`<!---->Start Shopping`);
      }
    });
    $$renderer.push(`<!----></div>`);
  }
  $$renderer.push(`<!--]--></div></section>`);
}
export {
  _page as default
};
