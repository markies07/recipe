/* empty css                               */
import { a2 as createComponent, a1 as createAstro } from '../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import 'clsx';
import { s as supabase } from '../chunks/supabase_kHBcvSmR.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Random = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Random;
  const { data } = await supabase.from("recipes").select("id");
  const ids = (data ?? []).map((r) => r.id);
  if (ids.length === 0) {
    return Astro2.redirect("/");
  }
  const pick = ids[Math.floor(Math.random() * ids.length)];
  return Astro2.redirect(`/recipes/${pick}`);
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/random.astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/random.astro";
const $$url = "/random";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Random,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
