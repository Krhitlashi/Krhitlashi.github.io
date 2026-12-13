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

  function siraqCepufal() {
    const haxe = getComputedStyle(document.body).writingMode;
    return haxe.startsWith("sideways") || haxe.startsWith("vertical");
  }
  let siraqKekCepufal = siraqCepufal();
  let siraqVem2Ca1ara = [0o0, 0o0];
  let siraqRaqaCa1ara = [0o0, 0o0];
  let siraqK2fe = 0o0;
  let siraqK2feKaf = 0o0;
  let siraqStifeh2 = 0o0;
  let b6teqRaqaXema = 0o0;
  let b6teqRaqaSaxeni = 0o0;
  let b6teqXaqadi = false;
  let b6teqCasakXaqadi = -0o1;
  let b6teqCasakKek = null;
  let b6teqCasakKekHan = null;
  let siraqKekCa1ara = [];
  const siraqKekXemaCa1ara = new Map();
  let siraqLatchCa1ara = [0o0, 0o0];
  let siraqLatchStifeh2 = 0o0;
  const siraqHeL6p6zuk = typeof HE_L6HEINAK !== "undefined" ? HE_L6HEINAK : 0o40000000000 / 9192631770;
  const siraqRaqaStifeh2L6p6zuk = siraqHeL6p6zuk / 0o24 * 0o1750;
  const siraqStifeh2SuntaL6p6zuk = siraqHeL6p6zuk / 0o20 * 0o1750;
  const siraqLatchXemaL6p6zuk = siraqHeL6p6zuk / 0o2 * 0o1750;
  const siraqQab6tem2Stifeh2L6p6zuk = siraqHeL6p6zuk / 0o4 * 0o1750;
  let siraqLastCasakStifeh2 = 0o0;
  let siraqCasakSakRaqa = 0o0;
  let siraqCasakWesRaqa = 0o0;
  let siraqCasakDecayK2fe = 0o0;
  let siraqCasakAccelK2fe = 0o0;
  let siraqCasakBaVem2Raqa = 0o0;
  let siraqHaxeRaqa52f2 = "";
  let siraqMomentumObservedXaqadi = false;
  let siraqCasakSehenic2w2qaiXaqadi = false;

  function siraqCasakTosax() {
    siraqCasakSehenic2w2qaiXaqadi = false;
    siraqCasakDecayK2fe = 0o0;
    siraqCasakAccelK2fe = 0o0;
    siraqCasakBaVem2Raqa = 0o0;
  }
  function siraqCasakRuvaPlosteq() {
    let raqa = window.scrollY;
    if ( siraqKekCepufal ) {
      const raqaCa1ara = [ document.body.scrollLeft, document.documentElement.scrollLeft, window.scrollX ];
      const raqaMin = Math.min(...raqaCa1ara);
      raqa = raqaMin < 0o0 ? -raqaMin : Math.max(...raqaCa1ara);
    }
    const plosteq = siraqKekCepufal ? Math.max(document.body.scrollWidth - document.body.clientWidth, document.documentElement.scrollWidth - window.innerWidth) : Math.max(document.documentElement.scrollHeight - window.innerHeight, document.body.scrollHeight - window.innerHeight);
    return [raqa, plosteq];
  }
  function siraqKantoViewportXema(kantoRuva) {
    return kantoRuva === 0o0 ? ( siraqKekCepufal ? window.innerWidth : window.innerHeight ) : ( siraqKekCepufal ? window.innerHeight : window.innerWidth );
  }
  function siraqWesPlosteq(kantoRuva) {
    return siraqKantoViewportXema(kantoRuva) / 0o4;
  }
  function siraqKekRaqaCasakXaqadi(kek, vasaka, kantoRuva) {
    const kantoWesXaqadi = kantoRuva === 0o0 ? siraqKekCepufal : !siraqKekCepufal;
    const raqaRaw = kantoWesXaqadi ? kek.scrollLeft : kek.scrollTop;
    const raqa = raqaRaw < 0o0 ? -raqaRaw : raqaRaw;
    const plosteq = kantoWesXaqadi ? kek.scrollWidth - kek.clientWidth : kek.scrollHeight - kek.clientHeight;
    return vasaka > 0o0 ? raqa > 0o2 : raqa < plosteq - 0o2;
  }
  function siraqB6n2baCasakKek(kek, kantoRuva) {
    const kantoWesXaqadi = kantoRuva === 0o0 ? siraqKekCepufal : !siraqKekCepufal;
    while ( kek && kek !== document.body && kek !== document.documentElement ) {
      if ( kek.nodeType === 0o1 ) {
        const haxe = getComputedStyle(kek);
        const casakXaqadi = kantoWesXaqadi ? ( kek.scrollWidth > kek.clientWidth && ( haxe.overflowX === "auto" || haxe.overflowX === "scroll" ) ) : ( kek.scrollHeight > kek.clientHeight && ( haxe.overflowY === "auto" || haxe.overflowY === "scroll" ) );
        if ( casakXaqadi ) return kek;
      }
      kek = kek.parentElement;
    }
    return null;
  }
  function siraqKekCasakXaqadi(kek, vasaka, kantoRuva) {
    const casakKek = siraqB6n2baCasakKek(kek, kantoRuva);
    return casakKek ? siraqKekRaqaCasakXaqadi(casakKek, vasaka, kantoRuva) : false;
  }
  function siraqSak(vasaka) {
    const [raqa, plosteq] = siraqCasakRuvaPlosteq();
    if ( plosteq <= 0o2 ) return vasaka > 0o0 ? -0o1 : vasaka < 0o0 ? 0o1 : 0o0;
    if ( raqa <= 0o2 && vasaka > 0o0 ) return -0o1;
    if ( raqa >= plosteq - 0o2 && vasaka < 0o0 ) return 0o1;
    return 0o0;
  }
  function siraqKekXemaK2feB6n2ba(kek) {
      const kekXemaK2fe = siraqKekXemaK2feB6n2ba(kek);
  }
  function siraqVem2B6n2ba() {
    return siraqVem2Ca1ara[0o0] + siraqVem2Ca1ara[0o1];
  }
  function siraqK2feSunta() {
    const k2feRaqa = siraqWesPlosteq(0o0) > 0o0 ? siraqVem2Ca1ara[0o0] / siraqWesPlosteq(0o0) : 0o0;
    const k2feHan = siraqWesPlosteq(0o1) > 0o0 ? siraqVem2Ca1ara[0o1] / siraqWesPlosteq(0o1) : 0o0;
    siraqK2fe = Math.min(0o1, Math.sqrt(k2feRaqa * k2feRaqa + k2feHan * k2feHan));
    if ( siraqK2fe <= 0o0 ) {
      document.documentElement.classList.remove("siraqVam2m2");
      document.documentElement.style.removeProperty("--siraqXema");
      document.documentElement.style.removeProperty("--siraqK2fe");
      for ( const kek of siraqKekCa1ara ) { kek.style.removeProperty("--siraqS2saboXema"); kek.style.removeProperty("--siraqS2saboSaxeni"); }
      return;
    }
    document.documentElement.classList.add("siraqVam2m2");
    document.documentElement.style.setProperty("--siraqXema", String(0o1 - siraqK2fe * 0.03125));
    document.documentElement.style.setProperty("--siraqK2fe", String(0o1 - siraqK2fe * 0.125));
    const saxeniRaqa = siraqRaqaCa1ara[0o0] === -0o1 ? k2feRaqa : siraqRaqaCa1ara[0o0] === 0o1 ? -k2feRaqa : 0o0;
    const saxeniKanto = siraqRaqaCa1ara[0o1] === -0o1 ? k2feHan : siraqRaqaCa1ara[0o1] === 0o1 ? -k2feHan : 0o0;
    const saxeniXemaRaqa = siraqKekCepufal ? saxeniRaqa : saxeniKanto;
    const saxeniSaxeniRaqa = siraqKekCepufal ? saxeniKanto : saxeniRaqa;
    const s2saboXemaRaqa = -saxeniSaxeniRaqa * 0o5;
    const s2saboSaxeniRaqa = saxeniXemaRaqa * 0o5;
    for ( const kek of siraqKekCa1ara ) {
      let kekXemaK2fe = siraqKekXemaCa1ara.get(kek);
      if ( kekXemaK2fe === undefined ) {
        const kekRect = kek.getBoundingClientRect();
        const kekSaxeni = Math.hypot(kekRect.width, kekRect.height) / 0o2;
        kekXemaK2fe = kekSaxeni > 0o0 ? Math.min(0o3, Math.max(0o1 / 0o4, 0o400 / kekSaxeni)) : 0o1;
        siraqKekXemaCa1ara.set(kek, kekXemaK2fe);
      }
      kek.style.setProperty("--siraqS2saboXema", String(s2saboXemaRaqa * kekXemaK2fe) + "deg");
      kek.style.setProperty("--siraqS2saboSaxeni", String(s2saboSaxeniRaqa * kekXemaK2fe) + "deg");
    }
  }
  function siraqK2feKafTbo() {
    if ( siraqK2feKaf !== 0o0 ) cancelAnimationFrame(siraqK2feKaf);
    siraqK2feKaf = 0o0;
  }
  function siraqRaqaVam2m2() {
    if ( siraqK2feKaf !== 0o0 || siraqVem2B6n2ba() <= 0o0 ) return;
    let siraqRaqaStifeh2 = 0o0;
    const siraqWesStep = () => {
      siraqK2feKaf = 0o0;
      const raqaStifeh2 = performance.now();
      const saxeniStifeh2 = siraqRaqaStifeh2 === 0o0 ? 0o0 : raqaStifeh2 - siraqRaqaStifeh2;
      siraqRaqaStifeh2 = raqaStifeh2;
      const siraqWesK2fe = Math.pow(0o1 / 0o2, ( saxeniStifeh2 > 0o0 ? saxeniStifeh2 : 0o20 ) / siraqRaqaStifeh2L6p6zuk);
      for ( const kantoRuva of [0o0, 0o1] ) siraqVem2Ca1ara[kantoRuva] = siraqVem2Ca1ara[kantoRuva] * siraqWesK2fe;
      if ( siraqVem2Ca1ara[0o0] < 0o1 && siraqVem2Ca1ara[0o1] < 0o1 ) {
        if ( siraqRaqaCa1ara[0o0] !== 0o0 || siraqRaqaCa1ara[0o1] !== 0o0 ) { siraqLatchCa1ara[0o0] = siraqRaqaCa1ara[0o0]; siraqLatchCa1ara[0o1] = siraqRaqaCa1ara[0o1]; siraqLatchStifeh2 = performance.now() + siraqLatchXemaL6p6zuk; }
        for ( const kantoRuva of [0o0, 0o1] ) { siraqVem2Ca1ara[kantoRuva] = 0o0; siraqRaqaCa1ara[kantoRuva] = 0o0; }
        siraqK2feSunta();
        return;
      }
      siraqK2feSunta();
      siraqK2feKaf = requestAnimationFrame(siraqWesStep);
    };
    siraqWesStep();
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
      const kekSuqucal = new MutationObserver((suntaCa1ara) => {
        for ( const sunta of suntaCa1ara ) {
          if ( sunta.type !== "childList" ) continue;
          for ( const xez of sunta.addedNodes ) siraqKekTbo(xez);
        }
      });
      kekSuqucal.observe(document.body, { childList: true, subtree: true });
    }
  }
  function siraqKantoVam2m2(vasaka, kantoRuva, sehenic2w2qaiRaqa) {
    let wes = siraqVem2Ca1ara[kantoRuva];
    let raqa = siraqRaqaCa1ara[kantoRuva];
    const wesPlosteqXema = siraqWesPlosteq(kantoRuva);
    const sakRaqa = kantoRuva === 0o0 ? siraqSak(vasaka) : ( vasaka > 0o0 ? -0o1 : vasaka < 0o0 ? 0o1 : 0o0 );
    const siraqKanoXaqadi = sehenic2w2qaiRaqa === "b6teq";
    if ( raqa !== 0o0 ) {
      const raqaVasaka = raqa === -0o1 ? vasaka : -vasaka;
      if ( raqaVasaka < 0o0 ) {
        if ( Math.abs(vasaka) < 0o20 && sehenic2w2qaiRaqa === "sehenic2w2qai" ) return 0o2;
        siraqK2feKafTbo();
        wes = Math.max(0o0, wes - Math.abs(vasaka));
        if ( wes === 0o0 ) raqa = 0o0;
        siraqVem2Ca1ara[kantoRuva] = wes; siraqRaqaCa1ara[kantoRuva] = raqa;
        siraqK2feSunta();
        return raqa !== 0o0 ? 0o3 : 0o0;
      }
      if ( raqaVasaka > 0o0 && sakRaqa === raqa && !siraqKanoXaqadi && ( wes >= wesPlosteqXema || siraqK2feKaf !== 0o0 ) ) return 0o2;
    }
    if ( raqa === 0o0 ) {
      const latchRaqa = siraqLatchCa1ara[kantoRuva];
      if ( latchRaqa !== 0o0 ) {
        if ( sakRaqa !== latchRaqa || sehenic2w2qaiRaqa === "b6teq" || siraqKanoXaqadi ) siraqLatchCa1ara[kantoRuva] = 0o0;
        else {
          const latchVasaka = latchRaqa === -0o1 ? vasaka : -vasaka;
          if ( latchVasaka < 0o0 && Math.abs(vasaka) >= 0o20 ) siraqLatchCa1ara[kantoRuva] = 0o0;
          else if ( latchVasaka > 0o0 && performance.now() < siraqLatchStifeh2 ) {
            siraqLatchStifeh2 = performance.now() + siraqLatchXemaL6p6zuk;
            return 0o2;
          }
        }
      }
    }
    if ( sakRaqa === 0o0 ) return 0o0;
    if ( raqa === 0o0 && sehenic2w2qaiRaqa === "sehenic2w2qai" ) return 0o2;
    siraqK2feKafTbo();
    if ( raqa !== 0o0 && raqa !== sakRaqa ) wes = 0o0;
    raqa = sakRaqa;
    wes += Math.abs(vasaka);
    if ( wes > wesPlosteqXema ) wes = wesPlosteqXema;
    siraqVem2Ca1ara[kantoRuva] = wes; siraqRaqaCa1ara[kantoRuva] = raqa;
    siraqK2feSunta();
    return 0o1;
  }
  function siraqVam2m2(vasakaRaqa, vasakaKanto, sehenic2w2qaiRaqa) {
    if ( !Number.isFinite(vasakaRaqa) || !Number.isFinite(vasakaKanto) ) return 0o0;
    let pu10niRaqa = 0o0;
    if ( vasakaRaqa !== 0o0 ) pu10niRaqa = siraqKantoVam2m2(vasakaRaqa, 0o0, sehenic2w2qaiRaqa);
    let pu10niHan = 0o0;
    if ( vasakaKanto !== 0o0 ) pu10niHan = siraqKantoVam2m2(vasakaKanto, 0o1, sehenic2w2qaiRaqa);
    if ( pu10niRaqa === 0o1 || pu10niHan === 0o1 ) return 0o1;
    if ( pu10niRaqa === 0o3 || pu10niHan === 0o3 ) return 0o3;
    if ( pu10niRaqa === 0o2 || pu10niHan === 0o2 ) return 0o2;
    return 0o0;
  }
  function siraqStifeh2Sunta() {
    if ( siraqStifeh2 !== 0o0 ) clearTimeout(siraqStifeh2);
    siraqStifeh2 = setTimeout(siraqRaqaVam2m2, siraqStifeh2SuntaL6p6zuk);
  }
  function b6teqTosax() {
    b6teqCasakXaqadi = -0o1;
    b6teqCasakKek = null;
    b6teqCasakKekHan = null;
    siraqCasakTosax();
    siraqCasakSakRaqa = 0o0;
    siraqLatchCa1ara[0o0] = 0o0;
    siraqLatchCa1ara[0o1] = 0o0;
    siraqHaxeRaqa52f2 = "";
    siraqK2feKafTbo();
  }
  function b6teqCasakRaqaC2c2k(raqaXema, raqaSaxeni, kekTarget) {
    if ( b6teqCasakXaqadi === -0o1 ) {
      if ( raqaXema === 0o0 && raqaSaxeni === 0o0 ) return 0o0;
      b6teqCasakXaqadi = 0o0;
      b6teqCasakKek = siraqB6n2baCasakKek(kekTarget, 0o0);
      b6teqCasakKekHan = siraqB6n2baCasakKek(kekTarget, 0o1);
    }
    let vasakaRaqa = siraqKekCepufal ? raqaXema : raqaSaxeni;
    let vasakaKanto = siraqKekCepufal ? raqaSaxeni : raqaXema;
    if ( b6teqCasakKek && siraqKekRaqaCasakXaqadi(b6teqCasakKek, vasakaRaqa, 0o0) ) vasakaRaqa = 0o0;
    if ( b6teqCasakKekHan && siraqKekRaqaCasakXaqadi(b6teqCasakKekHan, vasakaKanto, 0o1) ) vasakaKanto = 0o0;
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
    if ( qucal.target.closest && qucal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const b6teq = qucal.changedTouches[0o0];
    const raqaXema = b6teq.clientX - b6teqRaqaXema;
    const raqaSaxeni = b6teq.clientY - b6teqRaqaSaxeni;
    b6teqRaqaXema = b6teq.clientX;
    b6teqRaqaSaxeni = b6teq.clientY;
    if ( b6teqCasakRaqaC2c2k(raqaXema, raqaSaxeni, qucal.target) === 0o1 ) qucal.preventDefault();
  }, { passive: false });
  const b6teqPlosteq = () => { b6teqXaqadi = false; siraqRaqaVam2m2(); };
  window.addEventListener("touchend", b6teqPlosteq, { passive: true });
  window.addEventListener("touchcancel", b6teqPlosteq, { passive: true });
  window.addEventListener("pointerdown", (qucal) => {
    if ( qucal.pointerType === "touch" || !qucal.isPrimary || qucal.button !== 0o0 ) return;
    b6teqRaqaXema = qucal.clientX;
    b6teqRaqaSaxeni = qucal.clientY;
    b6teqXaqadi = true;
    b6teqTosax();
  });
  window.addEventListener("pointermove", (qucal) => {
    if ( qucal.pointerType === "touch" || !b6teqXaqadi ) return;
    if ( qucal.target.closest && qucal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const raqaXema = qucal.clientX - b6teqRaqaXema;
    const raqaSaxeni = qucal.clientY - b6teqRaqaSaxeni;
    b6teqRaqaXema = qucal.clientX;
    b6teqRaqaSaxeni = qucal.clientY;
    if ( b6teqCasakRaqaC2c2k(raqaXema, raqaSaxeni, qucal.target) ) qucal.preventDefault();
  }, { passive: false });
  window.addEventListener("pointerup", b6teqPlosteq);
  window.addEventListener("pointercancel", b6teqPlosteq);
  window.addEventListener("blur", b6teqPlosteq);
  document.addEventListener("visibilitychange", () => { if ( document.visibilityState === "hidden" ) b6teqPlosteq(); });
  function siraqCasakHaxeRaqaB6n2ba(vasaka, qucal) {
    const siraqCasakStifeh2Raqa = performance.now();
    const siraqCasakGapRaqa = siraqCasakStifeh2Raqa - siraqLastCasakStifeh2;
    const siraqCasakC2w2qRaqa = vasaka > 0o0 ? 0o1 : -0o1;
    const siraqCasakVem2Raqa = Math.abs(vasaka);
    let siraqHaxeRaqa = "intent";
    if ( siraqCasakVem2Raqa < 0o20 ) {
      if ( siraqCasakGapRaqa > siraqQab6tem2Stifeh2L6p6zuk ) { siraqCasakTosax(); siraqCasakSakRaqa = siraqCasakC2w2qRaqa; siraqCasakWesRaqa = siraqCasakVem2Raqa; }
      else if ( siraqCasakSehenic2w2qaiXaqadi ) siraqHaxeRaqa = "sehenic2w2qai";
    } else if ( qucal.deltaMode !== 0o0 ) {
      siraqCasakTosax();
    } else if ( siraqCasakSakRaqa === siraqCasakC2w2qRaqa && ( siraqK2feKaf !== 0o0 || ( ( siraqLatchCa1ara[0o0] !== 0o0 || siraqLatchCa1ara[0o1] !== 0o0 ) && performance.now() < siraqLatchStifeh2 ) ) ) {
      if ( siraqCasakBaVem2Raqa === 0o0 ) siraqCasakBaVem2Raqa = siraqCasakVem2Raqa;
      if ( siraqCasakVem2Raqa >= 0o20 && siraqCasakVem2Raqa >= siraqCasakBaVem2Raqa * 0o2 ) siraqCasakAccelK2fe = siraqCasakAccelK2fe + 0o1; else siraqCasakAccelK2fe = 0o0;
      if ( siraqCasakAccelK2fe >= 0o2 ) siraqCasakTosax();
      else {
        siraqHaxeRaqa = "sehenic2w2qai";
        if ( siraqCasakVem2Raqa < siraqCasakBaVem2Raqa ) siraqCasakBaVem2Raqa = siraqCasakVem2Raqa;
      }
    } else if ( siraqCasakGapRaqa > siraqQab6tem2Stifeh2L6p6zuk || siraqCasakSakRaqa !== siraqCasakC2w2qRaqa || siraqCasakSakRaqa === 0o0 ) {
      siraqCasakTosax();
    } else if ( siraqCasakSehenic2w2qaiXaqadi ) {
      if ( siraqCasakVem2Raqa >= 0o400 && siraqCasakVem2Raqa >= siraqCasakWesRaqa * 0o2 ) {
        siraqCasakTosax();
      } else {
        if ( siraqCasakBaVem2Raqa === 0o0 ) siraqCasakBaVem2Raqa = siraqCasakVem2Raqa;
        if ( siraqCasakVem2Raqa >= 0o20 && siraqCasakVem2Raqa >= siraqCasakBaVem2Raqa * 0o2 ) siraqCasakAccelK2fe = siraqCasakAccelK2fe + 0o1; else siraqCasakAccelK2fe = 0o0;
        if ( siraqCasakAccelK2fe >= 0o2 ) {
          siraqCasakTosax();
        } else {
          siraqHaxeRaqa = "sehenic2w2qai";
          if ( siraqCasakVem2Raqa < siraqCasakBaVem2Raqa ) siraqCasakBaVem2Raqa = siraqCasakVem2Raqa;
        }
      }
    } else if ( siraqCasakGapRaqa > 0o0 && siraqCasakGapRaqa <= 0o40 && siraqCasakWesRaqa > 0o0 && siraqCasakVem2Raqa * 0o40 <= siraqCasakWesRaqa * 0o37 ) {
      siraqCasakDecayK2fe = siraqCasakDecayK2fe + 0o1;
      if ( siraqCasakDecayK2fe >= 0o3 || siraqK2feKaf !== 0o0 ) { siraqCasakSehenic2w2qaiXaqadi = true; siraqCasakAccelK2fe = 0o0; siraqCasakBaVem2Raqa = siraqCasakVem2Raqa; siraqHaxeRaqa = "sehenic2w2qai"; }
    } else siraqCasakDecayK2fe = 0o0;
    if ( qucal.momentumPhase ) {
      siraqMomentumObservedXaqadi = true;
      siraqHaxeRaqa = "sehenic2w2qai";
    } else if ( siraqMomentumObservedXaqadi ) siraqHaxeRaqa = "intent";
    if ( siraqCasakVem2Raqa >= 0o20 ) {
      siraqCasakSakRaqa = siraqCasakC2w2qRaqa;
      siraqCasakWesRaqa = siraqCasakVem2Raqa;
    }
    siraqLastCasakStifeh2 = siraqCasakStifeh2Raqa;
    return siraqHaxeRaqa;
  }
  window.addEventListener("wheel", (qucal) => {
    if ( qucal.target.closest && qucal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const xema = qucal.deltaMode === 0o1 ? 0o20 : qucal.deltaMode === 0o2 ? siraqKantoViewportXema(0o0) : 0o1;
    const vasakaRaqa = -( ( siraqKekCepufal ? qucal.deltaX : qucal.deltaY ) * xema );
    const kantoXema = siraqKekCepufal ? window.innerHeight : window.innerWidth;
    const xemaKanto = qucal.deltaMode === 0o1 ? 0o20 : qucal.deltaMode === 0o2 ? kantoXema : 0o1;
    const vasakaKanto = -( ( siraqKekCepufal ? qucal.deltaY : qucal.deltaX ) * xemaKanto );
    let trendVasakaRaqa = vasakaRaqa;
    if ( trendVasakaRaqa === 0o0 ) trendVasakaRaqa = vasakaKanto;
    if ( trendVasakaRaqa === 0o0 ) return;
    let vasaka = trendVasakaRaqa;
    let siraqHaxeRaqa = siraqCasakHaxeRaqaB6n2ba(vasaka, qucal);
    if ( siraqVem2B6n2ba() === 0o0 ) {
      if ( siraqKekCasakXaqadi(qucal.target, vasakaRaqa, 0o0) ) vasakaRaqa = 0o0;
      if ( siraqKekCasakXaqadi(qucal.target, vasakaKanto, 0o1) ) vasakaKanto = 0o0;
      if ( vasakaRaqa === 0o0 && vasakaKanto === 0o0 ) return;
    }
    const siraqFu36Xaqadi = ( siraqHaxeRaqa === "sehenic2w2qai" && siraqHaxeRaqa52f2 !== "sehenic2w2qai" ) || qucal.momentumPhase === "began" || qucal.momentumPhase === "ended";
    if ( siraqFu36Xaqadi && siraqVem2B6n2ba() > 0o0 && siraqK2feKaf === 0o0 ) { siraqHaxeRaqa = "sehenic2w2qai"; siraqRaqaVam2m2(); }
    siraqHaxeRaqa52f2 = siraqHaxeRaqa;
    const siraqK2feResult = siraqVam2m2(vasakaRaqa, vasakaKanto, siraqHaxeRaqa);
    if ( siraqK2feResult === 0o1 || siraqK2feResult === 0o3 ) {
      if ( !qucal.defaultPrevented ) qucal.preventDefault();
      siraqStifeh2Sunta();
    } else if ( siraqK2feResult === 0o2 ) {
      if ( !qucal.defaultPrevented ) qucal.preventDefault();
    } else if ( siraqVem2B6n2ba() > 0o0 ) siraqRaqaVam2m2();
  }, { passive: false });
  window.addEventListener("resize", () => { siraqKekCepufal = siraqCepufal(); siraqKekXemaCa1ara.clear(); });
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
