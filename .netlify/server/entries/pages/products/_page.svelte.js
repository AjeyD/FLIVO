import { F as head, x as ensure_array_like } from "../../../chunks/index.js";
import { p as products } from "../../../chunks/data.js";
import { P as ProductCard } from "../../../chunks/ProductCard.js";
function _page($$renderer) {
  head("1dj9mz1", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Products - Flivo | High Protein Condiments</title>`);
    });
    $$renderer2.push(`<meta name="description" content="Explore Flivo's range of high-protein, zero-sugar condiments. Ketchup, chocolate spread, and more."/>`);
  });
  $$renderer.push(`<section class="pt-32 pb-20 bg-[#1a1a1a]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><span class="text-[#7a9b3d] font-semibold text-sm uppercase tracking-wider">Our Products</span> <h1 class="text-4xl lg:text-6xl font-bold text-white mt-2 mb-4">Clean Nutrition, <span class="text-[#7a9b3d]">Maximum Flavor</span></h1> <p class="text-[#a0a0a0] text-lg max-w-2xl mx-auto">Discover our range of high-protein, zero-sugar condiments designed for health-conscious individuals who refuse to compromise on taste.</p></div> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
  const each_array = ensure_array_like(products);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let product = each_array[$$index];
    ProductCard($$renderer, { product });
  }
  $$renderer.push(`<!--]--></div> <div class="mt-16 bg-gradient-to-r from-[#2d2d2d] to-[#252525] rounded-2xl p-8 lg:p-12 border border-[#3d3d3d] text-center"><span class="text-[#d4af37] font-semibold text-sm uppercase tracking-wider">Coming Soon</span> <h2 class="text-2xl lg:text-3xl font-bold text-white mt-2 mb-4">More Flavors on the Way</h2> <p class="text-[#a0a0a0] max-w-xl mx-auto mb-6">We're constantly working on new high-protein condiments. Sign up to be the first to know when we launch new products.</p> <form class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"><input type="email" placeholder="Enter your email" class="flex-1 bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/> <button type="submit" class="bg-[#d4af37] hover:bg-[#e0c158] text-[#1a1a1a] px-6 py-3 rounded-lg font-semibold transition-all">Notify Me</button></form></div></div></section>`);
}
export {
  _page as default
};
