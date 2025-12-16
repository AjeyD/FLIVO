import { F as head, x as ensure_array_like } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer) {
  const teamMembers = [
    {
      name: "Rahul Sharma",
      role: "Founder & CEO",
      image: "/images/team/rahul.jpg",
      bio: "Former fitness trainer with a passion for nutrition."
    },
    {
      name: "Priya Patel",
      role: "Head of Product",
      image: "/images/team/priya.jpg",
      bio: "Food scientist dedicated to clean label products."
    },
    {
      name: "Amit Kumar",
      role: "Head of Operations",
      image: "/images/team/amit.jpg",
      bio: "Supply chain expert with D2C experience."
    }
  ];
  const values = [
    {
      icon: "🌱",
      title: "Clean Ingredients",
      description: "We believe in transparent labeling and using only ingredients you can pronounce."
    },
    {
      icon: "💪",
      title: "Protein-First",
      description: "Every product is designed to maximize protein content without compromising taste."
    },
    {
      icon: "🇮🇳",
      title: "Made in India",
      description: "Proudly manufactured in India with locally sourced ingredients when possible."
    },
    {
      icon: "♻️",
      title: "Sustainability",
      description: "Committed to eco-friendly packaging and sustainable practices."
    }
  ];
  head("cwls5q", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>About Us - Flivo</title>`);
    });
    $$renderer2.push(`<meta name="description" content="Learn about Flivo's mission to revolutionize condiments with high-protein, zero-sugar alternatives."/>`);
  });
  $$renderer.push(`<section class="pt-32 pb-20 bg-gradient-to-b from-[#1a1a1a] to-[#252525]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><span class="inline-block px-4 py-2 bg-[#7a9b3d]/20 text-[#7a9b3d] rounded-full text-sm font-medium mb-6">Our Story</span> <h1 class="text-4xl lg:text-6xl font-bold text-white mb-6">Revolutionizing <span class="text-[#c84d2a]">Condiments</span></h1> <p class="text-xl text-[#a0a0a0] max-w-3xl mx-auto">We started Flivo with a simple mission: to prove that healthy eating doesn't mean sacrificing flavor. Our high-protein, zero-sugar condiments are changing the way India thinks about everyday sauces.</p></div></section> <section class="py-20 bg-[#1a1a1a]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid lg:grid-cols-2 gap-12 items-center"><div><h2 class="text-3xl lg:text-4xl font-bold text-white mb-6">Our Mission</h2> <p class="text-[#a0a0a0] text-lg mb-6">At Flivo, we're on a mission to transform everyday condiments into protein-packed, guilt-free additions to your meals. We understand that for fitness enthusiasts and health-conscious individuals, every macro counts.</p> <p class="text-[#a0a0a0] text-lg mb-6">That's why we've developed a range of condiments that don't just taste great—they actively contribute to your nutrition goals. No more choosing between flavor and fitness.</p> <div class="flex gap-8"><div><div class="text-4xl font-bold text-[#7a9b3d]">10g</div> <div class="text-[#666]">Protein per serving</div></div> <div><div class="text-4xl font-bold text-[#c84d2a]">0g</div> <div class="text-[#666]">Added sugar</div></div> <div><div class="text-4xl font-bold text-[#d4af37]">100%</div> <div class="text-[#666]">Natural</div></div></div></div> <div class="relative"><div class="aspect-square bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-3xl flex items-center justify-center border border-[#3d3d3d]"><div class="text-8xl">🥫</div></div> <div class="absolute -bottom-4 -right-4 w-32 h-32 bg-[#7a9b3d]/20 rounded-full blur-2xl"></div></div></div></div></section> <section class="py-20 bg-[#252525]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h2 class="text-3xl lg:text-4xl font-bold text-white mb-4">Our Values</h2> <p class="text-[#a0a0a0] max-w-2xl mx-auto">Everything we do is guided by our core principles.</p></div> <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
  const each_array = ensure_array_like(values);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let value = each_array[$$index];
    $$renderer.push(`<div class="bg-gradient-to-br from-[#2d2d2d] to-[#1a1a1a] rounded-2xl p-6 border border-[#3d3d3d] text-center"><div class="text-4xl mb-4">${escape_html(value.icon)}</div> <h3 class="text-lg font-bold text-white mb-2">${escape_html(value.title)}</h3> <p class="text-[#a0a0a0] text-sm">${escape_html(value.description)}</p></div>`);
  }
  $$renderer.push(`<!--]--></div></div></section> <section class="py-20 bg-[#1a1a1a]"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h2 class="text-3xl lg:text-4xl font-bold text-white mb-4">Meet the Team</h2> <p class="text-[#a0a0a0] max-w-2xl mx-auto">The passionate people behind Flivo's innovation.</p></div> <div class="grid md:grid-cols-3 gap-8"><!--[-->`);
  const each_array_1 = ensure_array_like(teamMembers);
  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
    let member = each_array_1[$$index_1];
    $$renderer.push(`<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d] text-center"><div class="w-24 h-24 bg-[#3d3d3d] rounded-full mx-auto mb-4 flex items-center justify-center"><span class="text-3xl">👤</span></div> <h3 class="text-xl font-bold text-white">${escape_html(member.name)}</h3> <p class="text-[#7a9b3d] text-sm mb-3">${escape_html(member.role)}</p> <p class="text-[#a0a0a0] text-sm">${escape_html(member.bio)}</p></div>`);
  }
  $$renderer.push(`<!--]--></div></div></section> <section class="py-20 bg-gradient-to-r from-[#7a9b3d] to-[#5a7b2d]"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="text-3xl lg:text-4xl font-bold text-white mb-4">Join the Protein Revolution</h2> <p class="text-white/80 text-lg mb-8">Be part of the movement that's changing how India eats.</p> <div class="flex flex-col sm:flex-row gap-4 justify-center">`);
  Button($$renderer, {
    href: "/shop",
    size: "lg",
    variant: "secondary",
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Shop Now`);
    }
  });
  $$renderer.push(`<!----> `);
  Button($$renderer, {
    href: "/contact",
    size: "lg",
    variant: "outline",
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->Get in Touch`);
    }
  });
  $$renderer.push(`<!----></div></div></section>`);
}
export {
  _page as default
};
