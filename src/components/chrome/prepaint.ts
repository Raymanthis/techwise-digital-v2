/* Shared by the root layout (server) and the loaders (client), so it lives outside the 'use client' module. */

/** sessionStorage flag: the first-load screen has played in this tab. */
export const FIRST_LOAD_KEY = 'tw-first-load'

/**
 * Runs before first paint (inline in <head>). Decides, without waiting for React:
 * - whether the first-load screen plays (`data-first-load="play"`): not with `?preloader=off`, not once it has
 *   played in this session, not for automated browsers;
 * - `data-preloader="off"` so the navigation loader stays quiet too (screenshots);
 * - `data-motion="on"` unless reduced motion is asked for (reveals only hide content when this is set, so a page
 *   without JavaScript shows everything);
 * - manual scroll restoration, so a reload lands at the top like every navigation does.
 */
export const PRE_PAINT_SCRIPT = `(function(){try{var d=document.documentElement;var off=/[?&]preloader=off(&|$)/.test(location.search);if(off)d.setAttribute('data-preloader','off');var seen=false;try{seen=sessionStorage.getItem('${FIRST_LOAD_KEY}')==='1'}catch(e){}if(!off&&!seen&&!navigator.webdriver)d.setAttribute('data-first-load','play');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.setAttribute('data-motion','on');if('scrollRestoration' in history&&!location.hash)history.scrollRestoration='manual';setTimeout(function(){var r=document.querySelectorAll('[data-reveal]:not([data-shown])');if(!window.__twReveal)for(var i=0;i<r.length;i++)r[i].setAttribute('data-shown','')},4000)}catch(e){}})();`
