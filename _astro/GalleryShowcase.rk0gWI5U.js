import{c as h,j as e}from"./createLucideIcon.CZOOiyDo.js";import{r as s}from"./index.DKe3m8gR.js";import{g as m,X as y}from"./galleries.DJ-k8UNu.js";import{w as p}from"./url.JFKiK7_3.js";/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],v=h("chevron-left",f);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],j=h("chevron-right",w);function S(){const g=["All","Campus","Cultural","Events"],[c,u]=s.useState("All"),[a,n]=s.useState(null),d=s.useMemo(()=>c==="All"?m.albums:m.albums.filter(t=>t.category===c),[c]),l=s.useMemo(()=>d.flatMap(t=>t.photos.map(i=>({...i,albumTitle:t.title,category:t.category}))),[d]);s.useEffect(()=>{const t=a!==null;return document.body.style.overflow=t?"hidden":"",window.dispatchEvent(new CustomEvent("mags:modal-state",{detail:{open:t}})),()=>{document.body.style.overflow=""}},[a]),s.useEffect(()=>{if(a===null)return;const t=i=>{i.key==="Escape"&&n(null),i.key==="ArrowRight"&&n(r=>r===null?null:(r+1)%l.length),i.key==="ArrowLeft"&&n(r=>r===null?null:(r-1+l.length)%l.length)};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[a,l.length]);const x=t=>{const i=l.findIndex(r=>r.src===t);i>=0&&n(i)},o=a!==null?l[a]:null;return e.jsxs("div",{children:[e.jsxs("div",{role:"group","aria-label":"Filter gallery albums by category",style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:"1rem",marginBottom:"clamp(2rem, 4vw, 3.25rem)",paddingBottom:"1.25rem",borderBottom:"1px solid var(--warm-ivory-border)"},children:[e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.55rem"},children:g.map(t=>{const i=t===c;return e.jsx("button",{type:"button","aria-pressed":i,onClick:()=>{u(t),n(null)},className:i?"btn btn--burgundy":"btn btn--ghost-dark",style:{minHeight:"40px",padding:"0.45rem 1.15rem"},children:t},t)})}),e.jsxs("span",{style:{fontSize:"0.86rem",color:"var(--ink-muted)",fontWeight:500},children:["Showing ",d.length," ",d.length===1?"album":"albums"," · ",l.length," authentic photographs"]})]}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"clamp(3.25rem, 6vw, 5.25rem)"},children:d.map((t,i)=>e.jsxs("section",{id:t.id,"aria-labelledby":`album-${t.id}`,children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"flex-end",gap:"1rem 2rem",marginBottom:"1.5rem"},children:[e.jsxs("div",{children:[e.jsxs("span",{className:"eyebrow",style:{marginBottom:"0.5rem"},children:["0",i+1," / ",t.category]}),e.jsx("h2",{id:`album-${t.id}`,className:"display-md",style:{color:"var(--ink-dark)"},children:t.title})]}),e.jsx("p",{style:{maxWidth:"46ch",color:"var(--ink-muted)",fontSize:"0.94rem"},children:t.description})]}),e.jsx("div",{className:"mags-editorial-album",children:t.photos.map((r,b)=>e.jsxs("button",{type:"button",onClick:()=>x(r.src),className:`album-photo-tile ${b===0?"album-photo-tile--lead":""}`,"aria-label":`Open photograph: ${r.alt}`,children:[e.jsx("img",{src:p(r.src),alt:r.alt,loading:"lazy"}),e.jsx("span",{className:"album-photo-caption",children:r.caption})]},r.src))})]},t.id))}),o&&a!==null&&e.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`Photograph viewer: ${o.alt}`,onClick:t=>{t.target===t.currentTarget&&n(null)},style:{position:"fixed",inset:0,zIndex:1400,background:"rgba(15, 8, 17, 0.94)",backdropFilter:"blur(14px)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"clamp(1rem, 3vw, 2rem)",color:"var(--warm-ivory)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"1rem"},children:[e.jsx("div",{children:e.jsxs("span",{style:{fontSize:"0.72rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--luminous-gold)"},children:[o.albumTitle," · ",a+1," / ",l.length]})}),e.jsxs("button",{type:"button",className:"icon-pill-btn menu-trigger-btn",onClick:()=>n(null),"aria-label":"Close photograph viewer",children:[e.jsx(y,{size:16,"aria-hidden":"true"}),e.jsx("span",{children:"Close"})]})]}),e.jsxs("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:"1rem",minHeight:0,paddingBlock:"1rem"},children:[e.jsx("button",{type:"button",className:"icon-pill-btn",onClick:()=>n((a-1+l.length)%l.length),"aria-label":"Previous photograph",style:{flexShrink:0},children:e.jsx(v,{size:20,"aria-hidden":"true"})}),e.jsxs("figure",{style:{margin:0,maxWidth:"min(980px, 78vw)",maxHeight:"74vh",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.85rem"},children:[e.jsx("img",{src:p(o.src),alt:o.alt,style:{maxHeight:"66vh",maxWidth:"100%",objectFit:"contain",borderRadius:"var(--radius-md)",border:"1px solid var(--gold-hairline)"}}),e.jsx("figcaption",{style:{fontSize:"0.94rem",color:"var(--text-light-muted)",textAlign:"center"},children:o.caption})]}),e.jsx("button",{type:"button",className:"icon-pill-btn",onClick:()=>n((a+1)%l.length),"aria-label":"Next photograph",style:{flexShrink:0},children:e.jsx(j,{size:20,"aria-hidden":"true"})})]}),e.jsx("div",{style:{textAlign:"center",fontSize:"0.76rem",color:"var(--text-light-subtle)"},children:"Use ← / → arrow keys to browse photographs · Press Esc to close"})]}),e.jsx("style",{children:`
        .mags-editorial-album {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
          gap: 0.95rem;
        }
        @media (min-width: 900px) {
          .mags-editorial-album {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
          .album-photo-tile--lead {
            grid-column: span 2;
            grid-row: span 2;
          }
        }
        .album-photo-tile {
          position: relative;
          display: block;
          padding: 0;
          border: 1px solid var(--warm-ivory-border);
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--warm-ivory-soft);
          aspect-ratio: 4 / 3;
          cursor: pointer;
          text-align: left;
        }
        .album-photo-tile--lead {
          aspect-ratio: auto;
          min-height: 280px;
        }
        .album-photo-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .album-photo-tile:hover img {
          transform: scale(1.05);
        }
        .album-photo-caption {
          position: absolute;
          inset-inline: 0;
          bottom: 0;
          padding: 1.75rem 0.9rem 0.7rem;
          background: linear-gradient(180deg, transparent 0%, rgba(23, 14, 25, 0.86) 100%);
          color: var(--warm-ivory);
          font-size: 0.8rem;
          font-weight: 500;
          opacity: 0.92;
        }
      `})]})}export{S as default};
