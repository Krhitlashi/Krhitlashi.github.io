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

  let siraqKekCepu = getComputedStyle(document.body).writingMode.startsWith("sideways") || getComputedStyle(document.body).writingMode.startsWith("vertical");
  let siraqVem2Csara = [0o0, 0o0]; let siraqRaqaCsara = [0o0, 0o0];
  let siraqFu36Stih2 = 0o0;
  let siraqStih2 = 0o0;
  let siraqTabeCsara = [0o0, 0o0];
  let siraqTabeStih2 = 0o0;
  const siraqHePse12 = typeof HE_L6HEINAK !== "undefined" ? HE_L6HEINAK : 0o40000000000 / 9192631770;
  const siraqTabeVem2Pse12 = siraqHePse12 / 0o2 * 0o1750;

  function siraqFu36() {
    if ( (siraqVem2Csara[0o0] + siraqVem2Csara[0o1]) <= 0o0 ) return;
    if ( siraqRaqaCsara[0o0] !== 0o0 || siraqRaqaCsara[0o1] !== 0o0 ) { siraqTabeCsara[0o0] = siraqRaqaCsara[0o0]; siraqTabeCsara[0o1] = siraqRaqaCsara[0o1]; siraqTabeStih2 = performance.now() + siraqTabeVem2Pse12; }
    siraqVem2Csara = [0o0, 0o0];
    siraqRaqaCsara = [0o0, 0o0];
    document.documentElement.classList.remove("siraqVam2m2"); document.documentElement.classList.add("siraqVam2m2Fu36");
    siraqFu36Stih2 = performance.now() + siraqTabeVem2Pse12;
    if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2);
    siraqStih2 = setTimeout(() => { siraqStih2 = 0o0; document.documentElement.classList.remove("siraqVam2m2Fu36"); document.documentElement.style.removeProperty("--siraqVem2Kaye"); document.documentElement.style.removeProperty("--siraqVem2Cepu"); }, siraqTabeVem2Pse12);
  }
  function siraqKantoVam2m2(vasaka, kantoRaqa, sakSaxe) {
    let vem2 = siraqVem2Csara[kantoRaqa];
    let raqa = siraqRaqaCsara[kantoRaqa];
    const vem2Plosteq = (kantoRaqa === 0o0 ? (siraqKekCepu ? window.innerWidth : window.innerHeight) : (siraqKekCepu ? window.innerHeight : window.innerWidth)) / 0o4;
    const sakRaqa = kantoRaqa === 0o0 ? sakSaxe : ( vasaka > 0o0 ? -0o1 : vasaka < 0o0 ? 0o1 : 0o0 );
    if ( raqa !== 0o0 ) {
      const raqaVasaka = raqa === -0o1 ? vasaka : -vasaka;
      if ( raqaVasaka < 0o0 ) {
        if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2); siraqStih2 = 0o0; document.documentElement.classList.remove("siraqVam2m2Fu36"); siraqFu36Stih2 = 0o0;
        vem2 = Math.max(0o0, vem2 - Math.abs(vasaka));
        if ( vem2 === 0o0 ) raqa = 0o0;
        siraqVem2Csara[kantoRaqa] = vem2; siraqRaqaCsara[kantoRaqa] = raqa; document.documentElement.style.setProperty((kantoRaqa === 0o0 ? siraqKekCepu : !siraqKekCepu) ? "--siraqVem2Kaye" : "--siraqVem2Cepu", (raqa === -0o1 ? vem2 : raqa === 0o1 ? -vem2 : 0o0) + "px"); document.documentElement.classList.toggle("siraqVam2m2", siraqVem2Csara[0o0] + siraqVem2Csara[0o1] > 0o0);
        return raqa !== 0o0 ? 0o3 : 0o0;
      }
    }
    if ( raqa === 0o0 ) {
      const tabeRaqa = siraqTabeCsara[kantoRaqa];
      if ( tabeRaqa !== 0o0 ) {
        const tabeVasaka = tabeRaqa === -0o1 ? vasaka : -vasaka;
        if ( tabeVasaka > 0o0 && performance.now() < siraqTabeStih2 ) { siraqTabeStih2 = performance.now() + siraqTabeVem2Pse12; return 0o2; }
        if ( tabeVasaka < 0o0 && Math.abs(vasaka) >= 0o20 ) siraqTabeCsara[kantoRaqa] = 0o0;
      }
    }
    if ( sakRaqa === 0o0 ) return 0o0;
    if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2); siraqStih2 = 0o0; document.documentElement.classList.remove("siraqVam2m2Fu36"); siraqFu36Stih2 = 0o0;
    if ( raqa !== 0o0 && raqa !== sakRaqa ) vem2 = 0o0;
    raqa = sakRaqa;
    vem2 += Math.abs(vasaka);
    if ( vem2 > vem2Plosteq ) vem2 = vem2Plosteq;
    siraqVem2Csara[kantoRaqa] = vem2; siraqRaqaCsara[kantoRaqa] = raqa; document.documentElement.style.setProperty((kantoRaqa === 0o0 ? siraqKekCepu : !siraqKekCepu) ? "--siraqVem2Kaye" : "--siraqVem2Cepu", (raqa === -0o1 ? vem2 : raqa === 0o1 ? -vem2 : 0o0) + "px"); document.documentElement.classList.toggle("siraqVam2m2", siraqVem2Csara[0o0] + siraqVem2Csara[0o1] > 0o0);
    return 0o1;
  }
  function siraqVam2m2(vasakaRaqa, vasakaKanto) {
    if ( !Number.isFinite(vasakaRaqa) || !Number.isFinite(vasakaKanto) ) return 0o0;
    let sakRaqa = 0o0;
    if ( vasakaRaqa !== 0o0 ) {
      let raqa = window.scrollY;
      if ( siraqKekCepu ) {
        const raqaCsara = [ document.body.scrollLeft, document.documentElement.scrollLeft, window.scrollX ];
        raqa = Math.min(...raqaCsara) < 0o0 ? -Math.min(...raqaCsara) : Math.max(...raqaCsara);
      }
      const plosteq = siraqKekCepu ? Math.max(document.body.scrollWidth - document.body.clientWidth, document.documentElement.scrollWidth - window.innerWidth) : Math.max(document.documentElement.scrollHeight - window.innerHeight, document.body.scrollHeight - window.innerHeight);
      sakRaqa = plosteq <= 0o2 ? ( vasakaRaqa > 0o0 ? -0o1 : 0o1 ) : raqa <= 0o2 && vasakaRaqa > 0o0 ? -0o1 : raqa >= plosteq - 0o2 && vasakaRaqa < 0o0 ? 0o1 : 0o0;
      if ( sakRaqa === 0o0 ) vasakaKanto = 0o0;
    }
    let result = 0o0;
    for ( const [vasaka, kantoRaqa, sakSaxe] of [ [vasakaRaqa, 0o0, sakRaqa], [vasakaKanto, 0o1, 0o0] ] ) {
      if ( vasaka === 0o0 ) continue;
      const pu10ni = siraqKantoVam2m2(vasaka, kantoRaqa, sakSaxe);
      if ( pu10ni === 0o1 ) result = 0o1;
      else if ( pu10ni === 0o3 && result !== 0o1 ) result = 0o3;
      else if ( pu10ni === 0o2 && result === 0o0 ) result = 0o2;
    }
    return result;
  }
  window.addEventListener("wheel", (cal) => {
    if ( cal.target.closest && cal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const vem2 = cal.deltaMode === 0o1 ? 0o20 : cal.deltaMode === 0o2 ? (siraqKekCepu ? window.innerWidth : window.innerHeight) : 0o1;
    let vasakaRaqa = -( ( siraqKekCepu ? cal.deltaX : cal.deltaY ) * vem2 );
    const kantoVem2 = siraqKekCepu ? window.innerHeight : window.innerWidth;
    const vem2Kanto = cal.deltaMode === 0o1 ? 0o20 : cal.deltaMode === 0o2 ? kantoVem2 : 0o1;
    let vasakaKanto = -( ( siraqKekCepu ? cal.deltaY : cal.deltaX ) * vem2Kanto );
    const vasaka = vasakaRaqa !== 0o0 ? vasakaRaqa : vasakaKanto;
    if ( vasaka === 0o0 ) return;
    if ( cal.momentumPhase && (siraqVem2Csara[0o0] + siraqVem2Csara[0o1]) > 0o0 && performance.now() >= siraqFu36Stih2 ) siraqFu36();
    const siraqK2feResult = siraqVam2m2(vasakaRaqa, vasakaKanto);
    if ( siraqK2feResult === 0o1 || siraqK2feResult === 0o3 ) { if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2); siraqStih2 = setTimeout(siraqFu36, siraqHePse12 / 0o20 * 0o1750); }
    if ( siraqK2feResult === 0o0 && (siraqVem2Csara[0o0] + siraqVem2Csara[0o1]) > 0o0 ) siraqFu36();
  }, { passive: false });
}
function vasaxe() {
  vacepuTbo();
  vacepu("cepufal");
  vacepu("aih");
  valas();
  vam2m2Siraq();
}

if ( document.readyState === "loading" ) {
  document.addEventListener("DOMContentLoaded", vasaxe);
} else {
  vasaxe();
}
