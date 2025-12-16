import { x as ensure_array_like, G as attr_style, z as stringify, w as attr_class, y as attr, F as head } from "../../chunks/index.js";
import { B as Button } from "../../chunks/Button.js";
import { e as escape_html } from "../../chunks/context.js";
import { p as products, a as nutritionComparison, t as testimonials, b as faqs } from "../../chunks/data.js";
import { P as ProductCard } from "../../chunks/ProductCard.js";
function Hero($$renderer) {
  $$renderer.push(`<section class="relative min-h-screen flex items-center overflow-hidden bg-[#0d0d0d]"><div class="absolute inset-0"><div class="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#141414] to-[#0d0d0d]"></div> <div class="absolute top-0 left-1/4 w-[800px] h-[800px] bg-[#7a9b3d]/10 rounded-full blur-[150px] animate-pulse-subtle"></div> <div class="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#c84d2a]/8 rounded-full blur-[120px] animate-pulse-subtle" style="animation-delay: 1.5s;"></div> <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#d4af37]/5 rounded-full blur-[200px] animate-pulse-subtle" style="animation-delay: 0.8s;"></div> <div class="absolute inset-0 opacity-[0.02]" style="background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 60px 60px;"></div> <div class="absolute inset-0 bg-noise pointer-events-none"></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-20"><div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"><div class="text-center lg:text-left"><div class="inline-flex items-center gap-3 glass rounded-full px-5 py-2.5 mb-8 animate-fade-in-scale"><span class="relative flex h-2.5 w-2.5"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7a9b3d] opacity-75"></span> <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7a9b3d]"></span></span> <span class="text-[#7a9b3d] text-sm font-semibold tracking-wide">Now Available Across India</span> <svg class="w-4 h-4 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg></div> <h1 class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 leading-[0.95] tracking-tight"><span class="block animate-fade-in-up">Clean Nutrition.</span> <span class="block mt-2 animate-fade-in-up stagger-2 bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">Maximum Flavor.</span></h1> <div class="flex flex-wrap justify-center lg:justify-start gap-6 mb-10 animate-fade-in-up stagger-3"><div class="flex items-center gap-2.5 group"><div class="w-10 h-10 rounded-xl bg-[#7a9b3d]/15 flex items-center justify-center group-hover:bg-[#7a9b3d]/25 transition-colors"><span class="text-[#7a9b3d] font-bold text-sm">20g</span></div> <span class="text-white font-medium">Protein</span></div> <div class="flex items-center gap-2.5 group"><div class="w-10 h-10 rounded-xl bg-[#c84d2a]/15 flex items-center justify-center group-hover:bg-[#c84d2a]/25 transition-colors"><span class="text-[#c84d2a] font-bold text-sm">0g</span></div> <span class="text-white font-medium">Sugar</span></div> <div class="flex items-center gap-2.5 group"><div class="w-10 h-10 rounded-xl bg-[#d4af37]/15 flex items-center justify-center group-hover:bg-[#d4af37]/25 transition-colors"><svg class="w-5 h-5 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg></div> <span class="text-white font-medium">Clean Label</span></div></div> <p class="text-lg lg:text-xl text-[#8a8a8a] mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed animate-fade-in-up stagger-4">India's first high-protein condiments. Fuel your fitness goals without sacrificing the flavors you love.</p> <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up stagger-5">`);
  Button($$renderer, {
    href: "/shop",
    size: "lg",
    children: ($$renderer2) => {
      $$renderer2.push(`<span class="flex items-center gap-2">Shop Now <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></span>`);
    }
  });
  $$renderer.push(`<!----> `);
  Button($$renderer, {
    href: "/products",
    variant: "outline",
    size: "lg",
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Explore Products`);
    }
  });
  $$renderer.push(`<!----></div> <div class="mt-14 flex flex-col sm:flex-row items-center gap-6 animate-fade-in-up stagger-6"><div class="flex -space-x-3"><!--[-->`);
  const each_array = ensure_array_like(["🏋️", "💪", "🥗", "⭐"]);
  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
    let emoji = each_array[i];
    $$renderer.push(`<div class="w-11 h-11 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#252525] border-2 border-[#0d0d0d] flex items-center justify-center text-lg shadow-lg"${attr_style(`animation-delay: ${stringify(i * 0.1)}s;`)}>${escape_html(emoji)}</div>`);
  }
  $$renderer.push(`<!--]--></div> <div class="text-center sm:text-left"><div class="flex items-center gap-1.5 justify-center sm:justify-start"><!--[-->`);
  const each_array_1 = ensure_array_like({ length: 5 });
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    each_array_1[$$index_1];
    $$renderer.push(`<svg class="w-4 h-4 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
  }
  $$renderer.push(`<!--]--> <span class="text-white font-semibold ml-2">4.9</span></div> <p class="text-[#8a8a8a] text-sm mt-1">Loved by <span class="text-[#7a9b3d] font-medium">10,000+</span> fitness enthusiasts</p></div></div></div> <div class="relative hidden lg:flex items-center justify-center"><div class="relative w-full max-w-lg"><div class="absolute inset-0 scale-125"><div class="absolute inset-0 rounded-full bg-gradient-to-r from-[#7a9b3d]/20 via-transparent to-[#c84d2a]/20 animate-spin-slow blur-xl"></div></div> <div class="relative aspect-square"><div class="absolute inset-4 rounded-full border-2 border-dashed border-[#7a9b3d]/20 animate-spin-slow"></div> <div class="absolute inset-12 rounded-full border border-dashed border-[#d4af37]/15 animate-spin-slow" style="animation-direction: reverse; animation-duration: 35s;"></div> <div class="absolute inset-0 flex items-center justify-center"><div class="relative group"><div class="relative w-56 h-72 animate-float"><div class="absolute inset-0 bg-gradient-to-b from-[#c84d2a] via-[#b84425] to-[#982f1a] rounded-[2rem] shadow-2xl group-hover:shadow-[0_20px_60px_rgba(200,77,42,0.4)] transition-shadow duration-500"><div class="absolute -top-5 left-1/2 -translate-x-1/2 w-14 h-7 bg-gradient-to-b from-[#d4af37] to-[#b8962e] rounded-t-xl shadow-lg"></div> <div class="absolute inset-x-5 top-14 bottom-10 bg-white rounded-2xl p-5 flex flex-col items-center justify-center shadow-inner"><div class="w-14 h-14 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center mb-3 shadow-lg animate-glow-pulse"><span class="text-white font-bold text-2xl">F</span></div> <span class="text-[#1a1a1a] font-bold text-xl tracking-wide">FLIVO</span> <span class="text-[#c84d2a] font-semibold text-sm mt-1">HIGH PROTEIN</span> <span class="text-[#666] text-xs mt-0.5">KETCHUP</span> <div class="flex gap-2 mt-4"><span class="bg-[#7a9b3d] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">20g PROTEIN</span></div> <div class="flex gap-2 mt-2"><span class="bg-[#c84d2a]/10 text-[#c84d2a] text-[10px] font-bold px-2 py-0.5 rounded-full">ZERO SUGAR</span></div></div> <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-[2rem] -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div></div></div></div></div> <div class="absolute top-8 right-4 animate-float" style="animation-delay: 0.5s;"><div class="w-20 h-20 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-2xl flex flex-col items-center justify-center shadow-xl hover-glow-green transition-all cursor-default"><span class="text-white font-bold text-xl">20g</span> <span class="text-white/80 text-[10px] font-medium">PROTEIN</span></div></div> <div class="absolute bottom-16 left-0 animate-float-reverse" style="animation-delay: 1s;"><div class="w-16 h-16 bg-gradient-to-br from-[#c84d2a] to-[#a03d20] rounded-xl flex flex-col items-center justify-center shadow-xl hover-glow-red transition-all cursor-default"><span class="text-white font-bold text-lg">0g</span> <span class="text-white/80 text-[9px]">SUGAR</span></div></div> <div class="absolute top-1/4 -left-4 animate-float" style="animation-delay: 1.5s;"><div class="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-xl flex items-center justify-center shadow-xl hover-glow-gold transition-all cursor-default"><span class="text-2xl">🍅</span></div></div> <div class="absolute bottom-8 right-12 animate-float-reverse" style="animation-delay: 0.7s;"><div class="w-12 h-12 bg-gradient-to-br from-[#1a1a1a] to-[#252525] border border-[#3d3d3d] rounded-xl flex items-center justify-center shadow-xl"><span class="text-xl">🌿</span></div></div></div></div></div></div></div> <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"><span class="text-[#8a8a8a] text-xs uppercase tracking-widest">Scroll</span> <div class="w-6 h-10 rounded-full border-2 border-[#3d3d3d] flex justify-center pt-2"><div class="w-1.5 h-3 bg-[#7a9b3d] rounded-full animate-bounce"></div></div></div></section>`);
}
function ProductShowcase($$renderer) {
  $$renderer.push(`<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden"><div class="absolute inset-0"><div class="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-[#c84d2a]/5 rounded-full blur-[200px]"></div> <div class="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#7a9b3d]/5 rounded-full blur-[150px]"></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"><span class="w-1.5 h-1.5 bg-[#7a9b3d] rounded-full animate-pulse"></span> <span class="text-[#7a9b3d] text-sm font-semibold uppercase tracking-wider">Our Products</span></div> <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">Fuel Your <span class="bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent">Fitness</span> Journey</h2> <p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">Discover our range of high-protein, zero-sugar condiments designed for health-conscious individuals who refuse to compromise on taste.</p></div> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"><!--[-->`);
  const each_array = ensure_array_like(products);
  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
    let product = each_array[i];
    $$renderer.push(`<div${attr_style(`animation-delay: ${stringify(i * 0.1)}s;`)} class="animate-fade-in-up">`);
    ProductCard($$renderer, { product });
    $$renderer.push(`<!----></div>`);
  }
  $$renderer.push(`<!--]--></div> <div class="text-center mt-16">`);
  Button($$renderer, {
    href: "/shop",
    variant: "outline",
    size: "lg",
    children: ($$renderer2) => {
      $$renderer2.push(`<span class="flex items-center gap-2">View All Products <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></span>`);
    }
  });
  $$renderer.push(`<!----></div></div></section>`);
}
function Features($$renderer) {
  const features = [
    {
      icon: "bolt",
      title: "High Protein Power",
      description: "20g of quality protein per serving to support muscle growth and recovery. Every meal becomes a macro-friendly opportunity.",
      color: "green",
      stat: "20g",
      statLabel: "Protein"
    },
    {
      icon: "zero",
      title: "Zero Added Sugar",
      description: "Naturally sweetened with stevia. Perfect for keto, diabetic-friendly diets, or anyone cutting back on sugar.",
      color: "red",
      stat: "0g",
      statLabel: "Sugar"
    },
    {
      icon: "badge",
      title: "Clean Label",
      description: "No artificial preservatives, colors, or flavors. Just real ingredients you can pronounce and trust.",
      color: "gold",
      stat: "100%",
      statLabel: "Natural"
    },
    {
      icon: "heart",
      title: "Made with Love",
      description: "Crafted in India with premium ingredients. Supporting local farmers and sustainable practices.",
      color: "green",
      stat: "🇮🇳",
      statLabel: "Made in India"
    },
    {
      icon: "clock",
      title: "Quick & Convenient",
      description: "Ready to use straight from the bottle. Perfect for busy lifestyles and meal prep routines.",
      color: "red",
      stat: "30s",
      statLabel: "Ready"
    },
    {
      icon: "smile",
      title: "Incredible Taste",
      description: "Flavor without filter. Our unique formula delivers the authentic taste of traditional condiments.",
      color: "gold",
      stat: "4.9★",
      statLabel: "Rated"
    }
  ];
  const colorMap = {
    green: {
      bg: "bg-[#7a9b3d]",
      bgLight: "bg-[#7a9b3d]/15",
      border: "border-[#7a9b3d]",
      text: "text-[#7a9b3d]",
      glow: "shadow-[0_0_40px_rgba(122,155,61,0.3)]",
      gradient: "from-[#7a9b3d] to-[#6a8734]"
    },
    red: {
      bg: "bg-[#c84d2a]",
      bgLight: "bg-[#c84d2a]/15",
      border: "border-[#c84d2a]",
      text: "text-[#c84d2a]",
      glow: "shadow-[0_0_40px_rgba(200,77,42,0.3)]",
      gradient: "from-[#c84d2a] to-[#a03d20]"
    },
    gold: {
      bg: "bg-[#d4af37]",
      bgLight: "bg-[#d4af37]/15",
      border: "border-[#d4af37]",
      text: "text-[#d4af37]",
      glow: "shadow-[0_0_40px_rgba(212,175,55,0.3)]",
      gradient: "from-[#d4af37] to-[#b8962e]"
    }
  };
  $$renderer.push(`<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden"><div class="absolute inset-0"><div class="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#7a9b3d]/5 rounded-full blur-[150px]"></div> <div class="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#c84d2a]/5 rounded-full blur-[150px]"></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-20"><div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"><span class="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse"></span> <span class="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">Why Choose Flivo?</span></div> <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">The <span class="bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent">Smarter</span> Choice</h2> <p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">We've reimagined your favorite condiments to support your health goals without sacrificing the flavors you love.</p></div> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"><!--[-->`);
  const each_array = ensure_array_like(features);
  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
    let feature = each_array[i];
    const colors = colorMap[feature.color];
    $$renderer.push(`<div${attr_class(`group relative glass rounded-3xl p-8 border border-[#2d2d2d] hover:${stringify(colors.border)} transition-all duration-500 hover:-translate-y-2 hover:${stringify(colors.glow)}`)}${attr_style(`animation-delay: ${stringify(i * 0.1)}s;`)}><div${attr_class(`absolute inset-0 rounded-3xl bg-gradient-to-br ${stringify(colors.gradient)} opacity-0 group-hover:opacity-5 transition-opacity duration-500`)}></div> <div class="relative flex items-start justify-between mb-6"><div${attr_class(`w-14 h-14 ${stringify(colors.bgLight)} rounded-2xl flex items-center justify-center group-hover:${stringify(colors.bg)} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`)}>`);
    if (feature.icon === "bolt") {
      $$renderer.push("<!--[-->");
      $$renderer.push(`<svg${attr_class(`w-7 h-7 ${stringify(colors.text)} group-hover:text-white transition-colors`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`);
    } else {
      $$renderer.push("<!--[!-->");
      if (feature.icon === "zero") {
        $$renderer.push("<!--[-->");
        $$renderer.push(`<svg${attr_class(`w-7 h-7 ${stringify(colors.text)} group-hover:text-white transition-colors`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>`);
      } else {
        $$renderer.push("<!--[!-->");
        if (feature.icon === "badge") {
          $$renderer.push("<!--[-->");
          $$renderer.push(`<svg${attr_class(`w-7 h-7 ${stringify(colors.text)} group-hover:text-[#1a1a1a] transition-colors`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>`);
        } else {
          $$renderer.push("<!--[!-->");
          if (feature.icon === "heart") {
            $$renderer.push("<!--[-->");
            $$renderer.push(`<svg${attr_class(`w-7 h-7 ${stringify(colors.text)} group-hover:text-white transition-colors`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>`);
          } else {
            $$renderer.push("<!--[!-->");
            if (feature.icon === "clock") {
              $$renderer.push("<!--[-->");
              $$renderer.push(`<svg${attr_class(`w-7 h-7 ${stringify(colors.text)} group-hover:text-white transition-colors`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`);
            } else {
              $$renderer.push("<!--[!-->");
              if (feature.icon === "smile") {
                $$renderer.push("<!--[-->");
                $$renderer.push(`<svg${attr_class(`w-7 h-7 ${stringify(colors.text)} group-hover:text-[#1a1a1a] transition-colors`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`);
              } else {
                $$renderer.push("<!--[!-->");
              }
              $$renderer.push(`<!--]-->`);
            }
            $$renderer.push(`<!--]-->`);
          }
          $$renderer.push(`<!--]-->`);
        }
        $$renderer.push(`<!--]-->`);
      }
      $$renderer.push(`<!--]-->`);
    }
    $$renderer.push(`<!--]--></div> <div class="text-right opacity-60 group-hover:opacity-100 transition-opacity"><div${attr_class(`text-xl font-bold ${stringify(colors.text)}`)}>${escape_html(feature.stat)}</div> <div class="text-xs text-[#6a6a6a] uppercase tracking-wide">${escape_html(feature.statLabel)}</div></div></div> <div class="relative"><h3${attr_class(`text-xl font-bold text-white mb-3 group-hover:${stringify(colors.text)} transition-colors`)}>${escape_html(feature.title)}</h3> <p class="text-[#8a8a8a] leading-relaxed group-hover:text-[#a0a0a0] transition-colors">${escape_html(feature.description)}</p></div> <div${attr_class(`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#3d3d3d] to-transparent group-hover:via-current group-hover:${stringify(colors.text)} opacity-0 group-hover:opacity-30 transition-opacity`)}></div></div>`);
  }
  $$renderer.push(`<!--]--></div> <div class="text-center mt-16"><a href="/products" class="inline-flex items-center gap-3 text-[#7a9b3d] hover:text-[#8fb04a] font-semibold transition-colors group"><span>Explore All Products</span> <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a></div></div></section>`);
}
function NutritionComparison($$renderer) {
  $$renderer.push(`<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden"><div class="absolute inset-0"><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#7a9b3d]/5 rounded-full blur-[200px]"></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"><span class="w-1.5 h-1.5 bg-[#7a9b3d] rounded-full animate-pulse"></span> <span class="text-[#7a9b3d] text-sm font-semibold uppercase tracking-wider">Compare &amp; Choose</span></div> <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">Flivo vs <span class="text-[#c84d2a]">Traditional</span> Ketchup</h2> <p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">See the difference for yourself. Our formula delivers more nutrition in every serving.</p></div> <div class="max-w-4xl mx-auto"><div class="glass rounded-3xl overflow-hidden border border-[#2d2d2d]"><div class="grid grid-cols-3 bg-[#1a1a1a]/80 border-b border-[#2d2d2d]"><div class="p-5 lg:p-8 text-center"><span class="text-[#8a8a8a] font-medium">Metric</span></div> <div class="p-5 lg:p-8 text-center bg-gradient-to-b from-[#7a9b3d]/15 to-[#7a9b3d]/5 border-x border-[#2d2d2d] relative"><div class="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div> <div class="flex items-center justify-center gap-3"><div class="w-10 h-10 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center shadow-lg shadow-[#7a9b3d]/20"><span class="text-white font-bold text-lg">F</span></div> <span class="text-[#7a9b3d] font-bold text-lg">Flivo</span></div></div> <div class="p-5 lg:p-8 text-center"><span class="text-[#8a8a8a] font-medium">Traditional</span></div></div> <!--[-->`);
  const each_array = ensure_array_like(nutritionComparison);
  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
    let row = each_array[i];
    $$renderer.push(`<div class="grid grid-cols-3 border-b border-[#1a1a1a] last:border-0 hover:bg-[#1a1a1a]/50 transition-colors group"><div class="p-5 lg:p-6 flex items-center"><span class="text-white font-medium group-hover:text-[#7a9b3d] transition-colors">${escape_html(row.metric)}</span></div> <div class="p-5 lg:p-6 text-center bg-[#7a9b3d]/5 border-x border-[#1a1a1a] flex items-center justify-center"><span class="text-[#7a9b3d] font-bold text-xl flex items-center gap-2">${escape_html(row.flivo)} `);
    if (row.advantage) {
      $$renderer.push("<!--[-->");
      $$renderer.push(`<span class="w-6 h-6 bg-[#7a9b3d] rounded-full flex items-center justify-center shadow-lg shadow-[#7a9b3d]/30"><svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg></span>`);
    } else {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--></span></div> <div class="p-5 lg:p-6 text-center flex items-center justify-center"><span class="text-[#6a6a6a] text-lg">${escape_html(row.traditional)}</span></div></div>`);
  }
  $$renderer.push(`<!--]--></div> <p class="text-center text-[#5a5a5a] text-sm mt-6 flex items-center justify-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Nutritional values per 30g serving</p></div> <div class="text-center mt-14"><a href="/products/ketchup" class="inline-flex items-center gap-3 text-[#7a9b3d] hover:text-[#8fb04a] font-semibold transition-colors group">View Full Nutrition Facts <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a></div></div></section>`);
}
function Testimonials($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let currentIndex = 0;
    $$renderer2.push(`<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden"><div class="absolute inset-0"><div class="absolute top-0 right-1/4 w-[800px] h-[800px] bg-[#7a9b3d]/5 rounded-full blur-[200px]"></div> <div class="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[150px]"></div></div> <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-20"><div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"><span class="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse"></span> <span class="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">Testimonials</span></div> <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">Loved by <span class="bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent">Fitness Enthusiasts</span></h2> <p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">Join thousands of health-conscious customers who've made the switch to Flivo.</p></div> <div class="relative max-w-4xl mx-auto"><div class="relative glass rounded-3xl p-8 lg:p-14 border border-[#2d2d2d]"><div class="absolute -top-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div> <div class="absolute -bottom-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div> <div class="absolute -top-7 left-10"><div class="w-14 h-14 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-2xl flex items-center justify-center shadow-xl shadow-[#7a9b3d]/30 rotate-3"><svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"></path></svg></div></div> <div class="pt-6"><div class="flex gap-1.5 mb-8"><!--[-->`);
    const each_array = ensure_array_like({ length: 5 });
    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
      each_array[i];
      $$renderer2.push(`<svg${attr_class(`w-6 h-6 ${stringify(i < testimonials[currentIndex].rating ? "text-[#d4af37]" : "text-[#2d2d2d]")} transition-colors`)} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
    }
    $$renderer2.push(`<!--]--></div> <blockquote class="text-white text-xl lg:text-3xl font-medium mb-10 leading-relaxed">"${escape_html(testimonials[currentIndex].content)}"</blockquote> <div class="flex items-center gap-5"><div class="relative"><div class="w-16 h-16 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[#7a9b3d]/20">${escape_html(testimonials[currentIndex].name.charAt(0))}</div> <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-[#d4af37] rounded-lg flex items-center justify-center"><svg class="w-3 h-3 text-[#1a1a1a]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg></div></div> <div><div class="text-white font-bold text-lg">${escape_html(testimonials[currentIndex].name)}</div> <div class="text-[#8a8a8a] text-sm">${escape_html(testimonials[currentIndex].role)}</div></div> `);
    if (testimonials[currentIndex].productUsed) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="ml-auto hidden sm:block"><span class="bg-[#7a9b3d]/10 text-[#7a9b3d] px-4 py-2 rounded-xl text-sm font-medium border border-[#7a9b3d]/20">Uses: ${escape_html(testimonials[currentIndex].productUsed)}</span></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div></div></div> <button class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-14 w-12 h-12 glass hover:bg-[#7a9b3d] rounded-xl flex items-center justify-center text-white transition-all duration-300 border border-[#2d2d2d] hover:border-[#7a9b3d] hover:scale-110 hover:shadow-lg hover:shadow-[#7a9b3d]/20 group" aria-label="Previous testimonial"><svg class="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg></button> <button class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-14 w-12 h-12 glass hover:bg-[#7a9b3d] rounded-xl flex items-center justify-center text-white transition-all duration-300 border border-[#2d2d2d] hover:border-[#7a9b3d] hover:scale-110 hover:shadow-lg hover:shadow-[#7a9b3d]/20 group" aria-label="Next testimonial"><svg class="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button> <div class="flex justify-center gap-3 mt-10"><!--[-->`);
    const each_array_1 = ensure_array_like(testimonials);
    for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
      each_array_1[i];
      $$renderer2.push(`<button${attr_class(`h-2 rounded-full transition-all duration-300 ${stringify(i === currentIndex ? "w-10 bg-gradient-to-r from-[#7a9b3d] to-[#8fb04a]" : "w-2 bg-[#3d3d3d] hover:bg-[#5a5a5a]")}`)}${attr("aria-label", `Go to testimonial ${stringify(i + 1)}`)}></button>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="text-center mt-20"><div class="inline-flex items-center gap-5 glass rounded-full px-8 py-4 border border-[#2d2d2d]"><div class="flex -space-x-3"><!--[-->`);
    const each_array_2 = ensure_array_like({ length: 4 });
    for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
      each_array_2[i];
      $$renderer2.push(`<div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] border-3 border-[#0d0d0d] flex items-center justify-center text-white text-sm font-bold shadow-lg"${attr_style(`z-index: ${stringify(4 - i)};`)}>${escape_html(["R", "P", "A", "S"][i])}</div>`);
    }
    $$renderer2.push(`<!--]--> <div class="w-10 h-10 rounded-full bg-[#1a1a1a] border-3 border-[#0d0d0d] flex items-center justify-center text-[#8a8a8a] text-xs font-bold" style="z-index: 0;">+9K</div></div> <span class="text-white font-medium">Join <span class="text-[#7a9b3d] font-bold">10,000+</span> healthy eaters</span></div></div></div></section>`);
  });
}
function FAQ($$renderer) {
  let openIndex = null;
  $$renderer.push(`<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden"><div class="absolute inset-0"><div class="absolute top-0 left-0 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[200px]"></div></div> <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"><span class="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse"></span> <span class="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">FAQ</span></div> <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">Frequently Asked <span class="bg-gradient-to-r from-[#7a9b3d] to-[#d4af37] bg-clip-text text-transparent">Questions</span></h2> <p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">Got questions? We've got answers. If you don't find what you're looking for, feel free to contact us.</p></div> <div class="space-y-4"><!--[-->`);
  const each_array = ensure_array_like(faqs);
  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
    let faq = each_array[i];
    $$renderer.push(`<div${attr_class(`glass rounded-2xl border border-[#2d2d2d] overflow-hidden transition-all duration-300 ${stringify(openIndex === i ? "border-[#7a9b3d]/50 shadow-lg shadow-[#7a9b3d]/10" : "hover:border-[#3d3d3d]")}`)}><button class="w-full flex items-center justify-between p-6 text-left transition-colors group"${attr("aria-expanded", openIndex === i)}><span${attr_class(`text-white font-semibold pr-8 group-hover:text-[#7a9b3d] transition-colors ${stringify(openIndex === i ? "text-[#7a9b3d]" : "")}`)}>${escape_html(faq.question)}</span> <span${attr_class(`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 ${stringify(openIndex === i ? "bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] shadow-lg shadow-[#7a9b3d]/30 rotate-180" : "bg-[#1a1a1a] group-hover:bg-[#252525]")}`)}><svg class="w-5 h-5 text-white transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></span></button> `);
    if (openIndex === i) {
      $$renderer.push("<!--[-->");
      $$renderer.push(`<div class="px-6 pb-6 animate-fade-in"><div class="h-px bg-gradient-to-r from-transparent via-[#2d2d2d] to-transparent mb-5"></div> <p class="text-[#8a8a8a] leading-relaxed">${escape_html(faq.answer)}</p></div>`);
    } else {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--></div>`);
  }
  $$renderer.push(`<!--]--></div> <div class="text-center mt-14"><div class="glass inline-flex flex-col items-center gap-4 rounded-2xl px-10 py-8 border border-[#2d2d2d]"><p class="text-[#8a8a8a]">Still have questions?</p> <a href="/contact" class="inline-flex items-center gap-3 text-[#7a9b3d] hover:text-[#8fb04a] font-semibold transition-colors group">Contact Our Support Team <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a></div></div></div></section>`);
}
function _page($$renderer) {
  head("1uha8ag", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Flivo - High Protein Condiments | Zero Sugar, Maximum Flavor</title>`);
    });
    $$renderer2.push(`<meta name="description" content="Discover Flivo's range of high-protein, zero-sugar condiments. 20g protein per serving. Clean label ingredients. Perfect for fitness enthusiasts."/>`);
  });
  Hero($$renderer);
  $$renderer.push(`<!----> `);
  ProductShowcase($$renderer);
  $$renderer.push(`<!----> `);
  Features($$renderer);
  $$renderer.push(`<!----> `);
  NutritionComparison($$renderer);
  $$renderer.push(`<!----> `);
  Testimonials($$renderer);
  $$renderer.push(`<!----> `);
  FAQ($$renderer);
  $$renderer.push(`<!----> <section class="relative py-24 lg:py-36 overflow-hidden"><div class="absolute inset-0 bg-gradient-to-br from-[#7a9b3d] via-[#6a8734] to-[#5a7724]"></div> <div class="absolute inset-0"><div class="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div> <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse-subtle" style="animation-delay: 1s;"></div></div> <div class="absolute top-20 left-10 w-20 h-20 border-2 border-white/10 rounded-2xl rotate-12 animate-float hidden lg:block"></div> <div class="absolute bottom-20 right-10 w-16 h-16 border-2 border-white/10 rounded-full animate-float-reverse hidden lg:block" style="animation-delay: 0.5s;"></div> <div class="absolute top-1/2 right-1/4 w-12 h-12 bg-white/5 rounded-xl rotate-45 animate-float hidden lg:block" style="animation-delay: 1.2s;"></div> <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-8 border border-white/10"><span class="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse"></span> <span class="text-white/90 text-sm font-medium">Limited Time Offer: Free Shipping Above ₹1000</span></div> <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">Ready to Upgrade Your <span class="block mt-2">Condiment Game?</span></h2> <p class="text-white/80 text-xl lg:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">Join thousands of health-conscious customers who've made the switch to Flivo. Experience the perfect blend of nutrition and taste.</p> <div class="flex flex-wrap justify-center gap-8 lg:gap-16 mb-12"><div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-white mb-1">10K+</div> <div class="text-white/60 text-sm uppercase tracking-wider">Happy Customers</div></div> <div class="hidden sm:block w-px h-16 bg-white/20"></div> <div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-[#d4af37] mb-1">4.9★</div> <div class="text-white/60 text-sm uppercase tracking-wider">Average Rating</div></div> <div class="hidden sm:block w-px h-16 bg-white/20"></div> <div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-white mb-1">20g</div> <div class="text-white/60 text-sm uppercase tracking-wider">Protein Per Serve</div></div></div> <div class="flex flex-col sm:flex-row gap-4 justify-center"><a href="/shop" class="group bg-white text-[#7a9b3d] hover:bg-[#f5f5f5] px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl shadow-black/20 flex items-center justify-center gap-3">Shop Now <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a> <a href="/products" class="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Learn More</a></div></div></section>`);
}
export {
  _page as default
};
