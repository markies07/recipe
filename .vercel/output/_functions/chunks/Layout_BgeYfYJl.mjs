import { a2 as createComponent, _ as addAttribute, af as renderHead, aj as renderSlot, al as renderTemplate, a1 as createAstro } from './astro/server_BkipXa3h.mjs';
import 'piccolore';
import 'clsx';
/* empty css                       */

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title, description = "A cute Filipino recipe book \u{1F373}", showBottomNav = true } = Astro2.props;
  const path = Astro2.url.pathname;
  const isActive = (p) => path === p || p !== "/" && path.startsWith(p);
  return renderTemplate`<html lang="en"> <head><meta charset="UTF-8"><meta name="description"${addAttribute(description, "content")}><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><meta name="theme-color" content="#FFF7F0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Quicksand:wght@400;500;600;700&family=Caveat:wght@600&display=swap" rel="stylesheet"><title>${title}</title>${renderHead()}</head> <body${addAttribute(`font-body min-h-screen ${showBottomNav ? "pb-24 sm:pb-8" : ""}`, "class")}> <header class="no-print sticky top-0 z-30 backdrop-blur-md bg-cream-100/80 border-b border-coral-100"> <div class="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between"> <a href="/" class="flex items-center gap-2 group"> <span class="text-2xl">🍳</span> <span class="font-display text-xl font-semibold text-coral-500 group-hover:text-coral-600 transition">
Lutuin Natin
</span> </a> <a href="/add" class="hidden sm:flex items-center gap-1.5 bg-coral-400 hover:bg-coral-500 text-white px-4 py-2 rounded-full font-display font-medium text-sm shadow-cute transition"> <span>＋</span> New recipe
</a> </div> </header> <main class="max-w-3xl mx-auto px-4 pt-6 pb-8"> ${renderSlot($$result, $$slots["default"])} </main> ${showBottomNav && renderTemplate`<nav class="no-print fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-coral-100 shadow-[0_-4px_20px_-4px_rgba(255,107,130,0.15)] sm:hidden"> <div class="max-w-3xl mx-auto grid grid-cols-4 gap-1 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"> <a href="/"${addAttribute(`flex flex-col items-center gap-0.5 py-1.5 rounded-2xl transition ${isActive("/") && path === "/" ? "text-coral-500 bg-coral-100" : "text-ink-light hover:text-coral-400"}`, "class")}> <span class="text-xl">🏠</span> <span class="text-[10px] font-display font-medium">Home</span> </a> <a href="/search"${addAttribute(`flex flex-col items-center gap-0.5 py-1.5 rounded-2xl transition ${isActive("/search") ? "text-coral-500 bg-coral-100" : "text-ink-light hover:text-coral-400"}`, "class")}> <span class="text-xl">🔎</span> <span class="text-[10px] font-display font-medium">Search</span> </a> <a href="/add" class="flex flex-col items-center gap-0.5 py-1.5"> <span class="bg-coral-400 text-white w-12 h-12 rounded-full flex items-center justify-center -mt-6 shadow-cuter text-2xl font-light border-4 border-cream-100">
＋
</span> <span class="text-[10px] font-display font-medium text-coral-500 -mt-1">Add</span> </a> <a href="/random"${addAttribute(`flex flex-col items-center gap-0.5 py-1.5 rounded-2xl transition ${isActive("/random") ? "text-coral-500 bg-coral-100" : "text-ink-light hover:text-coral-400"}`, "class")}> <span class="text-xl">🎲</span> <span class="text-[10px] font-display font-medium">Random</span> </a> </div> </nav>`} <footer class="no-print text-center text-xs text-ink-soft py-6 hidden sm:block">
made with 🌸 · ${(/* @__PURE__ */ new Date()).getFullYear()} </footer> </body></html>`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
