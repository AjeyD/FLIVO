import { F as head, y as attr, x as ensure_array_like, w as attr_class, z as stringify } from "../../../chunks/index.js";
import { p as products } from "../../../chunks/data.js";
import { P as ProductCard } from "../../../chunks/ProductCard.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let searchQuery = "";
    let selectedCategory = "all";
    let sortBy = "featured";
    const categories = ["all", "Condiments", "Spreads", "Sauces"];
    let filteredProducts = (() => {
      let result = [...products];
      switch (sortBy) {
        case "price-low":
          result.sort((a, b) => a.price - b.price);
          break;
        case "price-high":
          result.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          result.sort((a, b) => b.rating - a.rating);
          break;
        case "newest":
          result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
          break;
      }
      return result;
    })();
    head("a8yt2h", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Shop - Flivo | High Protein Condiments</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Shop Flivo's range of high-protein, zero-sugar condiments. Free shipping on orders above ₹1000."/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h1 class="text-4xl lg:text-5xl font-bold text-white mb-4">Shop <span class="text-[#7a9b3d]">Flivo</span></h1> <p class="text-[#a0a0a0] text-lg max-w-xl mx-auto">Free shipping on orders above ₹1000</p></div> <div class="flex flex-col lg:flex-row gap-4 mb-8"><div class="relative flex-1"><svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg> <input type="search"${attr("value", searchQuery)} placeholder="Search products..." class="w-full bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg pl-12 pr-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/></div> <div class="flex gap-2 overflow-x-auto pb-2 lg:pb-0"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let category = each_array[$$index];
      $$renderer2.push(`<button${attr_class(`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${stringify(selectedCategory === category ? "bg-[#7a9b3d] text-white" : "bg-[#2d2d2d] text-[#a0a0a0] hover:bg-[#3d3d3d]")}`)}>${escape_html(category === "all" ? "All Products" : category)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> `);
    $$renderer2.select(
      {
        value: sortBy,
        class: "bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7a9b3d]"
      },
      ($$renderer3) => {
        $$renderer3.option({ value: "featured" }, ($$renderer4) => {
          $$renderer4.push(`Featured`);
        });
        $$renderer3.option({ value: "newest" }, ($$renderer4) => {
          $$renderer4.push(`Newest`);
        });
        $$renderer3.option({ value: "price-low" }, ($$renderer4) => {
          $$renderer4.push(`Price: Low to High`);
        });
        $$renderer3.option({ value: "price-high" }, ($$renderer4) => {
          $$renderer4.push(`Price: High to Low`);
        });
        $$renderer3.option({ value: "rating" }, ($$renderer4) => {
          $$renderer4.push(`Top Rated`);
        });
      }
    );
    $$renderer2.push(`</div> <p class="text-[#a0a0a0] mb-6">Showing ${escape_html(filteredProducts.length)} ${escape_html(filteredProducts.length === 1 ? "product" : "products")}</p> `);
    if (filteredProducts.length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
      const each_array_1 = ensure_array_like(filteredProducts);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let product = each_array_1[$$index_1];
        ProductCard($$renderer2, { product });
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="text-center py-16"><div class="w-20 h-20 bg-[#2d2d2d] rounded-full flex items-center justify-center mx-auto mb-6"><svg class="w-10 h-10 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div> <h2 class="text-xl font-bold text-white mb-2">No products found</h2> <p class="text-[#a0a0a0]">Try adjusting your search or filters</p></div>`);
    }
    $$renderer2.push(`<!--]--> <div class="mt-16 bg-gradient-to-r from-[#7a9b3d]/20 to-[#8fb04a]/20 rounded-2xl p-8 border border-[#7a9b3d]/30 text-center"><div class="flex items-center justify-center gap-3 mb-4"><svg class="w-8 h-8 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg> <h3 class="text-xl font-bold text-white">Free Shipping on Orders Above ₹1000</h3></div> <p class="text-[#a0a0a0]">Enjoy free delivery on all orders above ₹1000. Standard delivery takes 3-7 business days.</p></div></div></section>`);
  });
}
export {
  _page as default
};
