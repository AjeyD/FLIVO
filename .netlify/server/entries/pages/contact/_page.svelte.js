import { F as head, y as attr, x as ensure_array_like, z as stringify } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let formData = { name: "", email: "", subject: "", message: "" };
    let isSubmitting = false;
    const contactInfo = [
      {
        icon: "📧",
        title: "Email",
        value: "hello@flivo.in",
        link: "mailto:hello@flivo.in"
      },
      {
        icon: "📞",
        title: "Phone",
        value: "+91 98765 43210",
        link: "tel:+919876543210"
      },
      {
        icon: "📍",
        title: "Address",
        value: "Mumbai, Maharashtra, India",
        link: null
      }
    ];
    const faqs = [
      {
        question: "What are your business hours?",
        answer: "Our customer support is available Monday to Saturday, 9 AM to 6 PM IST."
      },
      {
        question: "How long does shipping take?",
        answer: "Standard delivery takes 3-5 business days. Express delivery is available for select locations."
      },
      {
        question: "Do you offer wholesale pricing?",
        answer: "Yes! Contact us at wholesale@flivo.in for bulk orders and partnership opportunities."
      }
    ];
    head("1bv7ezn", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Contact Us - Flivo</title>`);
      });
      $$renderer3.push(`<meta name="description" content="Get in touch with Flivo. We'd love to hear from you!"/>`);
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><span class="inline-block px-4 py-2 bg-[#7a9b3d]/20 text-[#7a9b3d] rounded-full text-sm font-medium mb-6">Contact Us</span> <h1 class="text-3xl lg:text-5xl font-bold text-white mb-4">We'd Love to Hear From You</h1> <p class="text-[#a0a0a0] text-lg max-w-2xl mx-auto">Have questions, feedback, or just want to say hi? Drop us a message and we'll get back to you as soon as possible.</p></div> <div class="grid lg:grid-cols-3 gap-8"><div class="lg:col-span-2"><div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]">`);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<form class="space-y-6"><div class="grid md:grid-cols-2 gap-6"><div><label for="name" class="block text-white font-medium mb-2">Name</label> <input type="text" id="name"${attr("value", formData.name)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors" placeholder="Your name"/></div> <div><label for="email" class="block text-white font-medium mb-2">Email</label> <input type="email" id="email"${attr("value", formData.email)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors" placeholder="your@email.com"/></div></div> <div><label for="subject" class="block text-white font-medium mb-2">Subject</label> `);
      $$renderer2.select(
        {
          id: "subject",
          value: formData.subject,
          required: true,
          class: "w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7a9b3d] transition-colors"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "", disabled: true }, ($$renderer4) => {
            $$renderer4.push(`Select a subject`);
          });
          $$renderer3.option({ value: "general" }, ($$renderer4) => {
            $$renderer4.push(`General Inquiry`);
          });
          $$renderer3.option({ value: "order" }, ($$renderer4) => {
            $$renderer4.push(`Order Support`);
          });
          $$renderer3.option({ value: "wholesale" }, ($$renderer4) => {
            $$renderer4.push(`Wholesale Inquiry`);
          });
          $$renderer3.option({ value: "feedback" }, ($$renderer4) => {
            $$renderer4.push(`Product Feedback`);
          });
          $$renderer3.option({ value: "partnership" }, ($$renderer4) => {
            $$renderer4.push(`Partnership Opportunity`);
          });
        }
      );
      $$renderer2.push(`</div> <div><label for="message" class="block text-white font-medium mb-2">Message</label> <textarea id="message" required rows="5" class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors resize-none" placeholder="How can we help you?">`);
      const $$body = escape_html(formData.message);
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea></div> `);
      Button($$renderer2, {
        fullWidth: true,
        size: "lg",
        disabled: isSubmitting,
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->${escape_html("Send Message")}`);
        }
      });
      $$renderer2.push(`<!----></form>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="lg:col-span-1 space-y-6"><div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d]"><h3 class="text-lg font-bold text-white mb-4">Contact Information</h3> <div class="space-y-4"><!--[-->`);
    const each_array = ensure_array_like(contactInfo);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let info = each_array[$$index];
      $$renderer2.push(`<div class="flex items-start gap-4"><div class="w-10 h-10 bg-[#7a9b3d]/20 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-lg">${escape_html(info.icon)}</span></div> <div><div class="text-[#666] text-sm">${escape_html(info.title)}</div> `);
      if (info.link) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<a${attr("href", info.link)} class="text-white hover:text-[#7a9b3d] transition-colors">${escape_html(info.value)}</a>`);
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<div class="text-white">${escape_html(info.value)}</div>`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d]"><h3 class="text-lg font-bold text-white mb-4">Follow Us</h3> <div class="flex gap-3"><!--[-->`);
    const each_array_1 = ensure_array_like(["instagram", "facebook", "twitter", "youtube"]);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let social = each_array_1[$$index_1];
      $$renderer2.push(`<a${attr("href", `https://${stringify(social)}.com/flivo`)} target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-[#3d3d3d] hover:bg-[#7a9b3d] rounded-lg flex items-center justify-center text-white transition-colors"><span class="text-sm font-bold uppercase">${escape_html(social[0])}</span></a>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d]"><h3 class="text-lg font-bold text-white mb-4">Quick FAQs</h3> <div class="space-y-4"><!--[-->`);
    const each_array_2 = ensure_array_like(faqs);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let faq = each_array_2[$$index_2];
      $$renderer2.push(`<div><h4 class="text-white font-medium text-sm mb-1">${escape_html(faq.question)}</h4> <p class="text-[#a0a0a0] text-sm">${escape_html(faq.answer)}</p></div>`);
    }
    $$renderer2.push(`<!--]--></div> <a href="/faq" class="inline-block mt-4 text-[#7a9b3d] hover:text-[#8fb04a] text-sm font-medium">View all FAQs →</a></div></div></div></div></section>`);
  });
}
export {
  _page as default
};
