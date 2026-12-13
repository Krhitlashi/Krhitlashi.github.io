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
  const siraqGapStifeh2L6p6zuk = siraqHeL6p6zuk / 0o4 * 0o1750;
  let siraqLastWheelStifeh2 = 0o0;
  let siraqWheelSakRaqa = 0o0;
  let siraqWheelWesRaqa = 0o0;
  let siraqWheelDecayK2fe = 0o0;
  let siraqWheelAccelK2fe = 0o0;
  let siraqWheelMinAbsRaqa = 0o0;
  let siraqKindRaqaPost = "";
  let siraqMomentumObservedXaqadi = false;
  let siraqWheelSehenic2w2qaiXaqadi = false;

  function siraqWheelTosax() {
    siraqWheelSehenic2w2qaiXaqadi = false;
    siraqWheelDecayK2fe = 0o0;
    siraqWheelAccelK2fe = 0o0;
    siraqWheelMinAbsRaqa = 0o0;
  }
  function siraqCasakRaqa() {
    if ( !siraqKekCepufal ) return window.scrollY;
    const raqaCa1ara = [ document.body.scrollLeft, document.documentElement.scrollLeft, window.scrollX ];
    const raqaMin = Math.min(...raqaCa1ara);
    return raqaMin < 0o0 ? -raqaMin : Math.max(...raqaCa1ara);
  }
  function siraqCasakPlosteq() {
    return siraqKekCepufal ? Math.max(document.body.scrollWidth - document.body.clientWidth, document.documentElement.scrollWidth - window.innerWidth) : Math.max(document.documentElement.scrollHeight - window.innerHeight, document.body.scrollHeight - window.innerHeight);
  }
  function siraqKantoViewportXema(kantoRuva) {
    return kantoRuva === 0o0 ? ( siraqKekCepufal ? window.innerWidth : window.innerHeight ) : ( siraqKekCepufal ? window.innerHeight : window.innerWidth );
  }
  function siraqWesPlosteq(kantoRuva) {
    return siraqKantoViewportXema(kantoRuva) / 0o4;
  }
  function siraqKekRaqaCasakXaqadi(kek, kanoq, kantoRuva) {
    const kantoWesXaqadi = kantoRuva === 0o0 ? siraqKekCepufal : !siraqKekCepufal;
    const raqaRaw = kantoWesXaqadi ? kek.scrollLeft : kek.scrollTop;
    const raqa = raqaRaw < 0o0 ? -raqaRaw : raqaRaw;
    const plosteq = kantoWesXaqadi ? kek.scrollWidth - kek.clientWidth : kek.scrollHeight - kek.clientHeight;
    return kanoq > 0o0 ? raqa > 0o2 : raqa < plosteq - 0o2;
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
  function siraqKekCasakXaqadi(kek, kanoq, kantoRuva) {
    const casakKek = siraqB6n2baCasakKek(kek, kantoRuva);
    return casakKek ? siraqKekRaqaCasakXaqadi(casakKek, kanoq, kantoRuva) : false;
  }
  function siraqSak(kanoq) {
    const plosteq = siraqCasakPlosteq();
    const raqa = siraqCasakRaqa();
    if ( plosteq <= 0o2 ) return kanoq > 0o0 ? -0o1 : kanoq < 0o0 ? 0o1 : 0o0;
    if ( raqa <= 0o2 && kanoq > 0o0 ) return -0o1;
    if ( raqa >= plosteq - 0o2 && kanoq < 0o0 ) return 0o1;
    return 0o0;
  }
  function siraqKekXemaK2feB6n2ba(kek) {
      const kekXemaK2fe = siraqKekXemaK2feB6n2ba(kek);
  }
  function siraqVem2TotalRaqa() {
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
    const saxeniHan = siraqRaqaCa1ara[0o1] === -0o1 ? k2feHan : siraqRaqaCa1ara[0o1] === 0o1 ? -k2feHan : 0o0;
    const dxRaqa = siraqKekCepufal ? saxeniRaqa : saxeniHan;
    const dyRaqa = siraqKekCepufal ? saxeniHan : saxeniRaqa;
    const s2saboXemaRaqa = -dyRaqa * 0o5;
    const s2saboSaxeniRaqa = dxRaqa * 0o5;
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
    if ( siraqK2feKaf !== 0o0 || siraqVem2TotalRaqa() <= 0o0 ) return;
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
  function siraqKantoVam2m2(kanoq, kantoRuva, momentumRaqa) {
    let wes = siraqVem2Ca1ara[kantoRuva];
    let raqa = siraqRaqaCa1ara[kantoRuva];
    const wesPlosteqXema = siraqWesPlosteq(kantoRuva);
    const sakRaqa = kantoRuva === 0o0 ? siraqSak(kanoq) : ( kanoq > 0o0 ? -0o1 : kanoq < 0o0 ? 0o1 : 0o0 );
    const siraqIntentXaqadi = momentumRaqa === "touch" || momentumRaqa === "intent";
    if ( raqa !== 0o0 ) {
      const raqaKanoq = raqa === -0o1 ? kanoq : -kanoq;
      if ( raqaKanoq < 0o0 ) {
        if ( Math.abs(kanoq) < 0o20 && momentumRaqa === "momentum" ) return 0o2;
        siraqK2feKafTbo();
        wes = Math.max(0o0, wes - Math.abs(kanoq));
        if ( wes === 0o0 ) raqa = 0o0;
        siraqVem2Ca1ara[kantoRuva] = wes; siraqRaqaCa1ara[kantoRuva] = raqa;
        siraqK2feSunta();
        return raqa !== 0o0 ? 0o1 : 0o0;
      }
      if ( raqaKanoq > 0o0 && sakRaqa === raqa && !siraqIntentXaqadi && ( wes >= wesPlosteqXema || siraqK2feKaf !== 0o0 ) ) return 0o2;
    }
    if ( raqa === 0o0 ) {
      const latchRaqa = siraqLatchCa1ara[kantoRuva];
      if ( latchRaqa !== 0o0 ) {
        if ( sakRaqa !== latchRaqa || momentumRaqa === "touch" || siraqIntentXaqadi ) siraqLatchCa1ara[kantoRuva] = 0o0;
        else {
          const latchKanoq = latchRaqa === -0o1 ? kanoq : -kanoq;
          if ( latchKanoq < 0o0 && Math.abs(kanoq) >= 0o20 ) siraqLatchCa1ara[kantoRuva] = 0o0;
          else if ( latchKanoq > 0o0 && performance.now() < siraqLatchStifeh2 ) {
            siraqLatchStifeh2 = performance.now() + siraqLatchXemaL6p6zuk;
            return 0o2;
          }
        }
      }
    }
    if ( sakRaqa === 0o0 ) return 0o0;
    if ( raqa === 0o0 && momentumRaqa === "momentum" ) return 0o2;
    siraqK2feKafTbo();
    if ( raqa !== 0o0 && raqa !== sakRaqa ) wes = 0o0;
    raqa = sakRaqa;
    wes += Math.abs(kanoq);
    if ( wes > wesPlosteqXema ) wes = wesPlosteqXema;
    siraqVem2Ca1ara[kantoRuva] = wes; siraqRaqaCa1ara[kantoRuva] = raqa;
    siraqK2feSunta();
    return 0o1;
  }
  function siraqVam2m2(kanoqRaqa, kanoqHan, momentumRaqa) {
    if ( !Number.isFinite(kanoqRaqa) || !Number.isFinite(kanoqHan) ) return 0o0;
    let resultRaqa = 0o0;
    if ( kanoqRaqa !== 0o0 ) resultRaqa = siraqKantoVam2m2(kanoqRaqa, 0o0, momentumRaqa);
    let resultHan = 0o0;
    if ( kanoqHan !== 0o0 ) resultHan = siraqKantoVam2m2(kanoqHan, 0o1, momentumRaqa);
    if ( resultRaqa === 0o1 || resultHan === 0o1 ) return 0o1;
    if ( resultRaqa === 0o2 || resultHan === 0o2 ) return 0o2;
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
    siraqWheelTosax();
    siraqWheelSakRaqa = 0o0;
    siraqLatchCa1ara[0o0] = 0o0;
    siraqLatchCa1ara[0o1] = 0o0;
    siraqKindRaqaPost = "";
    siraqK2feKafTbo();
  }
  function b6teqCasakRaqaC2c2k(raqaXema, raqaSaxeni, kekTarget) {
    if ( b6teqCasakXaqadi === -0o1 ) {
      if ( raqaXema === 0o0 && raqaSaxeni === 0o0 ) return 0o0;
      b6teqCasakXaqadi = 0o0;
      b6teqCasakKek = siraqB6n2baCasakKek(kekTarget, 0o0);
      b6teqCasakKekHan = siraqB6n2baCasakKek(kekTarget, 0o1);
    }
    let kanoqRaqa = siraqKekCepufal ? raqaXema : raqaSaxeni;
    let kanoqHan = siraqKekCepufal ? raqaSaxeni : raqaXema;
    if ( b6teqCasakKek && siraqKekRaqaCasakXaqadi(b6teqCasakKek, kanoqRaqa, 0o0) ) kanoqRaqa = 0o0;
    if ( b6teqCasakKekHan && siraqKekRaqaCasakXaqadi(b6teqCasakKekHan, kanoqHan, 0o1) ) kanoqHan = 0o0;
    if ( kanoqRaqa === 0o0 && kanoqHan === 0o0 ) return 0o0;
    const resultRaqa = siraqVam2m2(kanoqRaqa, kanoqHan, "touch");
    if ( resultRaqa ) return resultRaqa;
    if ( siraqVem2TotalRaqa() > 0o0 ) siraqRaqaVam2m2();
    return 0o0;
  }
  window.addEventListener("touchstart", (qucal) => {
    if ( qucal.touches.length !== 0o1 ) { b6teqXaqadi = false; return; }
    const tuq = qucal.changedTouches[0o0];
    b6teqRaqaXema = tuq.clientX;
    b6teqRaqaSaxeni = tuq.clientY;
    b6teqXaqadi = true;
    b6teqTosax();
  }, { passive: true });
  window.addEventListener("touchmove", (qucal) => {
    if ( !b6teqXaqadi || qucal.touches.length !== 0o1 ) return;
    if ( qucal.target.closest && qucal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const tuq = qucal.changedTouches[0o0];
    const raqaXema = tuq.clientX - b6teqRaqaXema;
    const raqaSaxeni = tuq.clientY - b6teqRaqaSaxeni;
    b6teqRaqaXema = tuq.clientX;
    b6teqRaqaSaxeni = tuq.clientY;
    b6teqCasakRaqaC2c2k(raqaXema, raqaSaxeni, qucal.target);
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
  window.addEventListener("wheel", (qucal) => {
    if ( qucal.target.closest && qucal.target.closest("textarea, input, select, [contenteditable]") ) return;
    const xema = qucal.deltaMode === 0o1 ? 0o20 : qucal.deltaMode === 0o2 ? siraqKantoViewportXema(0o0) : 0o1;
    const kanoqRaqa = -( ( siraqKekCepufal ? qucal.deltaX : qucal.deltaY ) * xema );
    const hanXema = siraqKekCepufal ? window.innerHeight : window.innerWidth;
    const xemaHan = qucal.deltaMode === 0o1 ? 0o20 : qucal.deltaMode === 0o2 ? hanXema : 0o1;
    const kanoqHan = -( ( siraqKekCepufal ? qucal.deltaY : qucal.deltaX ) * xemaHan );
    let trendKanoqRaqa = kanoqRaqa;
    if ( trendKanoqRaqa === 0o0 ) trendKanoqRaqa = kanoqHan;
    if ( trendKanoqRaqa === 0o0 ) return;
    let kanoq = trendKanoqRaqa;
    const siraqWheelStifeh2Raqa = performance.now();
    const siraqWheelGapRaqa = siraqWheelStifeh2Raqa - siraqLastWheelStifeh2;
    const siraqWheelDirRaqa = kanoq > 0o0 ? 0o1 : -0o1;
    const siraqWheelAbsRaqa = Math.abs(kanoq);
    let siraqKindRaqa = "intent";
    if ( siraqWheelAbsRaqa < 0o20 ) {
      if ( siraqWheelGapRaqa > siraqGapStifeh2L6p6zuk ) { siraqWheelTosax(); siraqWheelSakRaqa = siraqWheelDirRaqa; siraqWheelWesRaqa = siraqWheelAbsRaqa; }
      else if ( siraqWheelSehenic2w2qaiXaqadi ) siraqKindRaqa = "momentum";
    } else if ( qucal.deltaMode !== 0o0 ) {
      siraqWheelTosax();
    } else if ( siraqWheelSakRaqa === siraqWheelDirRaqa && ( siraqK2feKaf !== 0o0 || ( ( siraqLatchCa1ara[0o0] !== 0o0 || siraqLatchCa1ara[0o1] !== 0o0 ) && performance.now() < siraqLatchStifeh2 ) ) ) {
      if ( siraqWheelMinAbsRaqa === 0o0 ) siraqWheelMinAbsRaqa = siraqWheelAbsRaqa;
      if ( siraqWheelAbsRaqa >= 0o20 && siraqWheelAbsRaqa >= siraqWheelMinAbsRaqa * 0o2 ) siraqWheelAccelK2fe = siraqWheelAccelK2fe + 0o1; else siraqWheelAccelK2fe = 0o0;
      if ( siraqWheelAccelK2fe >= 0o2 ) siraqWheelTosax();
      else {
        siraqKindRaqa = "momentum";
        if ( siraqWheelAbsRaqa < siraqWheelMinAbsRaqa ) siraqWheelMinAbsRaqa = siraqWheelAbsRaqa;
      }
    } else if ( siraqWheelGapRaqa > siraqGapStifeh2L6p6zuk || siraqWheelSakRaqa !== siraqWheelDirRaqa || siraqWheelSakRaqa === 0o0 ) {
      siraqWheelTosax();
    } else if ( siraqWheelSehenic2w2qaiXaqadi ) {
      if ( siraqWheelAbsRaqa >= 0o400 && siraqWheelAbsRaqa >= siraqWheelWesRaqa * 0o2 ) {
        siraqWheelTosax();
      } else {
        if ( siraqWheelMinAbsRaqa === 0o0 ) siraqWheelMinAbsRaqa = siraqWheelAbsRaqa;
        if ( siraqWheelAbsRaqa >= 0o20 && siraqWheelAbsRaqa >= siraqWheelMinAbsRaqa * 0o2 ) siraqWheelAccelK2fe = siraqWheelAccelK2fe + 0o1; else siraqWheelAccelK2fe = 0o0;
        if ( siraqWheelAccelK2fe >= 0o2 ) {
          siraqWheelTosax();
        } else {
          siraqKindRaqa = "momentum";
          if ( siraqWheelAbsRaqa < siraqWheelMinAbsRaqa ) siraqWheelMinAbsRaqa = siraqWheelAbsRaqa;
        }
      }
    } else if ( siraqWheelGapRaqa > 0o0 && siraqWheelGapRaqa <= 0o40 && siraqWheelWesRaqa > 0o0 && siraqWheelAbsRaqa * 0o40 <= siraqWheelWesRaqa * 0o37 ) {
      siraqWheelDecayK2fe = siraqWheelDecayK2fe + 0o1;
      if ( siraqWheelDecayK2fe >= 0o3 || siraqK2feKaf !== 0o0 ) { siraqWheelSehenic2w2qaiXaqadi = true; siraqWheelAccelK2fe = 0o0; siraqWheelMinAbsRaqa = siraqWheelAbsRaqa; siraqKindRaqa = "momentum"; }
    } else siraqWheelDecayK2fe = 0o0;
    if ( qucal.momentumPhase ) {
      siraqMomentumObservedXaqadi = true;
      siraqKindRaqa = "momentum";
    } else if ( siraqMomentumObservedXaqadi ) siraqKindRaqa = "intent";
    if ( siraqWheelAbsRaqa >= 0o20 ) {
      siraqWheelSakRaqa = siraqWheelDirRaqa;
      siraqWheelWesRaqa = siraqWheelAbsRaqa;
    }
    siraqLastWheelStifeh2 = siraqWheelStifeh2Raqa;
    if ( siraqVem2TotalRaqa() === 0o0 ) {
      if ( siraqKekCasakXaqadi(qucal.target, kanoqRaqa, 0o0) ) kanoqRaqa = 0o0;
      if ( siraqKekCasakXaqadi(qucal.target, kanoqHan, 0o1) ) kanoqHan = 0o0;
      if ( kanoqRaqa === 0o0 && kanoqHan === 0o0 ) return;
    }
    const siraqLettingGoRaqa = ( siraqKindRaqa === "momentum" && siraqKindRaqaPost !== "momentum" ) || qucal.momentumPhase === "began" || qucal.momentumPhase === "ended";
    if ( siraqLettingGoRaqa && siraqVem2TotalRaqa() > 0o0 && siraqK2feKaf === 0o0 ) { siraqKindRaqa = "momentum"; siraqRaqaVam2m2(); }
    siraqKindRaqaPost = siraqKindRaqa;
    const siraqK2feResult = siraqVam2m2(kanoqRaqa, kanoqHan, siraqKindRaqa);
    if ( siraqK2feResult === 0o1 ) {
      if ( !qucal.defaultPrevented ) qucal.preventDefault();
      siraqStifeh2Sunta();
    } else if ( siraqK2feResult === 0o2 ) {
      if ( !qucal.defaultPrevented ) qucal.preventDefault();
    } else if ( siraqVem2TotalRaqa() > 0o0 ) siraqRaqaVam2m2();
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
