import { w as attr_class, x as ensure_array_like, y as attr, z as stringify, F as head } from "../../chunks/index.js";
import { n as navLinks, s as socialLinks, f as footerLinks } from "../../chunks/data.js";
import { e as escape_html } from "../../chunks/context.js";
function Navbar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let mobileMenuOpen = false;
    $$renderer2.push(`<header${attr_class(`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${stringify("")}`)}><nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16 lg:h-20"><a href="/" class="flex items-center space-x-3 group"><div class="relative"><div class="w-11 h-11 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-[#7a9b3d]/20 group-hover:shadow-[#7a9b3d]/40"><span class="text-white font-bold text-xl">F</span></div> <div class="absolute inset-0 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div></div> <span class="text-2xl font-bold text-white group-hover:text-[#7a9b3d] transition-colors duration-300">Flivo</span></a> <div class="hidden lg:flex items-center space-x-1"><!--[-->`);
    const each_array = ensure_array_like(navLinks);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      $$renderer2.push(`<a${attr("href", link.href)} class="text-[#b0b0b0] hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-300 font-medium relative group">${escape_html(link.label)} <span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#7a9b3d] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span></a>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="hidden lg:flex items-center space-x-2"><button class="p-3 text-[#8a8a8a] hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300" aria-label="Search"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button> <a href="/cart" class="relative p-3 text-[#8a8a8a] hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 group" aria-label="Shopping cart"><svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg> <span class="absolute top-1 right-1 w-5 h-5 bg-gradient-to-r from-[#c84d2a] to-[#a03d20] text-white text-[10px] rounded-full flex items-center justify-center font-bold shadow-lg shadow-[#c84d2a]/30">0</span></a> <a href="/shop" class="relative ml-2 bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] hover:from-[#8fb04a] hover:to-[#7a9b3d] text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-[#7a9b3d]/20 hover:shadow-[#7a9b3d]/40 group overflow-hidden"><span class="relative z-10 flex items-center gap-2">Shop Now <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></span></a></div> <button class="lg:hidden p-2 text-[#e8e8e8] hover:text-[#7a9b3d] transition-colors" aria-label="Toggle menu"${attr("aria-expanded", mobileMenuOpen)}>`);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>`);
    }
    $$renderer2.push(`<!--]--></button></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></nav></header>`);
  });
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let email = "";
    let subscribing = false;
    $$renderer2.push(`<footer class="relative bg-[#0d0d0d] border-t border-[#1a1a1a]"><div class="absolute inset-0 overflow-hidden pointer-events-none"><div class="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#7a9b3d]/3 rounded-full blur-[200px]"></div> <div class="absolute top-0 right-1/3 w-[400px] h-[400px] bg-[#c84d2a]/3 rounded-full blur-[150px]"></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div class="glass rounded-3xl p-8 lg:p-14 border border-[#2d2d2d] relative overflow-hidden"><div class="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div> <div class="relative grid lg:grid-cols-2 gap-10 items-center"><div><div class="inline-flex items-center gap-2 bg-[#7a9b3d]/10 rounded-full px-4 py-1.5 mb-4"><span class="w-1.5 h-1.5 bg-[#7a9b3d] rounded-full animate-pulse"></span> <span class="text-[#7a9b3d] text-xs font-semibold uppercase tracking-wider">Newsletter</span></div> <h3 class="text-3xl lg:text-4xl font-bold text-white mb-3">Join the <span class="bg-gradient-to-r from-[#7a9b3d] to-[#8fb04a] bg-clip-text text-transparent">Flivo</span> Family</h3> <p class="text-[#8a8a8a] text-lg leading-relaxed">Get exclusive offers, new product updates, and healthy recipes delivered to your inbox.</p></div> `);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<form class="flex flex-col sm:flex-row gap-4"><input type="email"${attr("value", email)} placeholder="Enter your email" required class="flex-1 bg-[#0d0d0d] border border-[#2d2d2d] rounded-xl px-5 py-4 text-white placeholder-[#5a5a5a] focus:outline-none focus:border-[#7a9b3d] focus:ring-1 focus:ring-[#7a9b3d]/50 transition-all text-lg"/> <button type="submit"${attr("disabled", subscribing, true)} class="bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] hover:from-[#8fb04a] hover:to-[#7a9b3d] disabled:from-[#4a6a2d] disabled:to-[#4a6a2d] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:scale-100 whitespace-nowrap shadow-lg shadow-[#7a9b3d]/20 hover:shadow-[#7a9b3d]/40 disabled:shadow-none flex items-center justify-center gap-2">`);
      {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`Subscribe <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>`);
      }
      $$renderer2.push(`<!--]--></button></form>`);
    }
    $$renderer2.push(`<!--]--></div></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-12"><div class="col-span-2 lg:col-span-2"><a href="/" class="flex items-center space-x-3 mb-6 group"><div class="relative"><div class="w-12 h-12 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center shadow-lg shadow-[#7a9b3d]/20 group-hover:shadow-[#7a9b3d]/40 transition-shadow"><span class="text-white font-bold text-2xl">F</span></div></div> <span class="text-2xl font-bold text-white group-hover:text-[#7a9b3d] transition-colors">Flivo</span></a> <p class="text-[#8a8a8a] mb-8 max-w-sm leading-relaxed">Flavor Without Filter — Maximum taste with zero compromise on health. Revolutionizing healthy eating, one condiment at a time.</p> <div class="flex space-x-3"><!--[-->`);
    const each_array = ensure_array_like(socialLinks);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let social = each_array[$$index];
      $$renderer2.push(`<a${attr("href", social.href)} target="_blank" rel="noopener noreferrer" class="w-11 h-11 glass rounded-xl flex items-center justify-center text-[#8a8a8a] hover:bg-[#7a9b3d] hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#7a9b3d]/20 border border-[#2d2d2d] hover:border-[#7a9b3d]"${attr("aria-label", social.platform)}>`);
      if (social.icon === "instagram") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (social.icon === "twitter") {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`);
        } else {
          $$renderer2.push("<!--[!-->");
          if (social.icon === "facebook") {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>`);
          } else {
            $$renderer2.push("<!--[!-->");
            if (social.icon === "youtube") {
              $$renderer2.push("<!--[-->");
              $$renderer2.push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>`);
            } else {
              $$renderer2.push("<!--[!-->");
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></a>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div><h4 class="text-white font-bold mb-6 text-lg">Products</h4> <ul class="space-y-4"><!--[-->`);
    const each_array_1 = ensure_array_like(footerLinks.products);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let link = each_array_1[$$index_1];
      $$renderer2.push(`<li><a${attr("href", link.href)} class="text-[#8a8a8a] hover:text-[#7a9b3d] transition-colors text-sm inline-flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-[#3d3d3d] group-hover:bg-[#7a9b3d] transition-colors"></span> ${escape_html(link.label)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div> <div><h4 class="text-white font-bold mb-6 text-lg">Company</h4> <ul class="space-y-4"><!--[-->`);
    const each_array_2 = ensure_array_like(footerLinks.company);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let link = each_array_2[$$index_2];
      $$renderer2.push(`<li><a${attr("href", link.href)} class="text-[#8a8a8a] hover:text-[#7a9b3d] transition-colors text-sm inline-flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-[#3d3d3d] group-hover:bg-[#7a9b3d] transition-colors"></span> ${escape_html(link.label)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div> <div><h4 class="text-white font-bold mb-6 text-lg">Support</h4> <ul class="space-y-4"><!--[-->`);
    const each_array_3 = ensure_array_like(footerLinks.support);
    for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
      let link = each_array_3[$$index_3];
      $$renderer2.push(`<li><a${attr("href", link.href)} class="text-[#8a8a8a] hover:text-[#7a9b3d] transition-colors text-sm inline-flex items-center gap-2 group"><span class="w-1 h-1 rounded-full bg-[#3d3d3d] group-hover:bg-[#7a9b3d] transition-colors"></span> ${escape_html(link.label)}</a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div></div></div> <div class="relative border-t border-[#1a1a1a]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div class="flex flex-col md:flex-row items-center justify-between gap-6"><p class="text-[#5a5a5a] text-sm">© ${escape_html((/* @__PURE__ */ new Date()).getFullYear())} Flivo. All rights reserved.</p> <div class="flex flex-wrap items-center justify-center gap-6"><span class="text-[#5a5a5a] text-sm flex items-center gap-2">Made with <span class="text-[#c84d2a]">❤️</span> in India</span> <div class="h-4 w-px bg-[#2d2d2d] hidden sm:block"></div> <div class="flex items-center gap-2"><svg class="w-4 h-4 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg> <span class="text-[#7a9b3d] text-sm font-medium">Free shipping on orders above ₹1000</span></div></div></div></div></div></footer>`);
  });
}
function _layout($$renderer, $$props) {
  let { children } = $$props;
  head("12qhfyh", $$renderer, ($$renderer2) => {
    $$renderer2.push(`<link rel="preconnect" href="https://fonts.googleapis.com"/> <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/> <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Poppins:wght@600;700;800&amp;display=swap" rel="stylesheet"/>`);
  });
  $$renderer.push(`<div class="min-h-screen flex flex-col">`);
  Navbar($$renderer);
  $$renderer.push(`<!----> <main class="flex-1">`);
  children($$renderer);
  $$renderer.push(`<!----></main> `);
  Footer($$renderer);
  $$renderer.push(`<!----></div>`);
}
export {
  _layout as default
};
