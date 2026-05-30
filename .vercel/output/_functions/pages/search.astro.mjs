/* empty css                               */
import { a2 as createComponent, a1 as createAstro } from '../chunks/astro/server_BkipXa3h.mjs';
import 'piccolore';
import 'clsx';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Search = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Search;
  return Astro2.redirect("/#search");
}, "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/search.astro", void 0);

const $$file = "C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/search.astro";
const $$url = "/search";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Search,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
