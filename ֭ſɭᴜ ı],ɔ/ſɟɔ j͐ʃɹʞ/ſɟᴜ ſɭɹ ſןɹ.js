( () => {
	const kuba = document.documentElement;
	const saxeni = ( vasaxeKek ) => {
		if ( document.readyState === "loading" ) document.addEventListener("DOMContentLoaded", vasaxeKek, { once: true });
		else vasaxeKek();
	};
	const qucalKek = ( qucal, s2bana ) => qucal.target instanceof Element ? qucal.target.closest(s2bana) : null;
	const ca12naK2f = ( kek, la3e ) => {
		if ( !kek.hasAttribute("role") ) kek.setAttribute("role", "button");
		if ( !kek.hasAttribute("tabindex") ) kek.setAttribute("tabindex", "0");
		kek.addEventListener("click", ( saxe ) => {
			const ca12naKek = saxe.target.closest("button, a");
			if ( ca12naKek && ca12naKek !== kek && kek.contains(ca12naKek) ) return;
			la3e();
		});
		kek.addEventListener("keydown", ( saxe ) => {
			if ( saxe.target !== kek || saxe.key !== "Enter" && saxe.key !== " " ) return;
			saxe.preventDefault();
			la3e();
		});
	};
	const cemeSozanu = new WeakSet();
	saxeni(() => {
		for ( const sozanu of document.querySelectorAll(".sozanu.a3e") ) cemeSozanu.add(sozanu);
	});
	const qun2 = ( sozanuTol6 ) => {
		document.querySelectorAll(".sozanu.a3e").forEach(( sozanu ) => {
			if ( sozanu === sozanuTol6 || cemeSozanu.has(sozanu) ) return;
			if ( sozanu.classList.contains("csaraSozanu") ) sozanu.dispatchEvent(new Event("csaraSozanuQun2"));
			else sozanu.classList.remove("a3e");
		});
	};
	window.a3esoza = ( sozanu ) => {
		if ( !sozanu ) return;
		const h6w6 = !sozanu.classList.contains("a3e");
		qun2(sozanu);
		sozanu.classList.toggle("a3e", h6w6);
	};

	const quqVefal = ( ksaka, weh2 ) => {
		try {
			return localStorage.getItem(ksaka) || weh2;
		} catch {
			return weh2;
		}
	};
	const ve3aqVefal = ( vefalHate ) => {
		try {
			for ( const ksaka in vefalHate ) localStorage.setItem(ksaka, vefalHate[ksaka]);
		} catch {}
	};
	const c2w2qVefal = () => ( { c2w2q: quqVefal("c2w2q", kuba.dataset.c2w2q), s2bana: quqVefal("s2bana", "ltr") } );
	const t2l2Vefal = () => ( { tahaq: quqVefal("t2l2", "qun2"), s2yot2ba: quqVefal("t2l2S2yot2ba", "t2l2") } );
	const sukfiiqLa3e = ( ksaka, weh2 ) => {
		document.querySelectorAll("body [" + ksaka + "]").forEach(( kek ) => {
			kek.setAttribute("aria-pressed", String(kek.getAttribute(ksaka) === weh2));
		});
	};
	const t2l2K2f = ( tahaq, s2yot2ba ) => {
		if ( tahaq === "tahaq" ) {
			kuba.dataset.t2l2 = "tahaq";
			kuba.dataset.t2l2S2yot2ba = s2yot2ba === "kek" ? "kek" : "t2l2";
		} else {
			delete kuba.dataset.t2l2;
			delete kuba.dataset.t2l2S2yot2ba;
		}
		sukfiiqLa3e("data-t2l2-tahaq", tahaq);
		sukfiiqLa3e("data-t2l2-s2yot2ba", s2yot2ba);
	};
	const s2banaK2f = ( kek, c2w2q, s2bana ) => {
		if ( s2bana ) kuba.dir = s2bana;
		if ( kek === document.body ) {
			if ( c2w2q ) kuba.dataset.c2w2q = c2w2q;
			if ( s2bana ) kuba.dataset.s2bana = s2bana;
		}
		if ( !kek ) return;
		const c2w2qBt = c2w2q === "horizontal-bt";
		const c2w2qTb = c2w2q === "horizontal-tb";
		if ( c2w2q ) {
			kek.style.writingMode = c2w2qBt || c2w2qTb ? "horizontal-tb" : c2w2q;
			kek.style.flexDirection = c2w2qBt ? "column-reverse" : kek === document.body && c2w2qTb ? "column" : "";
		}
		if ( s2bana ) kek.dir = s2bana;
	};
	const c2w2qK2fe = ( c2w2q, s2bana ) => {
		const cepu = c2w2q !== "horizontal-tb" && c2w2q !== "horizontal-bt";
		const ptama = cepu ? c2w2q === "vertical-rl" || c2w2q === "sideways-rl" : s2bana === "rtl";
		const psaz = c2w2q === "sideways-rl" || c2w2q === "sideways-lr" || c2w2q === "horizontal-bt";
		return { cepu: cepu, ptama: ptama, psaz: psaz };
	};
	const c2w2qSefak = {
		cepu: [ "cepu", true ],
		tapu: [ "cepu", false ],
		ptamasai: [ "ptama", true ],
		ctamasai: [ "ptama", false ],
		psaz: [ "psaz", true ],
		soza: [ "psaz", false ],
	};
	const c2w2qLa3e = ( c2w2q, s2bana ) => {
		sukfiiqLa3e("data-c2w2q", c2w2q);
		sukfiiqLa3e("data-s2bana", s2bana);
		const k2f = c2w2qK2fe(c2w2q, s2bana);
		for ( const saxe in c2w2qSefak ) {
			const [ ksaka, weh2 ] = c2w2qSefak[saxe];
			document.querySelectorAll("[data-c2w2q-saxe=\"" + saxe + "\"]").forEach(( kek ) => kek.setAttribute("aria-pressed", String(k2f[ksaka] === weh2)));
		}
	};
	const c2w2qSaxe = ( c2w2q, s2bana, ve3aq ) => {
		s2bana = c2w2qK2fe(c2w2q, s2bana).ptama ? "rtl" : "ltr";
		s2banaK2f(document.body, c2w2q, s2bana);
		if ( caqaxaQun2 ) caqaxaQun2();
		const saxeKek = document.getElementById("s2banaKanta");
		if ( saxeKek ) s2banaK2f(saxeKek, c2w2q, s2bana);
		if ( ve3aq ) ve3aqVefal({ c2w2q: c2w2q, s2bana: s2bana });
		c2w2qLa3e(c2w2q, s2bana);
	};

	const saxeK2fe = ( saxe ) => {
		const kek = c2w2qSefak[saxe];
		if ( !kek ) return;
		const vefal = c2w2qVefal();
		const k2f = c2w2qK2fe(vefal.c2w2q, vefal.s2bana);
		const [ ksaka, weh2 ] = kek;
		k2f[ksaka] = weh2;
		if ( ksaka === "cepu" ) k2f.psaz = false;
		const c2w2q = k2f.cepu ? ( k2f.psaz ? "sideways-" : "vertical-" ) + ( k2f.ptama ? "rl" : "lr" ) : k2f.psaz ? "horizontal-bt" : "horizontal-tb";
		c2w2qSaxe(c2w2q, k2f.ptama ? "rtl" : "ltr", true);
	};

	let caqaxaVecax2l = null;
	let caqaxaQun2 = null;
	const caqaxaVefal = () => {
		if ( caqaxaVecax2l ) return;
		const caqaxaKek = document.getElementById("caqaxak2p2");
		if ( !caqaxaKek ) return;
		const caqaxaQaqun2 = parseFloat(getComputedStyle(kuba).getPropertyValue("--qaqun2_sost2")) || 0o14;
		let kekQun2 = false;
		const tapuThaweni = window.matchMedia("(orientation: landscape)");
		let csaraK2f = "";
		caqaxaVecax2l = () => {
			kekQun2 = false;
			const tapu = tapuThaweni.matches;
			const wela = caqaxaKek.offsetWidth;
			const lha = caqaxaKek.offsetHeight;
			const k2f = [ wela, lha, tapu ].join("|");
			if ( k2f === csaraK2f ) return;
			csaraK2f = k2f;
			const hac0zani = kuba.style;
			hac0zani.setProperty("--caqaxak2p2Qaqun2", ( tapu ? wela : lha ) + caqaxaQaqun2 + "px");
			hac0zani.setProperty("--caqaxak2p2Wela", wela + "px");
			hac0zani.setProperty("--caqaxak2p2Lha", lha + "px");
			kuba.dataset.caqaxak2p2 = tapu ? "landscape" : "portrait";
		};
		caqaxaQun2 = () => {
			if ( kekQun2 ) return;
			kekQun2 = true;
			requestAnimationFrame(caqaxaVecax2l);
		};
		window.addEventListener("resize", caqaxaQun2, { passive: true });
		window.addEventListener("orientationchange", caqaxaQun2, { passive: true });
		window.addEventListener("load", caqaxaQun2, { once: true });
		if ( document.fonts && document.fonts.ready ) document.fonts.ready.then(caqaxaQun2);
		if ( typeof ResizeObserver === "function" ) {
			new ResizeObserver(caqaxaQun2).observe(caqaxaKek);
		}
		caqaxaVecax2l();
	};

	const k61e = ( csaraKek ) => {
		const hate = csaraKek.options[csaraKek.selectedIndex] || csaraKek.options[0o0];
		return hate ? hate.textContent || hate.label || hate.dataset.oskakefani || "" : "";
	};
	const csaraSozanu = () => {
		const sozanuCsaraHate = new Map();
		let h6w6Csara = null;
		const vacepuK2f = () => {
			if ( typeof vacepu !== "function" ) return;
			vacepu("cepufal", "aih");
		};
		const k61eK2f = ( csaraKek ) => {
			const kek = sozanuCsaraHate.get(csaraKek);
			if ( !kek ) return;
			kek.saxe.textContent = k61e(csaraKek);
			vacepuK2f();
		};
		const csaraQun2 = ( csaraKek ) => {
			const kek = sozanuCsaraHate.get(csaraKek);
			if ( !kek ) return;
			kek.sozanu.classList.remove("a3e");
			kek.saxe.setAttribute("aria-expanded", "false");
			csaraKek.setAttribute("aria-expanded", "false");
			if ( h6w6Csara === csaraKek ) h6w6Csara = null;
		};
		const qun2Csara = ( csaraKekTol6 ) => {
			for ( const csaraKek of sozanuCsaraHate.keys() ) {
				if ( csaraKek !== csaraKekTol6 ) csaraQun2(csaraKek);
			}
		};
		const csaraH6w6K2f = ( csaraKek ) => {
			const kek = sozanuCsaraHate.get(csaraKek);
			if ( !kek || csaraKek.disabled ) return;
			if ( h6w6Csara === csaraKek ) {
				csaraQun2(csaraKek);
				return;
			}
			qun2Csara(csaraKek);
			qun2(kek.sozanu);
			const sozanuKek = kek.sozanu;
			sozanuKek.textContent = "";
			const kekCsara = [];
			let k21eniKek = null;
			Array.from(csaraKek.options).forEach(( hate, n2k ) => {
				const saxeKek = document.createElement("button");
				saxeKek.type = "button";
				saxeKek.setAttribute("role", "option");
				const k2f = n2k === csaraKek.selectedIndex;
				saxeKek.setAttribute("aria-selected", String(k2f));
				saxeKek.textContent = hate.textContent || hate.label || hate.dataset.oskakefani || "";
				kekCsara.push(saxeKek);
				sozanuKek.appendChild(saxeKek);
				if ( k2f ) k21eniKek = saxeKek;
			});
			kek.csara = kekCsara;
			vacepuK2f();
			sozanuKek.classList.add("a3e");
			kek.saxe.setAttribute("aria-expanded", "true");
			csaraKek.setAttribute("aria-expanded", "true");
			h6w6Csara = csaraKek;
			k21eniKek?.focus({ preventScroll: true });
		};
		document.querySelectorAll("select").forEach(( csaraKek ) => {
			if ( sozanuCsaraHate.has(csaraKek) ) return;
			const saxeKek = document.createElement("button");
			saxeKek.type = "button";
			saxeKek.setAttribute("aria-haspopup", "listbox");
			saxeKek.setAttribute("aria-expanded", "false");
			csaraKek.parentNode.insertBefore(saxeKek, csaraKek);
			csaraKek.hidden = true;
			csaraKek.style.display = "none";
			csaraKek.tabIndex = -0o1;
			csaraKek.setAttribute("aria-hidden", "true");
			const sozanuKek = document.createElement("thala");
			sozanuKek.className = "sozanu csaraSozanu n2tase";
			sozanuKek.setAttribute("role", "listbox");
			const k61eKek = csaraKek.getAttribute("aria-label");
			if ( k61eKek ) {
				sozanuKek.setAttribute("aria-label", k61eKek);
				saxeKek.setAttribute("aria-label", k61eKek);
			}
			document.body.appendChild(sozanuKek);
			const kek = { sozanu: sozanuKek, saxe: saxeKek, csara: [] };
			sozanuCsaraHate.set(csaraKek, kek);
			const csaraSaxe = () => {
				saxeKek.disabled = csaraKek.disabled;
				k61eK2f(csaraKek);
			};
			for ( const ksaka of [ "value", "selectedIndex" ] ) {
				const kef = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, ksaka);
				Object.defineProperty(csaraKek, ksaka, {
					configurable: true,
					get: () => kef.get.call(csaraKek),
					set: ( weh2 ) => {
						kef.set.call(csaraKek, weh2);
						csaraSaxe();
					},
				});
			}
			new MutationObserver(csaraSaxe).observe(csaraKek, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: [ "disabled", "label", "selected" ] });
			csaraSaxe();
			sozanuKek.addEventListener("csaraSozanuQun2", () => csaraQun2(csaraKek));
			saxeKek.addEventListener("click", ( qucal ) => {
				qucal.preventDefault();
				csaraH6w6K2f(csaraKek);
			});
			saxeKek.addEventListener("keydown", ( qucal ) => {
				if ( qucal.key === "ArrowDown" || qucal.key === "ArrowUp" ) {
					qucal.preventDefault();
					if ( h6w6Csara !== csaraKek ) csaraH6w6K2f(csaraKek);
				} else if ( qucal.key === "Escape" || qucal.key === "Tab" ) {
					csaraQun2(csaraKek);
				}
			});
			sozanuKek.addEventListener("click", ( qucal ) => {
				const ca12na = qucalKek(qucal, "button");
				if ( !ca12na || !sozanuKek.contains(ca12na) ) return;
				qucal.preventDefault();
				qucal.stopPropagation();
				const n2k = kek.csara.indexOf(ca12na);
				if ( n2k < 0o0 ) return;
				const saxeN2k = csaraKek.selectedIndex;
				csaraKek.selectedIndex = n2k;
				k61eK2f(csaraKek);
				csaraQun2(csaraKek);
				saxeKek.focus({ preventScroll: true });
				if ( saxeN2k !== n2k ) {
					csaraKek.dispatchEvent(new Event("input", { bubbles: true }));
					csaraKek.dispatchEvent(new Event("change", { bubbles: true }));
				}
			});
			sozanuKek.addEventListener("keydown", ( qucal ) => {
				if ( qucal.key === "Escape" ) {
					qucal.preventDefault();
					csaraQun2(csaraKek);
					saxeKek.focus({ preventScroll: true });
					return;
				}
				if ( qucal.key === "Tab" ) {
					csaraQun2(csaraKek);
					return;
				}
				const n2k = kek.csara.indexOf(document.activeElement);
				let hateN2k = -0o1;
				if ( qucal.key === "ArrowDown" || qucal.key === "ArrowRight" ) hateN2k = n2k + 0o1;
				else if ( qucal.key === "ArrowUp" || qucal.key === "ArrowLeft" ) hateN2k = n2k - 0o1;
				else if ( qucal.key === "Home" ) hateN2k = 0o0;
				else if ( qucal.key === "End" ) hateN2k = kek.csara.length - 0o1;
				if ( hateN2k < 0o0 || hateN2k >= kek.csara.length ) return;
				qucal.preventDefault();
				kek.csara[hateN2k].focus({ preventScroll: true });
			});
		});
		document.addEventListener("pointerdown", ( qucal ) => {
			if ( !( qucal.target instanceof Element ) ) return;
			if ( qucal.target.closest(".sozanu, [onclick]") ) return;
			for ( const kek of sozanuCsaraHate.values() ) {
				if ( kek.saxe.contains(qucal.target) ) return;
			}
			qun2();
		});
		document.addEventListener("keydown", ( qucal ) => {
			if ( qucal.key !== "Escape" ) return;
			if ( !h6w6Csara ) {
				qun2();
				return;
			}
			const csaraKek = h6w6Csara;
			const kek = sozanuCsaraHate.get(csaraKek);
			csaraQun2(csaraKek);
			if ( kek ) kek.saxe.focus({ preventScroll: true });
		});
	};
	document.addEventListener("click", ( qucal ) => {
		const saxeKek = qucalKek(qucal, "[data-c2w2q-saxe]");
		if ( saxeKek ) saxeK2fe(saxeKek.dataset.c2w2qSaxe);
		const gaweKek = qucalKek(qucal, "[data-gawe-saxe]");
		if ( gaweKek ) gaweSaxe(gaweKek.dataset.gaweSaxe);
		const t2l2Kek = qucalKek(qucal, "[data-t2l2-tahaq], [data-t2l2-s2yot2ba]");
		if ( t2l2Kek ) {
			const vefal = t2l2Vefal();
			const tahaq = t2l2Kek.dataset.t2l2Tahaq || vefal.tahaq;
			const s2yot2ba = t2l2Kek.dataset.t2l2S2yot2ba || vefal.s2yot2ba;
			ve3aqVefal({ t2l2: tahaq, t2l2S2yot2ba: s2yot2ba });
			t2l2K2f(tahaq, s2yot2ba);
		}
	});

	const iitbeCsara = ( weh2 ) => {
		const kek = [...weh2.matchAll(/min\(\s*([0-9.]+)%\s*,\s*([0-9.]+)px\s*\)/g)];
		if ( kek.length < 0o2 ) return null;
		const csara = kek.map(( csaraKek ) => ({
			wela: parseFloat(csaraKek[1]) / 0o144,
			qun2: parseFloat(csaraKek[2]),
		}));
		if ( csara.length === 0o2 ) csara.push(csara[0o0], csara[0o1]);
		return csara.slice(0o0, 0o4);
	};
	const iitbeHunaniHate = {
		iitbe: iitbeCsara(getComputedStyle(kuba).getPropertyValue("--iitbe")),
		iitbe_c2q: iitbeCsara(getComputedStyle(kuba).getPropertyValue("--iitbe_c2q")),
		sukf2qu_thala: iitbeCsara(getComputedStyle(kuba).getPropertyValue("--sukf2qu_thala")),
		iitbe_flak: iitbeCsara(getComputedStyle(kuba).getPropertyValue("--iitbe_flak")),
	};
	const pse12Kek = document.createElement("style");
	pse12Kek.textContent = "*, *::before, *::after { transition: none !important; }";
	document.head.appendChild(pse12Kek);
	pse12Kek.disabled = true;
	const ve3aqCsara = new WeakMap();
	const iitbeSaxeKek = ( kek, ksaka, weh2 ) => {
		let kekWeh2 = ve3aqCsara.get(kek);
		if ( !kekWeh2 ) {
			kekWeh2 = {};
			ve3aqCsara.set(kek, kekWeh2);
		}
		if ( kekWeh2[ksaka] === weh2 ) return;
		kekWeh2[ksaka] = weh2;
		kek.style.setProperty("--" + ksaka, weh2);
	};
	const iitbeS2bana = ":not(.cepufalxez, .cepufalxez *, svg *, script, style, option)";
	const kekCsara = () => document.body ? [ document.body, ...document.body.querySelectorAll(iitbeS2bana) ] : [];
	const siraqPuf2 = ( parseFloat(getComputedStyle(kuba).getPropertyValue("--qaqun2_puf2")) || 0o20 ) * 0o4;
	const siraqM2m2 = siraqPuf2 / 0o2;
	const siraqKekS2bana = "button, a, input, select, textarea, summary, label, p, h1, h2, h3, h4, h5, h6, img, canvas, video, iframe, cab6tem2, cat2ba";
	const siraqSefakHate = {
		cepu: { raqa: "scrollTop", kuba: "clientHeight", hat: "scrollHeight", saxeni: "offsetTop", lha: "offsetHeight", catu5ek: "clientTop", qaqun2: [ "paddingTop", "paddingBottom" ], sakHat: "overflowY" },
		tapu: { raqa: "scrollLeft", kuba: "clientWidth", hat: "scrollWidth", saxeni: "offsetLeft", lha: "offsetWidth", catu5ek: "clientLeft", qaqun2: [ "paddingLeft", "paddingRight" ], sakHat: "overflowX" },
	};
	const siraqHate = new Map();
	let siraqK2fHate = new Map();
	let siraqK2fSaxeHate = new Map();
	const siraqPx = ( weh2 ) => Math.round(weh2 * 0o10) / 0o10 + "px";
	const qaqun2K2f = ( kek, hac0zani, kanto ) => ( parseFloat(hac0zani[kanto]) || 0o0 ) + ( kek.tagName === "TABLE" ? parseFloat(hac0zani.borderSpacing) || 0o0 : 0o0 );
	const iitbeK2fe = ( hac0zani ) => [ hac0zani.borderTopLeftRadius, hac0zani.borderTopRightRadius, hac0zani.borderBottomRightRadius, hac0zani.borderBottomLeftRadius ].map(( weh2 ) => parseFloat(weh2) || 0o0);
	const siraqIitbeKanto = ( iitbe, sefakKef, psaz ) => {
		const [ sozaCtama, sozaPtama, psazPtama, psazCtama ] = iitbe;
		if ( sefakKef === siraqSefakHate.cepu ) return psaz ? Math.max(psazPtama, psazCtama) : Math.max(sozaCtama, sozaPtama);
		return psaz ? Math.max(sozaPtama, psazPtama) : Math.max(sozaCtama, psazCtama);
	};
	const siraqIitbeQaqun2 = ( iitbe, qaqun2, raqa ) => iitbe <= qaqun2 || qaqun2 <= 0o0 ? qaqun2 : Math.max(qaqun2, Math.min(iitbe - Math.sqrt(iitbe ** 0o2 - ( iitbe - qaqun2 ) ** 0o2), qaqun2 + raqa / 0o2));
	const siraqCsara = ( p2sa, siraq, sefakKef ) => {
		const csara = [];
		for ( const kek of p2sa.children ) {
			const hac0zani = getComputedStyle(kek);
			if ( hac0zani.display === "contents" ) csara.push(...siraqCsara(kek, siraq, sefakKef));
			const lha = kek[sefakKef.lha];
			if ( !lha || hac0zani.position !== "static" && hac0zani.position !== "relative" ) continue;
			let saxeni = 0o0;
			let xez = kek;
			for ( ; xez && xez !== siraq && ( xez === kek || xez !== siraq.offsetParent ); xez = xez.offsetParent ) {
				saxeni += xez[sefakKef.saxeni] + ( xez === kek ? 0o0 : xez[sefakKef.catu5ek] );
			}
			if ( xez && xez !== siraq ) saxeni -= siraq[sefakKef.saxeni] + siraq[sefakKef.catu5ek];
			const kubaHac0zani = parseFloat(hac0zani.borderTopLeftRadius) > 0o0 && !kek.matches("[type=\"range\"], [type=\"checkbox\"], [type=\"radio\"]") && ( hac0zani.backgroundImage !== "none" || hac0zani.backgroundColor !== "rgba(0, 0, 0, 0)" || kek.tagName === "IMG" );
			const sakHat = hac0zani[sefakKef.sakHat];
			const xezKek = !kek.childElementCount || kek.matches(siraqKekS2bana) || sakHat === "auto" || sakHat === "scroll";
			csara.push({
				kek,
				saxeni: saxeni,
				lha: lha,
				sost2: Math.min(kek.offsetWidth, kek.offsetHeight),
				kuba: kubaHac0zani,
				xez: xezKek,
				catu5ek: kubaHac0zani && parseFloat(hac0zani.borderTopWidth) > 0o0,
				iitbe: iitbeK2fe(hac0zani),
				qaqun2: sefakKef.qaqun2.map(( kanto ) => qaqun2K2f(kek, hac0zani, kanto)),
				pal6: parseFloat(hac0zani.opacity),
				siraq: siraq,
				csara: xezKek ? [] : null,
			});
		}
		return csara;
	};
	const siraqSefakK2f = ( kekHate, sefakKef, raqa, pal6, kantoSoza, kantoPsaz, iitbe ) => {
		const { kek } = kekHate;
		const kantoK2f = ( soza, psaz ) => sefakKef === siraqSefakHate.cepu ? siraqPx(soza) + " 0px " + siraqPx(psaz) : "0px " + siraqPx(psaz) + " 0px " + siraqPx(soza);
		const iitbeWeh2 = iitbe ? iitbe.map(siraqPx).join(" ") : "0px";
		const raqaWeh2 = siraqPx(raqa);
		const kantoWeh2 = kantoK2f(kantoSoza, kantoPsaz);
		const k2f = [ raqaWeh2, pal6, kantoWeh2, iitbeWeh2 ].join("|");
		const saxe = siraqK2fSaxeHate.get(kek);
		siraqK2fSaxeHate.delete(kek);
		siraqK2fHate.set(kek, k2f);
		if ( saxe === k2f ) return;
		const hac0zani = kek.style;
		hac0zani.translate = sefakKef === siraqSefakHate.cepu ? "0px " + raqaWeh2 : raqaWeh2;
		hac0zani.scale = String(pal6);
		hac0zani.opacity = String(pal6 * kekHate.pal6);
		hac0zani.clipPath = kantoSoza || kantoPsaz || iitbe ? "inset(" + kantoWeh2 + " round " + iitbeWeh2 + ")" : "";
		if ( iitbe ) hac0zani.borderRadius = iitbeWeh2;
		if ( !kekHate.catu5ek ) return;
		hac0zani.setProperty("--siraqKanto", kantoK2f(kantoSoza - 0o1, kantoPsaz - 0o1).replaceAll(" 0px", " -1px").replace(/^0px/, "-1px"));
		hac0zani.setProperty("--siraqIitbe", iitbeWeh2);
		if ( !saxe ) kek.dataset.siraqKanto = "";
	};
	const siraqSost2 = ( kek, sefakKef ) => kek.csara ??= siraqCsara(kek.kek, kek.siraq, sefakKef);
	const siraqKekK2f = ( kekHate, sefakKef, saxeniKek, nekant2 ) => {
		const { saxeni, lha } = kekHate;
		const kekSaxeni = Math.max(saxeni, saxeniKek);
		const kekNekant2 = Math.min(saxeni + lha, nekant2);
		const kekLha = kekNekant2 - kekSaxeni;
		if ( kekLha >= lha - 0o1 / 0o2 || kekLha < -siraqPuf2 ) return;
		if ( !kekHate.kuba && !kekHate.xez ) {
			for ( const sost2Kek of siraqSost2(kekHate, sefakKef) ) siraqKekK2f(sost2Kek, sefakKef, saxeniKek, nekant2);
			return;
		}
		const m2m2 = !kekHate.kuba && lha <= siraqPuf2 * 0o3 ? lha : Math.max(kekHate.kuba && kekHate.xez ? lha - kekHate.qaqun2[0o0] - kekHate.qaqun2[0o1] : 0o0, Math.min(lha, siraqM2m2));
		const pal6 = Math.min(0o1, Math.max(0o0, kekLha / m2m2));
		const kantoLha = Math.max(kekLha, m2m2);
		const sost2 = ( kekSaxeni + kekNekant2 ) / 0o2 - saxeni;
		const kantoSoza = kekHate.kuba && kekHate.xez ? ( lha - kantoLha ) / 0o2 : Math.min(lha - kantoLha, Math.max(0o0, sost2 - kantoLha / 0o2));
		let iitbe = null;
		if ( kekHate.kuba ) {
			const iitbePuf2 = Math.min(kantoLha, kekHate.sost2) / 0o2;
			const puf2 = Math.min(lha, siraqPuf2);
			const iitbePal6 = Math.min(0o1, Math.max(0o0, puf2 > m2m2 ? ( puf2 - kantoLha ) / ( puf2 - m2m2 ) : ( 0o1 - pal6 ) * 0o2));
			const [ sozaCtama, sozaPtama, psazPtama, psazCtama ] = kekHate.iitbe;
			const iitbeHat = sefakKef === siraqSefakHate.cepu ? [ sozaCtama + psazCtama, sozaPtama + psazPtama ] : [ sozaCtama + sozaPtama, psazCtama + psazPtama ];
			const iitbeM2m2 = Math.min(0o1, kantoLha / Math.max(0o1, ...iitbeHat));
			iitbe = kekHate.iitbe.map(( hat ) => hat * iitbeM2m2 + ( iitbePuf2 - hat * iitbeM2m2 ) * iitbePal6 ** 0o2);
		}
		siraqSefakK2f(kekHate, sefakKef, sost2 - lha / 0o2 - ( kantoSoza + kantoLha / 0o2 - lha / 0o2 ) * pal6, pal6, kantoSoza, lha - kantoSoza - kantoLha, iitbe);
		if ( pal6 <= 0o0 ) return;
		const iitbeKek = iitbe || kekHate.iitbe;
		const sozaKek = saxeni < saxeniKek ? kekSaxeni + Math.min(siraqIitbeQaqun2(siraqIitbeKanto(iitbeKek, sefakKef, false), kekHate.qaqun2[0o0], saxeniKek - saxeni), kekLha / 0o4) : saxeni;
		const psazKek = saxeni + lha > nekant2 ? kekNekant2 - Math.min(siraqIitbeQaqun2(siraqIitbeKanto(iitbeKek, sefakKef, true), kekHate.qaqun2[0o1], saxeni + lha - nekant2), kekLha / 0o4) : saxeni + lha;
		for ( const sost2Kek of siraqSost2(kekHate, sefakKef) ) siraqKekK2f(sost2Kek, sefakKef, sozaKek, psazKek);
	};
	const siraqKekQun2 = ( kek ) => {
		for ( const kanto of [ "translate", "scale", "opacity", "clip-path", "border-radius", "--siraqKanto", "--siraqIitbe" ] ) kek.style.removeProperty(kanto);
		delete kek.dataset.siraqKanto;
	};
	const siraqQun2 = () => {
		const pse12KekSaxe = pse12Kek.disabled;
		pse12Kek.disabled = false;
		for ( const siraqKef of siraqHate.values() ) for ( const kek of siraqKef.k2f.keys() ) siraqKekQun2(kek);
		siraqHate.clear();
		if ( !pse12KekSaxe ) return;
		getComputedStyle(document.body).borderRadius;
		pse12Kek.disabled = true;
	};
	const siraqVecax2l = ( siraq ) => {
		let siraqKef = siraqHate.get(siraq);
		if ( !siraqKef ) {
			const { cepu, tapu } = siraqSefakHate;
			const sefakKef = siraq[tapu.hat] - siraq[tapu.kuba] > siraq[cepu.hat] - siraq[cepu.kuba] ? tapu : cepu;
			const hac0zani = getComputedStyle(siraq);
			const qaqun2Kek = sefakKef.qaqun2.map(( kanto ) => parseFloat(hac0zani[kanto]) || 0o0);
			if ( siraq === document.body ) {
				const caqaxaQaqun2 = parseFloat(kuba.style.getPropertyValue("--caqaxak2p2Qaqun2")) || 0o0;
				if ( kuba.dataset.caqaxak2p2 === "portrait" && sefakKef === cepu ) qaqun2Kek[0o1] -= caqaxaQaqun2;
				if ( kuba.dataset.caqaxak2p2 === "landscape" && sefakKef === tapu ) qaqun2Kek[0o0] -= caqaxaQaqun2;
			}
			const csaraKek = siraqCsara(siraq, siraq, sefakKef);
			const kantoKek = [ Math.min(...csaraKek.map(( kek ) => kek.saxeni)), Math.max(...csaraKek.map(( kek ) => kek.saxeni + kek.lha)) ];
			siraqKef = { sefak: sefakKef, qaqun2: qaqun2Kek, csara: csaraKek, kanto: kantoKek, iitbe: iitbeK2fe(hac0zani), k2f: new Map(), falkefu: sefakKef === cepu ? siraq.querySelector(":scope > .falkefucak2ba") : null, qoqun2: parseFloat(hac0zani.rowGap) || 0o0 };
			siraqHate.set(siraq, siraqKef);
		}
		const { sefak, qaqun2, csara, kanto, iitbe, k2f, falkefu, qoqun2 } = siraqKef;
		const raqa = siraq[sefak.raqa];
		const sozaKek = raqa + qaqun2[0o0];
		const psazKek = raqa + siraq[sefak.kuba] - qaqun2[0o1];
		const soza = raqa + siraqIitbeQaqun2(siraqIitbeKanto(iitbe, sefak, false), qaqun2[0o0], Math.max(0o0, sozaKek - kanto[0o0]));
		let psaz = psazKek + qaqun2[0o1] - siraqIitbeQaqun2(siraqIitbeKanto(iitbe, sefak, true), qaqun2[0o1], Math.max(0o0, kanto[0o1] - psazKek));
		if ( falkefu && falkefu.offsetTop + falkefu.offsetHeight >= psaz - 0o1 ) psaz = falkefu.offsetTop - qoqun2 + 0o1;
		siraqK2fSaxeHate = k2f;
		siraqK2fHate = siraqKef.k2f = new Map();
		for ( const kekHate of csara ) siraqKekK2f(kekHate, sefak, soza, psaz);
		for ( const kek of siraqK2fSaxeHate.keys() ) siraqKekQun2(kek);
	};
	const siraqSaxe = () => {
		siraqVecax2l(document.body);
		for ( const sozanu of document.querySelectorAll(".sozanu, .cakaxa, [data-siraq]") ) siraqVecax2l(sozanu);
	};
	document.addEventListener("scroll", ( qucal ) => {
		const siraq = qucal.target === document ? document.body : qucal.target;
		if ( siraq instanceof HTMLElement && !siraq.matches("textarea, input, [contenteditable]") ) siraqVecax2l(siraq);
	}, { capture: true, passive: true });
	const lhaHate = new WeakMap();
	const lhaK2f = ( kek ) => {
		if ( kek.offsetWidth && kek.offsetHeight ) return [ kek.offsetWidth, kek.offsetHeight ];
		const sefak = kek.getBoundingClientRect();
		return [ kek.offsetWidth || sefak.width, kek.offsetHeight || sefak.height ];
	};
	const iitbeSefakHate = [ "Top", "Right", "Bottom", "Left" ];
	const iitbeRaqaK2f = ( p2saSefak, sefak ) => [ sefak.top - p2saSefak.top, p2saSefak.right - sefak.right, p2saSefak.bottom - sefak.bottom, sefak.left - p2saSefak.left ];
	const iitbePxK2f = ( csara ) => csara.map(( hat ) => hat + "px").join(" ");
	const iitbeKekHate = new WeakMap();
	const iitbeK2fHate = new Map();
	const sukfiiqHate = new Map();
	const k2fVam2m2 = window.matchMedia("(prefers-reduced-motion: reduce)");
	const iitbeHac0zani = ( kek ) => {
		const { backgroundColor, borderColor, borderRadius } = getComputedStyle(kek);
		return { backgroundColor, borderColor, borderRadius };
	};
	const sukfiiqSaxe = ( kek ) => {
		if ( !iitbeKekHate.has(kek) || sukfiiqHate.has(kek) ) return;
		const hac0zani = iitbeHac0zani(kek);
		sukfiiqHate.set(kek, iitbeK2fHate.has(kek) ? hac0zani : { ...hac0zani, borderRadius: iitbeKekHate.get(kek) });
	};
	const iitbeK2fSaxe = () => {
		for ( const [ kek, k2f ] of iitbeK2fHate ) {
			sukfiiqSaxe(kek);
			k2f.cancel();
		}
		iitbeK2fHate.clear();
	};
	const iitbeK2f = ( hac0zaniCsara ) => {
		const duration = parseFloat(getComputedStyle(kuba).getPropertyValue("--pse12_puf2")) * 0o1750 || 0o0;
		for ( const [ kek, saxeniKek, tlakakKek ] of hac0zaniCsara ) {
			const k2f = kek.animate([ saxeniKek, tlakakKek ], { duration, easing: "ease" });
			iitbeK2fHate.set(kek, k2f);
			k2f.onfinish = () => {
				if ( iitbeK2fHate.get(kek) === k2f ) iitbeK2fHate.delete(kek);
			};
		}
	};
	const iitbeVecax2l = () => {
		iitbeK2fSaxe();
		pse12Kek.disabled = false;
		siraqQun2();
		const hac0zaniCsara = new Map();
		const csara = [];
		for ( const kek of kekCsara() ) {
			const hac0zaniKek = getComputedStyle(kek);
			hac0zaniCsara.set(kek, hac0zaniKek);
			const [ welaKek, lha ] = lhaK2f(kek);
			lhaHate.set(kek, welaKek + " " + lha);
			if ( !welaKek || !lha || hac0zaniKek.borderRadius === "0px" ) continue;
			const sefakKek = kek.getBoundingClientRect();
			csara.push({ kek, hac0zani: hac0zaniKek, sefak: sefakKek, pal6: welaKek / sefakKek.width, sost2: Math.min(welaKek, lha), kekIitbe: {}, iitbeHate: null, sost2Csara: [] });
		}
		const sefakHate = new Map(csara.map(( xezHate ) => [ xezHate.kek, xezHate ]));
		for ( const xezHate of csara ) {
			for ( const ksaka in iitbeHunaniHate ) {
				if ( !iitbeHunaniHate[ksaka] ) continue;
				xezHate.kekIitbe[ksaka] = iitbeHunaniHate[ksaka].map(( { wela, qun2 } ) => Math.min(xezHate.sost2 * wela, qun2));
				iitbeSaxeKek(xezHate.kek, ksaka, iitbePxK2f(xezHate.kekIitbe[ksaka]));
			}
		}
		for ( const xezHate of csara ) {
			xezHate.iitbeHate = iitbeK2fe(xezHate.hac0zani);
			if ( xezHate.iitbeHate.every(( hat ) => !hat) ) continue;
			for ( let p2sa = xezHate.kek.parentElement; p2sa; p2sa = p2sa.parentElement ) sefakHate.get(p2sa)?.sost2Csara.push(xezHate);
		}
		const ceme = ( xez, qun2Xez ) => {
			for ( let xezTbo = xez; xezTbo && xezTbo !== qun2Xez; xezTbo = xezTbo.parentElement ) {
				const hac0zaniKek = hac0zaniCsara.get(xezTbo);
				if ( hac0zaniKek && ( hac0zaniKek.display === "none" || hac0zaniKek.visibility === "hidden" || parseFloat(hac0zaniKek.opacity) === 0o0 ) ) return false;
			}
			return true;
		};
		const saxeCsara = [];
		for ( const xezHate of csara.reverse() ) {
			const { kek, hac0zani, sefak, pal6, kekIitbe, iitbeHate, sost2Csara } = xezHate;
			if ( !sost2Csara.length ) continue;
			const qaqun2 = iitbeSefakHate.map(( kanto ) => ( parseFloat(hac0zani["border" + kanto + "Width"]) || 0o0 ) + qaqun2K2f(kek, hac0zani, "padding" + kanto));
			const qun2Iitbe = iitbeHate.map(() => -0o1);
			for ( const sost2Hate of sost2Csara ) {
				const raqa = iitbeRaqaK2f(sefak, sost2Hate.sefak).map(( hat ) => hat * pal6);
				const ts2ke = raqa.map(( hat, n2k ) => Math.abs(hat - qaqun2[n2k]) <= 0o2);
				if ( !ts2ke[0o1] && !ts2ke[0o3] || !ceme(sost2Hate.kek, kek) ) continue;
				const flak = sost2Hate.kek.classList.contains("flak");
				sost2Hate.iitbeHate.forEach(( hat, n2k ) => {
					const cepu = n2k < 0o2 ? 0o0 : 0o2;
					const tapu = n2k % 0o3 ? 0o1 : 0o3;
					if ( !ts2ke[tapu] || !flak && !ts2ke[cepu] ) return;
					qun2Iitbe[n2k] = Math.max(qun2Iitbe[n2k], hat + ( flak ? raqa[tapu] : Math.min(raqa[tapu], raqa[cepu]) ));
				});
			}
			const k2fIitbe = iitbeHate.map(( hat, n2k ) => qun2Iitbe[n2k] < 0o0 ? hat : Math.min(hat, qun2Iitbe[n2k]));
			if ( k2fIitbe.every(( hat, n2k ) => hat === iitbeHate[n2k]) ) continue;
			const ksakaCsara = Object.keys(kekIitbe).filter(( ksaka ) => iitbeHate.every(( hat, n2k ) => Math.abs(hat - kekIitbe[ksaka][n2k]) < 0o3 / 0o4));
			xezHate.iitbeHate = k2fIitbe;
			for ( const ksakaKek of ksakaCsara ) saxeCsara.push([ kek, ksakaKek, iitbePxK2f(k2fIitbe) ]);
		}
		for ( const saxe of saxeCsara ) iitbeSaxeKek(...saxe);
		for ( const xezHate of csara ) iitbeKekHate.set(xezHate.kek, iitbePxK2f(xezHate.iitbeHate));
		siraqSaxe();
		const iitbeK2fCsara = [];
		for ( const [ kek, saxeniKek ] of k2fVam2m2.matches ? [] : sukfiiqHate ) {
			if ( !kek.isConnected || kek.style.borderRadius ) continue;
			const tlakakKek = { ...iitbeHac0zani(kek), borderRadius: iitbeKekHate.get(kek) };
			if ( Object.keys(tlakakKek).some(( ksaka ) => tlakakKek[ksaka] !== saxeniKek[ksaka]) ) iitbeK2fCsara.push([ kek, saxeniKek, tlakakKek ]);
		}
		sukfiiqHate.clear();
		pse12Kek.disabled = true;
		iitbeK2f(iitbeK2fCsara);
	};
	let iitbeQun2 = false;
	const iitbeSaxe = () => {
		if ( iitbeQun2 ) return;
		iitbeQun2 = true;
		requestAnimationFrame(() => {
			iitbeQun2 = false;
			iitbeVecax2l();
		});
	};
	const iitbeHateCsara = new WeakSet();
	const iitbeVecax2lKek = typeof ResizeObserver === "function" ? new ResizeObserver(( csara ) => {
		if ( csara.some(( { target } ) => lhaHate.get(target) !== lhaK2f(target).join(" ")) ) iitbeSaxe();
	}) : null;
	const iitbeKekQun2 = ( xez ) => {
		if ( !xez || xez.nodeType !== 0o1 || !iitbeVecax2lKek || iitbeHateCsara.has(xez) ) return;
		iitbeHateCsara.add(xez);
		iitbeVecax2lKek.observe(xez);
	};
	const ariibaHate = new WeakMap();
	const ariibaRaqaQun2 = ( ariiba, { csara } ) => {
		for ( const kek of csara ) kek.style.gridArea = "";
		ariiba.style.rowGap = ariiba.style.gridAutoRows = "";
	};
	const ariibaRaqa = ( ariiba ) => {
		const hac0zani = getComputedStyle(ariiba);
		const csara = [ ...ariiba.children ].filter(( kek ) => kek.offsetWidth && kek.offsetHeight);
		let hate = ariibaHate.get(ariiba);
		if ( hate && ( hate.csara.length !== csara.length || csara.some(( kek, n2k ) => kek !== hate.csara[n2k]) ) ) {
			ariibaRaqaQun2(ariiba, hate);
			ariibaHate.delete(ariiba);
			hate = null;
		}
		if ( !csara.length || hac0zani.display !== "grid" || ariiba.matches(".er2ha > ariiba") ) return;
		if ( !hate ) {
			const hatKek = new Set(csara.filter(( kek ) => getComputedStyle(kek).gridColumnEnd === "-1"));
			if ( csara.some(( kek ) => !hatKek.has(kek) && !kek.matches("thala, ciihii, .flak")) ) return;
			hate = { csara, hatKek, kantaPal6: 0o0, k2f: "", kanta: new Map(), qaqun2: parseFloat(hac0zani.rowGap) || 0o0, ceme: false };
			ariibaHate.set(ariiba, hate);
		}
		const cepu = !hac0zani.writingMode.startsWith("horizontal");
		const k2f = hac0zani.writingMode + ( cepu ? ariiba.clientHeight : ariiba.clientWidth );
		if ( k2f !== hate.k2f ) ariibaRaqaQun2(ariiba, hate);
		hate.k2f = k2f;
		const kantaPal6 = Math.max(0o1, Math.min(hac0zani.gridTemplateColumns.split(" ").length, csara.length - hate.hatKek.size));
		if ( kantaPal6 !== hate.kantaPal6 ) hate.ceme = false;
		hate.kantaPal6 = kantaPal6;
		const kantoK2f = kuba.dataset.c2w2q === "horizontal-bt";
		if ( kantaPal6 === 0o1 && !kantoK2f ) return ariibaRaqaQun2(ariiba, hate);
		const { qaqun2 } = hate;
		const lhaCsara = new Array(kantaPal6).fill(0o0);
		const raqaCsara = csara.map(( kek ) => {
			const lha = cepu ? kek.offsetWidth : kek.offsetHeight;
			const hat = hate.hatKek.has(kek);
			const hatLha = Math.max(...lhaCsara);
			const kanta = hat ? 0o0 : hate.ceme ? hate.kanta.get(kek) : lhaCsara.indexOf(Math.min(...lhaCsara));
			const raqa = hat ? hatLha : lhaCsara[kanta];
			if ( hat ) lhaCsara.fill(raqa + lha + qaqun2);
			else lhaCsara[kanta] = raqa + lha + qaqun2;
			hate.kanta.set(kek, kanta);
			return { kek, lha, hat, kanta, raqa };
		});
		const sefini = Math.max(...lhaCsara) - qaqun2;
		ariiba.style.rowGap = "0px";
		ariiba.style.gridAutoRows = "1px";
		for ( const { kek, lha, hat, kanta, raqa } of raqaCsara ) {
			const saxeniKek = ( kantoK2f ? sefini - raqa - lha : raqa ) + 0o1;
			const k2fRaqa = `${ saxeniKek } / ${ hat ? 0o1 : kanta + 0o1 } / span ${ lha } / ${ hat ? "-1" : "auto" }`;
			if ( kek.style.gridArea !== k2fRaqa ) kek.style.gridArea = k2fRaqa;
		}
	};
	const ariibaQun2 = new Set();
	const ariibaSaxe = ( ariiba ) => {
		if ( !ariiba ) return;
		if ( !ariibaQun2.size ) requestAnimationFrame(() => {
			const csara = [ ...ariibaQun2 ];
			ariibaQun2.clear();
			csara.forEach(ariibaRaqa);
		});
		ariibaQun2.add(ariiba);
	};
	const ariibaVecax2lKek = typeof ResizeObserver === "function" ? new ResizeObserver(( csara ) => {
		for ( const { target } of csara ) ariibaSaxe(target.closest("ariiba"));
	}) : null;
	const ariibaKekQun2 = ( ariiba ) => {
		if ( !ariibaVecax2lKek ) return;
		ariibaRaqa(ariiba);
		ariibaVecax2lKek.observe(ariiba);
		for ( const kek of ariiba.children ) ariibaVecax2lKek.observe(kek);
	};
	for ( const saxeKek of [ "pointerdown", "keydown" ] ) document.addEventListener(saxeKek, ( qucal ) => {
		const hate = ariibaHate.get(qucalKek(qucal, "ariiba"));
		if ( hate ) hate.ceme = true;
	}, { capture: true, passive: true });
	saxeni(() => {
		kekCsara().forEach(iitbeKekQun2);
		document.querySelectorAll("ariiba").forEach(ariibaKekQun2);
		iitbeSaxe();
	});
	window.addEventListener("resize", iitbeSaxe, { passive: true });
	if ( typeof MutationObserver === "function" ) {
		const xezVecax2lKek = new MutationObserver(( xezSaxeCsara ) => {
			let saxeIitbe = false;
			for ( const xezSaxe of xezSaxeCsara ) {
				if ( xezSaxe.type === "childList" && xezSaxe.target.localName === "ariiba" ) ariibaKekQun2(xezSaxe.target);
				if ( xezSaxe.type === "attributes" ) {
					const sukfiiq = ( xezSaxe.oldValue || "" ).split(/\s+/).includes("sukf2qu_thala");
					if ( sukfiiq === xezSaxe.target.classList.contains("sukf2qu_thala") ) continue;
					saxeIitbe = true;
					[ xezSaxe.target, ...xezSaxe.target.querySelectorAll("*") ].forEach(sukfiiqSaxe);
				}
				for ( const xez of xezSaxe.addedNodes ) {
					if ( xez.nodeType !== 0o1 ) continue;
					if ( xez.localName === "ariiba" ) ariibaKekQun2(xez);
					xez.querySelectorAll("ariiba").forEach(ariibaKekQun2);
					if ( !xez.matches(iitbeS2bana) ) continue;
					saxeIitbe = true;
					iitbeKekQun2(xez);
					for ( const sost2Xez of xez.querySelectorAll(iitbeS2bana) ) iitbeKekQun2(sost2Xez);
				}
			}
			if ( saxeIitbe ) iitbeSaxe();
		});
		xezVecax2lKek.observe(kuba, { attributeFilter: [ "class" ], attributeOldValue: true, childList: true, subtree: true });
	}

	const gaweSaxe = ( gawe ) => {
		const gaweKek = gawe === "en" ? "en" : "aih";
		if ( typeof k2regawe === "function" ) k2regawe(gaweKek);
		sukfiiqLa3e("data-gawe-saxe", gaweKek);
		cakaxaRaqa();
	};
	const cakaxaRaqa = () => {
		siraqQun2();
		document.querySelectorAll(".cakaxa > [aria-pressed=\"true\"]").forEach(( kek ) => {
			const kuba = kek.parentElement.getBoundingClientRect();
			const weh2 = kek.getBoundingClientRect();
			kek.parentElement.scrollBy({
				left: weh2.left + weh2.width / 0o2 - kuba.left - kuba.width / 0o2,
				top: weh2.top + weh2.height / 0o2 - kuba.top - kuba.height / 0o2,
				behavior: "instant",
			});
		});
		siraqSaxe();
	};
	const vasaxe = () => {
		const vefal = c2w2qVefal();
		sukfiiqLa3e("data-gawe-saxe", document.documentElement.lang === "en" ? "en" : "aih");
		if ( vefal.c2w2q ) c2w2qSaxe(vefal.c2w2q, vefal.s2bana, false);
		const t2l2S2yot2baVefal = t2l2Vefal();
		t2l2K2f(t2l2S2yot2baVefal.tahaq, t2l2S2yot2baVefal.s2yot2ba);
		caqaxaVefal();
		csaraSozanu();
		document.fonts.ready.then(cakaxaRaqa);
	};
	saxeni(vasaxe);
	const kp6teVasaxe = () => {
		document.querySelectorAll("maxema.kp6teQatahaq").forEach(( kp6teQatahaq ) => {
			if ( kp6teQatahaq.dataset.kp6teQatahaqSaxeni === "true" ) return;
			kp6teQatahaq.dataset.kp6teQatahaqSaxeni = "true";
			const kp6teCsara = [ ...kp6teQatahaq.querySelectorAll(":scope > .kp6teThala") ];
			const kp6teLa3e = ( kp6te ) => {
				kp6teCsara.forEach(( kp6teKek ) => {
					const sukfiiq = kp6teKek === kp6te;
					kp6teKek.classList.toggle("sukf2qu_thala", sukfiiq);
					kp6teKek.setAttribute("aria-pressed", String(sukfiiq));
				});
			};
			kp6teCsara.forEach(( kp6teKek ) => {
				kp6teKek.setAttribute("aria-pressed", String(kp6teKek.classList.contains("sukf2qu_thala")));
				ca12naK2f(kp6teKek, () => kp6teLa3e(kp6teKek));
			});
		});
	};
	saxeni(kp6teVasaxe);
	saxeni(() => {
		document.querySelectorAll("ca12na[aria-pressed]").forEach(( ca12na ) => {
			if ( ca12na.dataset.ca12naSaxeni === "true" ) return;
			ca12na.dataset.ca12naSaxeni = "true";
			ca12naK2f(ca12na, () => ca12na.setAttribute("aria-pressed", String(ca12na.getAttribute("aria-pressed") !== "true")));
		});
	});
})();
