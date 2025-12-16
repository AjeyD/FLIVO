import { F as head, z as stringify, x as ensure_array_like, w as attr_class } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const posts = [
      {
        slug: "why-protein-matters",
        title: "Why Protein Matters: A Complete Guide for Beginners",
        excerpt: "Discover why protein is essential for muscle building, weight management, and overall health.",
        category: "Nutrition",
        author: "Dr. Priya Singh",
        date: "2024-01-15",
        readTime: "8 min read",
        featured: true,
        emoji: "💪"
      },
      {
        slug: "meal-prep-guide",
        title: "The Ultimate High-Protein Meal Prep Guide",
        excerpt: "Save time and stay on track with these meal prep strategies for busy professionals.",
        category: "Lifestyle",
        author: "Rahul Sharma",
        date: "2024-01-12",
        readTime: "6 min read",
        featured: false,
        emoji: "🍱"
      },
      {
        slug: "hidden-sugars",
        title: "Hidden Sugars in Your Condiments: What to Watch For",
        excerpt: "Learn how to spot hidden sugars and make healthier choices in the condiment aisle.",
        category: "Health",
        author: "Dr. Priya Singh",
        date: "2024-01-10",
        readTime: "5 min read",
        featured: false,
        emoji: "🔍"
      },
      {
        slug: "fitness-journey",
        title: "From Skinny to Strong: My Transformation Story",
        excerpt: "How focusing on protein intake changed my fitness journey and overall well-being.",
        category: "Stories",
        author: "Amit Kumar",
        date: "2024-01-08",
        readTime: "7 min read",
        featured: false,
        emoji: "🏋️"
      },
      {
        slug: "protein-myths",
        title: "5 Protein Myths Debunked by Science",
        excerpt: "Separating fact from fiction when it comes to protein consumption and health.",
        category: "Nutrition",
        author: "Dr. Priya Singh",
        date: "2024-01-05",
        readTime: "6 min read",
        featured: false,
        emoji: "🧪"
      },
      {
        slug: "plant-vs-animal-protein",
        title: "Plant vs Animal Protein: Which is Better?",
        excerpt: "An in-depth comparison of protein sources and their benefits for different lifestyles.",
        category: "Nutrition",
        author: "Dr. Priya Singh",
        date: "2024-01-03",
        readTime: "9 min read",
        featured: false,
        emoji: "🌱"
      }
    ];
    const categories = ["All", "Nutrition", "Health", "Lifestyle", "Stories"];
    let selectedCategory = "All";
    let filteredPosts = posts;
    const featuredPost = posts.find((p) => p.featured);
    head("u4k2t", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Blog - Flivo</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Health, nutrition, and fitness tips from the Flivo team."/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><span class="inline-block px-4 py-2 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-sm font-medium mb-6">Blog</span> <h1 class="text-3xl lg:text-5xl font-bold text-white mb-4">Health &amp; <span class="text-[#7a9b3d]">Nutrition</span> Insights</h1> <p class="text-[#a0a0a0] text-lg max-w-2xl mx-auto">Expert advice, recipes, and inspiration for your protein-powered lifestyle.</p></div> `);
    if (featuredPost) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="mb-16"><div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-3xl border border-[#3d3d3d] overflow-hidden hover:border-[#7a9b3d]/50 transition-colors group"><div class="grid lg:grid-cols-2 gap-8"><div class="aspect-video lg:aspect-auto bg-[#1a1a1a] flex items-center justify-center"><span class="text-9xl">${escape_html(featuredPost.emoji)}</span></div> <div class="p-8 lg:p-12 flex flex-col justify-center"><div class="flex items-center gap-4 mb-4"><span class="bg-[#7a9b3d] text-white text-xs font-bold px-3 py-1 rounded-full">Featured</span> <span class="text-[#7a9b3d] text-sm font-medium">${escape_html(featuredPost.category)}</span></div> <h2 class="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-[#7a9b3d] transition-colors">${escape_html(featuredPost.title)}</h2> <p class="text-[#a0a0a0] text-lg mb-6">${escape_html(featuredPost.excerpt)}</p> <div class="flex items-center gap-4 text-[#666] text-sm mb-6"><span>${escape_html(featuredPost.author)}</span> <span>•</span> <span>${escape_html(new Date(featuredPost.date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }))}</span> <span>•</span> <span>${escape_html(featuredPost.readTime)}</span></div> `);
      Button($$renderer2, {
        href: `/blog/${stringify(featuredPost.slug)}`,
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Read Article`);
        }
      });
      $$renderer2.push(`<!----></div></div></div></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="flex flex-wrap justify-center gap-2 mb-12"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let category = each_array[$$index];
      $$renderer2.push(`<button${attr_class(`px-6 py-2 rounded-full text-sm font-medium transition-colors ${stringify(selectedCategory === category ? "bg-[#7a9b3d] text-white" : "bg-[#2d2d2d] text-[#a0a0a0] hover:bg-[#3d3d3d]")}`)}>${escape_html(category)}</button>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
    const each_array_1 = ensure_array_like(filteredPosts.filter((p) => !p.featured));
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let post = each_array_1[$$index_1];
      $$renderer2.push(`<article class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl border border-[#3d3d3d] overflow-hidden group hover:border-[#7a9b3d]/50 transition-colors"><div class="aspect-video bg-[#1a1a1a] flex items-center justify-center"><span class="text-6xl">${escape_html(post.emoji)}</span></div> <div class="p-6"><div class="flex items-center gap-2 mb-3"><span class="text-[#7a9b3d] text-sm font-medium">${escape_html(post.category)}</span> <span class="text-[#3d3d3d]">•</span> <span class="text-[#666] text-sm">${escape_html(post.readTime)}</span></div> <h3 class="text-lg font-bold text-white mb-2 group-hover:text-[#7a9b3d] transition-colors line-clamp-2">${escape_html(post.title)}</h3> <p class="text-[#a0a0a0] text-sm mb-4 line-clamp-2">${escape_html(post.excerpt)}</p> <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-8 h-8 bg-[#3d3d3d] rounded-full flex items-center justify-center"><span class="text-xs">👤</span></div> <span class="text-[#a0a0a0] text-sm">${escape_html(post.author)}</span></div> <span class="text-[#666] text-sm">${escape_html(new Date(post.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" }))}</span></div></div></article>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="text-center mt-12">`);
    Button($$renderer2, {
      variant: "outline",
      size: "lg",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Load More Articles`);
      }
    });
    $$renderer2.push(`<!----></div></div></section>`);
  });
}
export {
  _page as default
};
