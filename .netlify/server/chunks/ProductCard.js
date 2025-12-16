import { y as attr, z as stringify, x as ensure_array_like, w as attr_class } from "./index.js";
import { e as escape_html } from "./context.js";
function ProductCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { product } = $$props;
    $$renderer2.push(`<article class="group relative glass rounded-2xl overflow-hidden border border-[#2d2d2d] hover:border-[#7a9b3d]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(122,155,61,0.2)]"><div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"><div class="absolute inset-0 bg-gradient-to-br from-[#7a9b3d]/10 via-transparent to-[#c84d2a]/10"></div></div> `);
    if (product.isComingSoon) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="absolute top-4 left-4 z-10 bg-gradient-to-r from-[#d4af37] to-[#c9a02d] text-[#1a1a1a] px-4 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-[#d4af37]/30 animate-pulse-subtle"><span class="flex items-center gap-1.5"><svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path></svg> Coming Soon</span></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (product.isNew) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div class="absolute top-4 left-4 z-10 bg-gradient-to-r from-[#7a9b3d] to-[#8fb04a] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-[#7a9b3d]/30"><span class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> New</span></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--> <a${attr("href", `/products/${stringify(product.slug)}`)} class="block relative aspect-square overflow-hidden bg-[#0d0d0d]"><div class="absolute inset-0 flex items-center justify-center p-8"><div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(122,155,61,0.15)_0%,_transparent_70%)]"></div> <div class="relative w-full h-full rounded-xl flex items-center justify-center"><div class="text-center transform group-hover:scale-105 transition-all duration-500"><div class="relative w-28 h-36 mx-auto mb-4"><div class="absolute inset-0 bg-gradient-to-b from-[#c84d2a] to-[#a03d20] rounded-2xl shadow-2xl group-hover:shadow-[0_10px_40px_rgba(200,77,42,0.4)] transition-shadow duration-500"><div class="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-4 bg-gradient-to-b from-[#d4af37] to-[#b8962e] rounded-t-lg"></div> <div class="absolute inset-x-3 top-6 bottom-4 bg-white rounded-lg flex items-center justify-center"><span class="text-3xl">🍅</span></div> <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-2xl -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div></div></div></div></div></div> <div class="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div></a> <div class="relative p-6"><div class="flex items-center gap-2 mb-4"><span class="bg-[#7a9b3d]/10 text-[#7a9b3d] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#7a9b3d]/20">${escape_html(product.protein)}g Protein</span> <span class="bg-[#c84d2a]/10 text-[#c84d2a] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#c84d2a]/20">${escape_html(product.sugar)}g Sugar</span></div> <h3 class="text-xl font-bold text-white mb-2 group-hover:text-[#7a9b3d] transition-colors duration-300"><a${attr("href", `/products/${stringify(product.slug)}`)}>${escape_html(product.name)}</a></h3> <p class="text-[#8a8a8a] text-sm mb-5 line-clamp-2 leading-relaxed">${escape_html(product.shortDescription)}</p> `);
    if (product.rating > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="flex items-center gap-2 mb-5"><div class="flex gap-0.5"><!--[-->`);
      const each_array = ensure_array_like({ length: 5 });
      for (let i = 0, $$length = each_array.length; i < $$length; i++) {
        each_array[i];
        $$renderer2.push(`<svg${attr_class(`w-4 h-4 ${stringify(i < Math.floor(product.rating) ? "text-[#d4af37]" : "text-[#2d2d2d]")} transition-colors`)} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
      }
      $$renderer2.push(`<!--]--></div> <span class="text-[#6a6a6a] text-sm">(${escape_html(product.reviewCount)} reviews)</span></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="h-px bg-gradient-to-r from-transparent via-[#2d2d2d] to-transparent mb-5"></div> <div class="flex items-center justify-between"><div class="flex items-baseline gap-2"><span class="text-2xl font-bold text-white">₹${escape_html(product.price)}</span> `);
    if (product.originalPrice) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="text-[#6a6a6a] text-sm line-through">₹${escape_html(product.originalPrice)}</span> <span class="text-[#7a9b3d] text-xs font-semibold">${escape_html(Math.round((1 - product.price / product.originalPrice) * 100))}% OFF</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (product.isComingSoon) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<button class="relative bg-[#2d2d2d] text-[#8a8a8a] px-5 py-2.5 rounded-xl font-semibold text-sm cursor-not-allowed border border-[#3d3d3d]" disabled><span class="flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg> Notify Me</span></button>`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (product.inStock) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<button class="relative bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] hover:from-[#8fb04a] hover:to-[#7a9b3d] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 shadow-lg shadow-[#7a9b3d]/20 hover:shadow-[#7a9b3d]/40 group/btn"><span class="flex items-center gap-2"><svg class="w-4 h-4 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg> Add to Cart</span></button>`);
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<span class="text-[#c84d2a] text-sm font-semibold flex items-center gap-1.5"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg> Out of Stock</span>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div></article>`);
  });
}
export {
  ProductCard as P
};
