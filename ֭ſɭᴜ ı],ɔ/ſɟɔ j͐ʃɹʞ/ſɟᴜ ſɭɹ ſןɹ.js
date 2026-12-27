( () => {
	const haxeKuba = document.documentElement;
	const haxeSaxeni = ( haxeVasaxeKek ) => {
		if ( document.readyState === "loading" ) document.addEventListener("DOMContentLoaded", haxeVasaxeKek, { once: true });
		else haxeVasaxeKek();
	};
	const haxeCa12naK2f = ( haxeKek, haxeLa3e ) => {
		if ( !haxeKek.hasAttribute("role") ) haxeKek.setAttribute("role", "button");
		if ( !haxeKek.hasAttribute("tabindex") ) haxeKek.setAttribute("tabindex", "0");
		haxeKek.addEventListener("click", ( haxeSaxe ) => {
			const haxeCa12naKek = haxeSaxe.target.closest("button, a");
			if ( haxeCa12naKek && haxeCa12naKek !== haxeKek && haxeKek.contains(haxeCa12naKek) ) return;
			haxeLa3e();
		});
		haxeKek.addEventListener("keydown", ( haxeSaxe ) => {
			if ( haxeSaxe.target !== haxeKek || haxeSaxe.key !== "Enter" && haxeSaxe.key !== " " ) return;
			haxeSaxe.preventDefault();
			haxeLa3e();
		});
	};
	const haxeQun2 = ( sozanuTol6 ) => {
		document.querySelectorAll(".sozanu.a3e").forEach(( sozanu ) => {
			if ( sozanu === sozanuTol6 ) return;
			if ( sozanu.classList.contains("haxeSozanu") ) sozanu.dispatchEvent(new Event("haxeSozanuQun2"));
			else sozanu.classList.remove("a3e");
		});
	};
	window.a3esoza = ( sozanu ) => {
		if ( !sozanu ) return;
		const haxeH6w6 = !sozanu.classList.contains("a3e");
		haxeQun2(sozanu);
		sozanu.classList.toggle("a3e", haxeH6w6);
	};

	const haxeC2w2qVefal = () => {
		try {
			return {
				c2w2q: localStorage.getItem("haxeC2w2q") || "horizontal-tb",
				s2bana: localStorage.getItem("haxeS2bana") || "ltr",
			};
		} catch {
			return { c2w2q: "horizontal-tb", s2bana: "ltr" };
		}
	};
	const haxeC2w2qVe3aq = ( c2w2q, s2bana ) => {
		try {
			localStorage.setItem("haxeC2w2q", c2w2q);
			localStorage.setItem("haxeS2bana", s2bana);
		} catch {}
	};
	const haxeT2l2Vefal = () => {
		try {
			return {
				tahaq: localStorage.getItem("haxeT2l2") || "qun2",
				s2yot2ba: localStorage.getItem("haxeT2l2S2yot2ba") || "t2l2",
			};
		} catch {
			return { tahaq: "qun2", s2yot2ba: "t2l2" };
		}
	};
	const haxeT2l2Ve3aq = ( tahaq, s2yot2ba ) => {
		try {
			localStorage.setItem("haxeT2l2", tahaq);
			localStorage.setItem("haxeT2l2S2yot2ba", s2yot2ba);
		} catch {}
	};
	const haxeT2l2La3e = ( tahaq, s2yot2ba ) => {
		document.querySelectorAll("[data-t2l2-tahaq]").forEach(( kek ) => {
			kek.setAttribute("aria-pressed", kek.dataset.t2l2Tahaq === tahaq ? "true" : "false");
		});
		document.querySelectorAll("[data-t2l2-s2yot2ba]").forEach(( kek ) => {
			kek.setAttribute("aria-pressed", kek.dataset.t2l2S2yot2ba === s2yot2ba ? "true" : "false");
		});
	};
	const haxeT2l2K2f = ( tahaq, s2yot2ba ) => {
		if ( tahaq === "tahaq" ) {
			haxeKuba.dataset.t2l2 = "tahaq";
			haxeKuba.dataset.t2l2S2yot2ba = s2yot2ba === "kek" ? "kek" : "t2l2";
		} else {
			delete haxeKuba.dataset.t2l2;
			delete haxeKuba.dataset.t2l2S2yot2ba;
		}
		haxeT2l2La3e(tahaq, s2yot2ba);
	};
	const haxeS2banaK2f = ( kek, c2w2q, s2bana ) => {
		if ( s2bana ) haxeKuba.dir = s2bana;
		if ( kek === document.body ) {
			if ( c2w2q ) haxeKuba.dataset.c2w2q = c2w2q;
			if ( s2bana ) haxeKuba.dataset.s2bana = s2bana;
		}
		if ( !kek ) return;
		const haxeC2w2qBt = c2w2q === "horizontal-bt";
		const haxeC2w2qTb = c2w2q === "horizontal-tb";
		if ( c2w2q ) {
			kek.style.writingMode = haxeC2w2qBt || haxeC2w2qTb ? "horizontal-tb" : c2w2q;
			kek.style.flexDirection = haxeC2w2qBt ? "column-reverse" : kek === document.body && haxeC2w2qTb ? "column" : "";
		}
		if ( s2bana ) kek.dir = s2bana;
	};
	const haxeC2w2qK2fe = ( c2w2q, s2bana ) => {
		const haxeCepu = c2w2q !== "horizontal-tb" && c2w2q !== "horizontal-bt";
		const haxePtama = haxeCepu ? c2w2q === "vertical-rl" || c2w2q === "sideways-rl" : s2bana === "rtl";
		const haxePsaz = c2w2q === "sideways-rl" || c2w2q === "sideways-lr" || c2w2q === "horizontal-bt";
		return { cepu: haxeCepu, ptama: haxePtama, psaz: haxePsaz };
	};
	const haxeC2w2qLa3e = ( c2w2q, s2bana ) => {
		document.querySelectorAll("[data-c2w2q]").forEach(( kek ) => {
			kek.setAttribute("aria-pressed", kek.dataset.c2w2q === c2w2q ? "true" : "false");
		});
		document.querySelectorAll("[data-s2bana]").forEach(( kek ) => {
			kek.setAttribute("aria-pressed", kek.dataset.s2bana === s2bana ? "true" : "false");
		});
		const haxeK2f = haxeC2w2qK2fe(c2w2q, s2bana);
		document.querySelectorAll("[data-c2w2q-saxe]").forEach(( kek ) => {
			const haxeSaxe = kek.dataset.c2w2qSaxe;
			const haxeSaxeWeh2 = haxeSaxe === "cepu" ? haxeK2f.cepu : haxeSaxe === "tapu" ? !haxeK2f.cepu : haxeSaxe === "ptamasai" ? haxeK2f.ptama : haxeSaxe === "ctamasai" ? !haxeK2f.ptama : haxeSaxe === "psaz" ? haxeK2f.psaz : haxeSaxe === "soza" ? !haxeK2f.psaz : false;
			kek.setAttribute("aria-pressed", haxeSaxeWeh2 ? "true" : "false");
		});
	};
	const haxeC2w2qSaxe = ( c2w2q, s2bana, haxeVe3aq ) => {
		s2bana = haxeC2w2qK2fe(c2w2q, s2bana).ptama ? "rtl" : "ltr";
		haxeS2banaK2f(document.body, c2w2q, s2bana);
		if ( haxeCaqaxaQun2 ) haxeCaqaxaQun2();
		const haxeSaxeKek = document.getElementById("haxeS2banaKanta");
		if ( haxeSaxeKek ) haxeS2banaK2f(haxeSaxeKek, c2w2q, s2bana);
		if ( haxeVe3aq ) haxeC2w2qVe3aq(c2w2q, s2bana);
		haxeC2w2qLa3e(c2w2q, s2bana);
	};

	const haxeC2w2qSefak = {
		cepu: [ 0o0, true ],
		tapu: [ 0o0, false ],
		ptamasai: [ 0o1, true ],
		ctamasai: [ 0o1, false ],
		psaz: [ 0o2, true ],
		soza: [ 0o2, false ],
	};
	const haxeSaxeK2fe = ( haxeSaxe ) => {
		const haxeKek = haxeC2w2qSefak[haxeSaxe];
		if ( !haxeKek ) return;
		const haxeVefal = haxeC2w2qVefal();
		const haxeK2f = haxeC2w2qK2fe(haxeVefal.c2w2q, haxeVefal.s2bana);
		if ( haxeKek[0o0] === 0o0 ) {
			haxeK2f.cepu = haxeKek[0o1];
			haxeK2f.psaz = false;
		} else if ( haxeKek[0o0] === 0o1 ) {
			haxeK2f.ptama = haxeKek[0o1];
		} else {
			haxeK2f.psaz = haxeKek[0o1];
		}
		const haxeC2w2q = !haxeK2f.cepu ? haxeK2f.psaz ? "horizontal-bt" : "horizontal-tb" : !haxeK2f.psaz ? haxeK2f.ptama ? "vertical-rl" : "vertical-lr" : haxeK2f.ptama ? "sideways-rl" : "sideways-lr";
		const haxeS2bana = haxeK2f.ptama ? "rtl" : "ltr";
		haxeC2w2qSaxe(haxeC2w2q, haxeS2bana, true);
	};

	let haxeCaqaxaVecax2l = null;
	let haxeCaqaxaQun2 = null;
	const haxeCaqaxaVefal = () => {
		if ( haxeCaqaxaVecax2l ) return;
		const haxeCaqaxaKek = document.getElementById("haxeCaqaxak2p2");
		if ( !haxeCaqaxaKek ) return;
		const haxeCaqaxaQaqun2 = parseFloat(getComputedStyle(haxeKuba).getPropertyValue("--qaqun2_puf2")) || 0o20;
		let haxeKekQun2 = false;
		const haxeTapuWes = window.matchMedia("(orientation: landscape)");
		let haxeCa1araK2f = "";
		haxeCaqaxaVecax2l = () => {
			haxeKekQun2 = false;
			const haxeTapu = haxeTapuWes.matches;
			const haxeWela = haxeCaqaxaKek.offsetWidth;
			const haxeLha = haxeCaqaxaKek.offsetHeight;
			const haxeK2f = [ haxeWela, haxeLha, haxeTapu ].join("|");
			if ( haxeK2f === haxeCa1araK2f ) return;
			haxeCa1araK2f = haxeK2f;
			const haxeQo = haxeKuba.style;
			haxeQo.setProperty("--caqaxak2p2Qaqun2", ( haxeTapu ? haxeWela : haxeLha ) + haxeCaqaxaQaqun2 + "px");
			haxeQo.setProperty("--caqaxak2p2Wela", haxeWela + "px");
			haxeQo.setProperty("--caqaxak2p2Lha", haxeLha + "px");
			haxeKuba.dataset.caqaxak2p2 = haxeTapu ? "landscape" : "portrait";
		};
		haxeCaqaxaQun2 = () => {
			if ( haxeKekQun2 ) return;
			haxeKekQun2 = true;
			requestAnimationFrame(haxeCaqaxaVecax2l);
		};
		window.addEventListener("resize", haxeCaqaxaQun2, { passive: true });
		window.addEventListener("orientationchange", haxeCaqaxaQun2, { passive: true });
		window.addEventListener("load", haxeCaqaxaQun2, { once: true });
		if ( document.fonts && document.fonts.ready ) document.fonts.ready.then(haxeCaqaxaQun2);
		if ( typeof ResizeObserver === "function" ) {
			new ResizeObserver(haxeCaqaxaQun2).observe(haxeCaqaxaKek);
		}
		haxeCaqaxaVecax2l();
	};

	const haxeK61e = ( ca1araKek ) => {
		const haxeAraq = ca1araKek.options[ca1araKek.selectedIndex] || ca1araKek.options[0o0];
		return haxeAraq ? haxeAraq.textContent || haxeAraq.label || haxeAraq.dataset.oskakefani || "" : "";
	};
	const haxeKefani = ( haxeKef ) => {
		const gawe = typeof kxesuGawe === "string" ? kxesuGawe : document.documentElement.lang || "aih";
		const haxeSkakefani = typeof skakefani !== "undefined" ? skakefani : null;
		return haxeSkakefani && haxeSkakefani[gawe] && haxeSkakefani[gawe][haxeKef] || haxeSkakefani && haxeSkakefani.aih && haxeSkakefani.aih[haxeKef] || haxeKef;
	};
	const haxeCa1araSozanu = () => {
		const haxeSozanuCa1araWes = new Map();
		let haxeH6w6Ca1ara = null;
		const haxeVacepuK2f = () => {
			if ( typeof vacepu !== "function" ) return;
			vacepu("cepufal");
			vacepu("aih");
		};
		const haxeK61eK2f = ( ca1araKek ) => {
			const haxeKek = haxeSozanuCa1araWes.get(ca1araKek);
			if ( !haxeKek ) return;
			haxeKek.saxe.textContent = haxeK61e(ca1araKek);
			haxeVacepuK2f();
		};
		const haxeCa1araQun2 = ( ca1araKek ) => {
			const haxeKek = haxeSozanuCa1araWes.get(ca1araKek);
			if ( !haxeKek ) return;
			haxeKek.sozanu.classList.remove("a3e");
			haxeKek.saxe.setAttribute("aria-expanded", "false");
			ca1araKek.setAttribute("aria-expanded", "false");
			if ( haxeH6w6Ca1ara === ca1araKek ) haxeH6w6Ca1ara = null;
		};
		const haxeQun2Ca1ara = ( ca1araKekTol6 ) => {
			for ( const ca1araKek of haxeSozanuCa1araWes.keys() ) {
				if ( ca1araKek !== ca1araKekTol6 ) haxeCa1araQun2(ca1araKek);
			}
		};
		const haxeCa1araH6w6K2f = ( ca1araKek ) => {
			const haxeKek = haxeSozanuCa1araWes.get(ca1araKek);
			if ( !haxeKek || ca1araKek.disabled ) return;
			if ( haxeH6w6Ca1ara === ca1araKek ) {
				haxeCa1araQun2(ca1araKek);
				return;
			}
			haxeQun2Ca1ara(ca1araKek);
			haxeQun2(haxeKek.sozanu);
			const haxeSozanuKek = haxeKek.sozanu;
			haxeSozanuKek.textContent = "";
			const haxeKekCa1ara = [];
			let haxeK21eniKek = null;
			Array.from(ca1araKek.options).forEach(( araq, haxeN2k ) => {
				const haxeSaxeKek = document.createElement("button");
				haxeSaxeKek.type = "button";
				haxeSaxeKek.setAttribute("role", "option");
				const haxeK2f = haxeN2k === ca1araKek.selectedIndex;
				haxeSaxeKek.setAttribute("aria-selected", haxeK2f ? "true" : "false");
				haxeSaxeKek.textContent = araq.textContent || araq.label || araq.dataset.oskakefani || "";
				haxeKekCa1ara.push(haxeSaxeKek);
				haxeSozanuKek.appendChild(haxeSaxeKek);
				if ( haxeK2f ) haxeK21eniKek = haxeSaxeKek;
			});
			haxeKek.ca1ara = haxeKekCa1ara;
			haxeVacepuK2f();
			haxeSozanuKek.classList.add("a3e");
			haxeKek.saxe.setAttribute("aria-expanded", "true");
			ca1araKek.setAttribute("aria-expanded", "true");
			haxeH6w6Ca1ara = ca1araKek;
			haxeK21eniKek?.focus({ preventScroll: true });
		};
		document.querySelectorAll("select").forEach(( ca1araKek ) => {
			if ( haxeSozanuCa1araWes.has(ca1araKek) ) return;
			const haxeSaxeKek = document.createElement("button");
			haxeSaxeKek.type = "button";
			haxeSaxeKek.setAttribute("aria-haspopup", "listbox");
			haxeSaxeKek.setAttribute("aria-expanded", "false");
			ca1araKek.parentNode.insertBefore(haxeSaxeKek, ca1araKek);
			ca1araKek.hidden = true;
			ca1araKek.style.display = "none";
			ca1araKek.tabIndex = -0o1;
			ca1araKek.setAttribute("aria-hidden", "true");
			const haxeSozanuKek = document.createElement("thala");
			haxeSozanuKek.className = "sozanu haxeSozanu n2tase";
			haxeSozanuKek.setAttribute("role", "listbox");
			const haxeK61eKek = ca1araKek.getAttribute("aria-label");
			if ( haxeK61eKek ) {
				haxeSozanuKek.setAttribute("aria-label", haxeK61eKek);
				haxeSaxeKek.setAttribute("aria-label", haxeK61eKek);
			}
			document.body.appendChild(haxeSozanuKek);
			const haxeKek = { sozanu: haxeSozanuKek, saxe: haxeSaxeKek, ca1ara: [] };
			haxeSozanuCa1araWes.set(ca1araKek, haxeKek);
			haxeK61eK2f(ca1araKek);
			haxeSozanuKek.addEventListener("haxeSozanuQun2", () => haxeCa1araQun2(ca1araKek));
			haxeSaxeKek.addEventListener("click", ( qucal ) => {
				qucal.preventDefault();
				haxeCa1araH6w6K2f(ca1araKek);
			});
			haxeSaxeKek.addEventListener("keydown", ( qucal ) => {
				if ( qucal.key === "ArrowDown" || qucal.key === "ArrowUp" ) {
					qucal.preventDefault();
					if ( haxeH6w6Ca1ara !== ca1araKek ) haxeCa1araH6w6K2f(ca1araKek);
				} else if ( qucal.key === "Escape" || qucal.key === "Tab" ) {
					haxeCa1araQun2(ca1araKek);
				}
			});
			haxeSozanuKek.addEventListener("click", ( qucal ) => {
				const haxeCa12na = qucal.target instanceof Element ? qucal.target.closest("button") : null;
				if ( !haxeCa12na || !haxeSozanuKek.contains(haxeCa12na) ) return;
				qucal.preventDefault();
				qucal.stopPropagation();
				const haxeN2k = haxeKek.ca1ara.indexOf(haxeCa12na);
				if ( haxeN2k < 0o0 ) return;
				const haxeSaxeN2k = ca1araKek.selectedIndex;
				ca1araKek.selectedIndex = haxeN2k;
				haxeK61eK2f(ca1araKek);
				haxeCa1araQun2(ca1araKek);
				haxeSaxeKek.focus({ preventScroll: true });
				if ( haxeSaxeN2k !== haxeN2k ) {
					ca1araKek.dispatchEvent(new Event("input", { bubbles: true }));
					ca1araKek.dispatchEvent(new Event("change", { bubbles: true }));
				}
			});
			haxeSozanuKek.addEventListener("keydown", ( qucal ) => {
				if ( qucal.key === "Escape" ) {
					qucal.preventDefault();
					haxeCa1araQun2(ca1araKek);
					haxeSaxeKek.focus({ preventScroll: true });
					return;
				}
				if ( qucal.key === "Tab" ) {
					haxeCa1araQun2(ca1araKek);
					return;
				}
				const haxeN2k = haxeKek.ca1ara.indexOf(document.activeElement);
				let haxeAraq = -0o1;
				if ( qucal.key === "ArrowDown" || qucal.key === "ArrowRight" ) haxeAraq = haxeN2k + 0o1;
				else if ( qucal.key === "ArrowUp" || qucal.key === "ArrowLeft" ) haxeAraq = haxeN2k - 0o1;
				else if ( qucal.key === "Home" ) haxeAraq = 0o0;
				else if ( qucal.key === "End" ) haxeAraq = haxeKek.ca1ara.length - 0o1;
				if ( haxeAraq < 0o0 || haxeAraq >= haxeKek.ca1ara.length ) return;
				qucal.preventDefault();
				haxeKek.ca1ara[haxeAraq].focus({ preventScroll: true });
			});
		});
		document.addEventListener("pointerdown", ( qucal ) => {
			if ( !( qucal.target instanceof Element ) ) return;
			if ( qucal.target.closest(".sozanu, [onclick]") ) return;
			for ( const haxeKek of haxeSozanuCa1araWes.values() ) {
				if ( haxeKek.saxe.contains(qucal.target) ) return;
			}
			haxeQun2();
		});
		document.addEventListener("keydown", ( qucal ) => {
			if ( qucal.key !== "Escape" ) return;
			if ( !haxeH6w6Ca1ara ) {
				haxeQun2();
				return;
			}
			const ca1araKek = haxeH6w6Ca1ara;
			const haxeKek = haxeSozanuCa1araWes.get(ca1araKek);
			haxeCa1araQun2(ca1araKek);
			if ( haxeKek ) haxeKek.saxe.focus({ preventScroll: true });
		});
	};
	document.addEventListener("click", ( qucal ) => {
		const haxeSaxeKek = qucal.target instanceof Element ? qucal.target.closest("[data-c2w2q-saxe]") : null;
		if ( haxeSaxeKek ) haxeSaxeK2fe(haxeSaxeKek.dataset.c2w2qSaxe);
		const haxeGaweKek = qucal.target instanceof Element ? qucal.target.closest("[data-gawe-saxe]") : null;
		if ( haxeGaweKek ) haxeGaweSaxe(haxeGaweKek.dataset.gaweSaxe);
		const haxeT2l2Kek = qucal.target instanceof Element ? qucal.target.closest("[data-t2l2-tahaq], [data-t2l2-s2yot2ba]") : null;
		if ( haxeT2l2Kek ) {
			const haxeVefal = haxeT2l2Vefal();
			const haxeTahaq = haxeT2l2Kek.dataset.t2l2Tahaq || haxeVefal.tahaq;
			const haxeS2yot2ba = haxeT2l2Kek.dataset.t2l2S2yot2ba || haxeVefal.s2yot2ba;
			haxeT2l2Ve3aq(haxeTahaq, haxeS2yot2ba);
			haxeT2l2K2f(haxeTahaq, haxeS2yot2ba);
		}
	});

	const haxeKa5ikCa1ara = ( haxeWeh2 ) => {
		const haxeKek = [...haxeWeh2.matchAll(/min\(\s*([0-9.]+)%\s*,\s*([0-9.]+)px\s*\)/g)];
		if ( haxeKek.length < 0o2 ) return null;
		const haxeCa1ara = haxeKek.map(( haxeCa1araKek ) => ({
			wela: parseFloat(haxeCa1araKek[1]) / 0o144,
			qun2: parseFloat(haxeCa1araKek[2]),
		}));
		if ( haxeCa1ara.length === 0o2 ) haxeCa1ara.push(haxeCa1ara[0o0], haxeCa1ara[0o1]);
		return haxeCa1ara.slice(0o0, 0o4);
	};
	const haxeKa5ikWes = {
		ka5ik: haxeKa5ikCa1ara(getComputedStyle(haxeKuba).getPropertyValue("--ka5ik")),
		c2q: haxeKa5ikCa1ara(getComputedStyle(haxeKuba).getPropertyValue("--c2q")),
	};
	const haxePse12Kek = document.createElement("style");
	haxePse12Kek.textContent = "*, *::before, *::after { transition: none !important; }";
	document.head.appendChild(haxePse12Kek);
	haxePse12Kek.disabled = true;
	const haxeVe3aqCa1ara = new WeakMap();
	const haxeKa5ikSaxeKek = ( kek, ksaka, haxeWeh2 ) => {
		let haxeKekWeh2 = haxeVe3aqCa1ara.get(kek);
		if ( !haxeKekWeh2 ) {
			haxeKekWeh2 = {};
			haxeVe3aqCa1ara.set(kek, haxeKekWeh2);
		}
		if ( haxeKekWeh2[ksaka] === haxeWeh2 ) return;
		haxeKekWeh2[ksaka] = haxeWeh2;
		kek.style.setProperty("--" + ksaka, haxeWeh2);
	};
	const haxeKa5ikS2bana = ":not(.cepufalxez, .cepufalxez *, svg *, script, style, option)";
	const haxeKekCa1ara = () => document.body ? [ document.body, ...document.body.querySelectorAll(haxeKa5ikS2bana) ] : [];
	const haxeSiraqPuf2 = ( parseFloat(getComputedStyle(haxeKuba).getPropertyValue("--qaqun2_puf2")) || 0o20 ) * 0o4;
	const haxeSiraqM2m2 = haxeSiraqPuf2 / 0o2;
	const haxeSiraqKekS2bana = "button, a, input, select, textarea, summary, label, p, h1, h2, h3, h4, h5, h6, img, canvas, video, iframe, cab6tem2, cat2ba";
	const haxeSiraqSefakWes = {
		cepu: { raqa: "scrollTop", kuba: "clientHeight", hat: "scrollHeight", saxeni: "offsetTop", lha: "offsetHeight", catu5ek: "clientTop", qaqun2: [ "paddingTop", "paddingBottom" ], sakHat: "overflowY" },
		tapu: { raqa: "scrollLeft", kuba: "clientWidth", hat: "scrollWidth", saxeni: "offsetLeft", lha: "offsetWidth", catu5ek: "clientLeft", qaqun2: [ "paddingLeft", "paddingRight" ], sakHat: "overflowX" },
	};
	const haxeSiraqWes = new Map();
	let haxeSiraqK2fWes = new Map();
	let haxeSiraqK2fSaxeWes = new Map();
	const haxeSiraqPx = ( haxeWeh2 ) => Math.round(haxeWeh2 * 0o10) / 0o10 + "px";
	const haxeSiraqCa1ara = ( haxeP2sa, haxeSiraq, haxeSefakKef ) => {
		const haxeCa1ara = [];
		for ( const kek of haxeP2sa.children ) {
			const haxeQo = getComputedStyle(kek);
			if ( haxeQo.display === "contents" ) haxeCa1ara.push(...haxeSiraqCa1ara(kek, haxeSiraq, haxeSefakKef));
			const haxeLha = kek[haxeSefakKef.lha];
			if ( !haxeLha || haxeQo.position !== "static" && haxeQo.position !== "relative" ) continue;
			let haxeSaxeni = 0o0;
			for ( let haxeXez = kek; haxeXez && haxeXez !== haxeSiraq; haxeXez = haxeXez.offsetParent ) {
				haxeSaxeni += haxeXez[haxeSefakKef.saxeni] + ( haxeXez === kek ? 0o0 : haxeXez[haxeSefakKef.catu5ek] );
			}
			const haxeKubaQo = parseFloat(haxeQo.borderTopLeftRadius) > 0o0 && !kek.matches("[type=\"range\"], [type=\"checkbox\"], [type=\"radio\"]") && ( haxeQo.backgroundImage !== "none" || haxeQo.backgroundColor !== "rgba(0, 0, 0, 0)" || kek.tagName === "IMG" );
			const haxeSakHat = haxeQo[haxeSefakKef.sakHat];
			const haxeXezKek = !kek.childElementCount || kek.matches(haxeSiraqKekS2bana) || haxeSakHat === "auto" || haxeSakHat === "scroll";
			haxeCa1ara.push({
				kek,
				saxeni: haxeSaxeni,
				lha: haxeLha,
				sost2: Math.min(kek.offsetWidth, kek.offsetHeight),
				kuba: haxeKubaQo,
				xez: haxeXezKek,
				catu5ek: haxeKubaQo && parseFloat(haxeQo.borderTopWidth) > 0o0,
				ka5ik: [ haxeQo.borderTopLeftRadius, haxeQo.borderTopRightRadius, haxeQo.borderBottomRightRadius, haxeQo.borderBottomLeftRadius ].map(( haxeWeh2 ) => parseFloat(haxeWeh2) || 0o0),
				qaqun2: haxeSefakKef.qaqun2.map(( haxeKanto ) => parseFloat(haxeQo[haxeKanto]) || 0o0),
				pal6: parseFloat(haxeQo.opacity),
				ca1ara: haxeXezKek ? [] : haxeSiraqCa1ara(kek, haxeSiraq, haxeSefakKef),
			});
		}
		return haxeCa1ara;
	};
	const haxeSiraqSefakK2f = ( haxeKek, haxeSefakKef, haxeRaqa, haxePal6, haxeKantoSoza, haxeKantoPsaz, haxeKa5ik ) => {
		const { kek } = haxeKek;
		const haxeKantoK2f = ( haxeSoza, haxePsaz ) => haxeSefakKef === haxeSiraqSefakWes.cepu ? haxeSiraqPx(haxeSoza) + " 0px " + haxeSiraqPx(haxePsaz) : "0px " + haxeSiraqPx(haxePsaz) + " 0px " + haxeSiraqPx(haxeSoza);
		const haxeKa5ikWeh2 = haxeKa5ik ? haxeKa5ik.map(haxeSiraqPx).join(" ") : "0px";
		const haxeRaqaWeh2 = haxeSiraqPx(haxeRaqa);
		const haxeKantoWeh2 = haxeKantoK2f(haxeKantoSoza, haxeKantoPsaz);
		const haxeK2f = [ haxeRaqaWeh2, haxePal6, haxeKantoWeh2, haxeKa5ikWeh2 ].join("|");
		const haxeSaxe = haxeSiraqK2fSaxeWes.get(kek);
		haxeSiraqK2fSaxeWes.delete(kek);
		haxeSiraqK2fWes.set(kek, haxeK2f);
		if ( haxeSaxe === haxeK2f ) return;
		const haxeQo = kek.style;
		haxeQo.translate = haxeSefakKef === haxeSiraqSefakWes.cepu ? "0px " + haxeRaqaWeh2 : haxeRaqaWeh2;
		haxeQo.scale = String(haxePal6);
		haxeQo.opacity = String(haxePal6 * haxeKek.pal6);
		haxeQo.clipPath = haxeKantoSoza || haxeKantoPsaz || haxeKa5ik ? "inset(" + haxeKantoWeh2 + " round " + haxeKa5ikWeh2 + ")" : "";
		if ( !haxeKek.catu5ek ) return;
		haxeQo.setProperty("--siraqKanto", haxeKantoK2f(haxeKantoSoza - 0o1, haxeKantoPsaz - 0o1).replaceAll(" 0px", " -1px").replace(/^0px/, "-1px"));
		haxeQo.setProperty("--siraqKa5ik", haxeKa5ikWeh2);
		if ( !haxeSaxe ) kek.dataset.siraqKanto = "";
	};
	const haxeSiraqKekK2f = ( haxeKek, haxeSefakKef, haxeSaxeni, haxeKimexo ) => {
		const { saxeni, lha } = haxeKek;
		const haxeKekSaxeni = Math.max(saxeni, haxeSaxeni);
		const haxeKekKimexo = Math.min(saxeni + lha, haxeKimexo);
		const haxeKekLha = haxeKekKimexo - haxeKekSaxeni;
		if ( haxeKekLha >= lha - 0o1 / 0o2 ) return;
		if ( !haxeKek.kuba && !haxeKek.xez ) {
			for ( const haxeSost2Kek of haxeKek.ca1ara ) haxeSiraqKekK2f(haxeSost2Kek, haxeSefakKef, haxeSaxeni, haxeKimexo);
			return;
		}
		const haxeM2m2 = !haxeKek.kuba && lha <= haxeSiraqPuf2 * 0o3 ? lha : Math.max(haxeKek.kuba && haxeKek.xez ? lha - haxeKek.qaqun2[0o0] - haxeKek.qaqun2[0o1] : 0o0, Math.min(lha, haxeSiraqM2m2));
		const haxePal6 = Math.min(0o1, Math.max(0o0, haxeKekLha / haxeM2m2));
		const haxeKantoLha = Math.max(haxeKekLha, haxeM2m2);
		const haxeSost2 = ( haxeKekSaxeni + haxeKekKimexo ) / 0o2 - saxeni;
		const haxeKantoSoza = haxeKek.kuba && haxeKek.xez ? ( lha - haxeKantoLha ) / 0o2 : Math.min(lha - haxeKantoLha, Math.max(0o0, haxeSost2 - haxeKantoLha / 0o2));
		let haxeKa5ik = null;
		if ( haxeKek.kuba ) {
			const haxeKa5ikPuf2 = Math.min(haxeKantoLha, haxeKek.sost2) / 0o2;
			const haxePuf2 = Math.min(lha, haxeSiraqPuf2);
			const haxeKa5ikPal6 = Math.min(0o1, Math.max(0o0, haxePuf2 > haxeM2m2 ? ( haxePuf2 - haxeKantoLha ) / ( haxePuf2 - haxeM2m2 ) : ( 0o1 - haxePal6 ) * 0o2));
			const [ haxeSozaCtama, haxeSozaPtama, haxePsazPtama, haxePsazCtama ] = haxeKek.ka5ik;
			const haxeKa5ikHat = haxeSefakKef === haxeSiraqSefakWes.cepu ? [ haxeSozaCtama + haxePsazCtama, haxeSozaPtama + haxePsazPtama ] : [ haxeSozaCtama + haxeSozaPtama, haxePsazCtama + haxePsazPtama ];
			const haxeKa5ikM2m2 = Math.min(0o1, haxeKantoLha / Math.max(0o1, ...haxeKa5ikHat));
			haxeKa5ik = haxeKek.ka5ik.map(( haxeHat ) => haxeHat * haxeKa5ikM2m2 + ( haxeKa5ikPuf2 - haxeHat * haxeKa5ikM2m2 ) * haxeKa5ikPal6 ** 0o2);
		}
		haxeSiraqSefakK2f(haxeKek, haxeSefakKef, haxeSost2 - lha / 0o2 - ( haxeKantoSoza + haxeKantoLha / 0o2 - lha / 0o2 ) * haxePal6, haxePal6, haxeKantoSoza, lha - haxeKantoSoza - haxeKantoLha, haxeKa5ik);
		if ( haxePal6 <= 0o0 || !haxeKek.ca1ara.length ) return;
		const haxeSozaKek = saxeni < haxeSaxeni ? haxeKekSaxeni + Math.min(haxeKek.qaqun2[0o0], haxeKekLha / 0o4) : saxeni;
		const haxePsazKek = saxeni + lha > haxeKimexo ? haxeKekKimexo - Math.min(haxeKek.qaqun2[0o1], haxeKekLha / 0o4) : saxeni + lha;
		for ( const haxeSost2Kek of haxeKek.ca1ara ) haxeSiraqKekK2f(haxeSost2Kek, haxeSefakKef, haxeSozaKek, haxePsazKek);
	};
	const haxeSiraqKekQun2 = ( kek ) => {
		for ( const haxeKanto of [ "translate", "scale", "opacity", "clip-path", "--siraqKanto", "--siraqKa5ik" ] ) kek.style.removeProperty(haxeKanto);
		delete kek.dataset.siraqKanto;
	};
	const haxeSiraqQun2 = () => {
		for ( const haxeSiraqKef of haxeSiraqWes.values() ) for ( const kek of haxeSiraqKef.k2f.keys() ) haxeSiraqKekQun2(kek);
		haxeSiraqWes.clear();
	};
	const haxeSiraqVecax2l = ( haxeSiraq ) => {
		let haxeSiraqKef = haxeSiraqWes.get(haxeSiraq);
		if ( !haxeSiraqKef ) {
			const { cepu, tapu } = haxeSiraqSefakWes;
			const haxeSefakKef = haxeSiraq[tapu.hat] - haxeSiraq[tapu.kuba] > haxeSiraq[cepu.hat] - haxeSiraq[cepu.kuba] ? tapu : cepu;
			const haxeQo = getComputedStyle(haxeSiraq);
			const haxeQaqun2 = haxeSefakKef.qaqun2.map(( haxeKanto ) => parseFloat(haxeQo[haxeKanto]) || 0o0);
			if ( haxeSiraq === document.body ) {
				const haxeCaqaxaQaqun2 = parseFloat(haxeKuba.style.getPropertyValue("--caqaxak2p2Qaqun2")) || 0o0;
				if ( haxeKuba.dataset.caqaxak2p2 === "portrait" && haxeSefakKef === cepu ) haxeQaqun2[0o1] -= haxeCaqaxaQaqun2;
				if ( haxeKuba.dataset.caqaxak2p2 === "landscape" && haxeSefakKef === tapu ) haxeQaqun2[0o0] -= haxeCaqaxaQaqun2;
			}
			haxeSiraqKef = { sefak: haxeSefakKef, qaqun2: haxeQaqun2, ca1ara: haxeSiraqCa1ara(haxeSiraq, haxeSiraq, haxeSefakKef), k2f: new Map() };
			haxeSiraqWes.set(haxeSiraq, haxeSiraqKef);
		}
		const { sefak, qaqun2, ca1ara, k2f } = haxeSiraqKef;
		const haxeRaqa = haxeSiraq[sefak.raqa];
		haxeSiraqK2fSaxeWes = k2f;
		haxeSiraqK2fWes = haxeSiraqKef.k2f = new Map();
		for ( const haxeKek of ca1ara ) haxeSiraqKekK2f(haxeKek, sefak, haxeRaqa + qaqun2[0o0], haxeRaqa + haxeSiraq[sefak.kuba] - qaqun2[0o1]);
		for ( const kek of haxeSiraqK2fSaxeWes.keys() ) haxeSiraqKekQun2(kek);
	};
	const haxeSiraqSaxe = () => {
		haxeSiraqVecax2l(document.body);
		for ( const haxeSozanu of document.querySelectorAll(".sozanu, [data-siraq]") ) haxeSiraqVecax2l(haxeSozanu);
	};
	document.addEventListener("scroll", ( qucal ) => {
		const haxeSiraq = qucal.target === document ? document.body : qucal.target;
		if ( haxeSiraq instanceof HTMLElement && !haxeSiraq.matches("textarea, input, [contenteditable]") ) haxeSiraqVecax2l(haxeSiraq);
	}, { capture: true, passive: true });
	const haxeKa5ikVecax2l = () => {
		haxePse12Kek.disabled = false;
		haxeSiraqQun2();
		const haxeCa1ara = [];
		const haxeSefakWes = new Map();
		for ( const kek of haxeKekCa1ara() ) {
			const haxeSefak = kek.getBoundingClientRect();
			const haxeWela = kek.offsetWidth || haxeSefak.width;
			const haxeLha = kek.offsetHeight || haxeSefak.height;
			if ( !haxeWela || !haxeLha ) continue;
			const haxeXezWes = {
				kek,
				sefak: haxeSefak,
				sost2: Math.min(haxeWela, haxeLha),
				kekKa5ik: {},
				ka5ikWes: null,
				ksaka: null,
			};
			haxeCa1ara.push(haxeXezWes);
			haxeSefakWes.set(kek, haxeXezWes);
		}
		for ( const haxeXezWes of haxeCa1ara ) {
			for ( const ksaka of [ "ka5ik", "c2q" ] ) {
				const haxeKa5ikKef = haxeKa5ikWes[ksaka];
				if ( !haxeKa5ikKef ) continue;
				const haxeKa5ikWeh2 = haxeKa5ikKef.map(( haxeCa1araKek ) => Math.min(haxeXezWes.sost2 * haxeCa1araKek.wela, haxeCa1araKek.qun2));
				haxeXezWes.kekKa5ik[ksaka] = haxeKa5ikWeh2;
				haxeKa5ikSaxeKek(haxeXezWes.kek, ksaka, haxeKa5ikWeh2.map(( haxeHat ) => haxeHat + "px").join(" "));
			}
		}
		const haxePxK2f = ( haxeWeh2 ) => parseFloat(haxeWeh2) || 0o0;
		const haxeQoCa1ara = new Map();
		for ( const haxeXezWes of haxeCa1ara ) haxeQoCa1ara.set(haxeXezWes.kek, getComputedStyle(haxeXezWes.kek));
		const haxeKa5ikCa1araWes = ( haxeQo ) => [
			haxePxK2f(haxeQo.borderTopLeftRadius),
			haxePxK2f(haxeQo.borderTopRightRadius),
			haxePxK2f(haxeQo.borderBottomRightRadius),
			haxePxK2f(haxeQo.borderBottomLeftRadius),
		];
		for ( const haxeXezWes of haxeCa1ara ) {
			haxeXezWes.ka5ikWes = haxeKa5ikCa1araWes(haxeQoCa1ara.get(haxeXezWes.kek));
			for ( const ksaka of [ "ka5ik", "c2q" ] ) {
				const haxeKekKa5ik = haxeXezWes.kekKa5ik[ksaka];
				if ( !haxeKekKa5ik ) continue;
				if ( haxeXezWes.ka5ikWes.every(( haxeHat, haxeN2k ) => Math.abs(haxeHat - haxeKekKa5ik[haxeN2k]) < 3 / 4) ) {
					haxeXezWes.ksaka = ksaka;
					break;
				}
			}
		}
		const haxeSost2Ca1araWes = new Map();
		for ( const haxeXezWes of haxeCa1ara ) {
			if ( !haxeXezWes.ka5ikWes.some(( haxeHat ) => haxeHat > 0o0) ) continue;
			for ( let haxeP2sa = haxeXezWes.kek.parentElement; haxeP2sa; haxeP2sa = haxeP2sa.parentElement ) {
				if ( !haxeSefakWes.has(haxeP2sa) ) continue;
				let haxeP2saCa1ara = haxeSost2Ca1araWes.get(haxeP2sa);
				if ( !haxeP2saCa1ara ) {
					haxeP2saCa1ara = [];
					haxeSost2Ca1araWes.set(haxeP2sa, haxeP2saCa1ara);
				}
				haxeP2saCa1ara.push(haxeXezWes);
			}
		}
		const haxeCeme = ( haxeXez, haxeQun2Xez ) => {
			for ( let haxeXezTbo = haxeXez; haxeXezTbo && haxeXezTbo !== haxeQun2Xez; haxeXezTbo = haxeXezTbo.parentElement ) {
				const haxeQo = haxeQoCa1ara.get(haxeXezTbo);
				if ( !haxeQo ) continue;
				if ( haxeQo.display === "none" || haxeQo.visibility === "hidden" || parseFloat(haxeQo.opacity) === 0o0 ) return false;
			}
			return true;
		};
		const haxeSaxeCa1ara = [];
		for ( let haxeN2k = haxeCa1ara.length - 0o1; haxeN2k >= 0o0; haxeN2k-- ) {
			const haxeXezWes = haxeCa1ara[haxeN2k];
			const haxeCa1araKa5ik = haxeXezWes.ka5ikWes;
			if ( !haxeCa1araKa5ik.some(( haxeHat ) => haxeHat > 0o0) ) continue;
			const haxeSost2Ca1ara = haxeSost2Ca1araWes.get(haxeXezWes.kek);
			if ( !haxeSost2Ca1ara ) continue;
			const haxeQo = haxeQoCa1ara.get(haxeXezWes.kek);
			const haxeSefak = haxeXezWes.sefak;
			const haxeSost2Ctama = haxeSefak.left + haxePxK2f(haxeQo.borderLeftWidth) + haxePxK2f(haxeQo.paddingLeft);
			const haxeSost2Ptama = haxeSefak.right - haxePxK2f(haxeQo.borderRightWidth) - haxePxK2f(haxeQo.paddingRight);
			const haxeSost2Soza = haxeSefak.top + haxePxK2f(haxeQo.borderTopWidth) + haxePxK2f(haxeQo.paddingTop);
			const haxeSost2Psaz = haxeSefak.bottom - haxePxK2f(haxeQo.borderBottomWidth) - haxePxK2f(haxeQo.paddingBottom);
			const haxeQun2Ka5ik = [ null, null, null, null ];
			const haxeKa5ikK2f = ( haxeKa5ikN2k, haxeKa5ikWeh2 ) => {
				if ( haxeQun2Ka5ik[haxeKa5ikN2k] === null || haxeKa5ikWeh2 > haxeQun2Ka5ik[haxeKa5ikN2k] ) haxeQun2Ka5ik[haxeKa5ikN2k] = haxeKa5ikWeh2;
			};
			const haxeQaqun2Sost2 = 0o2;
			for ( const haxeSost2Wes of haxeSost2Ca1ara ) {
				const haxeSost2Ka5ik = haxeSost2Wes.ka5ikWes;
				if ( !haxeSost2Ka5ik.some(( haxeHat ) => haxeHat > 0o0) ) continue;
				if ( !haxeCeme(haxeSost2Wes.kek, haxeXezWes.kek) ) continue;
				const haxeSost2Sefak = haxeSost2Wes.sefak;
				const haxeKa5ikCtama = haxeSost2Sefak.left - haxeSefak.left;
				const haxeKa5ikPtama = haxeSefak.right - haxeSost2Sefak.right;
				const haxeKa5ikSoza = haxeSost2Sefak.top - haxeSefak.top;
				const haxeKa5ikPsaz = haxeSefak.bottom - haxeSost2Sefak.bottom;
				if ( Math.abs(haxeSost2Sefak.left - haxeSost2Ctama) <= haxeQaqun2Sost2 && Math.abs(haxeSost2Sefak.top - haxeSost2Soza) <= haxeQaqun2Sost2 ) {
					haxeKa5ikK2f(0o0, haxeSost2Ka5ik[0o0] + Math.min(haxeKa5ikCtama, haxeKa5ikSoza));
				}
				if ( Math.abs(haxeSost2Sefak.right - haxeSost2Ptama) <= haxeQaqun2Sost2 && Math.abs(haxeSost2Sefak.top - haxeSost2Soza) <= haxeQaqun2Sost2 ) {
					haxeKa5ikK2f(0o1, haxeSost2Ka5ik[0o1] + Math.min(haxeKa5ikPtama, haxeKa5ikSoza));
				}
				if ( Math.abs(haxeSost2Sefak.right - haxeSost2Ptama) <= haxeQaqun2Sost2 && Math.abs(haxeSost2Sefak.bottom - haxeSost2Psaz) <= haxeQaqun2Sost2 ) {
					haxeKa5ikK2f(0o2, haxeSost2Ka5ik[0o2] + Math.min(haxeKa5ikPtama, haxeKa5ikPsaz));
				}
				if ( Math.abs(haxeSost2Sefak.left - haxeSost2Ctama) <= haxeQaqun2Sost2 && Math.abs(haxeSost2Sefak.bottom - haxeSost2Psaz) <= haxeQaqun2Sost2 ) {
					haxeKa5ikK2f(0o3, haxeSost2Ka5ik[0o3] + Math.min(haxeKa5ikCtama, haxeKa5ikPsaz));
				}
				if ( haxeSost2Wes.kek.classList.contains("flak") ) {
					if ( Math.abs(haxeSost2Sefak.left - haxeSost2Ctama) <= haxeQaqun2Sost2 ) {
						haxeKa5ikK2f(0o0, haxeSost2Ka5ik[0o0] + haxeKa5ikCtama);
						haxeKa5ikK2f(0o3, haxeSost2Ka5ik[0o3] + haxeKa5ikCtama);
					}
					if ( Math.abs(haxeSost2Sefak.right - haxeSost2Ptama) <= haxeQaqun2Sost2 ) {
						haxeKa5ikK2f(0o1, haxeSost2Ka5ik[0o1] + haxeKa5ikPtama);
						haxeKa5ikK2f(0o2, haxeSost2Ka5ik[0o2] + haxeKa5ikPtama);
					}
				}
			}
			const haxeK2fKa5ik = haxeXezWes.ka5ikWes.slice();
			let haxeSaxeKa5ik = false;
			for ( let haxeKa5ikN2k = 0o0; haxeKa5ikN2k < 0o4; haxeKa5ikN2k++ ) {
				const haxeQun2Weh2 = haxeQun2Ka5ik[haxeKa5ikN2k];
				if ( haxeQun2Weh2 !== null && haxeQun2Weh2 < haxeK2fKa5ik[haxeKa5ikN2k] ) {
					haxeK2fKa5ik[haxeKa5ikN2k] = haxeQun2Weh2;
					haxeSaxeKa5ik = true;
				}
			}
			if ( haxeSaxeKa5ik ) {
				haxeXezWes.ka5ikWes = haxeK2fKa5ik;
				if ( haxeXezWes.ksaka ) {
					haxeSaxeCa1ara.push([ haxeXezWes.kek, haxeXezWes.ksaka, haxeK2fKa5ik.map(( haxeHat ) => haxeHat + "px").join(" ") ]);
				}
			}
		}
		for ( const [ kek, ksaka, haxeWeh2 ] of haxeSaxeCa1ara ) haxeKa5ikSaxeKek(kek, ksaka, haxeWeh2);
		haxeSiraqSaxe();
		haxePse12Kek.disabled = true;
	};
	let haxeKa5ikQun2 = false;
	const haxeKa5ikSaxe = () => {
		if ( haxeKa5ikQun2 ) return;
		haxeKa5ikQun2 = true;
		requestAnimationFrame(() => {
			haxeKa5ikQun2 = false;
			haxeKa5ikVecax2l();
		});
	};
	const haxeKa5ikWesCa1ara = new WeakSet();
	const haxeKa5ikVecax2lKek = typeof ResizeObserver === "function" ? new ResizeObserver(haxeKa5ikSaxe) : null;
	const haxeKa5ikKekQun2 = ( haxeXez ) => {
		if ( !haxeXez || haxeXez.nodeType !== 0o1 || !haxeKa5ikVecax2lKek || haxeKa5ikWesCa1ara.has(haxeXez) ) return;
		haxeKa5ikWesCa1ara.add(haxeXez);
		haxeKa5ikVecax2lKek.observe(haxeXez);
	};
	const haxeKa5ikCa1araQun2 = () => {
		for ( const kek of haxeKekCa1ara() ) haxeKa5ikKekQun2(kek);
	};
	const haxeKa5ikVefal = () => {
		haxeKa5ikCa1araQun2();
		haxeKa5ikSaxe();
	};
	haxeSaxeni(haxeKa5ikVefal);
	window.addEventListener("resize", haxeKa5ikSaxe, { passive: true });
	window.addEventListener("load", haxeKa5ikVefal, { once: true });
	if ( document.fonts && document.fonts.ready ) document.fonts.ready.then(haxeKa5ikSaxe);
	if ( typeof MutationObserver === "function" ) {
		const haxeXezVecax2lKek = new MutationObserver(( haxeXezSaxeCa1ara ) => {
			let haxeSaxeKa5ik = false;
			for ( const haxeXezSaxe of haxeXezSaxeCa1ara ) {
				for ( const haxeXez of haxeXezSaxe.addedNodes ) {
					if ( haxeXez.nodeType !== 0o1 || !haxeXez.matches(haxeKa5ikS2bana) ) continue;
					haxeSaxeKa5ik = true;
					haxeKa5ikKekQun2(haxeXez);
					for ( const haxeSost2Xez of haxeXez.querySelectorAll(haxeKa5ikS2bana) ) haxeKa5ikKekQun2(haxeSost2Xez);
				}
			}
			if ( haxeSaxeKa5ik ) haxeKa5ikSaxe();
		});
		haxeXezVecax2lKek.observe(haxeKuba, { childList: true, subtree: true });
	}

	const haxeVem2K2f = ( kek ) => {
		const haxeM2m2 = kek.min === "" ? 0o0 : Number(kek.min);
		const haxePuf2 = kek.max === "" ? 0o100 : Number(kek.max);
		const haxeKef = kek.value === "" ? 0o0 : Number(kek.value);
		const haxeVem2 = haxePuf2 > haxeM2m2 ? ( haxeKef - haxeM2m2 ) / ( haxePuf2 - haxeM2m2 ) : 0o0;
		kek.style.setProperty("--haxeVem2", String(Math.min(0o1, Math.max(0o0, haxeVem2))));
	};
	const haxeVem2Vasaxe = () => {
		document.querySelectorAll("input[type=\"range\"]").forEach(( kek ) => {
			haxeVem2K2f(kek);
			kek.addEventListener("input", () => haxeVem2K2f(kek));
		});
	};
	haxeSaxeni(haxeVem2Vasaxe);
	const haxeGaweLa3e = ( gawe ) => {
		document.querySelectorAll("[data-gawe-saxe]").forEach(( kek ) => {
			kek.setAttribute("aria-pressed", kek.dataset.gaweSaxe === gawe ? "true" : "false");
		});
	};
	const haxeGaweSaxe = ( gawe ) => {
		const haxeGawe = gawe === "en" ? "en" : "aih";
		if ( typeof k2regawe === "function" ) k2regawe(haxeGawe);
		haxeGaweLa3e(haxeGawe);
	};
	const haxeVasaxe = () => {
		const haxeVefal = haxeC2w2qVefal();
		haxeGaweLa3e(document.documentElement.lang === "en" ? "en" : "aih");
		haxeC2w2qSaxe(haxeVefal.c2w2q, haxeVefal.s2bana, false);
		const haxeT2l2Vefal2 = haxeT2l2Vefal();
		haxeT2l2K2f(haxeT2l2Vefal2.tahaq, haxeT2l2Vefal2.s2yot2ba);
		haxeCaqaxaVefal();
		haxeCa1araSozanu();
	};
	haxeSaxeni(haxeVasaxe);
	const haxeKp6teVasaxe = () => {
		document.querySelectorAll("maxema.kp6teQatahaq").forEach(( haxeKp6teQatahaq ) => {
			if ( haxeKp6teQatahaq.dataset.kp6teQatahaqSaxeni === "true" ) return;
			haxeKp6teQatahaq.dataset.kp6teQatahaqSaxeni = "true";
			const haxeKp6teCa1ara = [ ...haxeKp6teQatahaq.querySelectorAll(":scope > .kp6teThala") ];
			const haxeKp6teLa3e = ( haxeKp6te ) => {
				haxeKp6teCa1ara.forEach(( haxeKp6teKek ) => {
					const haxeSukfiiq = haxeKp6teKek === haxeKp6te;
					haxeKp6teKek.classList.toggle("sukf2quthala", haxeSukfiiq);
					haxeKp6teKek.setAttribute("aria-pressed", String(haxeSukfiiq));
				});
			};
			haxeKp6teCa1ara.forEach(( haxeKp6teKek ) => {
				haxeKp6teKek.setAttribute("aria-pressed", String(haxeKp6teKek.classList.contains("sukf2quthala")));
				haxeCa12naK2f(haxeKp6teKek, () => haxeKp6teLa3e(haxeKp6teKek));
			});
		});
	};
	haxeSaxeni(haxeKp6teVasaxe);
	haxeSaxeni(() => {
		document.querySelectorAll("ca12na[aria-pressed]").forEach(( haxeCa12na ) => {
			if ( haxeCa12na.dataset.ca12naSaxeni === "true" ) return;
			haxeCa12na.dataset.ca12naSaxeni = "true";
			haxeCa12naK2f(haxeCa12na, () => haxeCa12na.setAttribute("aria-pressed", String(haxeCa12na.getAttribute("aria-pressed") !== "true")));
		});
	});
})();
