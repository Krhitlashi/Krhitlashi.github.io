const hat2bakanoKek = document.getElementById("2bakano");
const flakSaxeCa1ara = new WeakMap();

const cemeKek = (kek, sukf2qu) => {
    kek.style.display = sukf2qu ? "" : "none";
};
const kefHat = (kek, bana2bakano) => kek.textContent.toLowerCase().includes(bana2bakano);

hat2bakanoKek?.addEventListener("input", () => {
    const bana2bakano = hat2bakanoKek.value.toLowerCase();
    const kefKek = document.getElementById("2bakano-kef") || document.getElementById("falkefu");
    const keksar2ba = kefKek || document.getElementById("2bakano-ariiba") || document.querySelector("#ariiba, ariiba");
    if ( !keksar2ba ) return;
    if ( kefKek?.querySelector("tbody") ) iibaCax2l(bana2bakano, kefKek);
    else iibaThala(bana2bakano, keksar2ba);
});

// ⟪ ꞁȷ̀ɹ ʃᴜ ʌ j͑ʃᴜƽ 📃 ⟫

// ⟨ ֭ſɭɹͷ̗ ʌ ſןэ ſɭ,wƽ ʌ ſɭᴜͷ̗ 📃 ⟩
function h2lP6zuk(kek) {
    let kal = kek.length;
    while ( kal > 0o0 && /\s/.test(kek.charAt(kal - 0o1)) ) kal--;
    let sak = kal;
    while ( sak > 0o0 && /[0-9]/.test(kek.charAt(sak - 0o1)) ) sak--;
    if ( sak === kal || sak === 0o0 || kek.charAt(sak - 0o1) !== "x" ) return kek;
    const p6zuk = sak - 0o1;
    if ( p6zuk === 0o0 || !/\s/.test(kek.charAt(p6zuk - 0o1)) ) return kek;
    let sef4Kal = p6zuk;
    while ( sef4Kal > 0o0 && /\s/.test(kek.charAt(sef4Kal - 0o1)) ) sef4Kal--;
    return kek.slice(0o0, sef4Kal);
}

// ⟨ ſɭᴜ̭ᴜ ſɭᴜ̭ᴜ ʌ ſɭɘэ ſɭɹ ſןɹ 📃 ⟩
function kcakcaKp6k2p2(kp6k2p2) {
    const kcakcaCa1ara = [];
    const vaku3a = (kek) => {
        if ( !kek || kcakcaCa1ara.includes(kek) ) return;
        kcakcaCa1ara.push(kek);
        const h2 = h2lP6zuk(kek);
        if ( h2 && h2 !== kek && !kcakcaCa1ara.includes(h2) ) kcakcaCa1ara.push(h2);
    };
    vaku3a(kp6k2p2);
    if ( kp6k2p2.includes("｡") ) {
        for ( const kek of kp6k2p2.split("｡") ) vaku3a(kek.trim());
    }
    return kcakcaCa1ara;
}

// ⟨ ʃэ }ʃɹ ʃᴜ ʌ j͑ʃᴜƽ ʌ ꞁȷ̀ɹ ʃᴜ 📃 ⟩
function b6n2baSak(kp6k2p2Ca1ara, tani) {
    const kefCa1ara = tani.split(/\s+/).filter(Boolean);
    let kma = 0o3;
    for ( const kp6k2p2 of kp6k2p2Ca1ara ) {
        if ( !kp6k2p2 ) continue;
        const s2 = kp6k2p2.toLowerCase();
        let k2h2 = false;
        let teru = false;
        for ( const kek of kcakcaKp6k2p2(s2) ) {
            if ( kek === tani ) {
                k2h2 = true;
                break;
            }
            // ⟨ ɭʃɔ ɽ͑ʃ'w ʌ ꞁȷ̀ɹ ʃᴜ 📃 ⟩
            if ( kek.length > tani.length && kek.startsWith(tani) && /\s/.test(kek.charAt(tani.length)) ) {
                teru = true;
            }
        }
        if ( k2h2 ) return 0o0;
        if ( teru && kma > 0o1 ) kma = 0o1;
        // ⟨ ſᶘᴜƴ ʌ ſɭɔʞ 📃 ⟩
        const tsaz = kefCa1ara.every((kef) => s2.includes(kef));
        if ( ( tsaz || s2.includes(tani) ) && kma > 0o2 ) kma = 0o2;
    }
    return kma;
}

