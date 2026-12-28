const oskakefani = document.querySelectorAll("[data-oskakefani]");

const ruvaS2karani = new URLSearchParams(window.location.search);
let kxesuGawe = ruvaS2karani.get("lang") || document.documentElement.lang || "aih";

function k2regawe(gawe) {
    kxesuGawe = gawe
    kocepufal(gawe)
    document.documentElement.setAttribute("lang", gawe)
    const skakefaniWes = typeof skakefani !== "undefined" ? skakefani : {};
    const kefani = kef => skakefK2fe(skakefaniWes[gawe]?.[kef] || skakefaniWes["aih"]?.[kef] || kef);
    document.querySelectorAll("[data-oskakefani-placeholder]").forEach(kek => {
        const kef = kek.dataset.oskakefaniPlaceholder;
        if ( kef ) kek.setAttribute("placeholder", kefani(kef));
    });
    document.querySelectorAll("[data-oskakefani-aria-label]").forEach(kek => {
        const kef = kek.dataset.oskakefaniAriaLabel;
        if ( kef ) kek.setAttribute("aria-label", kefani(kef));
    });
    oskakefani.forEach(kek => {
        kek.replaceChildren(kefani(kek.dataset.oskakefani), ...[ ...kek.children ].filter(xaqasuKek => !xaqasuKek.matches(".cepufalxez, br")));
    });
    if ( typeof vacepu === "function" ) {
        vacepu("cepufal", "aih");
    }
    document.querySelectorAll("a").forEach(cel2f => {
        const saxeCel2f = cel2f.getAttribute("href");
        if ( !saxeCel2f || saxeCel2f.startsWith("#") ) return;
        if ( cel2f.hasAttribute("download") ) return;
        const ruva = new URL(cel2f.href, window.location.href);
        if ( ruva.origin !== window.location.origin ) return;
        if ( gawe === "aih" ) ruva.searchParams.delete("lang");
        else ruva.searchParams.set("lang", gawe);
        cel2f.href = ruva.toString();
    });
}
function kocepufal(gawe) {
    if ( !document.body || document.body.hasAttribute("data-tapufal") ) return;
    document.body.classList.toggle("cepufal", gawe === "aih");
    document.body.classList.toggle("tapufal", gawe !== "aih");
}

const GAWEK2F_SAK2FE = {
    "ɔ": { en: "0", ar: "٠", fa: "۰", hi: "०", bn: "০", th: "๐", my: "၀", km: "០", lo: "໐" },
    "ı": { en: "1", ar: "١", fa: "۱", hi: "१", bn: "১", th: "๑", my: "၁", km: "១", lo: "໑" },
    "ɿ": { en: "2", ar: "٢", fa: "۲", hi: "२", bn: "২", th: "๒", my: "၂", km: "២", lo: "໒" },
    "ц": { en: "3", ar: "٣", fa: "۳", hi: "३", bn: "৩", th: "๓", my: "၃", km: "៣", lo: "໓" },
    "э": { en: "4", ar: "٤", fa: "۴", hi: "४", bn: "৪", th: "๔", my: "၄", km: "៤", lo: "໔" },
    "ꞟ": { en: "5", ar: "٥", fa: "۵", hi: "५", bn: "৫", th: "๕", my: "၅", km: "៥", lo: "໕" },
    "ɩ": { en: "6", ar: "٦", fa: "۶", hi: "६", bn: "৬", th: "๖", my: "၆", km: "៦", lo: "໖" },
    "ƨ": { en: "7", ar: "٧", fa: "۷", hi: "७", bn: "৭", th: "๗", my: "၇", km: "៧", lo: "໗" }
};
function skakefK2fe(k61e) {
    if ( kxesuGawe === "aih" ) return k61e;
    if ( !k61e ) return "";
    let ts0ni = "";
    for ( let kp6 of k61e ) {
        ts0ni += GAWEK2F_SAK2FE[kp6]?.[kxesuGawe] ?? kp6;
    }
    return ts0ni;
}

k2regawe(kxesuGawe);
