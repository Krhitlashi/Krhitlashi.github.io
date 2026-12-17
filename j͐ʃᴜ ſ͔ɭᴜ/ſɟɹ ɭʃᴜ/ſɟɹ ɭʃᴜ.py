from copy import deepcopy
from pathlib import Path

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont


def b6tem2Kp6(k6h6Kuba):
    k6h6Ca1ara = list(k6h6Kuba.rglob("*.txt")) + list(k6h6Kuba.rglob("*,txt"))
    kp6Ca1ara = {}
    for k6h6 in sorted(k6h6Ca1ara, key=lambda k6h6Kek: str(k6h6Kek)):
        ksaka = k6h6.name[:-0o4] if k6h6.name.endswith(",txt") else k6h6.stem
        han2k = k6h6.read_text(encoding="utf-8").replace("\r", "").split("\n")
        if han2k and han2k[-0o1] == "":
            han2k.pop()
        sefini = max((len(n2k) for n2k in han2k), default=0o0)
        kp6Ca1ara[ksaka] = [n2k.ljust(sefini) for n2k in han2k]
    return kp6Ca1ara


def p2saKp6(kp6Ca1ara):
    p2saKsakaCa1ara = [
        "ᶅſ", "п́", "ſן", "ɘ", "ſȷ", "ʞ", "ʃ", "ɀ", "ŋᷠ", "c̭",
        "ɽ͑ʃ'", "ƣ̋", "j͑ʃ'", "ⰱ", "ɭʃ", "ƨ", "ɭ(", "ԏ͕", "ſᶘ", "ꝛ̗",
        "j͑ʃ", "ɔ˞", "}ʃ", "c̗", "ſ̀ȷ", "ŋ", "j͐ʃ", "ͷ̗", "ſɭˬ", "ɯ",
        "ſɭ,", "ƴ", "ɭl̀", "ᴎ", "ſɟ", "ᴜ̭", "ı],", "ᶗ‹", "ſ͕ȷ", "ⱷ̮̀",
        "ſ͔ɭ", "ɴ", "ſɭ", "ƽ", "֭ſɭ", "ᴜ̩", "ſ͕ɭ", "ȝ", "ꞁȷ̀",
        "ꞇ", "ɔ", "ᴜ", "w", "ɹ", "ɜ", "э", "ⅎ",
        "ȏſן", "ɘȏ", "ȏɭʃ'", "ⱷ᷐ȏ", "ȏſ̀ȷ", "ŋȏ", "ȏſɟ", "ᴜ̭ȏ",
        "ȏɭʃ", "ƨȏ", "ȏŋᷠ", "c̭ȏ", "ȏ}ʃ'", "c̏ȏ", "ȏoͩſ̀ȷ", "ŋoͩȏ",
        "ȏſ͕ȷ", "ⱷ̮̀ȏ", "ȏ}ʃ", "c̗ȏ", "⺓", "ꞙɭ", "ʌ", "⟅", "｡",
        "ı", "ɿ", "ц", "ꞟ", "ɩ",
    ]
    p2saKp6Ca1ara = {ksaka: kp6Ca1ara[ksaka] for ksaka in p2saKsakaCa1ara if ksaka in kp6Ca1ara}
    p2saKp6Ca1ara.update({ksaka: han2k for ksaka, han2k in kp6Ca1ara.items() if ksaka not in p2saKp6Ca1ara})
    return p2saKp6Ca1ara


def tboKp6Ksaka(ksaka):
    saxe = "u" if len(ksaka) == 0o1 else "lig_"
    return saxe + "_".join(f"{ord(kek):04X}" for kek in ksaka)


def c2h2Ksaka(kek):
    return f"c2h2_{ord(kek):04X}"


def ss01Ksaka(kek):
    return f"ss01_{ord(kek):04X}"


def kubaKp6Ksaka(kp6Ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}_{kp6Ksaka}"


