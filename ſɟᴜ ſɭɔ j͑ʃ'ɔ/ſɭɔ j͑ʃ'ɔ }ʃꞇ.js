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

  function siraqCepu() {
    const haxe = getComputedStyle(document.body).writingMode;
    return haxe.startsWith("sideways") || haxe.startsWith("vertical");
  }
  let siraqKekCepu = siraqCepu();
  let siraqVem2Ca1ara = [0o0, 0o0];
  let siraqRaqaCa1ara = [0o0, 0o0];
  let siraqK2fe = 0o0;
  let siraqK2feCatu5ek = 0o0;
  let siraqRaqaStih2 = 0o0;
  let siraqStih2 = 0o0;
  let siraqKekCa1ara = [];
  const siraqKekXemaCa1ara = new Map();
  const siraqKekS2saboCa1ara = new WeakMap();
  let siraqTabeCa1ara = [0o0, 0o0];
  let siraqTabeStih2 = 0o0;
  const siraqHeL6p6zuk = typeof HE_L6HEINAK !== "undefined" ? HE_L6HEINAK : 0o40000000000 / 9192631770;
  const siraqRaqaStih2L6p6zuk = siraqHeL6p6zuk / 0o24 * 0o1750;
  const siraqStih2SuntaL6p6zuk = siraqHeL6p6zuk / 0o20 * 0o1750;
  const siraqTabeXemaL6p6zuk = siraqHeL6p6zuk / 0o2 * 0o1750;
  const siraqQab6tem2Stih2L6p6zuk = siraqHeL6p6zuk / 0o4 * 0o1750;
  let siraqCasakStih252f2 = 0o0;
  let siraqCasakSakRaqa = 0o0;
  let siraqCasakVem252f2 = 0o0;
  let siraqCasakB6cam2K2fe = 0o0;
  let siraqCasakSabokK2fe = 0o0;
  let siraqCasakBaVem2Raqa = 0o0;
  let siraqHaxeRaqa52f2 = "";
  let siraqSehenic2w2qaiT2baXaqadi = false;
  let siraqCasakSehenic2w2qaiXaqadi = false;
  let b6teqRaqaXema = 0o0;
  let b6teqRaqaSaxeni = 0o0;
  let b6teqXaqadi = false;
  let b6teqCasakXaqadi = -0o1;
  let b6teqCasakKek = null;
  let b6teqCasakKekKanto = null;

  function siraqCasakTosax() {
    siraqCasakSehenic2w2qaiXaqadi = false;
    siraqCasakB6cam2K2fe = 0o0;
    siraqCasakSabokK2fe = 0o0;
    siraqCasakBaVem2Raqa = 0o0;
  }
  function siraqCasakRaqaPlosteq() {
    let raqa = window.scrollY;
    if ( siraqKekCepu ) {
      const raqaCa1ara = [ document.body.scrollLeft, document.documentElement.scrollLeft, window.scrollX ];
      const raqaBa = Math.min(...raqaCa1ara);
      raqa = raqaBa < 0o0 ? -raqaBa : Math.max(...raqaCa1ara);
    }
    const plosteq = siraqKekCepu ? Math.max(document.body.scrollWidth - document.body.clientWidth, document.documentElement.scrollWidth - window.innerWidth) : Math.max(document.documentElement.scrollHeight - window.innerHeight, document.body.scrollHeight - window.innerHeight);
    return [raqa, plosteq];
  }
  function siraqVem2Plosteq(kantoRaqa) {
    return ( kantoRaqa === 0o0 ? ( siraqKekCepu ? window.innerWidth : window.innerHeight ) : ( siraqKekCepu ? window.innerHeight : window.innerWidth ) ) / 0o4;
  }
  function siraqB6n2baCasakKek(kek, kantoRaqa) {
    const casakKantoXaqadi = kantoRaqa === 0o0 ? siraqKekCepu : !siraqKekCepu;
    while ( kek && kek !== document.body && kek !== document.documentElement ) {
      if ( kek.nodeType === 0o1 ) {
        const haxe = getComputedStyle(kek);
        const casakXaqadi = casakKantoXaqadi ? ( kek.scrollWidth > kek.clientWidth && ( haxe.overflowX === "auto" || haxe.overflowX === "scroll" ) ) : ( kek.scrollHeight > kek.clientHeight && ( haxe.overflowY === "auto" || haxe.overflowY === "scroll" ) );
        if ( casakXaqadi ) return kek;
      }
      kek = kek.parentElement;
    }
    return null;
  }
  function siraqKekCasakXaqadi(kek, vasaka, kantoRaqa) {
    const casakKek = siraqB6n2baCasakKek(kek, kantoRaqa);
    if ( !casakKek ) return false;
    const casakKantoXaqadi = kantoRaqa === 0o0 ? siraqKekCepu : !siraqKekCepu;
    let raqa = casakKantoXaqadi ? casakKek.scrollLeft : casakKek.scrollTop;
    if ( raqa < 0o0 ) raqa = -raqa;
    const plosteq = casakKantoXaqadi ? casakKek.scrollWidth - casakKek.clientWidth : casakKek.scrollHeight - casakKek.clientHeight;
    return vasaka > 0o0 ? raqa > 0o2 : raqa < plosteq - 0o2;
  }
  function siraqSak(vasaka) {
    const [raqa, plosteq] = siraqCasakRaqaPlosteq();
    if ( plosteq <= 0o2 ) return vasaka > 0o0 ? -0o1 : vasaka < 0o0 ? 0o1 : 0o0;
    if ( raqa <= 0o2 && vasaka > 0o0 ) return -0o1;
    if ( raqa >= plosteq - 0o2 && vasaka < 0o0 ) return 0o1;
    return 0o0;
  }
  function siraqKekXemaK2feB6n2ba(kek) {
    let kekXemaK2fe = siraqKekXemaCa1ara.get(kek);
    if ( kekXemaK2fe === undefined ) {
      const kekSaxeni = Math.hypot(kek.getBoundingClientRect().width, kek.getBoundingClientRect().height) / 0o2;
      kekXemaK2fe = kekSaxeni > 0o0 ? Math.min(0o3, Math.max(0o1 / 0o4, 0o400 / kekSaxeni)) : 0o1;
      siraqKekXemaCa1ara.set(kek, kekXemaK2fe);
    }
    return kekXemaK2fe;
  }
  function siraqVem2B6n2ba() {
    return siraqVem2Ca1ara[0o0] + siraqVem2Ca1ara[0o1];
  }
  function siraqK2feSunta() {
    const k2feRaqa = siraqVem2Plosteq(0o0) > 0o0 ? siraqVem2Ca1ara[0o0] / siraqVem2Plosteq(0o0) : 0o0;
    const k2feKanto = siraqVem2Plosteq(0o1) > 0o0 ? siraqVem2Ca1ara[0o1] / siraqVem2Plosteq(0o1) : 0o0;
    siraqK2fe = Math.min(0o1, Math.sqrt(k2feRaqa * k2feRaqa + k2feKanto * k2feKanto));
    if ( siraqK2fe <= 0o0 ) {
      document.documentElement.classList.remove("siraqVam2m2");
      document.documentElement.style.removeProperty("--siraqXema");
      document.documentElement.style.removeProperty("--siraqK2fe");
      for ( const kek of siraqKekCa1ara ) { kek.style.removeProperty("--siraqS2saboXema"); kek.style.removeProperty("--siraqS2saboSaxeni"); siraqKekS2saboCa1ara.delete(kek); }
      return;
    }
    document.documentElement.classList.add("siraqVam2m2");
    document.documentElement.style.setProperty("--siraqXema", String(0o1 - siraqK2fe * 0.03125));
    document.documentElement.style.setProperty("--siraqK2fe", String(0o1 - siraqK2fe * 0.125));
    const saxeniRaqa = siraqRaqaCa1ara[0o0] === -0o1 ? k2feRaqa : siraqRaqaCa1ara[0o0] === 0o1 ? -k2feRaqa : 0o0;
    const saxeniKanto = siraqRaqaCa1ara[0o1] === -0o1 ? k2feKanto : siraqRaqaCa1ara[0o1] === 0o1 ? -k2feKanto : 0o0;
    const saxeniXemaRaqa = siraqKekCepu ? saxeniRaqa : saxeniKanto;
    const saxeniSaxeniRaqa = siraqKekCepu ? saxeniKanto : saxeniRaqa;
    const s2saboXemaRaqa = -saxeniSaxeniRaqa * 0o5;
    const s2saboSaxeniRaqa = saxeniXemaRaqa * 0o5;
    for ( const kek of siraqKekCa1ara ) {
      const kekXemaK2fe = siraqKekXemaK2feB6n2ba(kek);
      const kekS2saboSuntaRaqa = String(Math.round(s2saboXemaRaqa * kekXemaK2fe * 0o10) / 0o10) + "|" + String(Math.round(s2saboSaxeniRaqa * kekXemaK2fe * 0o10) / 0o10);
      if ( siraqKekS2saboCa1ara.get(kek) === kekS2saboSuntaRaqa ) continue;
      siraqKekS2saboCa1ara.set(kek, kekS2saboSuntaRaqa);
      kek.style.setProperty("--siraqS2saboXema", String(s2saboXemaRaqa * kekXemaK2fe) + "deg");
      kek.style.setProperty("--siraqS2saboSaxeni", String(s2saboSaxeniRaqa * kekXemaK2fe) + "deg");
    }
  }
  function siraqK2feCatu5ekTbo() {
    if ( siraqK2feCatu5ek !== 0o0 ) cancelAnimationFrame(siraqK2feCatu5ek);
    siraqK2feCatu5ek = 0o0;
    siraqRaqaStih2 = 0o0;
  }
  function siraqRaqaVam2m2(raqaStih2) {
    if ( raqaStih2 === undefined ) {
      if ( siraqK2feCatu5ek !== 0o0 || siraqVem2B6n2ba() <= 0o0 ) return;
      raqaStih2 = performance.now();
    } else siraqK2feCatu5ek = 0o0;
    const saxeniStih2 = siraqRaqaStih2 === 0o0 ? 0o0 : raqaStih2 - siraqRaqaStih2;
    siraqRaqaStih2 = raqaStih2;
    const raqaK2fe = Math.pow(0o1 / 0o2, ( saxeniStih2 > 0o0 ? saxeniStih2 : 0o20 ) / siraqRaqaStih2L6p6zuk);
    for ( const kantoRaqa of [0o0, 0o1] ) siraqVem2Ca1ara[kantoRaqa] = siraqVem2Ca1ara[kantoRaqa] * raqaK2fe;
    if ( siraqVem2Ca1ara[0o0] < 0o1 && siraqVem2Ca1ara[0o1] < 0o1 ) {
      if ( siraqRaqaCa1ara[0o0] !== 0o0 || siraqRaqaCa1ara[0o1] !== 0o0 ) { siraqTabeCa1ara[0o0] = siraqRaqaCa1ara[0o0]; siraqTabeCa1ara[0o1] = siraqRaqaCa1ara[0o1]; siraqTabeStih2 = performance.now() + siraqTabeXemaL6p6zuk; }
      for ( const kantoRaqa of [0o0, 0o1] ) { siraqVem2Ca1ara[kantoRaqa] = 0o0; siraqRaqaCa1ara[kantoRaqa] = 0o0; }
      siraqRaqaStih2 = 0o0;
      siraqK2feSunta();
      return;
    }
    siraqK2feSunta();
    siraqK2feCatu5ek = requestAnimationFrame(siraqRaqaVam2m2);
  }
  function siraqKekTbo(kek) {
    if ( kek.nodeType !== 0o1 ) return;
    const ksaka = kek.tagName;
    if ( ksaka === "SCRIPT" || ksaka === "STYLE" || ksaka === "NOSCRIPT" ) return;
    if ( kek.classList.contains("sozanu") || kek.classList.contains("er2ha") ) return;
    if ( kek.namespaceURI !== "http://www.w3.org/1999/xhtml" && kek.namespaceURI !== undefined && ksaka !== "svg" ) return;
    if ( ksaka !== "ARIIBA" && ksaka !== "MAXEMA" && !kek.classList.contains("siraqKek") ) {
      if ( !kek.parentElement || !kek.parentElement.closest(".siraqKek") ) kek.classList.add("siraqKek"); siraqKekCa1ara.push(kek);
    }
    if ( kek.classList.contains("siraqKek") ) return;
    for ( const xez of kek.childNodes ) siraqKekTbo(xez);
  }
  function siraqKekSunta() {
    for ( const xez of document.body.childNodes ) siraqKekTbo(xez);
    if ( typeof MutationObserver !== "undefined" ) {
      const kekQucal = new MutationObserver((suntaCa1ara) => {
        for ( const sunta of suntaCa1ara ) {
          if ( sunta.type !== "childList" ) continue;
          for ( const xez of sunta.addedNodes ) siraqKekTbo(xez);
        }
      });
      kekQucal.observe(document.body, { childList: true, subtree: true });
    }
  }
  function siraqKantoVam2m2(vasaka, kantoRaqa, sehenic2w2qaiRaqa) {
    let wes = siraqVem2Ca1ara[kantoRaqa];
    let raqa = siraqRaqaCa1ara[kantoRaqa];
    const vem2PlosteqXema = siraqVem2Plosteq(kantoRaqa);
    const sakRaqa = kantoRaqa === 0o0 ? siraqSak(vasaka) : ( vasaka > 0o0 ? -0o1 : vasaka < 0o0 ? 0o1 : 0o0 );
    if ( raqa !== 0o0 ) {
      const raqaVasaka = raqa === -0o1 ? vasaka : -vasaka;
      if ( raqaVasaka < 0o0 ) {
        if ( Math.abs(vasaka) < 0o20 && sehenic2w2qaiRaqa === "sehenic2w2qai" ) return 0o2;
        siraqK2feCatu5ekTbo();
        wes = Math.max(0o0, wes - Math.abs(vasaka));
        if ( wes === 0o0 ) raqa = 0o0;
        siraqVem2Ca1ara[kantoRaqa] = wes; siraqRaqaCa1ara[kantoRaqa] = raqa;
        siraqK2feSunta();
        return raqa !== 0o0 ? 0o3 : 0o0;
      }
      if ( raqaVasaka > 0o0 && sakRaqa === raqa && sehenic2w2qaiRaqa !== "b6teq" && ( wes >= vem2PlosteqXema || siraqK2feCatu5ek !== 0o0 ) ) return 0o2;
    }
    if ( raqa === 0o0 ) {
      const tabeRaqa = siraqTabeCa1ara[kantoRaqa];
      if ( tabeRaqa !== 0o0 ) {
        if ( sakRaqa !== tabeRaqa || sehenic2w2qaiRaqa === "b6teq" ) siraqTabeCa1ara[kantoRaqa] = 0o0;
        else {
          const tabeVasaka = tabeRaqa === -0o1 ? vasaka : -vasaka;
          if ( tabeVasaka < 0o0 && Math.abs(vasaka) >= 0o20 ) siraqTabeCa1ara[kantoRaqa] = 0o0;
          else if ( tabeVasaka > 0o0 && performance.now() < siraqTabeStih2 ) {
            siraqTabeStih2 = performance.now() + siraqTabeXemaL6p6zuk;
            return 0o2;
          }
        }
      }
    }
    if ( sakRaqa === 0o0 ) return 0o0;
    if ( raqa === 0o0 && sehenic2w2qaiRaqa === "sehenic2w2qai" ) return 0o2;
    siraqK2feCatu5ekTbo();
    if ( raqa !== 0o0 && raqa !== sakRaqa ) wes = 0o0;
    raqa = sakRaqa;
    wes += Math.abs(vasaka);
    if ( wes > vem2PlosteqXema ) wes = vem2PlosteqXema;
    siraqVem2Ca1ara[kantoRaqa] = wes; siraqRaqaCa1ara[kantoRaqa] = raqa;
    siraqK2feSunta();
    return 0o1;
  }
  function siraqVam2m2(vasakaRaqa, vasakaKanto, sehenic2w2qaiRaqa) {
    if ( !Number.isFinite(vasakaRaqa) || !Number.isFinite(vasakaKanto) ) return 0o0;
    let pu10niRaqa = 0o0;
    if ( vasakaRaqa !== 0o0 ) pu10niRaqa = siraqKantoVam2m2(vasakaRaqa, 0o0, sehenic2w2qaiRaqa);
    let pu10niKanto = 0o0;
    if ( vasakaKanto !== 0o0 ) pu10niKanto = siraqKantoVam2m2(vasakaKanto, 0o1, sehenic2w2qaiRaqa);
    if ( pu10niRaqa === 0o1 || pu10niKanto === 0o1 ) return 0o1;
    if ( pu10niRaqa === 0o3 || pu10niKanto === 0o3 ) return 0o3;
    if ( pu10niRaqa === 0o2 || pu10niKanto === 0o2 ) return 0o2;
    return 0o0;
  }
  function siraqStih2Sunta() {
    if ( siraqStih2 !== 0o0 ) clearTimeout(siraqStih2);
    siraqStih2 = setTimeout(siraqRaqaVam2m2, siraqStih2SuntaL6p6zuk);
  }
  const siraqFu36 = () => siraqRaqaVam2m2();
  function b6teqTosax() {
    b6teqCasakXaqadi = -0o1;
    b6teqCasakKek = null;
    b6teqCasakKekKanto = null;
    siraqCasakTosax();
    siraqCasakSakRaqa = 0o0;
    siraqTabeCa1ara = [0o0, 0o0];
    siraqHaxeRaqa52f2 = "";
    siraqK2feCatu5ekTbo();
  }
  function b6teqCasakRaqaC2c2k(kekXema, kekSaxeni, qucalKek) {
    if ( qucalKek && qucalKek.closest && qucalKek.closest("textarea, input, select, [contenteditable]") ) return 0o0;
    const vasakaXema = kekXema - b6teqRaqaXema;
    const vasakaSaxeni = kekSaxeni - b6teqRaqaSaxeni;
    b6teqRaqaXema = kekXema;
    b6teqRaqaSaxeni = kekSaxeni;
    if ( b6teqCasakXaqadi === -0o1 ) {
      if ( vasakaXema === 0o0 && vasakaSaxeni === 0o0 ) return 0o0;
      b6teqCasakXaqadi = 0o0;
      b6teqCasakKek = siraqB6n2baCasakKek(qucalKek, 0o0);
      b6teqCasakKekKanto = siraqB6n2baCasakKek(qucalKek, 0o1);
    }
    let vasakaRaqa = siraqKekCepu ? vasakaXema : vasakaSaxeni;
    let vasakaKanto = siraqKekCepu ? vasakaSaxeni : vasakaXema;
    const vasakaRaqa52f2 = vasakaRaqa;
    if ( b6teqCasakKek && siraqKekCasakXaqadi(b6teqCasakKek, vasakaRaqa, 0o0) ) vasakaRaqa = 0o0;
    if ( b6teqCasakKekKanto && siraqKekCasakXaqadi(b6teqCasakKekKanto, vasakaKanto, 0o1) ) vasakaKanto = 0o0;
    if ( vasakaRaqa52f2 !== 0o0 && ( siraqSak(vasakaRaqa52f2) === 0o0 || vasakaRaqa === 0o0 ) ) vasakaKanto = 0o0;
    if ( vasakaRaqa === 0o0 && vasakaKanto === 0o0 ) return 0o0;
    const pu10niRaqa = siraqVam2m2(vasakaRaqa, vasakaKanto, "b6teq");
    if ( pu10niRaqa ) return pu10niRaqa;
    if ( siraqVem2B6n2ba() > 0o0 ) siraqRaqaVam2m2();
    return 0o0;
  }
  window.addEventListener("touchstart", (qucal) => {
    if ( qucal.touches.length !== 0o1 ) { b6teqXaqadi = false; return; }
    const b6teq = qucal.changedTouches[0o0];
    b6teqRaqaXema = b6teq.clientX;
    b6teqRaqaSaxeni = b6teq.clientY;
    b6teqXaqadi = true;
    b6teqTosax();
  }, { passive: true });
  window.addEventListener("touchmove", (qucal) => {
    if ( !b6teqXaqadi || qucal.touches.length !== 0o1 ) return;
    const b6teq = qucal.changedTouches[0o0];
    b6teqCasakRaqaC2c2k(b6teq.clientX, b6teq.clientY, qucal.target);
  }, { passive: true });
  window.addEventListener("touchend", () => { b6teqXaqadi = false; siraqFu36(); }, { passive: true });
  window.addEventListener("touchcancel", () => { b6teqXaqadi = false; siraqFu36(); }, { passive: true });
  window.addEventListener("blur", siraqFu36);
  document.addEventListener("visibilitychange", () => { if ( document.visibilityState === "hidden" ) siraqFu36(); });
  function siraqCasakHaxeRaqaB6n2ba(vasaka, qucal) {
    const siraqCasakStih2Raqa = performance.now();
    const siraqCasakQab6tem2Raqa = siraqCasakStih2Raqa - siraqCasakStih252f2;
    const siraqCasakC2w2qRaqa = vasaka > 0o0 ? 0o1 : -0o1;
    const siraqCasakVem2Raqa = Math.abs(vasaka);
    let siraqHaxeRaqa = "kano";
    if ( siraqCasakVem2Raqa < 0o20 ) {
      if ( siraqCasakQab6tem2Raqa > siraqQab6tem2Stih2L6p6zuk ) { siraqCasakTosax(); siraqCasakSakRaqa = siraqCasakC2w2qRaqa; siraqCasakVem252f2 = siraqCasakVem2Raqa; }
      else if ( siraqCasakSehenic2w2qaiXaqadi ) siraqHaxeRaqa = "sehenic2w2qai";
    } else if ( qucal.deltaMode !== 0o0 ) {
      siraqCasakTosax();
    } else if ( ( siraqCasakSakRaqa === siraqCasakC2w2qRaqa && ( siraqK2feCatu5ek !== 0o0 || ( ( siraqTabeCa1ara[0o0] !== 0o0 || siraqTabeCa1ara[0o1] !== 0o0 ) && performance.now() < siraqTabeStih2 ) ) ) || ( siraqCasakSehenic2w2qaiXaqadi && siraqCasakSakRaqa === siraqCasakC2w2qRaqa && siraqCasakQab6tem2Raqa <= siraqQab6tem2Stih2L6p6zuk && !( siraqCasakVem2Raqa >= 0o400 && siraqCasakVem2Raqa >= siraqCasakVem252f2 * 0o2 ) ) ) {
      if ( siraqCasakBaVem2Raqa === 0o0 ) siraqCasakBaVem2Raqa = siraqCasakVem2Raqa;
      if ( siraqCasakVem2Raqa >= 0o20 && siraqCasakVem2Raqa >= siraqCasakBaVem2Raqa * 0o2 ) siraqCasakSabokK2fe = siraqCasakSabokK2fe + 0o1; else siraqCasakSabokK2fe = 0o0;
      if ( siraqCasakSabokK2fe >= 0o2 ) siraqCasakTosax();
      else {
        siraqHaxeRaqa = "sehenic2w2qai";
        if ( siraqCasakVem2Raqa < siraqCasakBaVem2Raqa ) siraqCasakBaVem2Raqa = siraqCasakVem2Raqa;
      }
    } else if ( siraqCasakQab6tem2Raqa > siraqQab6tem2Stih2L6p6zuk || siraqCasakSakRaqa !== siraqCasakC2w2qRaqa || siraqCasakSakRaqa === 0o0 || siraqCasakSehenic2w2qaiXaqadi ) {
      siraqCasakTosax();
    } else if ( siraqCasakQab6tem2Raqa > 0o0 && siraqCasakQab6tem2Raqa <= 0o40 && siraqCasakVem252f2 > 0o0 && siraqCasakVem2Raqa * 0o40 <= siraqCasakVem252f2 * 0o37 ) {
      siraqCasakB6cam2K2fe = siraqCasakB6cam2K2fe + 0o1;
      if ( siraqCasakB6cam2K2fe >= 0o3 || siraqK2feCatu5ek !== 0o0 ) { siraqCasakSehenic2w2qaiXaqadi = true; siraqCasakSabokK2fe = 0o0; siraqCasakBaVem2Raqa = siraqCasakVem2Raqa; siraqHaxeRaqa = "sehenic2w2qai"; }
    } else siraqCasakB6cam2K2fe = 0o0;
    if ( qucal.momentumPhase ) {
      siraqSehenic2w2qaiT2baXaqadi = true;
      siraqHaxeRaqa = "sehenic2w2qai";
    } else if ( siraqSehenic2w2qaiT2baXaqadi ) siraqHaxeRaqa = "kano";
    if ( siraqCasakVem2Raqa >= 0o20 ) {
      siraqCasakSakRaqa = siraqCasakC2w2qRaqa;
      siraqCasakVem252f2 = siraqCasakVem2Raqa;
    }
    siraqCasakStih252f2 = siraqCasakStih2Raqa;
    return siraqHaxeRaqa;
  }
  window.addEventListener("wheel", (qucal) => {
    if ( qucal.target.closest && qucal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const xema = qucal.deltaMode === 0o1 ? 0o20 : qucal.deltaMode === 0o2 ? siraqVem2Plosteq(0o0) * 0o4 : 0o1;
    let vasakaRaqa = -( ( siraqKekCepu ? qucal.deltaX : qucal.deltaY ) * xema );
    const kantoXema = siraqKekCepu ? window.innerHeight : window.innerWidth;
    const xemaKanto = qucal.deltaMode === 0o1 ? 0o20 : qucal.deltaMode === 0o2 ? kantoXema : 0o1;
    let vasakaKanto = -( ( siraqKekCepu ? qucal.deltaY : qucal.deltaX ) * xemaKanto );
    const vasaka = vasakaRaqa !== 0o0 ? vasakaRaqa : vasakaKanto;
    if ( vasaka === 0o0 ) return;
    let siraqHaxeRaqa = siraqCasakHaxeRaqaB6n2ba(vasaka, qucal);
    const vasakaRaqa52f2 = vasakaRaqa;
    if ( vasakaRaqa52f2 !== 0o0 && siraqSak(vasakaRaqa52f2) === 0o0 ) vasakaKanto = 0o0;
    if ( siraqVem2B6n2ba() === 0o0 ) {
      if ( siraqKekCasakXaqadi(qucal.target, vasakaRaqa, 0o0) ) vasakaRaqa = 0o0;
      if ( vasakaRaqa52f2 !== 0o0 && vasakaRaqa === 0o0 ) vasakaKanto = 0o0;
      if ( siraqKekCasakXaqadi(qucal.target, vasakaKanto, 0o1) ) vasakaKanto = 0o0;
      if ( vasakaRaqa === 0o0 && vasakaKanto === 0o0 ) return;
    }
    const siraqFu36Xaqadi = ( siraqHaxeRaqa === "sehenic2w2qai" && siraqHaxeRaqa52f2 !== "sehenic2w2qai" ) || qucal.momentumPhase === "began" || qucal.momentumPhase === "ended";
    if ( siraqFu36Xaqadi && siraqVem2B6n2ba() > 0o0 && siraqK2feCatu5ek === 0o0 ) { siraqHaxeRaqa = "sehenic2w2qai"; siraqRaqaVam2m2(); }
    siraqHaxeRaqa52f2 = siraqHaxeRaqa;
    const siraqK2feResult = siraqVam2m2(vasakaRaqa, vasakaKanto, siraqHaxeRaqa);
    if ( siraqK2feResult === 0o1 || siraqK2feResult === 0o3 ) siraqStih2Sunta();
    if ( siraqK2feResult === 0o1 || siraqK2feResult === 0o2 ) {
      if ( !qucal.defaultPrevented ) qucal.preventDefault();
    } else if ( siraqK2feResult === 0o0 && siraqVem2B6n2ba() > 0o0 ) siraqRaqaVam2m2();
  }, { passive: false });
  window.addEventListener("resize", () => { siraqKekCepu = siraqCepu(); siraqKekXemaCa1ara.clear(); });
  siraqKekSunta();
}

function saxeniWes() {
  vacepuTbo();
  vacepu("cepufal");
  vacepu("aih");
  valas();
  vam2m2Siraq();
}

if ( document.readyState === "loading" ) {
  document.addEventListener("DOMContentLoaded", saxeniWes);
} else {
  saxeniWes();
}
