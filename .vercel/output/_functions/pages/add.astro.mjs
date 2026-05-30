/* empty css                               */
import { a2 as createComponent, ad as renderComponent, al as renderTemplate } from '../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_BgeYfYJl.mjs';
import { $ as $$RecipeForm } from '../chunks/RecipeForm_Bkx7QkNa.mjs';
export { renderers } from '../renderers.mjs';

const $$Add = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Add recipe \u2014 Lutuin Natin" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "RecipeForm", $$RecipeForm, { "mode": "add" })} ` })}`;
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/add.astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/add.astro";
const $$url = "/add";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Add,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
