// ⟪ j͑ʃ'ᴜ ſɟɔ ſןw 📃 ⟫

const KOTASAKASUKP6 = ["(", ")", "[", "]", "<", ">", "-", "≺⧼", "⧽≻", "⟪", "⟫", "≺", "≻", "⧼", "⧽", "⟨", "⟩"];
const KOTASAKASUXEHATE = ["SCRIPT", "STYLE", "OPTION", "TITLE", "TEXTAREA"];
const TBO_XEHATE = "script, style, option, title, textarea, pre, code, [contenteditable]";

const tboCa1ara = {
  "ſן": "ſꞁ",
  "֭ſɭ": "ſͅɭ",
  "ͷ̗": "ᴎ̗",
  "ⰱ": "w̮",
  "ⱷ̮̀": "ɛ̀",
  "п́": "ń",
  "э": "ꜿ",
  "ц": "𝼐",
  "ԏ͕": "ɿ͕",
  "ⲝ": "ᵶ"
};

const p2saCa1ara = {
  "\uF000": "ſן",
  "\uF001": "֭ſɭ",
  "ſꞁ": "ſן",
  "ſͅɭ": "֭ſɭ",
  "\uF002": "ͷ̗",
  "\uF003": "ⰱ",
  "\uF004": "ⱷ̮̀",
  "ᴎ̗": "ͷ̗",
  "w̮": "ⰱ",
  "ɛ̀": "ⱷ̮̀",
  "ń": "п́",
  "ꜿ": "э",
  "𝼐": "ц",
  "ɿ͕": "ԏ͕",
  "ᵶ": "ⲝ"
};

const htakaKsakaCa1ara = Object.keys(tboCa1ara).sort((saxeKsaka, araqKsaka) => araqKsaka.length - saxeKsaka.length);
const htakaP2saCa1ara = Object.keys(p2saCa1ara).sort((saxeKsaka, araqKsaka) => araqKsaka.length - saxeKsaka.length);

function tboSwe(k61e, wesCa1ara, htakaCa1araWes) {
  let sunta = "";
  let ruva = 0o0;
  while ( ruva < k61e.length ) {
    let xekox2q = false;
    for ( const ksaka of htakaCa1araWes ) {
      if ( k61e.startsWith(ksaka, ruva) ) {
        sunta += wesCa1ara[ksaka];
        ruva += ksaka.length;
        xekox2q = true;
        break;
      }
    }
    if ( !xekox2q ) {
      sunta += k61e[ruva];
      ruva += 0o1;
    }
  }
  return sunta;
}

function tbo(k61e) {
  return tboSwe(k61e, tboCa1ara, htakaKsakaCa1ara);
}

function tboP2sa(k61e) {
  return tboSwe(k61e, p2saCa1ara, htakaP2saCa1ara);
}

function tboKek(kek) {
  if ( kek.nodeType === Node.TEXT_NODE ) {
    if ( kek.parentElement?.closest(TBO_XEHATE) ) return;
    const k61e = tbo(kek.textContent);
    if ( kek.textContent !== k61e ) kek.textContent = k61e;
    return;
  }
  if ( kek.closest?.(TBO_XEHATE) ) return;
  for ( const xez of kek.childNodes || [] ) tboKek(xez);
}

function vacepuTbo() {
  if ( !document.body ) return;
  tboKek(document.body);
  if ( typeof MutationObserver === "undefined" ) return;
  const qucal = new MutationObserver(sab2Ca1ara => {
    for ( const sab2 of sab2Ca1ara ) {
      if ( sab2.type === "characterData" ) {
        tboKek(sab2.target);
      } else {
        for ( const xez of sab2.addedNodes ) tboKek(xez);
      }
    }
  });
  qucal.observe(document.body, { childList: true, characterData: true, subtree: true });
}

function vacepu(s2haxe) {
  kz2subanani();
  const hakek = document.querySelectorAll(`.${s2haxe}`);
  if ( !hakek.length ) return;

  const haxez = [];

  for ( const kek of hakek ) {
    kakHaxez(kek, haxez);
  }

  for ( let n2k = haxez.length - 1; n2k >= 0; n2k-- ) {
    sakaHaxez(haxez[n2k]);
  }
}

function kakHaxez(xez, haxez) {
  if ( xez.nodeType === Node.ELEMENT_NODE && xez.closest(TBO_XEHATE) ) {
    return;
  }
  if ( xez.nodeType === Node.ELEMENT_NODE && ( xez.classList.contains("kosabo") || xez.classList.contains("cepufalxez") || KOTASAKASUXEHATE.includes(xez.tagName) ) ) {
    return;
  }

  if ( xez.nodeType === Node.TEXT_NODE ) {
    if ( xez.textContent.trim() ) haxez.push(xez);
  } else {
    for ( const mal6xema of xez.childNodes ) {
      kakHaxez(mal6xema, haxez);
    }
  }
}

function sakaHaxez(araXez) {
  const maxema = araXez.parentNode;
  const k61e = araXez.textContent;
  if ( !k61e.trim() ) return;

  const kekKaltok = document.createDocumentFragment();
  const han2k = k61e.split(/\r?\n|[\r\n]/);

  const n2kSwaraq = quqalEq2kN2kSwaraq(han2k);
  if ( n2kSwaraq.saxeni === -1 ) return;

  for ( let n2k = n2kSwaraq.saxeni; n2k <= n2kSwaraq.tlakakani; n2k++ ) {
    const haxez = han2k[n2k].trim().split(/\s+/);
    for ( let mal6N2k = 0; mal6N2k < haxez.length; mal6N2k++ ) {
      const xez = haxez[mal6N2k];
      if (!xez) continue;

      if ( KOTASAKASUKP6.includes(xez) ) {
        kekKaltok.appendChild(document.createTextNode(xez));
      } else {
        kekKaltok.appendChild(kf2MaxemaSaxez(xez));
      }

      if ( mal6N2k < haxez.length - 1 ) {
        kekKaltok.appendChild(document.createTextNode(" "));
      }
    }

    if ( n2k < n2kSwaraq.tlakakani ) {
      kekKaltok.appendChild(document.createElement("br"));
    }
  }

  maxema.replaceChild(kekKaltok, araXez);
}

