from copy import deepcopy
from pathlib import Path
import unicodedata

from fontTools import unicodedata as kp6Unicode
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont


def b6tem2Kp6(k6h6S2):
    k6h6Ca1ara = list(k6h6S2.rglob("*.txt")) + list(k6h6S2.rglob("*,txt"))
    kp6Ca1ara = {}
    for k6h6 in sorted(k6h6Ca1ara, key=lambda k6h6Kek: str(k6h6Kek)):
        ksaka = k6h6.name[:-0o4] if k6h6.name.endswith(",txt") else k6h6.stem
        han2k = k6h6.read_text(encoding="utf-8").replace("\r", "").split("\n")
        if han2k and han2k[-0o1] == "":
            han2k.pop()
        kp6Ca1ara[ksaka] = han2k
    return kp6Ca1ara


def v3ak2Kp6Ca1ara(laga, ksaka):
    bal2 = laga.getBestCmap()
    kp6Ca1ara = [bal2.get(ord(kek), ".notdef") for kek in ksaka]
    for k2feSab2 in laga["GSUB"].table.LookupList.Lookup:
        if k2feSab2.LookupType != 0o4:
            continue
        for sab2Kek in k2feSab2.SubTable:
            sunta = []
            ruva = 0o0
            while ruva < len(kp6Ca1ara):
                htaka = None
                for htakaKek in sab2Kek.ligatures.get(kp6Ca1ara[ruva], []):
                    ca1ara = htakaKek.Component
                    if kp6Ca1ara[ruva + 0o1:ruva + 0o1 + len(ca1ara)] == ca1ara:
                        if htaka is None or len(ca1ara) > len(htaka[0o0]):
                            htaka = (ca1ara, htakaKek.LigGlyph)
                if htaka:
                    sunta.append(htaka[0o1])
                    ruva += len(htaka[0o0]) + 0o1
                else:
                    sunta.append(kp6Ca1ara[ruva])
                    ruva += 0o1
            kp6Ca1ara = sunta
    return kp6Ca1ara


def kubaKp6Ksaka(kp6Ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}_{kp6Ksaka}"


def aihKp6Ksaka(kp6Ksaka):
    return f"aih_{kp6Ksaka}"


def v3ak2Fani(laga, kp6Fani):
    laga["name"].names = [n2kFani for n2kFani in laga["name"].names if n2kFani.platformID != 0o1]
    for n2kFani in laga["name"].names:
        vop2 = None
        if n2kFani.nameID == 0o1 or n2kFani.nameID == 0o20:
            vop2 = kp6Fani
        elif n2kFani.nameID == 0o3:
            vop2 = f"{kp6Fani} Regular 0o1"
        elif n2kFani.nameID == 0o4:
            vop2 = f"{kp6Fani} Regular"
        elif n2kFani.nameID == 0o6:
            vop2 = n2kFani.toUnicode() + "-Kuba"
        if vop2 is not None:
            laga["name"].setName(vop2, n2kFani.nameID, n2kFani.platformID, n2kFani.platEncID, n2kFani.langID)


