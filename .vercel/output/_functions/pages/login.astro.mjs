/* empty css                               */
import { a2 as createComponent, ad as renderComponent, ai as renderScript, al as renderTemplate, aa as maybeRenderHead } from '../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_BgeYfYJl.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Login = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Login \u2014 Lutuin Natin", "showBottomNav": false, "data-astro-cid-sgpqyurt": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="max-w-sm mx-auto pt-6" data-astro-cid-sgpqyurt> <div class="text-center mb-6" data-astro-cid-sgpqyurt> <p class="text-5xl mb-2" data-astro-cid-sgpqyurt>🍳</p> <h1 class="font-display text-2xl font-semibold text-ink" data-astro-cid-sgpqyurt>Welcome back!</h1> <p class="text-ink-light text-sm mt-1" data-astro-cid-sgpqyurt>Log in to add and edit your recipes</p> </div> <form id="login-form" class="bg-white rounded-3xl shadow-cute p-6 space-y-4" data-astro-cid-sgpqyurt> <div data-astro-cid-sgpqyurt> <label class="block font-display font-medium text-sm mb-1.5 text-ink" data-astro-cid-sgpqyurt>Email</label> <input id="email" type="email" required placeholder="you@email.com" class="login-input" autocomplete="email" data-astro-cid-sgpqyurt> </div> <div data-astro-cid-sgpqyurt> <label class="block font-display font-medium text-sm mb-1.5 text-ink" data-astro-cid-sgpqyurt>Password</label> <input id="password" type="password" required placeholder="••••••••" class="login-input" autocomplete="current-password" minlength="6" data-astro-cid-sgpqyurt> </div> <div id="message" class="hidden p-3 rounded-2xl text-sm" data-astro-cid-sgpqyurt></div> <button id="login-btn" type="submit" class="w-full bg-coral-400 hover:bg-coral-500 text-white font-display font-medium py-3 rounded-full shadow-cute transition" data-astro-cid-sgpqyurt>
Log in 🌸
</button> <p class="text-center text-xs text-ink-soft" data-astro-cid-sgpqyurt>
First time? <button id="signup-btn" type="button" class="text-coral-500 underline" data-astro-cid-sgpqyurt>Create an account</button> </p> </form> <div id="logged-in" class="hidden text-center mt-6" data-astro-cid-sgpqyurt> <p class="text-ink-light mb-3" data-astro-cid-sgpqyurt>You're already logged in 🎉</p> <div class="flex gap-2 justify-center" data-astro-cid-sgpqyurt> <a href="/" class="px-4 py-2 bg-cream-200 rounded-full font-display font-medium text-sm" data-astro-cid-sgpqyurt>Home</a> <button id="logout-btn" class="px-4 py-2 bg-coral-400 text-white rounded-full font-display font-medium text-sm" data-astro-cid-sgpqyurt>Log out</button> </div> </div> </div> ` })}  ${renderScript($$result, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/login.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/login.astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/login.astro";
const $$url = "/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
