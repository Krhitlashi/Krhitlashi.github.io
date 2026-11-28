from pathlib import Path

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont


def b6tem2Kp6(k6h6S2):
    k6h6Ca1ara = list(k6h6S2.rglob("*.txt")) + list(k6h6S2.rglob("*,txt"))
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


def kp6Ksaka(ksaka):
    saxe = "u" if len(ksaka) == 0o1 else "lig_"
    return saxe + "_".join(f"{ord(kek):04X}" for kek in ksaka)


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
    kp6Pen = TTGlyphPen(None)

    def v3ak2C2ta(kekW, kekL):
        if not (0o0 <= kekW < sefini and 0o0 <= kekL < kp6L6da):
            return
        saxeW = kekW * c2ta
        saxeL = (kp6L6da - kekL - 0o1) * c2ta
        kp6Pen.moveTo((saxeW, saxeL))
        kp6Pen.lineTo((saxeW + c2ta, saxeL))
        kp6Pen.lineTo((saxeW + c2ta, saxeL + c2ta))
        kp6Pen.lineTo((saxeW, saxeL + c2ta))
        kp6Pen.closePath()

    for n2kK2fe, n2k in enumerate(han2k):
        for kekK2fe, kek in enumerate(n2k):
            if kek == " ":
                continue
            saxeL = n2kK2fe * n2kL6da + p2foL6da
            if not p2foKp6:
                v3ak2C2ta(kekK2fe, saxeL)
            elif kek == "_":
                v3ak2C2ta(kekK2fe, saxeL + 0o1)
            elif kek == "|":
                v3ak2C2ta(kekK2fe, saxeL)
                v3ak2C2ta(kekK2fe, saxeL + 0o1)
            elif kek == "/":
                v3ak2C2ta(kekK2fe, saxeL)
                v3ak2C2ta(kekK2fe - 0o1, saxeL + 0o1)
            elif kek == "\\":
                v3ak2C2ta(kekK2fe, saxeL)
                v3ak2C2ta(kekK2fe + 0o1, saxeL + 0o1)
    return kp6Pen.glyph()


def tboPua(k61e, puaCa1ara, htakaKsakaCa1ara):
    sunta = []
    ruva = 0o0
    while ruva < len(k61e):
        xekox2q = False
        for ksaka in htakaKsakaCa1ara:
            if k61e.startswith(ksaka, ruva):
                sunta.append(puaCa1ara.get(ksaka, ksaka))
                ruva += len(ksaka)
                xekox2q = True
                break
        if not xekox2q:
            sunta.append(k61e[ruva])
            ruva += 0o1
    return "".join(sunta)


def v3ak2Font(kp6Ca1ara, k6h6Ttf, p2foKp6=False):
    c2ta = 0o200
    p2saKsakaCa1ara = list(kp6Ca1ara)
    kp6NameCa1ara = {ksaka: kp6Ksaka(ksaka) for ksaka in p2saKsakaCa1ara}
    glyphOrder = [".notdef", "space"] + [kp6NameCa1ara[ksaka] for ksaka in p2saKsakaCa1ara]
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
    cmapCa1ara = {0o40: "space", 0o240: "space"}
    puaCa1ara = {}
    puaK2fe = 0o170000

    for ksaka in p2saKsakaCa1ara:
        kp6Name = kp6NameCa1ara[ksaka]
        han2k = kp6Ca1ara[ksaka]
        sefini = max((len(n2k) for n2k in han2k), default=0o0)
        kp6Kek = tboKp6(han2k, c2ta, p2foKp6)
        kp6Sefini = 0o13 if sefini > 0o10 else 0o6
        glyfCa1ara[kp6Name] = kp6Kek
        hmtxCa1ara[kp6Name] = (kp6Sefini * c2ta, 0o0)
        if len(ksaka) == 0o1:
            cmapCa1ara[ord(ksaka)] = kp6Name
        else:
            puaCa1ara[ksaka] = chr(puaK2fe)
            cmapCa1ara[puaK2fe] = kp6Name
            puaK2fe += 0o1

    for ksaka in p2saKsakaCa1ara:
        for kek in ksaka:
            cmapCa1ara.setdefault(ord(kek), kp6NameCa1ara[ksaka])

    kp6L6da = 0o2 if p2foKp6 else 0o1
    kp6Fani = "ſɟɹ ɭʃᴜ" if p2foKp6 else "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ"
    kp6Font = FontBuilder(0o2000 * kp6L6da, isTTF=True)
    kp6Font.font["head"].fontRevision = 0o3
    kp6Font.setupGlyphOrder(glyphOrder)
    kp6Font.setupCharacterMap(cmapCa1ara)
    kp6Font.setupGlyf(glyfCa1ara)
    kp6Font.setupHorizontalMetrics(hmtxCa1ara)
    kp6Font.setupHorizontalHeader(ascent=0o1600 * kp6L6da, descent=0o0, lineGap=0o200 * kp6L6da)
    kp6Font.setupNameTable({
        "familyName": kp6Fani,
        "styleName": "Regular",
        "uniqueFontIdentifier": f"{kp6Fani} Regular 0o3",
        "fullName": f"{kp6Fani} Regular",
        "psName": "Ciita-Regular" if p2foKp6 else "Ciita-Nnt-Nnt",
        "version": "Version 0o3",
        "manufacturer": "Krhitlashi",
        "designer": "Krhitlashi",
        "description": "Iikrhia one-pixel line glyphs with shared widths, open counters, and text art proportions.",
        "licenseDescription": "ISC",
    })
    kp6Font.setupOS2(
        sTypoAscender=0o1600 * kp6L6da,
        sTypoDescender=0o0,
        sTypoLineGap=0o200 * kp6L6da,
        usWinAscent=0o1600 * kp6L6da,
        usWinDescent=0o0,
        sxHeight=0o1000 * kp6L6da,
        sCapHeight=0o1600 * kp6L6da,
        achVendID="KRIH",
    )
    kp6Font.setupPost()
    kp6Font.setupMaxp()

    feaHan2k = []
    for ksaka in sorted((ksakaKek for ksakaKek in p2saKsakaCa1ara if len(ksakaKek) > 0o1), key=len, reverse=True):
        kp6KekCa1ara = " ".join(cmapCa1ara[ord(kek)] for kek in ksaka)
        feaHan2k.append(f"sub {kp6KekCa1ara} by {kp6NameCa1ara[ksaka]};")
    feaK61e = "feature ccmp {\n" + "\n".join(feaHan2k) + "\n} ccmp;\n"
    feaK61e += "feature liga {\n" + "\n".join(feaHan2k) + "\n} liga;\n"
    addOpenTypeFeaturesFromString(kp6Font.font, feaK61e)
    kp6Font.save(k6h6Ttf)
    return puaCa1ara