function quqalEq2kN2kSwaraq(han2k) {
  let saxeni = -1;
  let tlakakani = -1;
  for ( let n2k = 0; n2k < han2k.length; n2k++ ) {
    if ( han2k[n2k].trim() ) {
      if ( saxeni === -1 ) saxeni = n2k;
      tlakakani = n2k;
    }
  }
  return { saxeni, tlakakani };
}

function kf2MaxemaSaxez(xez) {
  const maxemaSaxez = document.createElement("span");
  maxemaSaxez.className = "cepufalxez";
  maxemaSaxez.textContent = tbo(xez);
  return maxemaSaxez;
}

function kz2subananiKef(kek) {
  let k61e = "";
  for ( const xez of kek.childNodes ) {
    if ( xez.nodeType === Node.TEXT_NODE ) k61e += xez.textContent;
    else if ( xez.nodeType === Node.ELEMENT_NODE && !xez.classList.contains("kz2subanani") ) k61e += xez.textContent;
  }
  return k61e;
}

function kz2subananiK2f(kek) {
  const kef = kek.getAttribute("aria-label");
  if ( !kef ) return;
  let boma = null;
  for ( const xez of kek.children ) {
    if ( xez.classList.contains("kz2subanani") ) {
      boma = xez;
      break;
    }
  }
  if ( document.activeElement === kek || kz2subananiKef(kek).trim() ) {
    if ( boma ) boma.remove();
    return;
  }
  if ( !boma ) {
    boma = document.createElement("span");
    boma.className = "kz2subanani";
    boma.setAttribute("contenteditable", "false");
    boma.setAttribute("aria-hidden", "true");
    kek.insertBefore(boma, kek.firstChild);
  }
  boma.textContent = "";
  const haxez = kef.trim().split(/\s+/);
  for ( let n2k = 0; n2k < haxez.length; n2k++ ) {
    const xez = haxez[n2k];
    if ( !xez ) continue;
    if ( KOTASAKASUKP6.includes(xez) ) boma.appendChild(document.createTextNode(xez));
    else boma.appendChild(kf2MaxemaSaxez(xez));
    if ( n2k < haxez.length - 1 ) boma.appendChild(document.createTextNode(" "));
  }
}

function kz2subanani() {
  const hakek = document.querySelectorAll("[contenteditable=\"plaintext-only\"][aria-label]");
  for ( const kek of hakek ) {
    if ( !kek.kz2subananiSaxe ) {
      kek.kz2subananiSaxe = true;
      const k2fe = () => kz2subananiK2f(kek);
      kek.addEventListener("focus", k2fe);
      kek.addEventListener("blur", () => setTimeout(k2fe, 0o0));
      kek.addEventListener("input", k2fe);
      kek.addEventListener("compositionend", k2fe);
      kek.addEventListener("keyup", k2fe);
    }
    kz2subananiK2f(kek);
  }
}

// ⟪ j͐ʃᴜɔ˞ ꞁȷ̀ᴜ }ʃꞇ 📃 ⟫

function valas() {
  document.body.classList.add("a3e3a");

  const TABINI = 0o300;

  const haruvacel2fu = document.querySelectorAll("a");
  haruvacel2fu.forEach(function(ruvacel2fu) {
    ruvacel2fu.addEventListener("click", function(qucal) {
      if ( qucal.defaultPrevented || qucal.button !== 0o0 || qucal.metaKey || qucal.ctrlKey || qucal.shiftKey || qucal.altKey ) return;
      if ( this.hasAttribute("download") || ( this.target && this.target !== "_self" ) ) return;
      const saxeCel2f = this.getAttribute("href");
      if ( !saxeCel2f || saxeCel2f.startsWith("#") ) return;
      const ruvaSwecaceme = this.href;
      const ruva = new URL(ruvaSwecaceme, window.location.href);
      if ( ruva.origin !== window.location.origin ) return;

      qucal.preventDefault();
      document.body.classList.add("saka3a");

      setTimeout(() => {
        window.location.href = ruvaSwecaceme;
      }, TABINI);
      setTimeout(() => {
        document.body.classList.remove("saka3a");
      }, TABINI);
    });
  });

  setTimeout(() => {
    document.body.classList.remove("a3e3a");
  }, TABINI);
}

// ⟪ j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ ɭʃᴜ̩ᴜ j͐ʃᴜ 📃 ⟫

function a3esoza(sozanu) {
  sozanu.classList.toggle("a3e");
}

// ⟪ j͑ʃᴜ ı],ɔ j͑ʃw ſɭɔ j͑ʃ'ɔ 📃 ⟫

function quqalK61e(kek) {
  let k61e = "";
  for ( const xez of kek.childNodes ) {
    if ( xez.nodeType === Node.TEXT_NODE ) {
      k61e += xez.textContent;
    } else if ( xez.nodeName === "BR" ) {
      k61e += "\n";
    } else {
      k61e += quqalK61e(xez);
    }
  }
  return k61e;
}