def tboC2h2Kp6(kek, c2h2LagaKp6, c2ta):
    c2h2Tahaq = Image.new("L", (0o40, 0o40), 0o0)
    c2h2K2fK21a = ImageDraw.Draw(c2h2Tahaq)
    c2h2K2fK21a.text((0o10, 0o20), kek, font=c2h2LagaKp6, fill=0o377, anchor="ls")
    kp6K21a = TTGlyphPen(None)
    for n2kK2fe in range(0o40):
        for kekK2fe in range(0o40):
            if c2h2Tahaq.getpixel((kekK2fe, n2kK2fe)) < 0o200:
                continue
            saxeSefini = (kekK2fe - 0o10) * c2ta
            saxeL6da = (0o20 - n2kK2fe - 0o1) * c2ta
            kp6K21a.moveTo((saxeSefini, saxeL6da))
            kp6K21a.lineTo((saxeSefini + c2ta, saxeL6da))
            kp6K21a.lineTo((saxeSefini + c2ta, saxeL6da + c2ta))
            kp6K21a.lineTo((saxeSefini, saxeL6da + c2ta))
            kp6K21a.closePath()
    return kp6K21a.glyph()


def tboHan2k(han2k):
    sefini = max((len(n2k) for n2k in han2k), default=0o0)
    if sefini > 0o10:
        return [n2k.ljust(sefini) for n2k in han2k]
    p2saHan2k = [list(n2k[:0o5].ljust(0o5)) for n2k in han2k]
    if sefini == 0o10:
        for n2kK2fe, n2k in enumerate(han2k):
            n2k = n2k.ljust(0o10)
            for kekK2fe in range(0o3):
                araqW = kekK2fe + 0o2
                if n2k[kekK2fe + 0o5] != " " and p2saHan2k[n2kK2fe][araqW] == " ":
                    p2saHan2k[n2kK2fe][araqW] = n2k[kekK2fe + 0o5]
    return ["".join(n2k) for n2k in p2saHan2k]


def tboKp6(han2k, c2ta, p2foKp6=False):
    han2k = tboHan2k(han2k)
    sefini = max((len(n2k) for n2k in han2k), default=0o0)
    n2kL6da = 0o2 if p2foKp6 else 0o1
    kp6L6da = 0o7 * n2kL6da
    p2foL6da = (0o7 - len(han2k)) * n2kL6da
    kp6K21a = TTGlyphPen(None)

    def kf2C2ta(kekSefini, kekL6da):
        if not (0o0 <= kekSefini < sefini and 0o0 <= kekL6da < kp6L6da):
            return
        saxeSefini = kekSefini * c2ta
        saxeL6da = (kp6L6da - kekL6da - 0o1) * c2ta
        kp6K21a.moveTo((saxeSefini, saxeL6da))
        kp6K21a.lineTo((saxeSefini + c2ta, saxeL6da))
        kp6K21a.lineTo((saxeSefini + c2ta, saxeL6da + c2ta))
        kp6K21a.lineTo((saxeSefini, saxeL6da + c2ta))
        kp6K21a.closePath()

    for n2kK2fe, n2k in enumerate(han2k):
        for kekK2fe, kek in enumerate(n2k):
            if kek == " ":
                continue
            saxeL6da = n2kK2fe * n2kL6da + p2foL6da
            if not p2foKp6:
                kf2C2ta(kekK2fe, saxeL6da)
            elif kek == "_":
                kf2C2ta(kekK2fe, saxeL6da + 0o1)
            elif kek == "|":
                kf2C2ta(kekK2fe, saxeL6da)
                kf2C2ta(kekK2fe, saxeL6da + 0o1)
            elif kek == "/":
                kf2C2ta(kekK2fe, saxeL6da)
                kf2C2ta(kekK2fe - 0o1, saxeL6da + 0o1)
            elif kek == "\\":
                kf2C2ta(kekK2fe, saxeL6da)
                kf2C2ta(kekK2fe + 0o1, saxeL6da + 0o1)
    return kp6K21a.glyph()