def v3ak2Png(kp6Ca1ara, puaCa1ara, k6h6Ttf, k6h6Png):
    kp6Ca1ara = p2saKp6(kp6Ca1ara)
    htakaKsakaCa1ara = sorted(kp6Ca1ara, key=len, reverse=True)
    kp6Font = ImageFont.truetype(str(k6h6Ttf), 0o200)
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
    kp6Sunta = ImageDraw.Draw(kp6Png)
    kp6Fani = TTFont(k6h6Ttf)["name"].getDebugName(0o1)
    kp6Sunta.text((0o100, 0o40), tboPua(kp6Fani, puaCa1ara, htakaKsakaCa1ara), font=kp6Font, fill="#FFFFFF")
    kp6Sunta.text((0o100, 0o240), tboPua("ſɭˬɔ ꞁȷ̀ɹ ʌ ꞁȷ̀ɔ", puaCa1ara, htakaKsakaCa1ara), font=kp6Saxe, fill="#98c0b0")
    kp6Sunta.text((0o100, 0o320), tboPua("ᶅſɔ ſ͔ɭᴜ ſɭɹ ʌ j͐ʃɹʞ ſɟɔ", puaCa1ara, htakaKsakaCa1ara), font=kp6N2k, fill="#FFFFFF")

    for k2fe, ksaka in enumerate(kp6Ca1ara):
        saxeW = (k2fe % han2kSefini) * kp6Sefini
        saxeL = p2foL6da + (k2fe // han2kSefini) * kp6Sefini
        kp6Sunta.rectangle((saxeW, saxeL, saxeW + kp6Sefini - 0o1, saxeL + kp6Sefini - 0o1), outline="#182820")
        kp6Sunta.text((saxeW + 0o40, saxeL + 0o10), puaCa1ara.get(ksaka, ksaka), font=kp6Kek, fill="#FFFFFF")
        kp6Sunta.text((saxeW + 0o20, saxeL + 0o160), f"0o{k2fe + 0o1:03o}", font=kp6K2fe, fill="#98c0b0")
    kp6Png.save(k6h6Png)


def keve():
    k6h6S2 = Path(__file__).resolve().parent
    k6h6Kp6 = k6h6S2.parent / "ſɟᴜƽ ꞁȷ̀ᴜ }ʃꞇ" / "ſɭɘэ j͑ʃᴜꞇ ſɭɹʞ ꞁȷ̀ᴜ }ʃꞇ" / "ſ͔ɭɔ ſɭɹʞ"
    k6h6Ttf = k6h6S2 / "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ.ttf"
    k6h6Png = k6h6S2 / "ſɟɹ ɭʃᴜ ŋᷠɹ ŋᷠɹ.png"
    k6h6P2foTtf = k6h6S2 / "ſɟɹ ɭʃᴜ.ttf"
    k6h6P2foPng = k6h6S2 / "ſɟɹ ɭʃᴜ.png"
    kp6Ca1ara = b6tem2Kp6(k6h6Kp6)
    puaCa1ara = v3ak2Font(kp6Ca1ara, k6h6Ttf)
    v3ak2Png(kp6Ca1ara, puaCa1ara, k6h6Ttf, k6h6Png)
    p2foPuaCa1ara = v3ak2Font(kp6Ca1ara, k6h6P2foTtf, True)
    v3ak2Png(kp6Ca1ara, p2foPuaCa1ara, k6h6P2foTtf, k6h6P2foPng)
    kp6Font = TTFont(k6h6Ttf)
    p2foFont = TTFont(k6h6P2foTtf)
    assert len(kp6Ca1ara) == 0o166
    assert list(p2saKp6(kp6Ca1ara))[:0o10] == ["ᶅſ", "п́", "ſן", "ɘ", "ſȷ", "ʞ", "ʃ", "ɀ"]
    assert len(puaCa1ara) + sum(len(ksaka) == 0o1 for ksaka in kp6Ca1ara) == len(kp6Ca1ara)
    assert "GSUB" in kp6Font and "GSUB" in p2foFont
    assert kp6Font["maxp"].numGlyphs == len(kp6Ca1ara) + 0o2
    assert p2foFont["maxp"].numGlyphs == len(kp6Ca1ara) + 0o2
    assert kp6Font["head"].unitsPerEm == 0o2000
    assert p2foFont["head"].unitsPerEm == 0o4000
    assert kp6Font["head"].fontRevision == 0o3
    assert p2foFont["head"].fontRevision == 0o3
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Ttf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Png}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6P2foTtf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6P2foPng}")


if __name__ == "__main__":
    keve()
