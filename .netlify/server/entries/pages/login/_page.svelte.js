import { F as head, y as attr } from "../../../chunks/index.js";
import { B as Button } from "../../../chunks/Button.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let formData = { email: "", password: "" };
    let isLoading = false;
    head("1x05zx6", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html("Login")} - Flivo</title>`);
      });
    });
    $$renderer2.push(`<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen flex items-center"><div class="max-w-md mx-auto px-4 sm:px-6 lg:px-8 w-full"><div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]"><div class="text-center mb-8"><a href="/" class="inline-flex items-center gap-2"><div class="w-10 h-10 bg-gradient-to-br from-[#7a9b3d] to-[#5a7b2d] rounded-xl flex items-center justify-center"><span class="text-white font-bold text-lg">F</span></div> <span class="text-white font-bold text-xl">Flivo</span></a></div> <h1 class="text-2xl font-bold text-white text-center mb-2">${escape_html("Welcome Back")}</h1> <p class="text-[#a0a0a0] text-center mb-8">${escape_html(
      "Sign in to your account"
    )}</p> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <form class="space-y-4">`);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div><label for="email" class="block text-white font-medium mb-2 text-sm">Email</label> <input type="email" id="email"${attr("value", formData.email)} required class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors" placeholder="your@email.com"/></div> <div><label for="password" class="block text-white font-medium mb-2 text-sm">Password</label> <input type="password" id="password"${attr("value", formData.password)} required minlength="8" class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors" placeholder="••••••••"/></div> `);
    {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="flex items-center justify-between"><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="w-4 h-4 rounded border-[#3d3d3d] bg-[#1a1a1a] text-[#7a9b3d] focus:ring-[#7a9b3d]"/> <span class="text-[#a0a0a0] text-sm">Remember me</span></label> <a href="/forgot-password" class="text-[#7a9b3d] hover:text-[#8fb04a] text-sm">Forgot password?</a></div>`);
    }
    $$renderer2.push(`<!--]--> `);
    Button($$renderer2, {
      fullWidth: true,
      size: "lg",
      disabled: isLoading,
      children: ($$renderer3) => {
        {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`${escape_html("Sign In")}`);
        }
        $$renderer3.push(`<!--]-->`);
      }
    });
    $$renderer2.push(`<!----></form> <div class="flex items-center gap-4 my-6"><div class="flex-1 h-px bg-[#3d3d3d]"></div> <span class="text-[#666] text-sm">or continue with</span> <div class="flex-1 h-px bg-[#3d3d3d]"></div></div> <div class="grid grid-cols-2 gap-3"><button class="flex items-center justify-center gap-2 bg-[#1a1a1a] hover:bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg py-3 text-white transition-colors"><svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"></path><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"></path><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"></path><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"></path></svg> Google</button> <button class="flex items-center justify-center gap-2 bg-[#1a1a1a] hover:bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg py-3 text-white transition-colors"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg> Facebook</button></div> <p class="text-center text-[#a0a0a0] mt-6">${escape_html("Don't have an account?")} <button class="text-[#7a9b3d] hover:text-[#8fb04a] font-medium ml-1">${escape_html("Sign up")}</button></p></div></div></section>`);
  });
}
export {
  _page as default
};
