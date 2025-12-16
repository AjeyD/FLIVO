import { F as head, x as ensure_array_like, w as attr_class, z as stringify } from "../../../chunks/index.js";
import { b as faqs } from "../../../chunks/data.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let activeIndex = null;
    const categories = ["All", "Ordering", "Shipping", "Products", "Returns"];
    let selectedCategory = "All";
    let filteredFaqs = faqs;
    head("1bex8oj", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>FAQs - Flivo</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Frequently asked questions about Flivo's high-protein condiments."/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><span class="inline-block px-4 py-2 bg-[#7a9b3d]/20 text-[#7a9b3d] rounded-full text-sm font-medium mb-6">Help Center</span> <h1 class="text-3xl lg:text-5xl font-bold text-white mb-4">Frequently Asked Questions</h1> <p class="text-[#a0a0a0] text-lg">Got questions? We've got answers.</p></div> <div class="flex flex-wrap justify-center gap-2 mb-8"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let category = each_array[$$index];
      $$renderer2.push(`<button${attr_class(`px-4 py-2 rounded-full text-sm font-medium transition-colors ${stringify(selectedCategory === category ? "bg-[#7a9b3d] text-white" : "bg-[#2d2d2d] text-[#a0a0a0] hover:bg-[#3d3d3d]")}`)}>${escape_html(category)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="space-y-4"><!--[-->`);
    const each_array_1 = ensure_array_like(filteredFaqs);
    for (let index = 0, $$length = each_array_1.length; index < $$length; index++) {
      let faq = each_array_1[index];
      $$renderer2.push(`<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-xl border border-[#3d3d3d] overflow-hidden"><button class="w-full flex items-center justify-between p-6 text-left"><span class="text-white font-medium pr-4">${escape_html(faq.question)}</span> <svg${attr_class(`w-5 h-5 text-[#7a9b3d] transition-transform flex-shrink-0 ${stringify(activeIndex === index ? "rotate-180" : "")}`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button> `);
      if (activeIndex === index) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div class="px-6 pb-6"><p class="text-[#a0a0a0]">${escape_html(faq.answer)}</p></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="mt-16 text-center bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]"><h2 class="text-2xl font-bold text-white mb-4">Still have questions?</h2> <p class="text-[#a0a0a0] mb-6">Can't find what you're looking for? Our support team is here to help.</p> <a href="/contact" class="inline-flex items-center gap-2 bg-[#7a9b3d] hover:bg-[#6a8b2d] text-white font-bold py-3 px-6 rounded-full transition-colors">Contact Support <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></a></div></div></section>`);
  });
}
export {
  _page as default
};