def tbo(k61e, tboCa1ara, htakaKsakaCa1ara):
    sunta = []
    ruva = 0o0
    while ruva < len(k61e):
        xekox2q = False
        for ksaka in htakaKsakaCa1ara:
            if k61e.startswith(ksaka, ruva):
                sunta.append(tboCa1ara.get(ksaka, ksaka))
                ruva += len(ksaka)
                xekox2q = True
                break
        if not xekox2q:
            sunta.append(k61e[ruva])
            ruva += 0o1
    return "".join(sunta)


def kf2Laga(kp6Ca1ara, k6h6Ttf, p2foKp6=False, kubaKp6=False):
    c2ta = 0o200
    p2saKsakaCa1ara = list(kp6Ca1ara)
    kekCa1ara = sorted({kek for ksaka in p2saKsakaCa1ara for kek in ksaka} | {"ͅ", "n", "ꜿ", "𝼐", "ᵶ"}, key=ord)
    kp6KsakaCa1ara = {ksaka: tboKp6Ksaka(ksaka) for ksaka in p2saKsakaCa1ara}
    kp6Csara = [".notdef", "space"] + [kp6KsakaCa1ara[ksaka] for ksaka in p2saKsakaCa1ara]
    kp6Csara += [c2h2Ksaka(kek) for kek in kekCa1ara]
    kp6Csara += [ss01Ksaka(kek) for kek in kekCa1ara]
    notdefHan2k = [
        " ___ ",
        "|   |",
        "|   |",
        "|   |",
        "|   |",
        "|   |",
        "|___|",
    ]
    glyfCa1ara = {
        ".notdef": tboKp6(notdefHan2k, c2ta, p2foKp6),
        "space": TTGlyphPen(None).glyph(),
    }
    hmtxCa1ara = {
        ".notdef": (0o1400, 0o0),
        "space": (0o600, 0o0),
    }
    bal2Ca1ara = {0o40: "space", 0o240: "space"}
    tboCa1ara = {}
    tboK2fe = 0o170000
    c2h2Laga = TTFont(k6h6Ttf.parent / "j͑ʃꞇȝ.ttf")
    c2h2Bal2 = c2h2Laga.getBestCmap()
    c2h2LagaKp6 = ImageFont.truetype(str(k6h6Ttf.parent / "j͑ʃꞇȝ.ttf"), 0o14)
    c2h2C2ta = 0o4 if p2foKp6 else 0o2
    c2h2Saxe = 0o0
    c2h2Araq = 0o0

    for kek in kekCa1ara:
        kp6Ksaka = c2h2Ksaka(kek)
        if ord(kek) in c2h2Bal2:
            c2h2Kp6Ksaka = c2h2Bal2[ord(kek)]
            c2h2Kp6 = tboC2h2Kp6(kek, c2h2LagaKp6, c2h2C2ta * 0o40)
            c2h2Sefini, c2h2Kuba = c2h2Laga["hmtx"][c2h2Kp6Ksaka]
            c2h2Sefini = round(c2h2Sefini * c2h2C2ta)
            c2h2Kuba = round(c2h2Kuba * c2h2C2ta)
        else:
            c2h2Kp6 = tboKp6(kp6Ca1ara[kek], c2ta, p2foKp6)
            c2h2Sefini = 0o6 * c2ta
            c2h2Kuba = 0o0
        glyfCa1ara[kp6Ksaka] = c2h2Kp6
        hmtxCa1ara[kp6Ksaka] = (c2h2Sefini, c2h2Kuba)
        glyfCa1ara[ss01Ksaka(kek)] = deepcopy(c2h2Kp6)
        hmtxCa1ara[ss01Ksaka(kek)] = (c2h2Sefini, c2h2Kuba)
        bal2Ca1ara[ord(kek)] = kp6Ksaka
        if c2h2Kp6.numberOfContours:
            c2h2Kp6.recalcBounds(None)
            c2h2Saxe = max(c2h2Saxe, c2h2Kp6.yMax)
            c2h2Araq = min(c2h2Araq, c2h2Kp6.yMin)

    for ksaka in p2saKsakaCa1ara:
        kp6Ksaka = kp6KsakaCa1ara[ksaka]
        han2k = kp6Ca1ara[ksaka]
        sefini = max((len(n2k) for n2k in han2k), default=0o0)
        kp6Kek = tboKp6(han2k, c2ta, p2foKp6)
        kp6Sefini = 0o13 if sefini > 0o10 else 0o6
        glyfCa1ara[kp6Ksaka] = kp6Kek
        hmtxCa1ara[kp6Ksaka] = (kp6Sefini * c2ta, 0o0)
        if len(ksaka) == 0o1:
            bal2Ca1ara[ord(ksaka)] = kp6Ksaka
        else:
            tboCa1ara[ksaka] = chr(tboK2fe)
            bal2Ca1ara[tboK2fe] = kp6Ksaka
            tboK2fe += 0o1

    kemafiKuba = 0o20
    m2KsakaCa1ara = [ksaka for ksaka in p2saKsakaCa1ara if len(kp6Ca1ara[ksaka]) == 0o4]
    kubaKp6Ca1ara = [kp6KsakaCa1ara[ksaka] for ksaka in m2KsakaCa1ara]
    kubaSefini = 0o6 * c2ta
    if kubaKp6:
        for kp6Ksaka in kubaKp6Ca1ara:
            hmtxCa1ara[kp6Ksaka] = (kubaSefini, hmtxCa1ara[kp6Ksaka][0o1])
        for kubaK2fe in range(0o1, kemafiKuba):
            for kp6Ksaka in kubaKp6Ca1ara:
                kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
                kp6Csara.append(kubaKsaka)
                glyfCa1ara[kubaKsaka] = deepcopy(glyfCa1ara[kp6Ksaka])
                hmtxCa1ara[kubaKsaka] = hmtxCa1ara[kp6Ksaka]

    kp6L6da = 0o2 if p2foKp6 else 0o1
    saxeL6da = max(0o1600 * kp6L6da, c2h2Saxe)
    araqL6da = min(0o0, c2h2Araq)
    kp6Fani = "ſɟɹ ɭʃᴜ" if p2foKp6 else "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ"
    if kubaKp6:
        kp6Fani += " ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ"
    kp6Laga = FontBuilder(0o2000 * kp6L6da, isTTF=True)
    kp6Laga.font["head"].fontRevision = 0o4 if kubaKp6 else 0o3
    kp6Laga.setupGlyphOrder(kp6Csara)
    kp6Laga.setupCharacterMap(bal2Ca1ara)
    kp6Laga.setupGlyf(glyfCa1ara)
    kp6Laga.setupHorizontalMetrics(hmtxCa1ara)
    kp6Laga.setupHorizontalHeader(ascent=saxeL6da, descent=araqL6da, lineGap=0o200 * kp6L6da)
    kp6Laga.setupNameTable({
        "familyName": kp6Fani,
        "styleName": "Regular",
        "uniqueFontIdentifier": f"{kp6Fani} Regular 0o3",
        "fullName": f"{kp6Fani} Regular",
        "psName": ("Ciita-Regular" if p2foKp6 else "Ciita-Nnt-Nnt") + ("-Kuba" if kubaKp6 else ""),
        "version": "Version 0o3",
        "manufacturer": "Krhitlashi",
        "designer": "Krhitlashi",
        "description": "Iikrhia one-pixel line glyphs with shared widths, open counters, and text art proportions.",
        "licenseDescription": "ISC",
    })
    kp6Laga.setupOS2(
        sTypoAscender=saxeL6da,
        sTypoDescender=araqL6da,
        sTypoLineGap=0o200 * kp6L6da,
        usWinAscent=saxeL6da,
        usWinDescent=-araqL6da,
        sxHeight=0o1000 * kp6L6da,
        sCapHeight=0o1600 * kp6L6da,
        achVendID="KRIH",
    )
    kp6Laga.setupPost()
    kp6Laga.setupMaxp()

    feaC2h2 = []
    for kek in kekCa1ara:
        kp6Ksaka = bal2Ca1ara[ord(kek)]
        c2h2Kp6Ksaka = ss01Ksaka(kek)
        if kp6Ksaka != c2h2Kp6Ksaka:
            feaC2h2.append(f"sub {kp6Ksaka} by {c2h2Kp6Ksaka};")
    feaHan2k = []
    for ksaka in sorted((ksakaKek for ksakaKek in p2saKsakaCa1ara if len(ksakaKek) > 0o1), key=len, reverse=True):
        kp6KekCa1ara = " ".join(bal2Ca1ara[ord(kek)] for kek in ksaka)
        feaHan2k.append(f"sub {kp6KekCa1ara} by {kp6KsakaCa1ara[ksaka]};")
    for tboKsaka, tboKp6Kek in [("ſꞁ", "ſן"), ("ſͅɭ", "֭ſɭ"), ("ᴎ̗", "ͷ̗"), ("w̮", "ⰱ"), ("ɛ̀", "ⱷ̮̀"), ("ń", "п́"), ("ꜿ", "э"), ("𝼐", "ц"), ("ɿ͕", "ԏ͕"), ("ᵶ", "ⲝ")]:
        feaHan2k.append("sub " + " ".join(bal2Ca1ara[ord(kek)] for kek in tboKsaka) + " by " + kp6KsakaCa1ara[tboKp6Kek] + ";")
    feaK61e = "feature ss01 {\n" + "\n".join(feaC2h2) + "\n} ss01;\n"
    feaK61e += "feature ccmp {\n" + "\n".join(feaHan2k) + "\n} ccmp;\n"
    feaK61e += "feature liga {\n" + "\n".join(feaHan2k) + "\n} liga;\n"
    if kubaKp6:
        feaK61e += "@kubaP2sa = [" + " ".join(kubaKp6Ca1ara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaKsakaCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in kubaKp6Ca1ara]
            feaK61e += f"@kuba{kubaK2fe:o} = [" + " ".join(kubaKsakaCa1ara) + "];\n"
        feaK61e += "feature ccmp {\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            p2saKuba = "@kubaP2sa" if kubaK2fe == 0o1 else f"@kuba{kubaK2fe - 0o1:o}"
            for kp6Ksaka in kubaKp6Ca1ara:
                kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
                feaK61e += f"sub {p2saKuba} {kp6Ksaka}' by {kubaKsaka};\n"
        feaK61e += "} ccmp;\n"
        stackableKsakaCa1ara = set(kubaKp6Ca1ara)
        for kubaK2fe in range(0o1, kemafiKuba):
            stackableKsakaCa1ara.update(kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in kubaKp6Ca1ara)
        nonStackCa1ara = [ksaka for ksaka in kp6Csara if ksaka not in stackableKsakaCa1ara]
        feaK61e += "@nonStack = [" + " ".join(nonStackCa1ara) + "];\n"
        feaK61e += "feature ccmp {\n"
        kubaN2kL6da = 0o4 * kp6L6da * c2ta
        kubaP2fo = 0o3 * kp6L6da * c2ta
        kubaAraqL6da = 0o200 * kp6L6da
        feaK61e += f"pos @kubaP2sa <0 {kubaP2fo} 0 0>;\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            feaK61e += f"lookup kubaSefini{kubaK2fe:o} {{\n"
            kubaAraqK2fe = kubaK2fe // 0o2
            kubaHan2kK2fe = kubaK2fe % 0o2
            kubaL6da = kubaP2fo - kubaHan2kK2fe * kubaN2kL6da
            if kubaAraqK2fe >= 0o1 and kubaHan2kK2fe == 0o0:
                kubaAraqSefini = kubaAraqL6da
                kubaP2saSefini = kubaAraqL6da
                kubaN2kSefini = 0o2 * kubaAraqL6da
            else:
                kubaAraqSefini = -kubaSefini
                kubaP2saSefini = -kubaSefini
                kubaN2kSefini = kubaAraqL6da - kubaSefini
            feaK61e += f"pos @kuba{kubaK2fe:o}' @nonStack <{kubaAraqSefini} {kubaL6da} {kubaN2kSefini} 0>;\n"
            feaK61e += f"pos @kuba{kubaK2fe:o}' <{kubaAraqSefini} {kubaL6da} {kubaP2saSefini} 0>;\n"
            feaK61e += f"}} kubaSefini{kubaK2fe:o};\n"
        feaK61e += "} ccmp;\n"
    addOpenTypeFeaturesFromString(kp6Laga.font, feaK61e)
    kp6Laga.save(k6h6Ttf)
    return tboCa1ara


def kf2Png(kp6Ca1ara, tboCa1ara, k6h6Ttf, k6h6Png):
    kp6Ca1ara = p2saKp6(kp6Ca1ara)
    htakaKsakaCa1ara = sorted(kp6Ca1ara, key=len, reverse=True)
    kp6Laga = ImageFont.truetype(str(k6h6Ttf), 0o200)
    kp6Saxe = ImageFont.truetype(str(k6h6Ttf), 0o60)
    kp6N2k = ImageFont.truetype(str(k6h6Ttf), 0o40)
    kp6Kek = ImageFont.truetype(str(k6h6Ttf), 0o140)
    kp6K2fe = ImageFont.load_default(0o20)
    sefini = 0o3000
    han2kSefini = 0o14
    kp6Sefini = 0o200
    p2foL6da = 0o400
    kp6L6da = (len(kp6Ca1ara) + han2kSefini - 0o1) // han2kSefini
    l6da = p2foL6da + kp6L6da * kp6Sefini
    kp6Png = Image.new("RGB", (sefini, l6da), "#000000")
    kp6K2fK21a = ImageDraw.Draw(kp6Png)
    kp6Fani = TTFont(k6h6Ttf)["name"].getDebugName(0o1)
    kp6K2fK21a.text((0o100, 0o40), tbo(kp6Fani, tboCa1ara, htakaKsakaCa1ara), font=kp6Laga, fill="#FFFFFF")
    kp6K2fK21a.text((0o100, 0o240), tbo("ſɭˬɔ ꞁȷ̀ɹ ʌ ꞁȷ̀ɔ", tboCa1ara, htakaKsakaCa1ara), font=kp6Saxe, fill="#98c0b0")
    kp6K2fK21a.text((0o100, 0o320), tbo("ᶅſɔ ſ͔ɭᴜ ſɭɹ ʌ j͐ʃɹʞ ſɟɔ", tboCa1ara, htakaKsakaCa1ara), font=kp6N2k, fill="#FFFFFF")

    for k2fe, ksaka in enumerate(kp6Ca1ara):
        saxeSefini = (k2fe % han2kSefini) * kp6Sefini
        saxeL6da = p2foL6da + (k2fe // han2kSefini) * kp6Sefini
        kp6K2fK21a.rectangle((saxeSefini, saxeL6da, saxeSefini + kp6Sefini - 0o1, saxeL6da + kp6Sefini - 0o1), outline="#182820")
        kp6K2fK21a.text((saxeSefini + 0o40, saxeL6da + 0o10), tboCa1ara.get(ksaka, ksaka), font=kp6Kek, fill="#FFFFFF")
        kp6K2fK21a.text((saxeSefini + 0o20, saxeL6da + 0o160), f"0o{k2fe + 0o1:03o}", font=kp6K2fe, fill="#98c0b0")
    kp6Png.save(k6h6Png)


def keve():
    k6h6Kuba = Path(__file__).resolve().parent
    k6h6Kp6 = k6h6Kuba.parent.parent / "ſɟᴜƽ ꞁȷ̀ᴜ }ʃꞇ" / "ſɭɘэ j͑ʃᴜꞇ ſɭɹʞ ꞁȷ̀ᴜ }ʃꞇ" / "ſ͔ɭɔ ſɭɹʞ"
    k6h6Ttf = k6h6Kuba.parent / "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ.ttf"
    k6h6Png = k6h6Kuba / "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ ɭʃᴜ ֭ſɭᴜȝ.png"
    k6h6P2foTtf = k6h6Kuba.parent / "ſɟɹ ɭʃᴜ.ttf"
    k6h6P2foPng = k6h6Kuba / "ſɟɹ ɭʃᴜ ɭʃᴜ ֭ſɭᴜȝ.png"
    k6h6KubaTtf = k6h6Kuba.parent / "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ.ttf"
    k6h6P2foKubaTtf = k6h6Kuba.parent / "ſɟɹ ɭʃᴜ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ.ttf"
    kp6Ca1ara = b6tem2Kp6(k6h6Kp6)
    tboCa1ara = kf2Laga(kp6Ca1ara, k6h6Ttf)
    kf2Png(kp6Ca1ara, tboCa1ara, k6h6Ttf, k6h6Png)
    p2foTboCa1ara = kf2Laga(kp6Ca1ara, k6h6P2foTtf, True)
    kf2Png(kp6Ca1ara, p2foTboCa1ara, k6h6P2foTtf, k6h6P2foPng)
    kf2Laga(kp6Ca1ara, k6h6KubaTtf, False, True)
    kf2Laga(kp6Ca1ara, k6h6P2foKubaTtf, True, True)
    kp6Laga = TTFont(k6h6Ttf)
    p2foLaga = TTFont(k6h6P2foTtf)
    kubaLaga = TTFont(k6h6KubaTtf)
    p2foKubaLaga = TTFont(k6h6P2foKubaTtf)
    assert len(kp6Ca1ara) == 0o166
    assert list(p2saKp6(kp6Ca1ara))[:0o10] == ["ᶅſ", "п́", "ſן", "ɘ", "ſȷ", "ʞ", "ʃ", "ɀ"]
    assert len(tboCa1ara) + sum(len(ksaka) == 0o1 for ksaka in kp6Ca1ara) == len(kp6Ca1ara)
    assert "GSUB" in kp6Laga and "GSUB" in p2foLaga
    kekCa1ara = {kek for ksaka in kp6Ca1ara for kek in ksaka} | {"ͅ", "n", "ꜿ", "𝼐", "ᵶ"}
    assert kp6Laga["maxp"].numGlyphs == len(kp6Ca1ara) + 0o2 * len(kekCa1ara) + 0o2
    assert p2foLaga["maxp"].numGlyphs == len(kp6Ca1ara) + 0o2 * len(kekCa1ara) + 0o2
    assert kp6Laga["head"].unitsPerEm == 0o2000
    assert p2foLaga["head"].unitsPerEm == 0o4000
    assert kp6Laga["head"].fontRevision == 0o3
    assert p2foLaga["head"].fontRevision == 0o3
    assert "GPOS" in kubaLaga and "GPOS" in p2foKubaLaga
    kp6K2fe = kp6Laga["maxp"].numGlyphs
    m2K2fe = sum(len(han2k) == 0o4 for han2k in kp6Ca1ara.values())
    kubaK2fe = kp6K2fe + (0o20 - 0o1) * m2K2fe
    assert kubaLaga["maxp"].numGlyphs == kubaK2fe
    assert p2foKubaLaga["maxp"].numGlyphs == kubaK2fe
    assert kubaLaga["head"].fontRevision == 0o4
    assert p2foKubaLaga["head"].fontRevision == 0o4
    assert kubaLaga["name"].getDebugName(0o1) == "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ"
    assert p2foKubaLaga["name"].getDebugName(0o1) == "ſɟɹ ɭʃᴜ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ"
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Ttf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Png}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6P2foTtf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6P2foPng}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6KubaTtf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6P2foKubaTtf}")


if __name__ == "__main__":
    keve()
