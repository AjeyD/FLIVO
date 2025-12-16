import { F as head, x as ensure_array_like, w as attr_class, y as attr, z as stringify } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { r as recipes } from "../../../chunks/data.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let selectedCategory = "All";
    const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks"];
    let filteredRecipes = recipes;
    head("1443t8w", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Protein Recipes - Flivo</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Discover delicious high-protein recipes using Flivo condiments."/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><span class="inline-block px-4 py-2 bg-[#c84d2a]/20 text-[#c84d2a] rounded-full text-sm font-medium mb-6">Recipe Hub</span> <h1 class="text-3xl lg:text-5xl font-bold text-white mb-4">High-Protein <span class="text-[#7a9b3d]">Recipes</span></h1> <p class="text-[#a0a0a0] text-lg max-w-2xl mx-auto">Delicious recipes that showcase the versatility of Flivo condiments while keeping your macros on track.</p></div> <div class="flex flex-wrap justify-center gap-2 mb-12"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let category = each_array[$$index];
      $$renderer2.push(`<button${attr_class(`px-6 py-2 rounded-full text-sm font-medium transition-colors ${stringify(selectedCategory === category ? "bg-[#7a9b3d] text-white" : "bg-[#2d2d2d] text-[#a0a0a0] hover:bg-[#3d3d3d]")}`)}>${escape_html(category)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
    const each_array_1 = ensure_array_like(filteredRecipes);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let recipe = each_array_1[$$index_1];
      $$renderer2.push(`<article class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl border border-[#3d3d3d] overflow-hidden group hover:border-[#7a9b3d]/50 transition-colors"><div class="aspect-video bg-[#1a1a1a] relative overflow-hidden"><div class="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent z-10"></div> <div class="absolute inset-0 flex items-center justify-center"><span class="text-6xl">${escape_html(recipe.emoji || "🍽️")}</span></div> <div class="absolute top-4 left-4 z-20"><span class="bg-[#7a9b3d] text-white text-xs font-bold px-3 py-1 rounded-full">${escape_html(recipe.protein)}g protein</span></div></div> <div class="p-6"><div class="flex items-center gap-4 text-[#666] text-sm mb-3"><span class="flex items-center gap-1"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> ${escape_html(recipe.time)}</span> <span class="flex items-center gap-1"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg> ${escape_html(recipe.servings)} servings</span></div> <h3 class="text-xl font-bold text-white mb-2 group-hover:text-[#7a9b3d] transition-colors">${escape_html(recipe.title)}</h3> <p class="text-[#a0a0a0] text-sm mb-4 line-clamp-2">${escape_html(recipe.description)}</p> <div class="flex gap-4 mb-4 text-xs"><div class="bg-[#1a1a1a] rounded-lg px-3 py-2"><div class="text-[#7a9b3d] font-bold">${escape_html(recipe.calories)}</div> <div class="text-[#666]">cal</div></div> <div class="bg-[#1a1a1a] rounded-lg px-3 py-2"><div class="text-[#c84d2a] font-bold">${escape_html(recipe.protein)}g</div> <div class="text-[#666]">protein</div></div> <div class="bg-[#1a1a1a] rounded-lg px-3 py-2"><div class="text-[#d4af37] font-bold">${escape_html(recipe.carbs)}g</div> <div class="text-[#666]">carbs</div></div></div> <a${attr("href", `/recipes/${stringify(recipe.slug)}`)} class="inline-flex items-center gap-2 text-[#7a9b3d] hover:text-[#8fb04a] font-medium text-sm">View Recipe <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a></div></article>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="mt-16 bg-gradient-to-r from-[#7a9b3d]/20 to-[#c84d2a]/20 rounded-2xl p-8 lg:p-12 border border-[#3d3d3d] text-center"><h2 class="text-2xl lg:text-3xl font-bold text-white mb-4">Get Weekly Recipe Ideas</h2> <p class="text-[#a0a0a0] mb-6 max-w-xl mx-auto">Subscribe to receive new high-protein recipes, meal prep tips, and exclusive discounts.</p> <form class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"><input type="email" placeholder="Enter your email" class="flex-1 bg-[#1a1a1a] border border-[#3d3d3d] rounded-full px-6 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"/> `);
    Button($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Subscribe`);
      }
    });
    $$renderer2.push(`<!----></form></div></div></section>`);
  });
}
export {
  _page as default
};
