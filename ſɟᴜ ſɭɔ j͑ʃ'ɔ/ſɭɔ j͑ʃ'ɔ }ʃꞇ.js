// ⟪ j͑ʃ'ᴜ ſɟɔ ſןw 📃 ⟫

const KOTASAKASUKP6 = ["(", ")", "[", "]", "<", ">", "-", "≺⧼", "⧽≻", "⟪", "⟫", "≺", "≻", "⧼", "⧽", "⟨", "⟩"];
const TBO_XEHATE = "script, style, option, title, textarea, pre, code, [contenteditable]";
const HAXEZ_XEHATE = TBO_XEHATE + ", svg, .kosabo, .cepufalxez";
const HAXEZ_KANTA = ".cepufal, .aih";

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

function tboXez(kek) {
  if ( kek.nodeType === Node.TEXT_NODE ) {
    const k61e = tbo(kek.textContent);
    if ( kek.textContent !== k61e ) kek.textContent = k61e;
  } else if ( !kek.matches?.(TBO_XEHATE) ) {
    for ( const xez of kek.childNodes ) tboXez(xez);
  }
}

function tboKek(kek) {
  if ( !kek.parentElement?.closest(TBO_XEHATE) ) tboXez(kek);
}

function vacepuKek(kek) {
  const kuba = kek.parentElement;
  if ( !kuba?.closest(HAXEZ_KANTA) || kuba.closest(HAXEZ_XEHATE) ) return;
  const haxez = new Set();
  kakHaxez(kek, haxez);
  haxez.forEach(sakaHaxez);
}

function sab2Kek(kek) {
  tboKek(kek);
  vacepuKek(kek);
}

function vacepuTbo() {
  if ( !document.body ) return;
  tboKek(document.body);
  new MutationObserver(sab2Ca1ara => {
    for ( const sab2 of sab2Ca1ara ) {
      if ( sab2.type === "characterData" ) sab2Kek(sab2.target);
      else sab2.addedNodes.forEach(sab2Kek);
    }
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
}

function vacepu(...hasar) {
  kz2subanani();
  for ( const s2haxe of hasar ) {
    const haxez = new Set();
    for ( const kek of document.querySelectorAll(`.${s2haxe}`) ) {
      if ( !kek.parentElement?.closest(HAXEZ_XEHATE) ) kakHaxez(kek, haxez);
    }
    haxez.forEach(sakaHaxez);
  }
}

function kakHaxez(xez, haxez) {
  if ( xez.nodeType === Node.TEXT_NODE ) {
    const k61e = xez.textContent.trim();
    if ( k61e && !KOTASAKASUKP6.includes(k61e) ) haxez.add(xez);
  } else if ( !xez.matches?.(HAXEZ_XEHATE) ) {
    for ( const mal6xema of xez.childNodes ) kakHaxez(mal6xema, haxez);
  }
}

function vaku3aXez(kek, k61e) {
  k61e.split(/\s+/).filter(Boolean).forEach((xez, n2k) => {
    if ( n2k > 0o0 ) kek.append(" ");
    kek.append(KOTASAKASUKP6.includes(xez) ? xez : kf2MaxemaSaxez(xez));
  });
}

function sakaHaxez(araXez) {
  const k61e = araXez.textContent.trim();
  if ( !k61e ) return;
  const kekKaltok = document.createDocumentFragment();
  k61e.split(/\r?\n|\r/).forEach((han2k, n2k) => {
    if ( n2k > 0o0 ) kekKaltok.append(document.createElement("br"));
    vaku3aXez(kekKaltok, han2k);
  });
  araXez.replaceWith(kekKaltok);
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
    if ( !xez.classList?.contains("kz2subanani") ) k61e += xez.textContent;
  }
  return k61e;
}

function kz2subananiK2f(kek) {
  const kef = kek.getAttribute("aria-label");
  if ( !kef ) return;
  let boma = kek.querySelector(":scope > .kz2subanani");
  if ( document.activeElement === kek || kz2subananiKef(kek).trim() ) {
    boma?.remove();
    return;
  }
  if ( !boma ) {
    boma = document.createElement("span");
    boma.className = "kz2subanani";
    boma.setAttribute("contenteditable", "false");
    boma.setAttribute("aria-hidden", "true");
    kek.replaceChildren(boma);
  }
  boma.textContent = "";
  vaku3aXez(boma, kef);
}

function kf2Cat2ba(kek) {
  const saxeKef = kek.value;
  Object.defineProperty(kek, "value", {
    configurable: true,
    get: () => kz2subananiKef(kek).trim(),
    set: k61e => {
      kek.textContent = k61e;
      kz2subananiK2f(kek);
    },
  });
  if ( saxeKef ) kek.value = saxeKef;
  kek.addEventListener("focus", () => {
    if ( !kek.value && !kek.querySelector("br") ) kek.append(document.createElement("br"));
  });
  kek.addEventListener("beforeinput", qucal => {
    if ( qucal.inputType === "insertParagraph" || qucal.inputType === "insertLineBreak" ) qucal.preventDefault();
  });
}

function kz2subanani() {
  for ( const kek of document.querySelectorAll("[contenteditable=\"plaintext-only\"][aria-label]") ) {
    if ( !kek.kz2subananiSaxe ) {
      kek.kz2subananiSaxe = true;
      if ( kek.tagName === "CAT2BA" ) kf2Cat2ba(kek);
      const k2fe = () => kz2subananiK2f(kek);
      for ( const cal of [ "focus", "input", "compositionend", "keyup" ] ) kek.addEventListener(cal, k2fe);
      kek.addEventListener("blur", () => setTimeout(k2fe, 0o0));
    }
    kz2subananiK2f(kek);
  }
}

// ⟪ j͐ʃᴜɔ˞ ꞁȷ̀ᴜ }ʃꞇ 📃 ⟫

function valas() {
  document.body.classList.add("a3e3a");

  const TABINI = 0o352;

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

function vasaxe() {
  vacepuTbo();
  vacepu("cepufal", "aih");
  valas();
}

if ( document.readyState === "loading" ) {
  document.addEventListener("DOMContentLoaded", vasaxe);
} else {
  vasaxe();
}
