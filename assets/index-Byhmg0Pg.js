(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();async function e(e,t=12){try{let n=`https://stockfish.online/api/s/v2.php?fen=${encodeURIComponent(e)}&depth=${t}`,r=await fetch(n);if(!r.ok)return null;let i=await r.json();return i.success?typeof i.mate==`number`&&i.mate!==0?{fen:e,cp:null,mate:i.mate,depth:t,source:`stockfish`}:typeof i.evaluation==`number`?{fen:e,cp:Math.round(i.evaluation*100),mate:null,depth:t,source:`stockfish`}:null:null}catch{return null}}async function t(e){try{let t=`https://lichess.org/api/cloud-eval?fen=${encodeURIComponent(e)}&multiPv=1`,n=await fetch(t,{headers:{Accept:`application/json`}});if(!n.ok)return null;let r=await n.json(),i=r.pvs?.[0];return i?{fen:r.fen,cp:typeof i.cp==`number`?i.cp:null,mate:typeof i.mate==`number`?i.mate:null,depth:r.depth,source:`lichess`}:null}catch{return null}}function n(e,t){return Math.abs(t)>=90?{fen:e,cp:null,mate:t>0?1:-1,source:`pgn`}:{fen:e,cp:Math.round(t*100),mate:null,source:`pgn`}}async function r(n){return await e(n)||t(n)}function i(e,t,n){if(e.mate!=null){let r=e.mate>0?`white`:`black`,i=r===`white`?t:n;return{bar:+(r===`white`),label:r===`white`?`M${Math.abs(e.mate)}`:`-M${Math.abs(e.mate)}`,text:`Мат в ${Math.abs(e.mate)} · лучше ${i}`,side:r}}let r=e.cp??0,i=Math.min(1,Math.max(0,.5+r/800));if(Math.abs(r)<20)return{bar:i,label:`0.0`,text:`Равно`,side:`equal`};let a=(Math.abs(r)/100).toFixed(1),o=r>0?t:n,s=r>0?`+${a}`:`−${a}`;return{bar:i,label:s,text:`${s} · лучше ${o}`,side:r>0?`white`:`black`}}var a={gukesh:{id:`gukesh`,name:`Gukesh`,fullName:`Gukesh Dommaraju`,fed:`IND`,flag:`🇮🇳`,rating:2710},sindarov:{id:`sindarov`,name:`Sindarov`,fullName:`Javokhir Sindarov`,fed:`UZB`,flag:`🇺🇿`,rating:2782}},o=`qfkdt8mn`,s=[{id:`g1`,kind:`game`,gameNumber:1,date:`2026-11-24`,startsAtIso:`2026-11-24T15:00:00+01:00`,labelRu:`Партия 1`},{id:`g2`,kind:`game`,gameNumber:2,date:`2026-11-25`,startsAtIso:`2026-11-25T15:00:00+01:00`,labelRu:`Партия 2`},{id:`g3`,kind:`game`,gameNumber:3,date:`2026-11-26`,startsAtIso:`2026-11-26T15:00:00+01:00`,labelRu:`Партия 3`},{id:`r1`,kind:`rest`,date:`2026-11-27`,labelRu:`День отдыха`},{id:`g4`,kind:`game`,gameNumber:4,date:`2026-11-28`,startsAtIso:`2026-11-28T15:00:00+01:00`,labelRu:`Партия 4`},{id:`g5`,kind:`game`,gameNumber:5,date:`2026-11-29`,startsAtIso:`2026-11-29T15:00:00+01:00`,labelRu:`Партия 5`},{id:`g6`,kind:`game`,gameNumber:6,date:`2026-11-30`,startsAtIso:`2026-11-30T15:00:00+01:00`,labelRu:`Партия 6`},{id:`r2`,kind:`rest`,date:`2026-12-01`,labelRu:`День отдыха`},{id:`g7`,kind:`game`,gameNumber:7,date:`2026-12-02`,startsAtIso:`2026-12-02T15:00:00+01:00`,labelRu:`Партия 7`},{id:`g8`,kind:`game`,gameNumber:8,date:`2026-12-03`,startsAtIso:`2026-12-03T15:00:00+01:00`,labelRu:`Партия 8`},{id:`g9`,kind:`game`,gameNumber:9,date:`2026-12-04`,startsAtIso:`2026-12-04T15:00:00+01:00`,labelRu:`Партия 9`},{id:`r3`,kind:`rest`,date:`2026-12-05`,labelRu:`День отдыха`},{id:`g10`,kind:`game`,gameNumber:10,date:`2026-12-06`,startsAtIso:`2026-12-06T15:00:00+01:00`,labelRu:`Партия 10`},{id:`g11`,kind:`game`,gameNumber:11,date:`2026-12-07`,startsAtIso:`2026-12-07T15:00:00+01:00`,labelRu:`Партия 11`},{id:`g12`,kind:`game`,gameNumber:12,date:`2026-12-08`,startsAtIso:`2026-12-08T15:00:00+01:00`,labelRu:`Партия 12`},{id:`r4`,kind:`rest`,date:`2026-12-09`,labelRu:`День отдыха`},{id:`g13`,kind:`game`,gameNumber:13,date:`2026-12-10`,startsAtIso:`2026-12-10T15:00:00+01:00`,labelRu:`Партия 13`},{id:`g14`,kind:`game`,gameNumber:14,date:`2026-12-11`,startsAtIso:`2026-12-11T15:00:00+01:00`,labelRu:`Партия 14`},{id:`tb`,kind:`tiebreak`,date:`2026-12-12`,labelRu:`Тай-брейк (если нужно)`}];function c(e){return e%2==1?`sindarov`:`gukesh`}function l(e){return c(e)===`gukesh`?`sindarov`:`gukesh`}function u(e,t){let n=e.replace(`1/2`,`½`).trim();if(n===`*`||n===``||!n)return null;let r=0,i=0;if(n===`1-0`)r=1;else if(n===`0-1`)i=1;else if(n===`½-½`||n===`1/2-1/2`)r=.5,i=.5;else return null;let a=t===`gukesh`?`sindarov`:`gukesh`,o={gukesh:0,sindarov:0};return o[t]+=r,o[a]+=i,o}function d(e){if(!e)return;let t=e.trim().split(/\s+/),n=Number(t[5]),r=t[1];if(!(!Number.isFinite(n)||n<1))return r===`w`?Math.max(0,n-1):n}function f(e){if(Number.isInteger(e))return String(e);let t=Math.floor(e),n=e-t;return Math.abs(n-.5)<1e-9?t===0?`½`:`${t}½`:String(e)}function p(e){if(e.gukesh>=7.5&&e.sindarov<7.5)return`Чемпион: Gukesh`;if(e.sindarov>=7.5&&e.gukesh<7.5)return`Чемпион: Sindarov`;let t=e.games.filter(e=>e.finished).length;return t>=14&&e.gukesh===e.sindarov?`Тай-брейк`:t===0?`Матч ещё не начался`:`Матч идёт`}function m(e,t){return new Intl.DateTimeFormat(`ru-RU`,{timeZone:`Europe/Moscow`,...t}).format(new Date(e))}function h(e){return m(e,{weekday:`short`,day:`numeric`,month:`long`})}function g(e){return m(e,{weekday:`short`,day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`})}function _(e){return m(Date.parse(`${e}T12:00:00Z`),{weekday:`short`,day:`numeric`,month:`long`})}function v(e,t){let n=e.replace(`1/2`,`½`).trim();return n===`½-½`||n===`1/2-1/2`?`Ничья`:n===`1-0`?`Победа ${a[t].name}`:n===`0-1`?`Победа ${a[t===`gukesh`?`sindarov`:`gukesh`].name}`:n===`*`?`Идёт`:n||`—`}function y(e){return e.replace(`1/2`,`½`).trim()||`—`}var b={1:`½-½`,2:`½-½`,3:`½-½`,4:`½-½`,5:`1-0`};function x(e){let t=Date.now(),n=0,r=0,i=s.filter(e=>e.kind===`game`).map(e=>{let i=e.gameNumber,a=c(i),o=e.startsAtIso?Date.parse(e.startsAtIso):Date.parse(`${e.date}T15:00:00+01:00`),s=b[i],d=t>o+288e5,f=!!s||d,p=s??(f?`½-½`:`*`);if(f){let e=u(p,a);e&&(n+=e.gukesh,r+=e.sindarov)}return{gameNumber:i,startsAt:o,finished:f,white:a,black:l(i),status:p,live:!f&&t>=o&&t<o+252e5}});return{source:`fallback`,fetchedAt:Date.now(),gukesh:n,sindarov:r,games:i,phase:S(i,t),error:e}}function S(e,t=Date.now()){let n=e.find(e=>e.live&&!e.finished);if(n)return{kind:`live`,gameNumber:n.gameNumber,startsAt:n.startsAt,white:n.white,black:n.black,fen:n.fen,moves:n.moves,status:n.status};let r=e.find(e=>!e.finished);return r?s.find(e=>e.kind===`rest`&&Date.parse(`${e.date}T00:00:00+01:00`)<=t&&Date.parse(`${e.date}T23:59:59+01:00`)>=t&&r.startsAt>t)&&t<r.startsAt?{kind:`rest`,gameNumber:r.gameNumber,startsAt:r.startsAt,white:r.white,black:r.black}:{kind:`countdown`,gameNumber:r.gameNumber,startsAt:r.startsAt,white:r.white,black:r.black}:{kind:`done`}}function C(e){if(e<=0)return`00:00:00`;let t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>48?`${Math.floor(n/24)}д ${a(n%24)}:${a(r)}:${a(i)}`:`${a(n)}:${a(r)}:${a(i)}`}function w(e){let t=e.toLowerCase();return t.includes(`gukesh`)?`gukesh`:t.includes(`sindarov`)?`sindarov`:null}function ee(e){let t=e.trim().match(/^(\d+)/);return t?Number(t[1]):null}function T(e){let t=[...e.matchAll(/\[%eval\s+([^\]]+)\]/g)];if(t.length===0)return;let n=t[t.length-1][1].trim();if(n.startsWith(`#`)){let e=Number(n.slice(1));return!Number.isFinite(e)||e===0?void 0:e>0?99:-99}let r=Number(n);return Number.isFinite(r)?r:void 0}function E(e){let t=[...e.matchAll(/\b(\d+)\.\s/g)].map(e=>Number(e[1]));return t.length?Math.max(...t):0}function D(e){let t=e.split(/\n\s*\n(?=\[Event)/).map(e=>e.trim()).filter(Boolean),n=[];for(let e of t){let t={};for(let n of e.matchAll(/^\[(\w+)\s+"(.*)"\]$/gm))t[n[1]]=n[2];let r=t.Round?ee(t.Round):null;if(r==null)continue;let i=w(t.White??``),a=w(t.Black??``);if(!i||!a)continue;let o=e.replace(/^\[.*\]\s*$/gm,``).trim(),s=(t.Result??`*`).replace(`1/2-1/2`,`½-½`);n.push({round:r,white:i,black:a,result:s,lastEvalPawns:T(o),moveCount:E(o)})}return n}var O=`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR`;async function k(e){let t=await fetch(e,{headers:{Accept:`application/json`},cache:`no-store`});if(!t.ok)throw Error(`Lichess ${t.status}: ${e}`);return t.json()}async function te(e){let t=await fetch(e,{headers:{Accept:`application/x-chess-pgn, text/plain, */*`},cache:`no-store`});if(!t.ok)throw Error(`Lichess ${t.status}: ${e}`);return t.text()}function ne(e){let t=e.name.match(/(\d+)/);if(t)return Number(t[1]);let n=e.slug.match(/(\d+)/);return n?Number(n[1]):null}function re(e,t){let n=(e.players?.[0]?.name??e.name.split(`-`)[0]??``).toLowerCase();return n.includes(`gukesh`)?`gukesh`:n.includes(`sindarov`)?`sindarov`:t}function ie(e){let t=s.find(t=>t.kind===`game`&&t.gameNumber===e);return t?.startsAtIso?Date.parse(t.startsAtIso):Date.now()}function A(e,t,n,r,i,a){if(n)return!1;if(e?.ongoing)return!0;if(a!==`*`&&a!==``)return!1;let o=t?.fen??``;return!!(t?.lastMove||o.length>0&&!o.startsWith(O)||i>=r&&i<r+252e5)}async function j(){try{let[e,t]=await Promise.all([k(`https://lichess.org/api/broadcast/${o}`),te(`https://lichess.org/api/broadcast/${o}.pgn`).catch(()=>``)]),n=t?D(t):[],r=new Map(n.map(e=>[e.round,e])),i=new Map;for(let t of e.rounds??[]){let e=ne(t);e!=null&&i.set(e,t)}let a=Date.now(),s=[...i.entries()].filter(([,e])=>{if(e.ongoing)return!0;if(e.finished)return!1;let t=e.startsAt??0;return t>0&&t<=a+288e5}),f=await Promise.allSettled(s.map(async([,e])=>await k(`https://lichess.org/api/broadcast/-/-/${e.id}`))),p=new Map;for(let e of f)e.status===`fulfilled`&&p.set(e.value.round.id,e.value);let m=0,h=0,g=[],_;for(let e=1;e<=14;e++){let t=i.get(e),n=(t?p.get(t.id):void 0)?.games?.[0],o=r.get(e),s=n?re(n,c(e)):o?.white??c(e),f=t?.startsAt??ie(e),v=!!(o&&o.result!==`*`&&o.result!==``),y=!!t?.finished||v,b=`*`;y?b=o?.result||n?.status||`½-½`:n?.status&&(b=n.status);let x=n?.fen,S=d(x)??o?.moveCount,C=A(t,n,y,f,a,b);if(y){let e=u(b,s);e&&(m+=e.gukesh,h+=e.sindarov)}C&&o?.lastEvalPawns!=null&&(_={pawns:o.lastEvalPawns}),g.push({gameNumber:e,startsAt:f,finished:y,white:s,black:l(e),status:b,moves:S,roundId:t?.id,fen:x,live:C})}return{source:`lichess`,fetchedAt:Date.now(),gukesh:m,sindarov:h,games:g,phase:S(g,a),liveEvalHint:_}}catch(e){return x(e instanceof Error?e.message:`Сеть недоступна`)}}var M={gukesh:{decimal:3.25,implied:.28},sindarov:{decimal:1.33,implied:.72},source:`bet365 / Kalshi`,asOfLabel:`снимок рынка · ноя 2026`};function N(e,t,n){return Math.min(n,Math.max(t,e))}function P(e,t=1.06){let n=N(e,.03,.92),r=n;return{decimal:Math.round(t/n*100)/100,implied:r}}function F(e,t){let n=t===`gukesh`?`sindarov`:`gukesh`,r=a[t].rating+32,i=a[n].rating-r,o=1/(1+10**(i/400)),s=N(.58-Math.abs(i)*55e-5,.42,.62),c=1-s,l=N(.5+(o-.5)*1.35,.28,.72),u=c*l,d=c*(1-l);return{gameNumber:e,white:t,black:n,whiteWin:P(u),draw:P(s),blackWin:P(d),source:`модель Elo (классика)`,asOfLabel:`партия ${e} · с маржой ~6%`}}function I(e){return e.toFixed(2)}function L(e){return`${Math.round(e*100)}%`}function R(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function z(e){return new Set(e.games.filter(e=>e.finished).map(e=>e.gameNumber))}function B(e){let t=z(e),n=Date.now();return s.filter(e=>e.kind===`game`&&e.gameNumber!=null?!t.has(e.gameNumber):Date.parse(`${e.date}T23:59:59+03:00`)>=n-432e5)}function V(e){let t=z(e);return s.filter(e=>e.kind===`game`&&e.gameNumber!=null?t.has(e.gameNumber):e.kind===`rest`&&Date.parse(`${e.date}T23:59:59+03:00`)<Date.now())}function H(e){let t=a[e];return`<span class="flag" title="${t.fed}" aria-label="${t.fed}">${t.flag}</span> ${R(t.name)}`}function U(e,t){let n=e.phase;if(n.kind===`live`&&n.gameNumber!=null){let e=n.white??`gukesh`,r=n.black??`sindarov`,o=n.moves==null?`партия началась`:`${n.moves} ходов`,s=``;if(t.evalLoading)s=`
        <div class="eval-block is-loading">
          <div class="thermo" aria-hidden="true">
            <div class="thermo-track"><div class="thermo-fill" style="height:50%"></div></div>
          </div>
          <p class="eval-meta">Считаем оценку…</p>
        </div>`;else if(t.positionEval){let n=i(t.positionEval,a[e].name,a[r].name),o=t.positionEval.source===`stockfish`?`Stockfish`:t.positionEval.source===`pgn`?`трансляция Lichess`:`Lichess cloud`,c=t.positionEval.depth?` · depth ${t.positionEval.depth}`:``,l=(n.bar*100).toFixed(1);s=`
        <div class="eval-block">
          <div class="thermo" role="img" aria-label="${R(n.text)}">
            <span class="thermo-cap white-cap">W</span>
            <div class="thermo-track">
              <div class="thermo-fill" style="height:${l}%"></div>
            </div>
            <span class="thermo-cap black-cap">B</span>
            <span class="thermo-score">${R(n.label)}</span>
          </div>
          <div class="eval-copy">
            <p class="eval-label">${R(n.text)}</p>
            <p class="eval-meta">${R(o)}${R(c)}</p>
          </div>
        </div>`}else s=`<p class="eval-meta">Оценка позиции пока недоступна — обновляем…</p>`;return`
      <section class="pulse live" aria-live="polite">
        <div class="pulse-head">
          <span class="live-dot" aria-hidden="true"></span>
          <h2>Партия ${n.gameNumber} идёт</h2>
        </div>
        <p class="pulse-sub">
          Белые: ${H(e)} · чёрные: ${H(r)} · ${R(o)}
        </p>
        ${s}
      </section>`}if(n.kind===`countdown`||n.kind===`rest`){let e=n.startsAt??Date.now(),t=n.kind===`rest`?`День отдыха`:`До партии ${n.gameNumber??``}`,r=n.white,i=r==null?`<p class="pulse-sub">Старт ${R(g(e))} MSK</p>`:`<p class="pulse-sub">Белые: ${H(r)} · старт ${R(g(e))} MSK</p>`;return`
      <section class="pulse countdown" aria-live="polite">
        <div class="pulse-head">
          <h2>${R(t.trim())}</h2>
        </div>
        ${i}
        <p class="countdown-clock" id="countdown-clock" data-starts-at="${e}">
          ${R(C(e-Date.now()))}
        </p>
        <p class="eval-meta">Обратный отсчёт по Москве</p>
      </section>`}return`
    <section class="pulse">
      <div class="pulse-head"><h2>Матч завершён</h2></div>
    </section>`}function W(e){let t=e.games.find(e=>!e.finished),n=null;t&&(n=F(t.gameNumber,t.white));let r=M;return`
    <section class="section odds-section" aria-labelledby="odds-heading">
      <h2 id="odds-heading">Коэффициенты</h2>
      ${n?`
      <div class="odds-card">
        <h3>На партию ${n.gameNumber}</h3>
        <p class="odds-note">${R(n.source)} · ${R(n.asOfLabel)}</p>
        <ul class="odds-rows">
          <li>
            <span>${H(n.white)} победа</span>
            <strong>${I(n.whiteWin.decimal)}</strong>
            <em>${L(n.whiteWin.implied)}</em>
          </li>
          <li>
            <span>Ничья</span>
            <strong>${I(n.draw.decimal)}</strong>
            <em>${L(n.draw.implied)}</em>
          </li>
          <li>
            <span>${H(n.black)} победа</span>
            <strong>${I(n.blackWin.decimal)}</strong>
            <em>${L(n.blackWin.implied)}</em>
          </li>
        </ul>
      </div>`:``}
      <div class="odds-card">
        <h3>Победитель матча</h3>
        <p class="odds-note">${R(r.source)} · ${R(r.asOfLabel)}</p>
        <ul class="odds-rows">
          <li>
            <span>${H(`gukesh`)}</span>
            <strong>${I(r.gukesh.decimal)}</strong>
            <em>${L(r.gukesh.implied)}</em>
          </li>
          <li>
            <span>${H(`sindarov`)}</span>
            <strong>${I(r.sindarov.decimal)}</strong>
            <em>${L(r.sindarov.implied)}</em>
          </li>
        </ul>
      </div>
    </section>`}function G(e){let t=e.games.filter(e=>e.finished||e.live);return t.length===0?`<p class="empty">Сыгранных партий пока нет.</p>`:`
    <ul class="list results">
      ${t.map((e,t)=>{let n=e.moves==null?``:`${e.moves} ходов`,r=e.live?`Идёт сейчас`:v(e.status,e.white),i=e.live?`LIVE`:y(e.status);return`
            <li class="row ${e.live?`is-live`:``}" style="--i:${t}">
              <span class="badge">№${e.gameNumber}</span>
              <div class="row-main">
                <div class="row-title">${R(r)}</div>
                <div class="row-meta">
                  ${R(h(e.startsAt))} · белые: ${H(e.white)}
                  ${n?` · ${R(n)}`:``}
                </div>
              </div>
              <span class="score-pill">${R(i)}</span>
            </li>`}).join(``)}
    </ul>`}function K(e){let t=B(e).filter(t=>t.kind===`game`&&t.gameNumber!=null?!e.games.find(e=>e.gameNumber===t.gameNumber)?.live:!0);return t.length===0?`<p class="empty">Ближайших событий нет.</p>`:`
    <ul class="list upcoming">
      ${t.map((e,t)=>{let n=e.kind===`game`&&e.startsAtIso?`${g(Date.parse(e.startsAtIso))} MSK`:_(e.date),r=e.kind===`rest`?`отдых`:e.kind===`tiebreak`?`тай-брейк`:`партия`,i=e.gameNumber==null?null:e.gameNumber%2==1?`sindarov`:`gukesh`,o=i==null?``:` · белые: ${a[i].flag} ${a[i].name}`;return`
            <li class="row" style="--i:${t}">
              <span class="badge badge-${e.kind}">${R(r)}</span>
              <div class="row-main">
                <div class="row-title">${R(e.labelRu)}</div>
                <div class="row-meta">${R(n)}${o}</div>
              </div>
            </li>`}).join(``)}
    </ul>`}function q(e){let t=V(e);return t.length===0?`<p class="empty">Пока нет.</p>`:`
    <ul class="list past-dates">
      ${t.map(e=>{let t=e.kind===`game`&&e.startsAtIso?g(Date.parse(e.startsAtIso)):_(e.date);return`
            <li class="row compact">
              <div class="row-main">
                <div class="row-title">${R(e.labelRu)}</div>
                <div class="row-meta">${R(t)} MSK</div>
              </div>
            </li>`}).join(``)}
    </ul>`}function J(e,t,n={}){let r=p(t),i=t.source===`lichess`?`Данные Lichess · автообновление каждые ~45 с`:`Офлайн-срез${t.error?`: ${t.error}`:``}`;e.innerHTML=`
    <div class="page">
      <div class="atmosphere" aria-hidden="true"></div>
      <header class="hero">
        <p class="brand">Матч за звание чемпиона мира по шахматам</p>
        <h1 class="matchup">
          <span class="name">${a.gukesh.flag} ${a.gukesh.name}</span>
          <span class="vs">—</span>
          <span class="name">${a.sindarov.flag} ${a.sindarov.name}</span>
        </h1>
        <p class="sub">Женева 2026 · классика до 7½ очков</p>
      </header>

      ${U(t,n)}

      <section class="scoreboard" aria-label="Счёт матча">
        <div class="score-grid">
          <div class="player left">
            <span class="fed">${a.gukesh.flag} ${a.gukesh.fed}</span>
            <span class="pname">${a.gukesh.name}</span>
          </div>
          <div class="score-pair">
            <span class="pts">${f(t.gukesh)}</span>
            <span class="dash">—</span>
            <span class="pts">${f(t.sindarov)}</span>
          </div>
          <div class="player right">
            <span class="fed">${a.sindarov.flag} ${a.sindarov.fed}</span>
            <span class="pname">${a.sindarov.name}</span>
          </div>
        </div>
        <p class="status-line">${R(r)}</p>
        <button type="button" class="refresh" id="refresh-btn">Обновить</button>
        <p class="source">${R(i)}</p>
      </section>

      ${W(t)}

      <section class="section" aria-labelledby="results-heading">
        <h2 id="results-heading">Результаты партий</h2>
        ${G(t)}
      </section>

      <section class="section" aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading">Ближайшие партии</h2>
        ${K(t)}
      </section>

      <section class="section past-section">
        <details class="past-details">
          <summary>Прошедшие даты</summary>
          ${q(t)}
        </details>
      </section>

      <footer class="footer">
        <p>Время — MSK. Трансляция — Lichess; оценка позиции — Stockfish / Lichess. Коэффициенты на партию: Elo-модель; победитель матча — снимок bet365/Kalshi.</p>
      </footer>
    </div>
  `,e.querySelector(`#refresh-btn`)?.addEventListener(`click`,()=>{location.reload()})}function ae(e){e.innerHTML=`
    <div class="page is-loading">
      <div class="atmosphere" aria-hidden="true"></div>
      <header class="hero">
        <p class="brand">Матч за звание чемпиона мира по шахматам</p>
        <h1 class="matchup">
          <span class="name">${a.gukesh.flag} Gukesh</span>
          <span class="vs">—</span>
          <span class="name">${a.sindarov.flag} Sindarov</span>
        </h1>
        <p class="sub">Загрузка результатов…</p>
      </header>
    </div>
  `}function oe(e,t){let n=e.querySelector(`#countdown-clock`);if(!n)return()=>{};let r=Number(n.dataset.startsAt);if(!Number.isFinite(r))return()=>{};let i=!1,a=()=>{let e=r-Date.now();n.textContent=C(e),e<=0&&(n.textContent=`00:00:00`,i||(i=!0,t?.()))};a();let o=window.setInterval(a,1e3);return()=>window.clearInterval(o)}var Y=document.querySelector(`#app`),X,se,Z,Q=!1;async function ce(e){if(e.phase.kind!==`live`)return null;let t=e.phase.fen;if(t){let e=await r(t);if(e)return e}return e.liveEvalHint?.pawns==null?null:n(t??``,e.liveEvalHint.pawns)}function le(e){window.clearTimeout(Z),Z=window.setTimeout(()=>{$({soft:!0})},e)}async function $(e={}){if(Y&&!Q){Q=!0,X?.(),window.clearTimeout(se),window.clearTimeout(Z);try{e.soft||ae(Y);let t=await j(),n=null,r=t.phase.kind===`live`;r&&=(J(Y,t,{evalLoading:!0}),n=await ce(t),!1),J(Y,t,{positionEval:n,evalLoading:r}),X=oe(Y,()=>{$({soft:!0})}),le(t.phase.kind===`live`?25e3:45e3)}finally{Q=!1}}}$(),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&$({soft:!0})});