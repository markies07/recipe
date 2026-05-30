/* empty css                               */
import { a2 as createComponent, aa as maybeRenderHead, _ as addAttribute, al as renderTemplate, a1 as createAstro, ad as renderComponent, ai as renderScript } from '../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_BgeYfYJl.mjs';
import 'clsx';
import { a as supabaseConfigured, s as supabase } from '../chunks/supabase_ByrsHy-1.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$RecipeCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$RecipeCard;
  const { id, title, description, category, tags, image, cookTime, difficulty } = Astro2.props;
  const searchBlob = [title, description ?? "", category, ...tags ?? []].join(" ").toLowerCase();
  const palettes = ["from-coral-100 to-peach-100", "from-mint-100 to-butter-100", "from-lavender-100 to-coral-100", "from-butter-100 to-peach-100"];
  const palette = palettes[id.charCodeAt(0) % palettes.length];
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
  const emoji = emojis[category] ?? "\u{1F338}";
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(`/recipes/${id}`, "href")} class="recipe-card group bg-white rounded-3xl shadow-soft hover:shadow-cuter active:scale-[0.98] transition overflow-hidden flex flex-col"${addAttribute(category, "data-category")}${addAttribute(searchBlob, "data-search")}> <div${addAttribute(`aspect-[5/3] overflow-hidden bg-gradient-to-br ${palette} relative`, "class")}> ${image ? renderTemplate`<img${addAttribute(image, "src")}${addAttribute(title, "alt")} loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">` : renderTemplate`<div class="w-full h-full flex items-center justify-center text-6xl opacity-70">${emoji}</div>`} <span class="absolute top-3 left-3 bg-white/90 backdrop-blur text-coral-500 text-xs font-display font-semibold px-3 py-1 rounded-full shadow-soft"> ${emoji} ${category} </span> </div> <div class="p-4 flex-1 flex flex-col"> <h3 class="font-display text-lg font-semibold text-ink mb-1 group-hover:text-coral-500 transition leading-tight"> ${title} </h3> ${description && renderTemplate`<p class="text-sm text-ink-light line-clamp-2 mb-3 leading-snug"> ${description} </p>`} <div class="mt-auto flex items-center gap-2 text-xs text-ink-soft"> ${cookTime && renderTemplate`<span class="flex items-center gap-1 bg-coral-100 text-coral-500 px-2 py-1 rounded-full font-medium">
⏱️ ${cookTime} </span>`} ${difficulty && renderTemplate`<span class="flex items-center gap-1 bg-mint-100 text-emerald-700 px-2 py-1 rounded-full font-medium"> ${difficulty} </span>`} </div> </div> </a>`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/components/RecipeCard.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  let data = null;
  let error = null;
  if (!supabaseConfigured) {
    error = { message: "PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY environment variables are not set on this deployment. Add them in Vercel \u2192 Settings \u2192 Environment Variables, then Redeploy WITHOUT cache." };
  } else {
    const res = await supabase.from("recipes").select("*").order("created_at", { ascending: false });
    data = res.data;
    error = res.error;
  }
  const recipes = data ?? [];
  const categories = Array.from(new Set(recipes.map((r) => r.category))).sort();
  const featured = recipes.filter((r) => r.featured).slice(0, 3);
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Lutuin Natin \u2014 Filipino Recipes", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="text-center mb-6 pt-2" data-astro-cid-j7pv25f6> <p class="font-hand text-2xl text-coral-400 -mb-1" data-astro-cid-j7pv25f6>welcome back, mahal 🌷</p> <h1 class="font-display text-3xl sm:text-4xl font-semibold text-ink" data-astro-cid-j7pv25f6>
What's cooking today?
</h1> </section> <div class="no-print mb-5" data-astro-cid-j7pv25f6> <div class="relative" data-astro-cid-j7pv25f6> <span class="absolute left-4 top-1/2 -translate-y-1/2 text-xl pointer-events-none" data-astro-cid-j7pv25f6>🔎</span> <input id="search" type="search" placeholder="Search adobo, sinigang, chicken..." class="w-full pl-12 pr-4 py-3.5 rounded-full bg-white shadow-soft border-2 border-transparent focus:border-coral-300 focus:outline-none text-base placeholder:text-ink-soft" autocomplete="off" data-astro-cid-j7pv25f6> </div> <div id="filters" class="mt-4 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 snap-x scrollbar-hide" data-astro-cid-j7pv25f6> <button class="cat-chip active shrink-0 snap-start px-4 py-1.5 rounded-full font-display font-medium text-sm bg-coral-400 text-white shadow-cute" data-category="all" data-astro-cid-j7pv25f6>
✨ All
</button> ${categories.map((cat) => renderTemplate`<button class="cat-chip shrink-0 snap-start px-4 py-1.5 rounded-full font-display font-medium text-sm bg-white text-ink-light shadow-soft hover:bg-coral-100 hover:text-coral-500 transition"${addAttribute(cat, "data-category")} data-astro-cid-j7pv25f6> ${cat} </button>`)} </div> </div> ${error && renderTemplate`<div class="mb-4 p-4 bg-butter-100 border border-butter-200 rounded-2xl text-sm text-ink" data-astro-cid-j7pv25f6> <p class="font-semibold mb-1" data-astro-cid-j7pv25f6>⚠️ Couldn't load recipes</p> <p class="text-ink-light" data-astro-cid-j7pv25f6>Make sure your Supabase env vars are set and the schema is created. See README.</p> <p class="text-xs mt-2 font-mono text-ink-soft" data-astro-cid-j7pv25f6>${error.message}</p> </div>`}${recipes.length === 0 && !error && renderTemplate`<div class="text-center py-12 px-4" data-astro-cid-j7pv25f6> <p class="text-6xl mb-3" data-astro-cid-j7pv25f6>🌸</p> <h2 class="font-display text-xl font-semibold text-ink mb-2" data-astro-cid-j7pv25f6>No recipes yet!</h2> <p class="text-ink-light mb-6" data-astro-cid-j7pv25f6>Tap the ＋ button below to add your first one.</p> <a href="/add" class="inline-block bg-coral-400 hover:bg-coral-500 text-white font-display font-medium px-6 py-3 rounded-full shadow-cute transition" data-astro-cid-j7pv25f6>
＋ Add your first recipe
</a> </div>`}${featured.length > 0 && renderTemplate`<section class="mb-6" data-astro-cid-j7pv25f6> <h2 class="font-display text-lg font-semibold text-ink mb-3 flex items-center gap-2" data-astro-cid-j7pv25f6>
⭐ Featured
</h2> <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" data-astro-cid-j7pv25f6> ${featured.map((r) => renderTemplate`${renderComponent($$result2, "RecipeCard", $$RecipeCard, { "id": r.id, "title": r.title, "description": r.description, "category": r.category, "tags": r.tags, "image": r.image_url, "cookTime": r.cook_time, "difficulty": r.difficulty, "data-astro-cid-j7pv25f6": true })}`)} </div> </section>`}${recipes.length > 0 && renderTemplate`<section data-astro-cid-j7pv25f6> <h2 class="font-display text-lg font-semibold text-ink mb-3 flex items-center gap-2" data-astro-cid-j7pv25f6>
🍴 All recipes <span class="text-sm font-normal text-ink-soft" data-astro-cid-j7pv25f6>(${recipes.length})</span> </h2> <div id="recipe-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-4" data-astro-cid-j7pv25f6> ${recipes.map((r) => renderTemplate`${renderComponent($$result2, "RecipeCard", $$RecipeCard, { "id": r.id, "title": r.title, "description": r.description, "category": r.category, "tags": r.tags, "image": r.image_url, "cookTime": r.cook_time, "difficulty": r.difficulty, "data-astro-cid-j7pv25f6": true })}`)} </div> <div id="empty" class="hidden text-center py-12" data-astro-cid-j7pv25f6> <p class="text-5xl mb-3" data-astro-cid-j7pv25f6>🍽️</p> <p class="text-ink-light" data-astro-cid-j7pv25f6>No recipes match. Try another keyword!</p> </div> </section>`}` })}  ${renderScript($$result, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/index.astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