def keve():
    k6h6S2 = Path(__file__).resolve().parent
    k6h6P2sa = k6h6S2.parent / "j͑ʃꞇȝ.ttf"
    k6h6Kuba = k6h6S2.parent / "j͑ʃꞇȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ.ttf"
    k6h6Kp6 = k6h6S2.parent.parent / "ſɟᴜƽ ꞁȷ̀ᴜ }ʃꞇ" / "ſɭɘэ j͑ʃᴜꞇ ſɭɹʞ ꞁȷ̀ᴜ }ʃꞇ" / "ſ͔ɭɔ ſɭɹʞ"
    p2saLaga = TTFont(k6h6P2sa)
    kp6Ca1ara = b6tem2Kp6(k6h6Kp6)
    kp6Bal2 = {}
    for ksaka in kp6Ca1ara:
        kp6KekCa1ara = v3ak2Kp6Ca1ara(p2saLaga, ksaka)
        if len(kp6KekCa1ara) == 0o1 and kp6KekCa1ara[0o0] != ".notdef":
            kp6Bal2[ksaka] = kp6KekCa1ara[0o0]
    kp6Bal2["ⱷ̮̀"] = "lig.2C77.0300.032E"
    aihKp6Ca1ara = sorted({kp6Bal2[ksaka] for ksaka, han2k in kp6Ca1ara.items() if len(han2k) == 0o7 and ksaka in kp6Bal2 and not ksaka.isascii()})
    m2Kp6Ca1ara = {kp6Bal2[ksaka] for ksaka, han2k in kp6Ca1ara.items() if len(han2k) == 0o4 and ksaka in kp6Bal2 and not ksaka.isascii()}
    m2Kp6Ca1ara.update({"lig.1D0E.0317", "lig.0077.032E", "lig.025B.0300", "lig.006E.0301", "uniA73F", "uni1DF10", "uni1D76", "lig.027F.0355"})
    p2saKp6Ca1ara = {kp6Bal2[ksaka] for ksaka, han2k in kp6Ca1ara.items() if len(han2k) == 0o7 and ksaka in kp6Bal2}
    s2Kp6Ca1ara = []
    for kp6Ksaka in p2saLaga.getGlyphOrder():
        if kp6Ksaka in m2Kp6Ca1ara or kp6Ksaka in p2saKp6Ca1ara or kp6Ksaka == ".notdef":
            continue
        glyf = p2saLaga["glyf"][kp6Ksaka]
        glyf.recalcBounds(p2saLaga["glyf"])
        if glyf.yMax in {0o300, 0o301}:
            s2Kp6Ca1ara.append(kp6Ksaka)
    aihBal2 = {kp6Ksaka: aihKp6Ksaka(kp6Ksaka) for kp6Ksaka in s2Kp6Ca1ara}
    m2P2saKp6Ca1ara = sorted(m2Kp6Ca1ara)
    aihKp6Ca1ara = sorted(set(aihKp6Ca1ara) | set(m2P2saKp6Ca1ara))
    m2Kp6Ca1ara = sorted(m2Kp6Ca1ara | set(aihBal2.values()))
    xezKp6Ca1ara = set(kp6Bal2.values()) | set(s2Kp6Ca1ara)
    for bal2K2fe, kp6Ksaka in p2saLaga.getBestCmap().items():
        kek = chr(bal2K2fe)
        if kek.isalnum() or unicodedata.category(kek).startswith("M"):
            xezKp6Ca1ara.add(kp6Ksaka)
    xezKp6Ca1ara = sorted((xezKp6Ca1ara | set(aihBal2.values())) - {".notdef"})
    assert m2Kp6Ca1ara and p2saKp6Ca1ara and len(aihBal2) > 0o2
    saxeL6da = 0o0
    for kp6Ksaka in p2saKp6Ca1ara:
        glyf = p2saLaga["glyf"][kp6Ksaka]
        glyf.recalcBounds(p2saLaga["glyf"])
        saxeL6da = max(saxeL6da, glyf.yMax)
    kubaP2fo = saxeL6da - 0o300
    assert kubaP2fo == 0o240
    for kp6Ksaka in m2P2saKp6Ca1ara:
        assert p2saLaga["hmtx"][kp6Ksaka][0o0] == 0o340

    laga = TTFont(k6h6P2sa)
    kp6Csara = laga.getGlyphOrder()
    kemafiKuba = 0o20
    for kp6Ksaka in s2Kp6Ca1ara:
        aihKsaka = aihBal2[kp6Ksaka]
        kp6Csara.append(aihKsaka)
        laga["glyf"][aihKsaka] = deepcopy(laga["glyf"][kp6Ksaka])
        laga["hmtx"][aihKsaka] = laga["hmtx"][kp6Ksaka]
    for kubaK2fe in range(0o1, kemafiKuba):
        for kp6Ksaka in m2Kp6Ca1ara:
            kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
            kp6Csara.append(kubaKsaka)
            laga["glyf"][kubaKsaka] = deepcopy(laga["glyf"][kp6Ksaka])
            laga["hmtx"][kubaKsaka] = laga["hmtx"][kp6Ksaka]
    laga.setGlyphOrder(kp6Csara)
    laga["maxp"].numGlyphs = len(kp6Csara)
    laga["head"].fontRevision = 0o1
    kp6Fani = "j͑ʃꞇȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ"
    v3ak2Fani(laga, kp6Fani)
    kubaP2foCa1ara = {}
    for kp6Ksaka in m2Kp6Ca1ara:
        glyf = laga["glyf"][kp6Ksaka]
        glyf.recalcBounds(laga["glyf"])
        kubaP2foCa1ara[kp6Ksaka] = saxeL6da - glyf.yMax

    feaHan2k = []
    for k2feSab2 in p2saLaga["GSUB"].table.LookupList.Lookup:
        if k2feSab2.LookupType != 0o4:
            continue
        for sab2Kek in k2feSab2.SubTable:
            for p2saKsaka, htakaCa1ara in sab2Kek.ligatures.items():
                for htakaKek in htakaCa1ara:
                    kp6KekCa1ara = " ".join([p2saKsaka, *htakaKek.Component])
                    feaHan2k.append(f"sub {kp6KekCa1ara} by {htakaKek.LigGlyph};")
    n2kLig = "sub uni2C77 uni032E uni0300 by lig.2C77.0300.032E;"
    if n2kLig not in feaHan2k:
        feaHan2k.append(n2kLig)
    ksakaCa1ara = set()
    for bal2K2fe in p2saLaga.getBestCmap():
        ksakaCa1ara.update(kp6Unicode.ot_tags_from_script(kp6Unicode.script(chr(bal2K2fe))))
    feaK61e = "languagesystem DFLT dflt;\n"
    for ksaka in sorted(ksakaCa1ara - {"DFLT"}):
        feaK61e += f"languagesystem {ksaka} dflt;\n"
    feaK61e += "feature liga {\n" + "\n".join(feaHan2k) + "\n} liga;\n"
    feaK61e += "feature ccmp {\n" + "\n".join(feaHan2k) + "\n} ccmp;\n"
    feaK61e += "@aihKp6 = [" + " ".join(aihKp6Ca1ara) + "];\n"
    feaK61e += "@xezKp6 = [" + " ".join(xezKp6Ca1ara) + "];\n"
    feaK61e += "feature ccmp {\n"
    for k2fe in range(0o1, kemafiKuba):
        xezK61e = " ".join(["@xezKp6"] * (k2fe - 0o1))
        if xezK61e:
            xezK61e += " "
        feaK61e += f"lookup aihSaxe{k2fe:o} {{\n"
        for kp6Ksaka in s2Kp6Ca1ara:
            aihKsaka = aihBal2[kp6Ksaka]
            feaK61e += f"sub @aihKp6 {xezK61e}{kp6Ksaka}' by {aihKsaka};\n"
        feaK61e += f"}} aihSaxe{k2fe:o};\n"
        feaK61e += f"lookup aihAraq{k2fe:o} {{\n"
        for kp6Ksaka in s2Kp6Ca1ara:
            aihKsaka = aihBal2[kp6Ksaka]
            feaK61e += f"sub {kp6Ksaka}' {xezK61e}@aihKp6 by {aihKsaka};\n"
        feaK61e += f"}} aihAraq{k2fe:o};\n"
    feaK61e += "} ccmp;\n"
    feaK61e += "@kubaP2sa = [" + " ".join(m2Kp6Ca1ara) + "];\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kubaKsakaCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara]
        feaK61e += f"@kuba{kubaK2fe:o} = [" + " ".join(kubaKsakaCa1ara) + "];\n"
    feaK61e += "feature ccmp {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        p2saKuba = "@kubaP2sa" if kubaK2fe == 0o1 else f"@kuba{kubaK2fe - 0o1:o}"
        feaK61e += f"lookup kuba{kubaK2fe:o} {{\n"
        for kp6Ksaka in m2Kp6Ca1ara:
            kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
            feaK61e += f"sub {p2saKuba} {kp6Ksaka}' by {kubaKsaka};\n"
        feaK61e += f"}} kuba{kubaK2fe:o};\n"
    feaK61e += "} ccmp;\n"
    sefiniCa1ara = sorted({laga["hmtx"][kp6Ksaka][0o0] for kp6Ksaka in m2Kp6Ca1ara})
    for sefini in sefiniCa1ara:
        p2saSefiniCa1ara = [kp6Ksaka for kp6Ksaka in m2Kp6Ca1ara if laga["hmtx"][kp6Ksaka][0o0] == sefini]
        feaK61e += f"@kubaP2saS{sefini:o} = [" + " ".join(p2saSefiniCa1ara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaSefiniCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saSefiniCa1ara]
            feaK61e += f"@kuba{kubaK2fe:o}S{sefini:o} = [" + " ".join(kubaSefiniCa1ara) + "];\n"
    l6daCa1ara = sorted(set(kubaP2foCa1ara.values()))
    for l6da in l6daCa1ara:
        p2saL6daCa1ara = [kp6Ksaka for kp6Ksaka in m2Kp6Ca1ara if kubaP2foCa1ara[kp6Ksaka] == l6da]
        feaK61e += f"@kubaP2saL{l6da:o} = [" + " ".join(p2saL6daCa1ara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaL6daCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saL6daCa1ara]
            feaK61e += f"@kuba{kubaK2fe:o}L{l6da:o} = [" + " ".join(kubaL6daCa1ara) + "];\n"
    feaK61e += "feature ccmp {\n"
    kubaN2kL6da = 0o5 * 0o60
    for l6da in l6daCa1ara:
        feaK61e += f"pos @kubaP2saL{l6da:o} <0 {l6da} 0 0>;\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaL6da = l6da - kubaK2fe * kubaN2kL6da
            feaK61e += f"pos @kuba{kubaK2fe:o}L{l6da:o} <0 {kubaL6da} 0 0>;\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        feaK61e += f"lookup kubaSefini{kubaK2fe:o} {{\n"
        for p2saSefini in sefiniCa1ara:
            for araqSefini in sefiniCa1ara:
                n2kK61e = " ".join(f"@kuba{k2fe:o}" for k2fe in range(0o1, kubaK2fe))
                if n2kK61e:
                    n2kK61e += " "
                feaK61e += f"pos @kubaP2saS{p2saSefini:o} {n2kK61e}@kuba{kubaK2fe:o}S{araqSefini:o}' <{-p2saSefini} 0 {-araqSefini} 0>;\n"
        feaK61e += f"}} kubaSefini{kubaK2fe:o};\n"
    feaK61e += "} ccmp;\n"
    addOpenTypeFeaturesFromString(laga, feaK61e)
    laga.save(k6h6Kuba)

    kubaLaga = TTFont(k6h6Kuba)
    assert kubaLaga["name"].getDebugName(0o1) == kp6Fani
    assert kubaLaga["maxp"].numGlyphs == p2saLaga["maxp"].numGlyphs + len(aihBal2) + (kemafiKuba - 0o1) * len(m2Kp6Ca1ara)
    assert "GSUB" in kubaLaga and "GPOS" in kubaLaga
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Kuba}")


if __name__ == "__main__":
    keve()
