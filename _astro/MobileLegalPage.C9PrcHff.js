import{j as t}from"./jsx-runtime.D_zvdyIk.js";import"./index.DiEladB3.js";import{M as l}from"./MobileLayout.BhVH2yoT.js";import"./proxy.9jyNA0lV.js";function m(e){const o=`/boutiques/${e.storeSlug}`;return t.jsxs(l,{storeName:e.storeName,storeSlug:e.storeSlug,phone:e.phone,email:e.email,hours:e.hours,colorPrimary:e.colorPrimary,colorSecondary:e.colorSecondary,colorAccent:e.colorAccent,colorText:e.colorText,colorBg:e.colorBg,children:[t.jsxs("div",{className:"px-5 py-8",children:[t.jsx("a",{href:o,className:"inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-6 block",style:{color:e.colorPrimary},children:"← Retour"}),t.jsx("h1",{className:"text-2xl mb-2 uppercase",style:{fontFamily:"'Cormorant Garamond', serif",color:e.colorText},children:e.pageTitle}),t.jsx("p",{className:"text-xs text-gray-400 mb-8",children:"Dernière mise à jour : Mars 2025"}),t.jsx("div",{className:"legal-content text-sm leading-relaxed text-gray-600",dangerouslySetInnerHTML:{__html:e.htmlContent},style:{fontFamily:"'Lato', sans-serif"}})]}),t.jsx("style",{children:`
        .legal-content h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 600;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          padding-bottom: 0.4rem;
          border-bottom: 1px solid #eee;
          color: ${e.colorText};
        }
        .legal-content p {
          margin-bottom: 0.75rem;
        }
        .legal-content ul {
          list-style: none;
          padding: 0;
          margin: 0 0 1rem;
        }
        .legal-content ul li {
          padding: 0.35rem 0;
          font-size: 0.85rem;
          border-bottom: 1px solid #f5f5f5;
        }
        .legal-content ul li:last-child {
          border-bottom: none;
        }
        .legal-content strong {
          color: ${e.colorText};
        }
      `})]})}export{m as default};
