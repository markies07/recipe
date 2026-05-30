/* empty css                                  */
import { a2 as createComponent, al as renderTemplate, _ as addAttribute, aa as maybeRenderHead, a1 as createAstro, ad as renderComponent, ai as renderScript } from '../../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_BgeYfYJl.mjs';
import 'clsx';
import { s as supabase } from '../../chunks/supabase_ByrsHy-1.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro$1 = createAstro();
const $$TikTokEmbed = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$TikTokEmbed;
  const { url } = Astro2.props;
  const match = url.match(/\/video\/(\d+)/);
  const videoId = match ? match[1] : null;
  const userMatch = url.match(/@([^/]+)/);
  const username = userMatch ? userMatch[1] : "tiktok";
  return renderTemplate`${videoId ? renderTemplate(_a || (_a = __template(["", '<div class="tiktok-wrapper my-6 flex justify-center"><blockquote class="tiktok-embed"', "", ' style="max-width: 605px; min-width: 325px; margin: 0 auto;"><section><a target="_blank" rel="noopener"', '>\nWatch on TikTok\n</a></section></blockquote><script async src="https://www.tiktok.com/embed.js"><\/script></div>'])), maybeRenderHead(), addAttribute(url, "cite"), addAttribute(videoId, "data-video-id"), addAttribute(`https://www.tiktok.com/@${username}/video/${videoId}`, "href")) : renderTemplate`<div class="my-6 p-4 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-sm">
⚠️ Could not parse TikTok link. Paste a full URL like
<code class="font-mono text-xs">https://www.tiktok.com/@user/video/123...</code></div>`}`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/components/TikTokEmbed.astro", void 0);

