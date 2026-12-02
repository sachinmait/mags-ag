import{j as e}from"./createLucideIcon.CZOOiyDo.js";import{r as l}from"./index.DKe3m8gR.js";import{g,S as y}from"./ScrollTrigger.Jiz4vAvE.js";import{u}from"./universe.DdGy-aKs.js";import{w as m}from"./url.JFKiK7_3.js";import{A as f}from"./arrow-up-right.nGV6Fogs.js";g.registerPlugin(y);function N(){const t=u.storyChapters,[a,i]=l.useState(0),c=l.useRef(null),d=l.useRef([]);l.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const s=g.context(()=>{d.current.forEach((o,n)=>{o&&y.create({trigger:o,start:"top 58%",end:"bottom 42%",onEnter:()=>i(n),onEnterBack:()=>i(n)})})},c);return()=>s.revert()},[]);const p=t[a]||t[0];return e.jsxs("section",{ref:c,id:"storytelling",className:"section section--burgundy","aria-labelledby":"story-heading",children:[e.jsxs("div",{className:"container",children:[e.jsxs("div",{style:{maxWidth:"720px",marginBottom:"clamp(2.5rem, 5vw, 4.25rem)"},"data-reveal":!0,children:[e.jsx("span",{className:"eyebrow",style:{marginBottom:"0.85rem"},children:"PHOTOGRAPHIC STORYTELLING"}),e.jsxs("h2",{id:"story-heading",className:"display-lg",children:["A world of ",e.jsx("em",{children:"firsts."})]}),e.jsx("p",{className:"lead",style:{marginTop:"0.9rem"},children:"Scroll through authentic moments across Maharaja Agrasen Global School — where tradition, inquiry, expression and belonging meet every day."})]}),e.jsxs("div",{className:"story-grid",children:[e.jsx("div",{className:"story-steps",children:t.map((r,s)=>{const o=s===a;return e.jsxs("article",{ref:n=>{d.current[s]=n},className:`story-step ${o?"is-active":""}`,onClick:()=>i(s),children:[e.jsxs("div",{className:"story-step-header",children:[e.jsx("span",{className:"story-step-num",children:r.num}),e.jsx("span",{className:"story-step-eyebrow",children:r.eyebrow})]}),e.jsx("h3",{className:"display-md",style:{color:"var(--warm-ivory)",marginBottom:"0.75rem"},children:r.title}),e.jsx("p",{style:{color:"var(--text-light-muted)",lineHeight:1.72,fontSize:"0.98rem"},children:r.text}),e.jsxs("figure",{className:"story-mobile-media",children:[e.jsx("img",{src:m(r.image),alt:r.caption,loading:"lazy"}),e.jsx("figcaption",{children:r.caption})]})]},r.num)})}),e.jsxs("div",{className:"story-sticky-col","aria-live":"polite",children:[e.jsxs("div",{className:"story-frame",children:[t.map((r,s)=>e.jsx("img",{src:m(r.image),alt:r.caption,loading:s===0?"eager":"lazy",className:`story-frame-img ${s===a?"is-visible":""}`},r.num)),e.jsxs("div",{className:"story-frame-overlay",children:[e.jsxs("span",{className:"story-frame-count",children:[p.num," / 0",t.length]}),e.jsx("p",{className:"story-frame-caption",children:p.caption})]})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"1.15rem",gap:"1rem"},children:[e.jsx("div",{style:{display:"flex",gap:"0.45rem"},children:t.map((r,s)=>e.jsx("button",{type:"button","aria-label":`View chapter ${r.num}: ${r.title}`,"aria-pressed":s===a,onClick:()=>i(s),style:{width:s===a?"34px":"12px",height:"6px",borderRadius:"999px",border:0,background:s===a?"var(--luminous-gold)":"rgba(248, 243, 233, 0.25)",cursor:"pointer",transition:"all 0.35s ease"}},r.num))}),e.jsxs("a",{href:m("/galleries/"),className:"editorial-link",style:{color:"var(--luminous-gold)"},children:[e.jsx("span",{children:"Explore all 44 photographs"}),e.jsx(f,{size:15,"aria-hidden":"true"})]})]})]})]})]}),e.jsx("style",{children:`
        .story-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        @media (min-width: 960px) {
          .story-grid {
            grid-template-columns: 0.95fr 1.05fr;
            gap: clamp(2.5rem, 5vw, 5rem);
          }
        }
        .story-steps {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }
        .story-step {
          padding: clamp(1.35rem, 2.5vw, 2rem);
          border-radius: var(--radius-md);
          border: 1px solid rgba(199, 155, 86, 0.2);
          background: rgba(23, 14, 25, 0.42);
          cursor: pointer;
          transition: border-color 0.35s ease, background-color 0.35s ease, transform 0.35s ease;
        }
        .story-step.is-active {
          border-color: var(--luminous-gold);
          background: rgba(23, 14, 25, 0.78);
          box-shadow: 0 22px 50px -24px rgba(0, 0, 0, 0.72);
        }
        .story-step-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.65rem;
        }
        .story-step-num {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--luminous-gold);
          font-weight: 600;
        }
        .story-step-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--antique-gold);
          font-weight: 600;
        }
        .story-mobile-media {
          margin: 1.15rem 0 0;
        }
        .story-mobile-media img {
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(199, 155, 86, 0.28);
        }
        .story-mobile-media figcaption {
          font-size: 0.8rem;
          color: var(--text-light-subtle);
          margin-top: 0.5rem;
        }
        .story-sticky-col {
          display: none;
        }
        @media (min-width: 960px) {
          .story-mobile-media {
            display: none;
          }
          .story-sticky-col {
            display: block;
            position: sticky;
            top: calc(var(--header-h) + 28px);
          }
        }
        .story-frame {
          position: relative;
          aspect-ratio: 4 / 3;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--gold-hairline-strong);
          background: #170e19;
          box-shadow: 0 32px 72px -24px rgba(0, 0, 0, 0.78);
        }
        .story-frame-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transform: scale(1.04);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .story-frame-img.is-visible {
          opacity: 1;
          transform: scale(1);
        }
        .story-frame-overlay {
          position: absolute;
          inset-inline: 0;
          bottom: 0;
          padding: 2.25rem 1.5rem 1.35rem;
          background: linear-gradient(180deg, transparent 0%, rgba(23, 14, 25, 0.88) 100%);
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1rem;
        }
        .story-frame-count {
          font-family: var(--font-display);
          font-size: 1.35rem;
          color: var(--luminous-gold);
          white-space: nowrap;
        }
        .story-frame-caption {
          font-size: 0.88rem;
          color: var(--warm-ivory);
          text-align: right;
        }
      `})]})}export{N as default};
