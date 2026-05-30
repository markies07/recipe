/* empty css                                  */
import { a2 as createComponent, ad as renderComponent, al as renderTemplate, a1 as createAstro } from '../../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_BgeYfYJl.mjs';
import { $ as $$RecipeForm } from '../../chunks/RecipeForm_Bkx7QkNa.mjs';
import { s as supabase } from '../../chunks/supabase_ByrsHy-1.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { id } = Astro2.params;
  const { data } = await supabase.from("recipes").select("*").eq("id", id).maybeSingle();
  if (!data) {
    return new Response(null, { status: 404 });
  }
  const recipe = data;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Edit ${recipe.title} \u2014 Lutuin Natin` }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "RecipeForm", $$RecipeForm, { "mode": "edit", "recipe": recipe })} ` })}`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/edit/[id].astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/edit/[id].astro";
const $$url = "/edit/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