function iibaCax2l(bana2bakano, cax2l) {
    if ( typeof cax2l.iiba === "function" ) {
        cax2l.iiba(bana2bakano);
        return;
    }
    const gelesKek = cax2l.querySelector("tbody");
    if ( !gelesKek ) return;
    const tani = bana2bakano.trim();
    const l6r2ba = [ ...cax2l.querySelectorAll("tbody tr") ].map((saxeEskek, ruva) => {
        const sak = tani === "" ? 0o0 : b6n2baSak([ ...saxeEskek.getElementsByTagName("td") ].map((kek) => kek.textContent), tani);
        cemeKek(saxeEskek, sak <= 0o2);
        return { saxeEskek, sak, ruva };
    }).filter(({ sak }) => sak <= 0o2);

    l6r2ba.sort((kz2su, ksozu) => ( kz2su.sak - ksozu.sak ) || ( kz2su.ruva - ksozu.ruva ));

    // ⟨ ſןɜ ᶅſwƽ ʌ ſɭᴜ ŋᷠᴜ 📃 ⟩
    const psazSaxe = tani !== "" && cax2l.classList.contains("powukcax2l");
    if ( psazSaxe ) l6r2ba.reverse();
    gelesKek.append(...l6r2ba.map(({ saxeEskek }) => saxeEskek));
    if ( psazSaxe ) {
        requestAnimationFrame(() => {
            document.body.scrollTop = document.body.scrollHeight;
        });
    }
}

const quqFlak = (thala) => [ ...( thala.tagName === "DETAILS" ? [ thala ] : [] ), ...thala.querySelectorAll("details") ];

function araqOt2basai(kek, sefak) {
    let araq = kek[sefak];
    while ( araq && !( araq.matches("thala, details, p") && araq.style.display !== "none" ) ) araq = araq[sefak];
    return !!araq;
}

function iibaThala(bana2bakano, ariiba) {
    bana2bakano = bana2bakano.trim();
    ariiba.querySelectorAll("details").forEach(flak => {
        if ( !flakSaxeCa1ara.has(flak) ) flakSaxeCa1ara.set(flak, flak.open);
    });

    if ( bana2bakano === "" ) {
        ariiba.querySelectorAll("thala, details, a, p, :scope > sak, :scope > button").forEach(kek => cemeKek(kek, true));
        ariiba.querySelectorAll("details").forEach(flak => {
            flak.open = flakSaxeCa1ara.get(flak);
        });
        return;
    }

    const sukf2quTlaha = new Set();
    ariiba.querySelectorAll("thala, :scope > details").forEach(thala => {
        let k2h2lSukf2quThala = false;
        const cemeSukf2qu = (kek, sukf2qu) => {
            cemeKek(kek, sukf2qu);
            k2h2lSukf2quThala ||= sukf2qu;
            return sukf2qu;
        };
        quqFlak(thala).forEach(flak => {
            const kefCa1ara = [ flak.querySelector("summary"), flak.querySelector(".c2h2flak") ];
            if ( cemeSukf2qu(flak, kefCa1ara.some(kek => kek && kefHat(kek, bana2bakano))) ) flak.open = true;
        });
        thala.querySelectorAll("a, p").forEach(kek => {
            if ( !kek.closest(".flak") ) cemeSukf2qu(kek, kefHat(kek, bana2bakano));
        });
        cemeKek(thala, k2h2lSukf2quThala);
        if ( k2h2lSukf2quThala ) sukf2quTlaha.add(thala);
    });

    ariiba.querySelectorAll(":scope > a, :scope > button").forEach(ca12na => cemeKek(ca12na, kefHat(ca12na, bana2bakano)));

    ariiba.querySelectorAll(":scope > p.ksakap2sa").forEach(j2qewa => {
        let araq = j2qewa.nextElementSibling;
        while ( araq && !sukf2quTlaha.has(araq) && !araq.matches("p.ksakap2sa") ) araq = araq.nextElementSibling;
        cemeKek(j2qewa, sukf2quTlaha.has(araq) || kefHat(j2qewa, bana2bakano));
    });

    ariiba.querySelectorAll(":scope > sak").forEach(sak => {
        cemeKek(sak, araqOt2basai(sak, "nextElementSibling") && araqOt2basai(sak, "previousElementSibling"));
    });
}