function quqalSunta(s2Quq) {
  let k61e = "";
  for ( let k2fe = 0o0; k2fe < s2Quq.rangeCount; k2fe++ ) {
    k61e += quqalK61e(s2Quq.getRangeAt(k2fe).cloneContents());
  }
  return k61e;
}

if ( typeof document !== "undefined" ) {
  document.addEventListener("copy", qucal => {
    const s2Quq = window.getSelection();
    if ( !s2Quq || s2Quq.isCollapsed || !qucal.clipboardData ) return;
    const k61e = quqalSunta(s2Quq);
    const tboSunta = document.querySelector("[data-tbo-pu10ni]:checked");
    qucal.clipboardData.setData("text/plain", tboSunta ? k61e : tboP2sa(k61e));
    qucal.preventDefault();
  });
  document.addEventListener("paste", qucal => {
    if ( !qucal.clipboardData ) return;
    const k61e = qucal.clipboardData.getData("text/plain");
    if ( !k61e ) return;
    const kek = qucal.target?.closest?.("[contenteditable]");
    const s2Quq = window.getSelection();
    if ( !kek || !s2Quq || !s2Quq.rangeCount ) return;
    qucal.preventDefault();
    const quqK61e = s2Quq.getRangeAt(0o0);
    quqK61e.deleteContents();
    const xez = document.createTextNode(k61e);
    quqK61e.insertNode(xez);
    quqK61e.setStartAfter(xez);
    quqK61e.collapse(true);
    s2Quq.removeAllRanges();
    s2Quq.addRange(quqK61e);
    kek.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

// ⟪ j͑ʃ'ᴜ ŋᷠɹ ŋᷠɹ ʌ j͑ʃꞇ ɽ͑ʃ'ᴜȝ 📃 ⟫

function vam2m2Siraq() {
  if ( window.siraqVam2m2Xaqadi ) return;
  if ( window.matchMedia("(prefers-reduced-motion: reduce)").matches ) return;
  window.siraqVam2m2Xaqadi = true;
  document.documentElement.classList.add("siraqVam2m2Xaqadi");

  const siraqHePse12 = typeof HE_L6HEINAK !== "undefined" ? HE_L6HEINAK : 0o40000000000 / 9192631770;
  const siraqFu36Vem2Pse12 = siraqHePse12 * 0o1750 + 0o200;
  let siraqKek = null;
  let siraqKekCsara = [];
  let siraqKanto = 0o0;
  let siraqVem2 = 0o0;
  let siraqStih2 = 0o0;
  let siraqFu36KekCsara = [];
  let siraqFu36Kek = null;
  let siraqFu36Kanto = 0o0;
  let siraqFu36K2fe = 0o0;
  let siraqVam2m2KekSaxe = null;
  let siraqVam2m2Tem2Saxe = 0o0;
  let siraqVam2m2KayeSaxe = 0o0;
  let siraqVam2m2CepuSaxe = 0o0;
  let siraqVam2m2Fu36Tem2 = 0o0;
  let siraqB6teq = null;
  let siraqB6teqKek = null;
  let siraqB6teqKanto = -0o1;
  let siraqB6teqKaye = 0o0;
  let siraqB6teqCepu = 0o0;
  let siraqB6teqSaxeniKaye = 0o0;
  let siraqB6teqSaxeniCepu = 0o0;
  let siraqVem2Kanto = -0o1;
  let siraqVem2KantoTem2 = 0o0;

  function siraqFu36B6teqQun2() {
    siraqFu36K2fe += 0o1;
    const kekCsara = siraqFu36KekCsara;
    siraqFu36KekCsara = [];
    siraqFu36Kek = null;
    for ( const kek of kekCsara ) {
      if ( kek.getAnimations ) kek.getAnimations().forEach(araqB6teq => araqB6teq.cancel());
      kek.classList.remove("siraqVam2m2Fu36");
      kek.style.removeProperty("--siraqVem2Kaye");
      kek.style.removeProperty("--siraqVem2Cepu");
      kek.style.removeProperty("--siraqVem2K2fe");
      kek.style.transition = "";
    }
  }
  function siraqFu36() {
    if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2);
    siraqStih2 = 0o0;
    if ( !siraqKekCsara.length ) return;
    const fu36KekCsara = siraqKekCsara;
    const vem2Plosteq = siraqKek ? Math.max(0o1, Math.min(0o300, (siraqKanto === 0o0 ? siraqKek.clientWidth : siraqKek.clientHeight) / 0o3)) : 0o0;
    const vem2Kaye = siraqKanto === 0o0 ? siraqVem2 : 0o0;
    const vem2Cepu = siraqKanto === 0o1 ? siraqVem2 : 0o0;
    const vem2K2fe = vem2Plosteq > 0o0 ? Math.abs(siraqVem2) / vem2Plosteq : 0o0;
    const fu36B6teqPse12 = Math.round(siraqHePse12 * 0o1750 * (0o4 + Math.min(0o1, vem2K2fe) * 0o2) / 0o6);
    siraqFu36KekCsara = fu36KekCsara;
    siraqFu36Kek = siraqKek;
    siraqFu36Kanto = siraqKanto;
    siraqFu36K2fe += 0o1;
    const fu36K2fe = siraqFu36K2fe;
    siraqKek = null;
    siraqKekCsara = [];
    siraqVem2 = 0o0;
    let fu36B6teqCsara = null;
    if ( vem2Plosteq > 0o0 && (vem2Kaye !== 0o0 || vem2Cepu !== 0o0) ) {
      fu36B6teqCsara = [];
      for ( let n2k = 0o0; n2k <= 0o14; n2k++ ) {
        const tem2 = n2k / 0o14;
        const kufu = n2k === 0o14 ? 0o0 : Math.exp(-0o4 * tem2) * Math.cos(tem2 * Math.PI * 0o2) * (0o1 - tem2 * 0o1 / 0o2);
        fu36B6teqCsara.push({
          offset: tem2,
          transform: "translate3d(" + (vem2Kaye * kufu) + "px, " + (vem2Cepu * kufu) + "px, 0px) perspective(2048px) rotateX(" + (-vem2Cepu * kufu / vem2Plosteq * 0o5) + "deg) rotateY(" + (vem2Kaye * kufu / vem2Plosteq * 0o5) + "deg) scale(" + (0o1 - vem2K2fe * kufu * 0.03125) + ")",
          opacity: String(0o1 - vem2K2fe * kufu * 0.125)
        });
      }
    }
    for ( const kek of fu36KekCsara ) {
      kek.classList.remove("siraqVam2m2");
      kek.classList.add("siraqVam2m2Fu36");
      kek.style.setProperty("--siraqVem2Kaye", "0px");
      kek.style.setProperty("--siraqVem2Cepu", "0px");
      kek.style.setProperty("--siraqVem2K2fe", "0");
      if ( fu36B6teqCsara && kek.animate ) {
        kek.animate(fu36B6teqCsara, { duration: fu36B6teqPse12, easing: "linear", fill: "none" });
        kek.style.transition = "";
      } else {
        kek.style.transition = "transform " + fu36B6teqPse12 + "ms cubic-bezier(0.34, 1.4, 0.64, 1), opacity " + fu36B6teqPse12 + "ms cubic-bezier(0.34, 1.4, 0.64, 1)";
      }
      kek.style.removeProperty("transform");
      kek.style.removeProperty("translate");
      kek.style.removeProperty("opacity");
    }
    setTimeout(() => {
      if ( siraqFu36K2fe !== fu36K2fe ) return;
      for ( const kek of fu36KekCsara ) {
        if ( kek.classList.contains("siraqVam2m2") ) continue;
        if ( kek.getAnimations ) kek.getAnimations().forEach(araqB6teq => araqB6teq.cancel());
        kek.classList.remove("siraqVam2m2Fu36");
        kek.style.removeProperty("--siraqVem2Kaye");
        kek.style.removeProperty("--siraqVem2Cepu");
        kek.style.removeProperty("--siraqVem2K2fe");
        kek.style.transition = "";
      }
      siraqFu36KekCsara = [];
      siraqFu36Kek = null;
    }, siraqFu36Vem2Pse12);
  }
  function siraqPlosteq(kek, kanto) {
    return Math.max(0o0, kanto === 0o0 ? kek.scrollWidth - kek.clientWidth : kek.scrollHeight - kek.clientHeight);
  }
  function siraqRaqa(kek, kanto) {
    const raqa = kanto === 0o0 ? kek.scrollLeft : kek.scrollTop;
    return kanto === 0o0 && raqa < 0o0 ? raqa + siraqPlosteq(kek, kanto) : raqa;
  }
  function siraqKekXaqadi(kek, kanto) {
    if ( siraqPlosteq(kek, kanto) <= 0o1 ) return null;
    const haxe = getComputedStyle(kek);
    if ( kek === document.scrollingElement ) return haxe;
    const vam2m2Haxe = kanto === 0o0 ? haxe.overflowX : haxe.overflowY;
    return vam2m2Haxe === "auto" || vam2m2Haxe === "scroll" || vam2m2Haxe === "overlay" ? haxe : null;
  }
  function siraqKekVam2m2(kek, kanto, vasaka) {
    const raqa = siraqRaqa(kek, kanto);
    return vasaka > 0o0 ? raqa < siraqPlosteq(kek, kanto) - 0o1 : raqa > 0o1;
  }
  function siraqQuqKek(saxeKek, kanto, vasaka) {
    let xaqadiKek = null;
    let kek = saxeKek;
    while ( kek instanceof Element ) {
      const haxe = siraqKekXaqadi(kek, kanto);
      if ( haxe ) {
        if ( siraqKekVam2m2(kek, kanto, vasaka) ) return { kek: null, huz: true };
        if ( !xaqadiKek ) xaqadiKek = kek;
        const kantoHaxe = kanto === 0o0 ? haxe.overscrollBehaviorX : haxe.overscrollBehaviorY;
        if ( kantoHaxe === "contain" || kantoHaxe === "none" ) break;
      }
      kek = kek.parentElement;
    }
    return { kek: xaqadiKek, huz: false };
  }
  function siraqKantoVam2m2(kek, kanto, vasaka) {
    if ( siraqKek !== kek || siraqKanto !== kanto ) {
      let vem2Saxeni = 0o0;
      if ( !siraqKekCsara.length && siraqFu36Kek === kek && siraqFu36Kanto === kanto && siraqFu36KekCsara.length ) {
        const haxe = getComputedStyle(siraqFu36KekCsara[0o0]).transform;
        if ( haxe !== "none" ) {
          const csara = haxe.slice(haxe.indexOf("(") + 0o1, haxe.indexOf(")")).split(",");
          vem2Saxeni = parseFloat(kanto === 0o0 ? csara[0o14] : csara[0o15]) || 0o0;
        }
      } else if ( siraqKekCsara.length && siraqKanto === kanto ) vem2Saxeni = siraqVem2;
      siraqFu36();
      siraqKek = kek;
      siraqKanto = kanto;
      siraqVem2 = vem2Saxeni;
      const maxema = kek === document.scrollingElement ? document.body : kek;
      siraqKekCsara = Array.from(maxema.children).filter(mal6xema => getComputedStyle(mal6xema).position !== "fixed");
    }
    if ( !siraqKekCsara.length ) return false;
    const vem2Plosteq = Math.max(0o1, Math.min(0o300, (kanto === 0o0 ? kek.clientWidth : kek.clientHeight) / 0o3));
    const vem2Vasaka = -vasaka;
    const kufu = Math.exp(-Math.abs(siraqVem2) / vem2Plosteq);
    siraqVem2 += vem2Vasaka * (siraqVem2 === 0o0 || Math.sign(vem2Vasaka) === Math.sign(siraqVem2) ? kufu : 0o1);
    const vem2K2fe = vem2Plosteq > 0o0 ? Math.abs(siraqVem2) / vem2Plosteq : 0o0;
    const vem2Kaye = kanto === 0o0 ? siraqVem2 : 0o0;
    const vem2Cepu = kanto === 0o1 ? siraqVem2 : 0o0;
    for ( const mal6xema of siraqKekCsara ) {
      if ( mal6xema.getAnimations ) mal6xema.getAnimations().forEach(araqB6teq => araqB6teq.cancel());
      mal6xema.classList.remove("siraqVam2m2Fu36");
      mal6xema.classList.add("siraqVam2m2");
      mal6xema.style.setProperty("--siraqVem2Kaye", vem2Kaye + "px");
      mal6xema.style.setProperty("--siraqVem2Cepu", vem2Cepu + "px");
      mal6xema.style.setProperty("--siraqVem2K2fe", String(vem2K2fe));
      mal6xema.style.transition = "none";
      mal6xema.style.setProperty("translate", "0px 0px");
      mal6xema.style.transform = "translate3d(" + vem2Kaye + "px, " + vem2Cepu + "px, 0px) perspective(2048px) rotateX(" + (-vem2Cepu / vem2Plosteq * 0o5) + "deg) rotateY(" + (vem2Kaye / vem2Plosteq * 0o5) + "deg) scale(" + (0o1 - vem2K2fe * 0.03125) + ")";
      mal6xema.style.opacity = String(0o1 - vem2K2fe * 0.125);
    }
    return true;
  }
  function siraqVam2m2(saxeKek, vasakaKaye, vasakaCepu) {
    if ( !Number.isFinite(vasakaKaye) || !Number.isFinite(vasakaCepu) ) return false;
    const kantoCsara = [];
    if ( vasakaCepu !== 0o0 ) kantoCsara.push([0o1, vasakaCepu]);
    if ( vasakaKaye !== 0o0 ) kantoCsara.push([0o0, vasakaKaye]);
    kantoCsara.sort((saxeKanto, araqKanto) => Math.abs(araqKanto[0o1]) - Math.abs(saxeKanto[0o1]));
    const siraqKantoSaxe = siraqKekCsara.length ? siraqKanto : siraqFu36KekCsara.length ? siraqFu36Kanto : -0o1;
    if ( siraqKantoSaxe !== -0o1 ) {
      const n2k = kantoCsara.findIndex(csara => csara[0o0] === siraqKantoSaxe);
      if ( n2k > 0o0 ) kantoCsara.unshift(kantoCsara.splice(n2k, 0o1)[0o0]);
    }
    for ( const [kanto, vasaka] of kantoCsara ) {
      const pu10ni = siraqQuqKek(saxeKek, kanto, vasaka);
      if ( pu10ni.huz ) {
        if ( siraqKekCsara.length && kanto === siraqKanto && siraqVem2 !== 0o0 ) {
          const vem2Saxe = siraqVem2;
          siraqKantoVam2m2(siraqKek, kanto, vasaka);
          if ( Math.sign(siraqVem2) !== Math.sign(vem2Saxe) ) {
            siraqVem2 = 0o0;
            siraqKantoVam2m2(siraqKek, kanto, 0o0);
          }
          return true;
        }
        break;
      }
      if ( pu10ni.kek ) return siraqKantoVam2m2(pu10ni.kek, kanto, vasaka);
    }
    if ( siraqKekCsara.length ) siraqFu36(); else siraqFu36B6teqQun2();
    return false;
  }
  function siraqB6teqQun2() {
    siraqB6teq = null;
    siraqB6teqKek = null;
    siraqB6teqKanto = -0o1;
    siraqFu36();
  }
  function siraqB6teqSaxeni(kek, b6teq, kaye, cepu) {
    siraqFu36();
    siraqB6teq = b6teq;
    siraqB6teqKek = kek;
    siraqB6teqKanto = -0o1;
    siraqB6teqKaye = siraqB6teqSaxeniKaye = kaye;
    siraqB6teqCepu = siraqB6teqSaxeniCepu = cepu;
  }
  function siraqB6teqVam2m2(kek, b6teqKaye, b6teqCepu) {
    const vem2Kaye = b6teqKaye - siraqB6teqKaye;
    const vem2Cepu = b6teqCepu - siraqB6teqCepu;
    siraqB6teqKaye = b6teqKaye;
    siraqB6teqCepu = b6teqCepu;
    if ( siraqB6teqKanto === -0o1 ) {
      const xemaKaye = b6teqKaye - siraqB6teqSaxeniKaye;
      const xemaCepu = b6teqCepu - siraqB6teqSaxeniCepu;
      const xemaPlosteq = Math.max(Math.abs(xemaKaye), Math.abs(xemaCepu));
      if ( xemaPlosteq < 0o2 ) return false;
      const kanto = Math.abs(xemaKaye) > Math.abs(xemaCepu) ? 0o0 : 0o1;
      if ( xemaPlosteq < 0o10 ) {
        const pu10ni = siraqQuqKek(kek, kanto, -(kanto === 0o0 ? xemaKaye : xemaCepu));
        return pu10ni.kek ? true : false;
      }
      siraqB6teqKanto = kanto;
    }
    const vasaka = -(siraqB6teqKanto === 0o0 ? vem2Kaye : vem2Cepu);
    if ( vasaka === 0o0 ) return false;
    return siraqVam2m2(kek, siraqB6teqKanto === 0o0 ? vasaka : 0o0, siraqB6teqKanto === 0o1 ? vasaka : 0o0);
  }
  window.addEventListener("wheel", cal => {
    if ( cal.ctrlKey || !(cal.target instanceof Element) || cal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const vem2Kaye = cal.deltaMode === 0o1 ? 0o20 : cal.deltaMode === 0o2 ? window.innerWidth : 0o1;
    const vem2Cepu = cal.deltaMode === 0o1 ? 0o20 : cal.deltaMode === 0o2 ? window.innerHeight : 0o1;
    const vasakaKaye = cal.deltaX * vem2Kaye;
    const vasakaCepu = cal.deltaY * vem2Cepu;
    if ( vasakaKaye === 0o0 && vasakaCepu === 0o0 ) return;
    const kanto = Math.abs(vasakaCepu) >= Math.abs(vasakaKaye) ? 0o1 : 0o0;
    if ( siraqSost2Vam2m2(cal.target, kanto) ) return;
    const tem2 = performance.now();
    if ( tem2 - siraqVem2KantoTem2 > 0o200 ) siraqVem2Kanto = -0o1;
    siraqVem2KantoTem2 = tem2;
    if ( siraqVem2Kanto === -0o1 ) siraqVem2Kanto = Math.abs(vasakaCepu) >= Math.abs(vasakaKaye) ? 0o1 : 0o0;
    if ( siraqVam2m2(cal.target, siraqVem2Kanto === 0o0 ? vasakaKaye : 0o0, siraqVem2Kanto === 0o1 ? vasakaCepu : 0o0) ) {
      cal.preventDefault();
      if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2);
      siraqStih2 = setTimeout(siraqFu36, 0o1000);
    }
  }, { passive: false });
  document.addEventListener("scroll", cal => {
    const kek = cal.target === document ? document.scrollingElement : cal.target;
    if ( !(kek instanceof Element) ) return;
    const tem2 = performance.now();
    const kayeSaxe = siraqRaqa(kek, 0o0);
    const cepuSaxe = siraqRaqa(kek, 0o1);
    if ( kek !== siraqVam2m2KekSaxe ) {
      siraqVam2m2KekSaxe = kek;
      siraqVam2m2Tem2Saxe = tem2;
      siraqVam2m2KayeSaxe = kayeSaxe;
      siraqVam2m2CepuSaxe = cepuSaxe;
      return;
    }
    const vasakaKaye = kayeSaxe - siraqVam2m2KayeSaxe;
    const vasakaCepu = cepuSaxe - siraqVam2m2CepuSaxe;
    const tem2Vasaka = tem2 - siraqVam2m2Tem2Saxe;
    siraqVam2m2Tem2Saxe = tem2;
    siraqVam2m2KayeSaxe = kayeSaxe;
    siraqVam2m2CepuSaxe = cepuSaxe;
    if ( tem2Vasaka <= 0o0 || tem2Vasaka > 0o130 ) return;
    if ( siraqKekCsara.length || siraqB6teq !== null ) return;
    if ( tem2 - siraqVam2m2Fu36Tem2 < siraqFu36Vem2Pse12 ) return;
    const kanto = Math.abs(vasakaKaye) > Math.abs(vasakaCepu) ? 0o0 : 0o1;
    const vasaka = kanto === 0o0 ? vasakaKaye : vasakaCepu;
    if ( Math.abs(vasaka) < 0o24 ) return;
    const plosteq = siraqPlosteq(kek, kanto);
    if ( plosteq <= 0o1 || !siraqKekXaqadi(kek, kanto) ) return;
    const raqa = kanto === 0o0 ? kayeSaxe : cepuSaxe;
    if ( vasaka > 0o0 ? raqa < plosteq - 0o1 : raqa > 0o1 ) return;
    const vem2 = Math.max(0o40, Math.abs(vasaka) * 0o2) * (vasaka > 0o0 ? -0o1 : 0o1);
    siraqVam2m2Fu36Tem2 = tem2;
    siraqKantoVam2m2(kek, kanto, -vem2);
    siraqFu36();
  }, { capture: true, passive: true });
  document.addEventListener("touchstart", cal => {
    if ( cal.touches.length !== 0o1 ) { siraqB6teqQun2(); return; }
    if ( !(cal.target instanceof Element) || cal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const b6teq = cal.changedTouches[0o0];
    siraqB6teqSaxeni(cal.target, b6teq.identifier, b6teq.clientX, b6teq.clientY);
  }, { passive: true });
  document.addEventListener("touchmove", cal => {
    if ( cal.touches.length !== 0o1 ) { siraqB6teqQun2(); return; }
    if ( siraqB6teq === null ) return;
    const b6teq = Array.from(cal.changedTouches).find(b6teq => b6teq.identifier === siraqB6teq);
    if ( !b6teq ) return;
    if ( siraqB6teqVam2m2(siraqB6teqKek, b6teq.clientX, b6teq.clientY) ) cal.preventDefault();
  }, { passive: false });
  document.addEventListener("touchend", cal => {
    if ( cal.touches.length === 0o0 ) siraqB6teqQun2();
  }, { passive: true });
  document.addEventListener("touchcancel", siraqB6teqQun2, { passive: true });
  document.addEventListener("pointerdown", cal => {
    if ( cal.pointerType === "touch" || cal.button !== 0o0 || !(cal.target instanceof Element) || cal.target.closest("textarea, input, select, [contenteditable]") ) return;
    siraqB6teqSaxeni(cal.target, cal.pointerId, cal.clientX, cal.clientY);
    try { cal.target.setPointerCapture(cal.pointerId); } catch { }
  }, { passive: true });
  document.addEventListener("pointermove", cal => {
    if ( siraqB6teq === null || cal.pointerId !== siraqB6teq || (cal.pointerType === "mouse" && !(cal.buttons & 0o1)) ) return;
    if ( siraqB6teqVam2m2(siraqB6teqKek, cal.clientX, cal.clientY) ) cal.preventDefault();
  }, { passive: false });
  document.addEventListener("pointerup", cal => { if ( cal.pointerId === siraqB6teq ) siraqB6teqQun2(); }, { passive: true });
  document.addEventListener("pointercancel", cal => { if ( cal.pointerId === siraqB6teq ) siraqB6teqQun2(); }, { passive: true });
}
function siraqSost2Vam2m2(kek, kanto) {
  for ( let p = kek; p && p !== document.body && p !== document.documentElement; p = p.parentElement ) {
    const qo = getComputedStyle(p);
    if ( kanto === 0o1 ) {
      const vasara = qo.overflowY;
      if ( ( vasara === "auto" || vasara === "scroll" || vasara === "overlay" ) && p.scrollHeight > p.clientHeight ) return true;
    } else {
      const vasara = qo.overflowX;
      if ( ( vasara === "auto" || vasara === "scroll" || vasara === "overlay" ) && p.scrollWidth > p.clientWidth ) return true;
    }
  }
  return false;
}

function haxeCepuVam2m2Siraq() {
  if ( window.haxeCepuSiraqXaqadi ) return;
  window.haxeCepuSiraqXaqadi = true;
  const siraqCepuKek = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const qo = function() {
    const body = document.body;
    if ( !body ) return null;
    const c2w2q = getComputedStyle(body).writingMode;
    const cepu = c2w2q === "vertical-rl" || c2w2q === "sideways-rl" || c2w2q === "vertical-lr" || c2w2q === "sideways-lr";
    const plosteq = cepu ? body.scrollWidth - body.clientWidth : body.scrollHeight - body.clientHeight;
    if ( plosteq <= 0o0 ) return null;
    return { cepu, rl: cepu && c2w2q.endsWith("-rl"), plosteq };
  };
  const raqaK2f = function(body, haxeQo) {
    return haxeQo.cepu ? body.scrollLeft : body.scrollTop;
  };
  const k2f = function(body, haxeQo, raqa) {
    if ( haxeQo.cepu ) {
      const saxeni = haxeQo.rl ? -haxeQo.plosteq : 0o0;
      const kimexo = haxeQo.rl ? 0o0 : haxeQo.plosteq;
      body.scrollLeft = Math.max(saxeni, Math.min(kimexo, raqa));
    } else {
      body.scrollTop = Math.max(0o0, Math.min(haxeQo.plosteq, raqa));
    }
  };
  let haxeCepuSiraqKek = null;
  let haxeCepuSiraqVem2 = 0o0;
  let haxeCepuSiraqK2fe = 0o0;
  let haxeCepuSiraqVem2Kanto = -0o1;
  let haxeCepuSiraqVem2KantoTem2 = 0o0;
  const haxeCepuSiraqFu36 = function() {
    const k2fe = haxeCepuSiraqK2fe;
    let tem2Saxe = performance.now();
    const fu36 = function(tem2) {
      if ( k2fe !== haxeCepuSiraqK2fe ) return;
      const body = document.body;
      const haxeQo = qo();
      if ( !body || !haxeQo ) return;
      const tem2Vasaka = Math.min(0o50, Math.max(0o1, tem2 - tem2Saxe)) / 0o1000;
      tem2Saxe = tem2;
      const raqa = raqaK2f(body, haxeQo);
      k2f(body, haxeQo, raqa + haxeCepuSiraqVem2 * tem2Vasaka);
      const vasakaK2f = raqaK2f(body, haxeQo) - raqa;
      haxeCepuSiraqVem2 *= Math.exp(-0o3 * tem2Vasaka);
      if ( Math.abs(haxeCepuSiraqVem2) < 0o10 || Math.abs(vasakaK2f) < 0o1 ) {
        haxeCepuSiraqVem2 = 0o0;
        return;
      }
      requestAnimationFrame(fu36);
    };
    requestAnimationFrame(fu36);
  };
  document.addEventListener("touchstart", cal => {
    haxeCepuSiraqK2fe += 0o1;
    haxeCepuSiraqKek = null;
    haxeCepuSiraqVem2 = 0o0;
    if ( cal.touches.length !== 0o1 ) return;
    if ( !(cal.target instanceof Element) || cal.target.closest("textarea, input, select, [contenteditable], canvas, .sozanu") ) return;
    const haxeQo = qo();
    if ( !haxeQo ) return;
    const b6teq = cal.changedTouches[0o0];
    haxeCepuSiraqKek = { b6teq: b6teq.identifier, kaye: b6teq.clientX, cepu: b6teq.clientY, kanto: -0o1, haxeQo, kek: cal.target, tem2: performance.now() };
  }, { capture: true, passive: true });
  document.addEventListener("touchmove", cal => {
    if ( cal.touches.length !== 0o1 ) {
      haxeCepuSiraqKek = null;
      haxeCepuSiraqVem2 = 0o0;
      return;
    }
    if ( !haxeCepuSiraqKek ) return;
    const b6teq = Array.from(cal.changedTouches).find(b6teq => b6teq.identifier === haxeCepuSiraqKek.b6teq);
    if ( !b6teq ) return;
    const vem2Kaye = b6teq.clientX - haxeCepuSiraqKek.kaye;
    const vem2Cepu = b6teq.clientY - haxeCepuSiraqKek.cepu;
    if ( haxeCepuSiraqKek.kanto === -0o1 ) {
      if ( Math.max(Math.abs(vem2Kaye), Math.abs(vem2Cepu)) < 0o2 ) return;
      const kanto = Math.abs(vem2Kaye) >= Math.abs(vem2Cepu) ? 0o0 : 0o1;
      if ( !haxeCepuSiraqKek.haxeQo.cepu && kanto !== 0o1 ) return;
      haxeCepuSiraqKek.kanto = kanto;
      if ( siraqSost2Vam2m2(haxeCepuSiraqKek.kek, kanto) ) {
        haxeCepuSiraqKek = null;
        haxeCepuSiraqVem2 = 0o0;
        return;
      }
    }
    haxeCepuSiraqKek.kaye = b6teq.clientX;
    haxeCepuSiraqKek.cepu = b6teq.clientY;
    cal.preventDefault();
    const body = document.body;
    const haxeQo = haxeCepuSiraqKek.haxeQo;
    const vasaka = haxeCepuSiraqKek.kanto === 0o0 ? -vem2Kaye : haxeQo.rl ? vem2Cepu : -vem2Cepu;
    const tem2 = performance.now();
    const tem2Vasaka = Math.max(0o1, tem2 - haxeCepuSiraqKek.tem2);
    haxeCepuSiraqKek.tem2 = tem2;
    const raqa = raqaK2f(body, haxeQo);
    k2f(body, haxeQo, raqa + vasaka);
    const vasakaK2f = raqaK2f(body, haxeQo) - raqa;
    if ( tem2Vasaka <= 0o100 ) {
      const vem2 = vasakaK2f / (tem2Vasaka / 0o1000);
      haxeCepuSiraqVem2 = Math.max(-0o10000, Math.min(0o10000, haxeCepuSiraqVem2 * 0.2 + vem2 * 0.8));
    }
  }, { capture: true, passive: false });
  const haxeCepuCouq = cal => {
    if ( !cal.touches || cal.touches.length === 0o0 ) {
      if ( !siraqCepuKek && haxeCepuSiraqKek && haxeCepuSiraqKek.kanto !== -0o1 && Math.abs(haxeCepuSiraqVem2) >= 0o50 ) {
        haxeCepuSiraqFu36();
      } else haxeCepuSiraqVem2 = 0o0;
      haxeCepuSiraqKek = null;
    }
  };
  document.addEventListener("touchend", haxeCepuCouq, { capture: true, passive: true });
  document.addEventListener("touchcancel", haxeCepuCouq, { capture: true, passive: true });
  window.addEventListener("wheel", cal => {
    if ( cal.ctrlKey || !(cal.target instanceof Element) || cal.target.closest("textarea, input, select, [contenteditable], .sozanu") ) return;
    const haxeQo = qo();
    if ( !haxeQo ) return;
    const vem2Kaye = cal.deltaMode === 0o1 ? 0o20 : cal.deltaMode === 0o2 ? window.innerWidth : 0o1;
    const vem2Cepu = cal.deltaMode === 0o1 ? 0o20 : cal.deltaMode === 0o2 ? window.innerHeight : 0o1;
    const vasakaKaye = cal.deltaX * vem2Kaye;
    const vasakaCepu = cal.deltaY * vem2Cepu;
    if ( vasakaKaye === 0o0 && vasakaCepu === 0o0 ) return;
    const kanto = Math.abs(vasakaCepu) >= Math.abs(vasakaKaye) ? 0o1 : 0o0;
    if ( siraqSost2Vam2m2(cal.target, kanto) ) return;
    const tem2 = performance.now();
    if ( tem2 - haxeCepuSiraqVem2KantoTem2 > 0o200 ) haxeCepuSiraqVem2Kanto = -0o1;
    haxeCepuSiraqVem2KantoTem2 = tem2;
    if ( haxeCepuSiraqVem2Kanto === -0o1 ) haxeCepuSiraqVem2Kanto = Math.abs(vasakaCepu) >= Math.abs(vasakaKaye) ? 0o1 : 0o0;
    let vasaka = 0o0;
    if ( haxeQo.cepu ) {
      if ( haxeCepuSiraqVem2Kanto === 0o1 ) vasaka = haxeQo.rl ? -vasakaCepu : vasakaCepu;
      else vasaka = vasakaKaye;
    } else if ( haxeCepuSiraqVem2Kanto === 0o1 ) {
      vasaka = vasakaCepu;
    }
    if ( vasaka === 0o0 ) return;
    const body = document.body;
    const saxe = raqaK2f(body, haxeQo);
    k2f(body, haxeQo, saxe + vasaka);
    if ( haxeQo.cepu || raqaK2f(body, haxeQo) !== saxe ) cal.preventDefault();
  }, { capture: true, passive: false });
}

function vasaxe() {
  vacepuTbo();
  vacepu("cepufal");
  vacepu("aih");
  valas();
  vam2m2Siraq();
  haxeCepuVam2m2Siraq();
}

if ( document.readyState === "loading" ) {
  document.addEventListener("DOMContentLoaded", vasaxe);
} else {
  vasaxe();
}
