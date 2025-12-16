import { F as head, x as ensure_array_like, w as attr_class, y as attr, z as stringify } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let formData = {
      email: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      phone: "",
      paymentMethod: "card"
    };
    let step = 1;
    let isProcessing = false;
    const orderItems = [{ name: "High Protein Ketchup", quantity: 2, price: 499 }];
    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 1e3 ? 0 : 99;
    const total = subtotal + shipping;
    async function processPayment() {
      isProcessing = true;
      await new Promise((resolve) => setTimeout(resolve, 2e3));
      isProcessing = false;
      step = 3;
    }
    head("jbcej5", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Checkout - Flivo</title>`);
      });
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen"><div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-center gap-4 mb-12"><!--[-->`);
    const each_array = ensure_array_like(["Shipping", "Payment", "Confirmation"]);
    for (let index = 0, $$length = each_array.length; index < $$length; index++) {
      let stepName = each_array[index];
      $$renderer2.push(`<div class="flex items-center gap-2"><div${attr_class(`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${stringify(step > index + 1 ? "bg-[#7a9b3d] text-white" : step === index + 1 ? "bg-[#7a9b3d] text-white" : "bg-[#3d3d3d] text-[#666]")}`)}>`);
      if (step > index + 1) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`);
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`${escape_html(index + 1)}`);
      }
      $$renderer2.push(`<!--]--></div> <span${attr_class(`text-${stringify(step >= index + 1 ? "white" : "[#666]")} font-medium hidden sm:block`)}>${escape_html(stepName)}</span></div> `);
      if (index < 2) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div${attr_class(`w-16 h-px bg-${stringify(step > index + 1 ? "[#7a9b3d]" : "[#3d3d3d]")}`)}></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div> <div class="grid lg:grid-cols-3 gap-8"><div class="lg:col-span-2">`);
    if (step === 1) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]"><h2 class="text-xl font-bold text-white mb-6">Shipping Information</h2> <form class="space-y-4"><div class="grid sm:grid-cols-2 gap-4"><div><label for="firstName" class="block text-white text-sm font-medium mb-2">First Name</label> <input type="text" id="firstName"${attr("value", formData.firstName)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div> <div><label for="lastName" class="block text-white text-sm font-medium mb-2">Last Name</label> <input type="text" id="lastName"${attr("value", formData.lastName)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div></div> <div><label for="email" class="block text-white text-sm font-medium mb-2">Email</label> <input type="email" id="email"${attr("value", formData.email)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div> <div><label for="phone" class="block text-white text-sm font-medium mb-2">Phone</label> <input type="tel" id="phone"${attr("value", formData.phone)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]" placeholder="+91"/></div> <div><label for="address" class="block text-white text-sm font-medium mb-2">Address</label> <input type="text" id="address"${attr("value", formData.address)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div> <div class="grid sm:grid-cols-3 gap-4"><div><label for="city" class="block text-white text-sm font-medium mb-2">City</label> <input type="text" id="city"${attr("value", formData.city)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div> <div><label for="state" class="block text-white text-sm font-medium mb-2">State</label> `);
      $$renderer2.select(
        {
          id: "state",
          value: formData.state,
          required: true,
          class: "w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7a9b3d]"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            $$renderer4.push(`Select`);
          });
          $$renderer3.option({ value: "MH" }, ($$renderer4) => {
            $$renderer4.push(`Maharashtra`);
          });
          $$renderer3.option({ value: "DL" }, ($$renderer4) => {
            $$renderer4.push(`Delhi`);
          });
          $$renderer3.option({ value: "KA" }, ($$renderer4) => {
            $$renderer4.push(`Karnataka`);
          });
          $$renderer3.option({ value: "TN" }, ($$renderer4) => {
            $$renderer4.push(`Tamil Nadu`);
          });
        }
      );
      $$renderer2.push(`</div> <div><label for="pincode" class="block text-white text-sm font-medium mb-2">PIN Code</label> <input type="text" id="pincode"${attr("value", formData.pincode)} required${attr("pattern", `[0-9]${stringify(6)}`)} class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div></div> <div class="pt-4">`);
      Button($$renderer2, {
        onclick: () => step = 2,
        fullWidth: true,
        size: "lg",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Continue to Payment`);
        }
      });
      $$renderer2.push(`<!----></div></form></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (step === 2) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]"><h2 class="text-xl font-bold text-white mb-6">Payment Method</h2> <div class="space-y-4 mb-8"><label${attr_class(`flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#3d3d3d] cursor-pointer hover:border-[#7a9b3d] transition-colors ${stringify("border-[#7a9b3d]")}`)}><input type="radio" name="payment" value="card"${attr("checked", formData.paymentMethod === "card", true)} class="text-[#7a9b3d]"/> <div class="flex-1"><div class="text-white font-medium">Credit/Debit Card</div> <div class="text-[#666] text-sm">Visa, Mastercard, RuPay</div></div> <div class="flex gap-2"><div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">VISA</div> <div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">MC</div></div></label> <label${attr_class(`flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#3d3d3d] cursor-pointer hover:border-[#7a9b3d] transition-colors ${stringify("")}`)}><input type="radio" name="payment" value="upi"${attr("checked", formData.paymentMethod === "upi", true)} class="text-[#7a9b3d]"/> <div class="flex-1"><div class="text-white font-medium">UPI</div> <div class="text-[#666] text-sm">GPay, PhonePe, Paytm</div></div> <div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">UPI</div></label> <label${attr_class(`flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#3d3d3d] cursor-pointer hover:border-[#7a9b3d] transition-colors ${stringify("")}`)}><input type="radio" name="payment" value="cod"${attr("checked", formData.paymentMethod === "cod", true)} class="text-[#7a9b3d]"/> <div class="flex-1"><div class="text-white font-medium">Cash on Delivery</div> <div class="text-[#666] text-sm">Pay when you receive</div></div> <div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">₹</div></label></div> <div class="flex gap-4">`);
        Button($$renderer2, {
          variant: "outline",
          onclick: () => step = 1,
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->Back`);
          }
        });
        $$renderer2.push(`<!----> <div class="flex-1">`);
        Button($$renderer2, {
          onclick: processPayment,
          fullWidth: true,
          size: "lg",
          disabled: isProcessing,
          children: ($$renderer3) => {
            if (isProcessing) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`Processing...`);
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push(`Pay ₹${escape_html(total)}`);
            }
            $$renderer3.push(`<!--]-->`);
          }
        });
        $$renderer2.push(`<!----></div></div></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d] text-center"><div class="w-20 h-20 bg-[#7a9b3d]/20 rounded-full flex items-center justify-center mx-auto mb-6"><svg class="w-10 h-10 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div> <h2 class="text-2xl font-bold text-white mb-2">Order Confirmed!</h2> <p class="text-[#a0a0a0] mb-4">Your order #FL${escape_html(Date.now().toString().slice(-6))} has been placed.</p> <p class="text-[#666] text-sm mb-8">We've sent a confirmation email to ${escape_html("your email")}.</p> <div class="bg-[#1a1a1a] rounded-xl p-6 mb-6 text-left"><h3 class="text-white font-medium mb-4">Order Details</h3> <!--[-->`);
        const each_array_1 = ensure_array_like(orderItems);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let item = each_array_1[$$index_1];
          $$renderer2.push(`<div class="flex justify-between text-[#a0a0a0]"><span>${escape_html(item.name)} x${escape_html(item.quantity)}</span> <span>₹${escape_html(item.price * item.quantity)}</span></div>`);
        }
        $$renderer2.push(`<!--]--> <hr class="my-4 border-[#3d3d3d]"/> <div class="flex justify-between text-white font-bold"><span>Total</span> <span>₹${escape_html(total)}</span></div></div> `);
        Button($$renderer2, {
          href: "/",
          fullWidth: true,
          size: "lg",
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->Continue Shopping`);
          }
        });
        $$renderer2.push(`<!----></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div> <div class="lg:col-span-1"><div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d] sticky top-24"><h3 class="text-lg font-bold text-white mb-4">Order Summary</h3> <!--[-->`);
    const each_array_2 = ensure_array_like(orderItems);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let item = each_array_2[$$index_2];
      $$renderer2.push(`<div class="flex gap-4 mb-4"><div class="w-16 h-16 bg-[#1a1a1a] rounded-lg flex items-center justify-center flex-shrink-0"><div class="w-10 h-12 bg-gradient-to-b from-[#c84d2a] to-[#a03d20] rounded-lg"></div></div> <div class="flex-1"><div class="text-white font-medium">${escape_html(item.name)}</div> <div class="text-[#666] text-sm">Qty: ${escape_html(item.quantity)}</div> <div class="text-white">₹${escape_html(item.price * item.quantity)}</div></div></div>`);
    }
    $$renderer2.push(`<!--]--> <hr class="my-4 border-[#3d3d3d]"/> <div class="space-y-2 text-sm"><div class="flex justify-between text-[#a0a0a0]"><span>Subtotal</span> <span>₹${escape_html(subtotal)}</span></div> <div class="flex justify-between text-[#a0a0a0]"><span>Shipping</span> <span>${escape_html(shipping === 0 ? "Free" : `₹${shipping}`)}</span></div></div> <hr class="my-4 border-[#3d3d3d]"/> <div class="flex justify-between text-white font-bold"><span>Total</span> <span>₹${escape_html(total)}</span></div> <div class="mt-6 pt-6 border-t border-[#3d3d3d] space-y-3"><div class="flex items-center gap-2 text-[#666] text-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg> Secure 256-bit SSL encryption</div> <div class="flex items-center gap-2 text-[#666] text-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 30-day money-back guarantee</div></div></div></div></div></div></section>`);
  });
}
export {
  _page as default
};
