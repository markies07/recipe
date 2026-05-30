import 'piccolore';
import { a4 as decodeKey } from './chunks/astro/server_BkipXa3h.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_DsgR_ZU1.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/","cacheDir":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/node_modules/.astro/","outDir":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/dist/","srcDir":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/src/","publicDir":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/public/","buildClientDir":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/dist/client/","buildServerDir":"file:///C:/Users/itamp/OneDrive/Desktop/recipe/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"},{"type":"external","src":"/_astro/add.CawsiGzP.css"},{"type":"inline","content":".input[data-astro-cid-i2bqatna]{width:100%;border-radius:1rem;border-width:2px;border-color:transparent;--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1));padding:.75rem 1rem;font-size:1rem;line-height:1.5rem;--tw-shadow: 0 2px 12px -2px rgba(74, 53, 64, .08);--tw-shadow-colored: 0 2px 12px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.input[data-astro-cid-i2bqatna]::-moz-placeholder{--tw-text-opacity: 1;color:rgb(168 144 152 / var(--tw-text-opacity, 1))}.input[data-astro-cid-i2bqatna]::placeholder{--tw-text-opacity: 1;color:rgb(168 144 152 / var(--tw-text-opacity, 1))}.input[data-astro-cid-i2bqatna]:focus{--tw-border-opacity: 1;border-color:rgb(255 167 179 / var(--tw-border-opacity, 1));outline:2px solid transparent;outline-offset:2px}\n"}],"routeData":{"route":"/add","isIndex":false,"type":"page","pattern":"^\\/add\\/?$","segments":[[{"content":"add","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/add.astro","pathname":"/add","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"},{"type":"external","src":"/_astro/add.CawsiGzP.css"},{"type":"inline","content":".input[data-astro-cid-i2bqatna]{width:100%;border-radius:1rem;border-width:2px;border-color:transparent;--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1));padding:.75rem 1rem;font-size:1rem;line-height:1.5rem;--tw-shadow: 0 2px 12px -2px rgba(74, 53, 64, .08);--tw-shadow-colored: 0 2px 12px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.input[data-astro-cid-i2bqatna]::-moz-placeholder{--tw-text-opacity: 1;color:rgb(168 144 152 / var(--tw-text-opacity, 1))}.input[data-astro-cid-i2bqatna]::placeholder{--tw-text-opacity: 1;color:rgb(168 144 152 / var(--tw-text-opacity, 1))}.input[data-astro-cid-i2bqatna]:focus{--tw-border-opacity: 1;border-color:rgb(255 167 179 / var(--tw-border-opacity, 1));outline:2px solid transparent;outline-offset:2px}\n"}],"routeData":{"route":"/edit/[id]","isIndex":false,"type":"page","pattern":"^\\/edit\\/([^/]+?)\\/?$","segments":[[{"content":"edit","dynamic":false,"spread":false}],[{"content":"id","dynamic":true,"spread":false}]],"params":["id"],"component":"src/pages/edit/[id].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"},{"type":"external","src":"/_astro/add.CawsiGzP.css"},{"type":"inline","content":".login-input[data-astro-cid-sgpqyurt]{width:100%;border-radius:1rem;border-width:2px;border-color:transparent;--tw-bg-opacity: 1;background-color:rgb(255 252 248 / var(--tw-bg-opacity, 1));padding:.75rem 1rem;font-size:1rem;line-height:1.5rem;--tw-shadow: 0 2px 12px -2px rgba(74, 53, 64, .08);--tw-shadow-colored: 0 2px 12px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.login-input[data-astro-cid-sgpqyurt]::-moz-placeholder{--tw-text-opacity: 1;color:rgb(168 144 152 / var(--tw-text-opacity, 1))}.login-input[data-astro-cid-sgpqyurt]::placeholder{--tw-text-opacity: 1;color:rgb(168 144 152 / var(--tw-text-opacity, 1))}.login-input[data-astro-cid-sgpqyurt]:focus{--tw-border-opacity: 1;border-color:rgb(255 167 179 / var(--tw-border-opacity, 1));outline:2px solid transparent;outline-offset:2px}\n"}],"routeData":{"route":"/login","isIndex":false,"type":"page","pattern":"^\\/login\\/?$","segments":[[{"content":"login","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/login.astro","pathname":"/login","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"}],"routeData":{"route":"/random","isIndex":false,"type":"page","pattern":"^\\/random\\/?$","segments":[[{"content":"random","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/random.astro","pathname":"/random","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"},{"type":"external","src":"/_astro/add.CawsiGzP.css"}],"routeData":{"route":"/recipes/[id]","isIndex":false,"type":"page","pattern":"^\\/recipes\\/([^/]+?)\\/?$","segments":[[{"content":"recipes","dynamic":false,"spread":false}],[{"content":"id","dynamic":true,"spread":false}]],"params":["id"],"component":"src/pages/recipes/[id].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"}],"routeData":{"route":"/search","isIndex":false,"type":"page","pattern":"^\\/search\\/?$","segments":[[{"content":"search","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/search.astro","pathname":"/search","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/add.B9ddhTCh.css"},{"type":"external","src":"/_astro/add.CawsiGzP.css"},{"type":"inline","content":".scrollbar-hide[data-astro-cid-j7pv25f6]::-webkit-scrollbar{display:none}.scrollbar-hide[data-astro-cid-j7pv25f6]{scrollbar-width:none}\n"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/add.astro",{"propagation":"none","containsHead":true}],["C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/edit/[id].astro",{"propagation":"none","containsHead":true}],["C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/index.astro",{"propagation":"none","containsHead":true}],["C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/login.astro",{"propagation":"none","containsHead":true}],["C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/recipes/[id].astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/add@_@astro":"pages/add.astro.mjs","\u0000@astro-page:src/pages/edit/[id]@_@astro":"pages/edit/_id_.astro.mjs","\u0000@astro-page:src/pages/login@_@astro":"pages/login.astro.mjs","\u0000@astro-page:src/pages/random@_@astro":"pages/random.astro.mjs","\u0000@astro-page:src/pages/recipes/[id]@_@astro":"pages/recipes/_id_.astro.mjs","\u0000@astro-page:src/pages/search@_@astro":"pages/search.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_25rOz6wz.mjs","C:/Users/itamp/OneDrive/Desktop/recipe/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_CtWMhzz_.mjs","C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/login.astro?astro&type=script&index=0&lang.ts":"_astro/login.astro_astro_type_script_index_0_lang.A3_9VtcR.js","C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/recipes/[id].astro?astro&type=script&index=0&lang.ts":"_astro/_id_.astro_astro_type_script_index_0_lang.DfY9F9gf.js","C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.wgc5s4jd.js","C:/Users/itamp/OneDrive/Desktop/recipe/src/components/RecipeForm.astro?astro&type=script&index=0&lang.ts":"_astro/RecipeForm.astro_astro_type_script_index_0_lang.B7k-iIbV.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["C:/Users/itamp/OneDrive/Desktop/recipe/src/pages/index.astro?astro&type=script&index=0&lang.ts","const h=document.getElementById(\"search\"),m=Array.from(document.querySelectorAll(\".recipe-card\")),o=Array.from(document.querySelectorAll(\".cat-chip\")),y=document.getElementById(\"empty\"),u=document.getElementById(\"recipe-grid\");let a=\"all\",l=\"\";function r(){const t=l.trim().toLowerCase();let e=0;for(const s of m){const n=s.dataset.category??\"\",d=s.dataset.search??\"\",i=a===\"all\"||n===a,g=!t||d.includes(t),c=i&&g;s.style.display=c?\"\":\"none\",c&&e++}y?.classList.toggle(\"hidden\",e>0),u?.classList.toggle(\"hidden\",e===0)}h?.addEventListener(\"input\",t=>{l=t.target.value,r()});o.forEach(t=>{t.addEventListener(\"click\",()=>{a=t.dataset.category??\"all\",o.forEach(e=>{e.classList.remove(\"active\",\"bg-coral-400\",\"text-white\",\"shadow-cute\"),e.classList.add(\"bg-white\",\"text-ink-light\",\"shadow-soft\")}),t.classList.add(\"active\",\"bg-coral-400\",\"text-white\",\"shadow-cute\"),t.classList.remove(\"bg-white\",\"text-ink-light\",\"shadow-soft\"),r()})});"]],"assets":["/_astro/add.B9ddhTCh.css","/_astro/add.CawsiGzP.css","/favicon.svg","/_astro/login.astro_astro_type_script_index_0_lang.A3_9VtcR.js","/_astro/RecipeForm.astro_astro_type_script_index_0_lang.B7k-iIbV.js","/_astro/supabase.BMwotcWc.js","/_astro/_id_.astro_astro_type_script_index_0_lang.DfY9F9gf.js"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"/Yqqxr1N6b4FuJYkvas0fcFxblV1y1BJqUrrY1fBUMk="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