const $$Astro = createAstro();
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { id } = Astro2.params;
  const { data, error } = await supabase.from("recipes").select("*").eq("id", id).maybeSingle();
  if (!data) {
    return new Response(null, { status: 404, statusText: "Recipe not found" });
  }
  const r = data;
  const ingredients = (r.ingredients ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  const instructions = (r.instructions ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  const emojis = {
    Ulam: "\u{1F357}",
    Sabaw: "\u{1F372}",
    Pancit: "\u{1F35C}",
    Kakanin: "\u{1F361}",
    Dessert: "\u{1F370}",
    Merienda: "\u{1F95F}",
    Almusal: "\u{1F373}",
    Inumin: "\u{1F964}"
  };
  const emoji = emojis[r.category] ?? "\u{1F338}";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${r.title} \u2014 Lutuin Natin`, "description": r.description ?? void 0 }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<article class="bg-white rounded-4xl shadow-cute overflow-hidden -mx-1 sm:mx-0"> <div class="aspect-[4/3] sm:aspect-[16/8] overflow-hidden bg-gradient-to-br from-coral-100 to-peach-100 relative"> ${r.image_url ? renderTemplate`<img${addAttribute(r.image_url, "src")}${addAttribute(r.title, "alt")} class="w-full h-full object-cover">` : renderTemplate`<div class="w-full h-full flex items-center justify-center text-8xl opacity-70">${emoji}</div>`} <a href="/" class="no-print absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-white/95 backdrop-blur rounded-full shadow-cute text-ink hover:scale-105 transition">
←
</a> <div class="no-print absolute top-4 right-4 flex gap-2" data-auth-only style="display:none"> <a${addAttribute(`/edit/${r.id}`, "href")} class="w-10 h-10 flex items-center justify-center bg-white/95 backdrop-blur rounded-full shadow-cute hover:scale-105 transition" title="Edit">
✏️
</a> <button id="delete-btn" class="w-10 h-10 flex items-center justify-center bg-white/95 backdrop-blur rounded-full shadow-cute hover:scale-105 transition" title="Delete"${addAttribute(r.id, "data-id")}>
🗑️
</button> </div> </div> <div class="p-5 sm:p-8"> <div class="flex flex-wrap items-center gap-2 mb-3"> <span class="bg-coral-100 text-coral-500 text-xs font-display font-semibold px-3 py-1 rounded-full"> ${emoji} ${r.category} </span> ${r.tags?.map((tag) => renderTemplate`<span class="bg-cream-200 text-ink-light text-xs px-2.5 py-1 rounded-full">#${tag}</span>`)} </div> <h1 class="font-display text-3xl sm:text-4xl font-semibold text-ink mb-2 leading-tight"> ${r.title} </h1> ${r.description && renderTemplate`<p class="text-base text-ink-light mb-5 leading-relaxed">${r.description}</p>`} <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6"> ${r.prep_time && renderTemplate`<div class="bg-coral-100 rounded-2xl p-3 text-center"> <p class="text-[10px] uppercase tracking-wider text-coral-500 font-display font-semibold">Prep</p> <p class="font-display font-semibold text-ink mt-0.5">${r.prep_time}</p> </div>`} ${r.cook_time && renderTemplate`<div class="bg-peach-100 rounded-2xl p-3 text-center"> <p class="text-[10px] uppercase tracking-wider text-peach-400 font-display font-semibold">Cook</p> <p class="font-display font-semibold text-ink mt-0.5">${r.cook_time}</p> </div>`} ${r.servings && renderTemplate`<div class="bg-mint-100 rounded-2xl p-3 text-center"> <p class="text-[10px] uppercase tracking-wider text-emerald-700 font-display font-semibold">Servings</p> <p class="font-display font-semibold text-ink mt-0.5">${r.servings}</p> </div>`} ${r.difficulty && renderTemplate`<div class="bg-butter-100 rounded-2xl p-3 text-center"> <p class="text-[10px] uppercase tracking-wider text-amber-600 font-display font-semibold">Level</p> <p class="font-display font-semibold text-ink mt-0.5">${r.difficulty}</p> </div>`} </div> ${r.tiktok_url && renderTemplate`<section class="no-print mb-6"> <h2 class="font-display text-xl font-semibold text-coral-500 mb-3 flex items-center gap-2">
📹 Watch how to cook
</h2> ${renderComponent($$result2, "TikTokEmbed", $$TikTokEmbed, { "url": r.tiktok_url })} </section>`} ${ingredients.length > 0 && renderTemplate`<section class="mb-6"> <h2 class="font-display text-xl font-semibold text-coral-500 mb-3 flex items-center gap-2">
🛒 Ingredients
</h2> <ul class="space-y-2 bg-cream-50 rounded-2xl p-4"> ${ingredients.map((item) => renderTemplate`<li class="flex items-start gap-2 leading-relaxed"> <span class="text-coral-400 mt-0.5">🌸</span> <span class="flex-1">${item}</span> </li>`)} </ul> </section>`} ${instructions.length > 0 && renderTemplate`<section class="mb-6"> <h2 class="font-display text-xl font-semibold text-coral-500 mb-3 flex items-center gap-2">
👩‍🍳 Instructions
</h2> <ol class="space-y-3"> ${instructions.map((step, i) => renderTemplate`<li class="bg-white border-2 border-coral-100 rounded-2xl p-4 pl-14 relative shadow-soft leading-relaxed"> <span class="absolute left-3 top-3 w-8 h-8 bg-coral-400 text-white font-display font-semibold rounded-full flex items-center justify-center text-sm shadow-cute"> ${i + 1} </span> ${step} </li>`)} </ol> </section>`} <div class="no-print mt-8 pt-5 border-t border-coral-100 flex flex-wrap gap-2"> <button onclick="window.print()" class="flex-1 sm:flex-none px-4 py-2.5 bg-cream-200 hover:bg-cream-300 text-ink font-display font-medium rounded-full transition text-sm">
🖨️ Print
</button> <a href="/random" class="flex-1 sm:flex-none px-4 py-2.5 bg-peach-200 hover:bg-peach-300 text-ink font-display font-medium rounded-full transition text-sm text-center">
🎲 Another one
</a> <a href="/" class="flex-1 sm:flex-none px-4 py-2.5 bg-coral-400 hover:bg-coral-500 text-white font-display font-medium rounded-full transition text-sm text-center">
🏠 Home
</a> </div> </div> </article> ` })} ${renderScript($$result, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/recipes/[id].astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/recipes/[id].astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/recipes/[id].astro";
const $$url = "/recipes/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
