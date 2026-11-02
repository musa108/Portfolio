// Kept free of React imports so the server layout can use it.
/** Inlined in <head>: dark by default, or whatever the visitor chose last time. */
export const themeInitScript = `(function(){var r=document.documentElement,t='dark';try{var s=localStorage.getItem('theme');if(s==='light'||s==='dark')t=s}catch(e){}r.dataset.theme=t})();`;