function iibaHate() {
    const cakaxaSar2bahate = document.getElementById("2bahate");
    if ( !cakaxaSar2bahate ) return;

    const ca12naCa1ara = Array.from(cakaxaSar2bahate.querySelectorAll("button"));
    const hat2bakano = document.getElementById("2bakano");
    const ariiba = document.querySelector("ariiba");
    if ( !ca12naCa1ara.length || !ariiba ) return;

    const sakKek = iibaSak(cakaxaSar2bahate, ariiba);
    const sak21eni = ca12naCa1ara.find(ca12na => ca12na.getAttribute("aria-pressed") === "true") || ca12naCa1ara[0];
    let k21eniCa12na = sak21eni;

    ca12naCa1ara.forEach(cakar2ba => {
        if ( !cakar2ba.hasAttribute("aria-pressed") ) {
            cakar2ba.setAttribute("aria-pressed", "false");
        }

        cakar2ba.addEventListener("click", () => {
            k21eniCa12na = cakar2ba;
            ca12naCa1ara.forEach(ca12na => {
                ca12na.setAttribute("aria-pressed", String(ca12na === cakar2ba));
            });
            if ( hat2bakano ) {
                iibaThala(hat2bakano.value.toLowerCase(), ariiba);
            }
            iibalK2resuKsaka();
        });
    });

    if ( hat2bakano ) {
        hat2bakano.addEventListener("input", () => {
            requestAnimationFrame(iibalK2resuKsaka);
        });
    }

    iibalK2resuKsaka();

    function iibalK2resuKsaka() {
        const k2reK21eni = k21eniCa12na === sak21eni;
        const ksakaK21eni = k21eniCa12na.dataset.oskakefani;
        const bana2bakano = hat2bakano ? hat2bakano.value.toLowerCase() : "";

        sakKek.forEach(araq => {
            const sukf2quCakar2ba = k2reK21eni || araq.ruva === ksakaK21eni;
            const ot2basaiC2h2 = sukf2quCakar2ba && araq.hakek.some(kek => !kek.matches("p.saxesukef") && kek.style.display !== "none");

            araq.hakek.forEach(kek => {
                if ( !sukf2quCakar2ba ) cemeKek(kek, false);
                else if ( kek.matches("p.saxesukef") ) cemeKek(kek, ot2basaiC2h2 || kefHat(kek, bana2bakano));
            });
            araq.hasak.forEach(sak => cemeKek(sak, sukf2quCakar2ba && ( ot2basaiC2h2 || bana2bakano === "" )));
        });
    }
}

function iibaSak(cakaxaSar2bahate, ariiba) {
    const hataraq = [];
    let araq = null;
    let hasak = [];

    const vaku3aSak = (mal6xema) => {
        if ( mal6xema.tagName === "SAK" ) {
            hasak.push(mal6xema);
        } else if ( mal6xema.matches("p.saxesukef") ) {
            araq = { ruva: mal6xema.dataset.oskakefani, hasak, hakek: [ mal6xema ] };
            hataraq.push(araq);
            hasak = [];
        } else if ( araq && mal6xema.parentElement === ariiba ) {
            araq.hakek.push(mal6xema);
            araq.hasak.push(...hasak);
            hasak = [];
        }
    };

    for ( const mal6xema of document.body.children ) {
        if ( mal6xema === cakaxaSar2bahate || mal6xema.tagName === "SAK" ) {
            araq = null;
            hasak = [];
        }
        for ( const kek of mal6xema === ariiba ? ariiba.children : [ mal6xema ] ) vaku3aSak(kek);
    }

    return hataraq;
}

if ( document.readyState === "loading" ) {
    document.addEventListener("DOMContentLoaded", iibaHate);
} else {
    iibaHate();
}
