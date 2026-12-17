from copy import deepcopy
from pathlib import Path
import unicodedata

from fontTools import unicodedata as kp6Unicode
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates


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


def kubaAraqK2fe(kubaK2fe):
    return kubaK2fe // 0o4


def kubaHan2kK2fe(kubaK2fe):
    return kubaK2fe % 0o4


def m2Kp6Ksaka(kp6Ksaka):
    return f"m2_{kp6Ksaka}"


def kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}m2_{kp6Ksaka}"


def m2Kp6(kef, laga):
    kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kef.getCoordinates(laga["glyf"])
    kef.coordinates = GlyphCoordinates([(kefPointSefini, round(kefPointL6da / 0o2)) for (kefPointSefini, kefPointL6da) in kefPointCa1ara])
    return kef


def l6daKp6(kef, laga):
    kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kef.getCoordinates(laga["glyf"])
    kef.coordinates = GlyphCoordinates([(kefPointSefini, round(kefPointL6da * 0o7 / 0o6)) for (kefPointSefini, kefPointL6da) in kefPointCa1ara])
    return kef


def ca1aniKp6Ksaka(kp6Ksaka):
    return f"ca1ani_{kp6Ksaka}"


def kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}ca1ani_{kp6Ksaka}"


def ca1aniKp6(kef, laga):
    kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kef.getCoordinates(laga["glyf"])
    kef.coordinates = GlyphCoordinates([(kefPointSefini, round(kefPointL6da * 0o3 / 0o4)) for (kefPointSefini, kefPointL6da) in kefPointCa1ara])
    return kef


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
    tallAraqL6da = 0o0
    for kp6Ksaka in p2saKp6Ca1ara:
        glyf = p2saLaga["glyf"][kp6Ksaka]
        glyf.recalcBounds(p2saLaga["glyf"])
        saxeL6da = max(saxeL6da, glyf.yMax)
        tallAraqL6da = min(tallAraqL6da, glyf.yMin)
    assert tallAraqL6da == -0o240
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
    for kp6Ksaka in m2Kp6Ca1ara:
        m2Ksaka = m2Kp6Ksaka(kp6Ksaka)
        kp6Csara.append(m2Ksaka)
        laga["glyf"][m2Ksaka] = m2Kp6(deepcopy(laga["glyf"][kp6Ksaka]), laga)
        laga["hmtx"][m2Ksaka] = laga["hmtx"][kp6Ksaka]
        ca1aniKsaka = ca1aniKp6Ksaka(kp6Ksaka)
        kp6Csara.append(ca1aniKsaka)
        laga["glyf"][ca1aniKsaka] = ca1aniKp6(deepcopy(laga["glyf"][kp6Ksaka]), laga)
        laga["hmtx"][ca1aniKsaka] = laga["hmtx"][kp6Ksaka]
    for kubaK2fe in range(0o1, kemafiKuba):
        for kp6Ksaka in m2Kp6Ca1ara:
            kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
            kp6Csara.append(kubaKsaka)
            kefKuba = deepcopy(laga["glyf"][kp6Ksaka])
            if kubaHan2kK2fe(kubaK2fe) >= 0o2:
                kefKuba = m2Kp6(kefKuba, laga)
            laga["glyf"][kubaKsaka] = kefKuba
            laga["hmtx"][kubaKsaka] = laga["hmtx"][kp6Ksaka]
            if kubaHan2kK2fe(kubaK2fe) < 0o2:
                kubaM2Ksaka = kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe)
                kp6Csara.append(kubaM2Ksaka)
                laga["glyf"][kubaM2Ksaka] = m2Kp6(deepcopy(laga["glyf"][kp6Ksaka]), laga)
                laga["hmtx"][kubaM2Ksaka] = laga["hmtx"][kp6Ksaka]
            if kubaHan2kK2fe(kubaK2fe) < 0o3:
                kubaCa1aniKsaka = kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe)
                kp6Csara.append(kubaCa1aniKsaka)
                laga["glyf"][kubaCa1aniKsaka] = ca1aniKp6(deepcopy(laga["glyf"][kp6Ksaka]), laga)
                laga["hmtx"][kubaCa1aniKsaka] = laga["hmtx"][kp6Ksaka]
    laga.setGlyphOrder(kp6Csara)
    laga["maxp"].numGlyphs = len(kp6Csara)
    laga["head"].fontRevision = 0o1
    kp6Fani = "j͑ʃꞇȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ"
    v3ak2Fani(laga, kp6Fani)
    kubaM2P2foCa1ara = {}
    for kp6Ksaka in m2Kp6Ca1ara:
        glyf = laga["glyf"][kp6Ksaka]
        glyf.recalcBounds(laga["glyf"])
        kubaM2P2foCa1ara[kp6Ksaka] = saxeL6da - glyf.yMax
    for kp6Ksaka in m2Kp6Ca1ara:
        laga["glyf"][kp6Ksaka] = l6daKp6(laga["glyf"][kp6Ksaka], laga)
    for kubaK2fe in range(0o1, kemafiKuba):
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            for kp6Ksaka in m2Kp6Ca1ara:
                kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
                laga["glyf"][kubaKsaka] = l6daKp6(laga["glyf"][kubaKsaka], laga)
    kubaP2foCa1ara = {}
    for kp6Ksaka in m2Kp6Ca1ara:
        glyf = laga["glyf"][kp6Ksaka]
        glyf.recalcBounds(laga["glyf"])
        assert glyf.yMax in {0o340, 0o341}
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
    stackableKsakaCa1ara = set(m2Kp6Ca1ara)
    stackableKsakaCa1ara.update(m2Kp6Ksaka(kp6Ksaka) for kp6Ksaka in m2Kp6Ca1ara)
    stackableKsakaCa1ara.update(ca1aniKp6Ksaka(kp6Ksaka) for kp6Ksaka in m2Kp6Ca1ara)
    for kubaK2fe in range(0o1, kemafiKuba):
        stackableKsakaCa1ara.update(kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara)
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            stackableKsakaCa1ara.update(kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara)
        if kubaHan2kK2fe(kubaK2fe) < 0o3:
            stackableKsakaCa1ara.update(kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara)
    feaK61e += "@kubaP2sa = [" + " ".join(m2Kp6Ca1ara) + "];\n"
    feaK61e += "@m2P2sa = [" + " ".join(m2Kp6Ksaka(kp6Ksaka) for kp6Ksaka in m2Kp6Ca1ara) + "];\n"
    feaK61e += "@ca1aniP2sa = [" + " ".join(ca1aniKp6Ksaka(kp6Ksaka) for kp6Ksaka in m2Kp6Ca1ara) + "];\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kubaKsakaCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara]
        feaK61e += f"@kuba{kubaK2fe:o} = [" + " ".join(kubaKsakaCa1ara) + "];\n"
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            kubaM2KsakaCa1ara = [kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara]
            feaK61e += f"@kuba{kubaK2fe:o}m2 = [" + " ".join(kubaM2KsakaCa1ara) + "];\n"
        if kubaHan2kK2fe(kubaK2fe) < 0o3:
            kubaCa1aniKsakaCa1ara = [kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in m2Kp6Ca1ara]
            feaK61e += f"@kuba{kubaK2fe:o}ca1ani = [" + " ".join(kubaCa1aniKsakaCa1ara) + "];\n"
    feaK61e += "feature ccmp {\n"
    feaK61e += "lookup kubaSaxe useExtension {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        han2kK2fe = kubaHan2kK2fe(kubaK2fe)
        for kp6Ksaka in m2Kp6Ca1ara:
            kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
            if han2kK2fe == 0o0:
                feaK61e += f"sub @kuba{kubaK2fe - 0o1:o} {kp6Ksaka}' @kubaP2sa @kubaP2sa @kubaP2sa by {kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe)};\n"
                feaK61e += f"sub @kuba{kubaK2fe - 0o1:o} {kp6Ksaka}' @kubaP2sa @kubaP2sa by {kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe)};\n"
                feaK61e += f"sub @kuba{kubaK2fe - 0o1:o} {kp6Ksaka}' by {kubaKsaka};\n"
            elif han2kK2fe == 0o1:
                if kubaK2fe == 0o1:
                    m2P2saKuba = "@m2P2sa"
                    ca1aniP2saKuba = "@ca1aniP2sa"
                    p2saKuba = "@kubaP2sa"
                else:
                    m2P2saKuba = f"@kuba{kubaK2fe - 0o1:o}m2"
                    ca1aniP2saKuba = f"@kuba{kubaK2fe - 0o1:o}ca1ani"
                    p2saKuba = f"@kuba{kubaK2fe - 0o1:o}"
                feaK61e += f"sub {m2P2saKuba} {kp6Ksaka}' @kubaP2sa @kubaP2sa by {kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe)};\n"
                feaK61e += f"sub {ca1aniP2saKuba} {kp6Ksaka}' @kubaP2sa by {kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe)};\n"
                feaK61e += f"sub {p2saKuba} {kp6Ksaka}' by {kubaKsaka};\n"
            elif han2kK2fe == 0o2:
                feaK61e += f"sub @kuba{kubaK2fe - 0o1:o}m2 {kp6Ksaka}' by {kubaKsaka};\n"
                feaK61e += f"sub @kuba{kubaK2fe - 0o1:o}ca1ani {kp6Ksaka}' by {kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe)};\n"
            else:
                feaK61e += f"sub @kuba{kubaK2fe - 0o1:o} {kp6Ksaka}' by {kubaKsaka};\n"
    for kp6Ksaka in m2Kp6Ca1ara:
        feaK61e += f"sub {kp6Ksaka}' @kubaP2sa @kubaP2sa @kubaP2sa by {m2Kp6Ksaka(kp6Ksaka)};\n"
        feaK61e += f"sub {kp6Ksaka}' @kubaP2sa @kubaP2sa by {ca1aniKp6Ksaka(kp6Ksaka)};\n"
    feaK61e += "} kubaSaxe;\n"
    feaK61e += "} ccmp;\n"
    sefiniCa1ara = sorted({laga["hmtx"][kp6Ksaka][0o0] for kp6Ksaka in m2Kp6Ca1ara})
    for sefini in sefiniCa1ara:
        p2saSefiniCa1ara = [kp6Ksaka for kp6Ksaka in m2Kp6Ca1ara if laga["hmtx"][kp6Ksaka][0o0] == sefini]
        feaK61e += f"@kubaP2saS{sefini:o} = [" + " ".join(p2saSefiniCa1ara) + "];\n"
        feaK61e += f"@m2P2saS{sefini:o} = [" + " ".join(m2Kp6Ksaka(kp6Ksaka) for kp6Ksaka in p2saSefiniCa1ara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaSefiniCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saSefiniCa1ara]
            feaK61e += f"@kuba{kubaK2fe:o}S{sefini:o} = [" + " ".join(kubaSefiniCa1ara) + "];\n"
            if kubaHan2kK2fe(kubaK2fe) < 0o2:
                kubaM2SefiniCa1ara = [kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saSefiniCa1ara]
                feaK61e += f"@kuba{kubaK2fe:o}m2S{sefini:o} = [" + " ".join(kubaM2SefiniCa1ara) + "];\n"
    l6daCa1ara = sorted(set(kubaP2foCa1ara.values()))
    for l6da in l6daCa1ara:
        p2saL6daCa1ara = [kp6Ksaka for kp6Ksaka in m2Kp6Ca1ara if kubaP2foCa1ara[kp6Ksaka] == l6da]
        feaK61e += f"@kubaP2saL{l6da:o} = [" + " ".join(p2saL6daCa1ara) + "];\n"
        feaK61e += f"@m2P2saL{l6da:o} = [" + " ".join(m2Kp6Ksaka(kp6Ksaka) for kp6Ksaka in p2saL6daCa1ara) + "];\n"
        feaK61e += f"@ca1aniP2saL{l6da:o} = [" + " ".join(ca1aniKp6Ksaka(kp6Ksaka) for kp6Ksaka in p2saL6daCa1ara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaL6daCa1ara = [kubaKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saL6daCa1ara]
            feaK61e += f"@kuba{kubaK2fe:o}L{l6da:o} = [" + " ".join(kubaL6daCa1ara) + "];\n"
            if kubaHan2kK2fe(kubaK2fe) < 0o2:
                kubaM2L6daCa1ara = [kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saL6daCa1ara]
                feaK61e += f"@kuba{kubaK2fe:o}m2L{l6da:o} = [" + " ".join(kubaM2L6daCa1ara) + "];\n"
            if kubaHan2kK2fe(kubaK2fe) < 0o3:
                kubaCa1aniL6daCa1ara = [kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe) for kp6Ksaka in p2saL6daCa1ara]
                feaK61e += f"@kuba{kubaK2fe:o}ca1aniL{l6da:o} = [" + " ".join(kubaCa1aniL6daCa1ara) + "];\n"
    nonStackCa1ara = [ksaka for ksaka in laga.getGlyphOrder() if ksaka not in stackableKsakaCa1ara]
    feaK61e += "@nonStack = [" + " ".join(nonStackCa1ara) + "];\n"
    feaK61e += "feature ccmp {\n"
    kubaN2kL6da = saxeL6da - tallAraqL6da - 0o340
    assert kubaN2kL6da == 0o440
    kubaTopL6da = saxeL6da
    assert kubaTopL6da == 0o540
    kubaAraqL6da = 0o60
    kubaM2L6daSpan = saxeL6da - tallAraqL6da - 0o300 // 0o2
    assert kubaM2L6daSpan == 0o640
    for kubaK2fe in range(0o0, kemafiKuba):
        feaK61e += f"lookup kubaN2k{kubaK2fe:o} {{\n"
        for l6da in l6daCa1ara:
            kubaP2saLift = l6da - (saxeL6da - kubaTopL6da)
            kubaM2P2fo = kubaM2P2foCa1ara[p2saL6daCa1ara[0o0]]
            kubaM2Lift = round((saxeL6da + kubaM2P2fo) / 0o2)
            ca1aniYMax = round((saxeL6da - kubaM2P2fo) * 0o3 / 0o4)
            ca1aniLift = saxeL6da - ca1aniYMax
            ca1aniN2kL6da = (ca1aniLift - tallAraqL6da) // 0o2
            if kubaK2fe == 0o0:
                feaK61e += f"pos @kubaP2saL{l6da:o}' <0 {kubaP2saLift} 0 0>;\n"
                feaK61e += f"pos @m2P2saL{l6da:o}' <0 {kubaM2Lift} 0 0>;\n"
                feaK61e += f"pos @ca1aniP2saL{l6da:o}' <0 {ca1aniLift} 0 0>;\n"
                continue
            han2kK2fe = kubaHan2kK2fe(kubaK2fe)
            if han2kK2fe == 0o0:
                kubaL6da = kubaP2saLift
                feaK61e += f"pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {kubaL6da} 0 0>;\n"
                feaK61e += f"pos @kuba{kubaK2fe:o}m2L{l6da:o}' <0 {kubaM2Lift} 0 0>;\n"
                feaK61e += f"pos @kuba{kubaK2fe:o}ca1aniL{l6da:o}' <0 {ca1aniLift} 0 0>;\n"
            elif han2kK2fe == 0o1:
                kubaL6da = kubaP2saLift - kubaN2kL6da
                feaK61e += f"pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {kubaL6da} 0 0>;\n"
                kubaM2L6da = kubaM2Lift - kubaM2L6daSpan // 0o3
                kubaM2Ca1aniL6da = kubaM2Lift - kubaM2L6daSpan // 0o2
                feaK61e += f"pos @kuba{kubaK2fe:o}m2L{l6da:o}' @kuba{kubaK2fe + 0o1:o} @kuba{kubaK2fe + 0o2:o} <0 {kubaM2L6da} 0 0>;\n"
                feaK61e += f"pos @kuba{kubaK2fe:o}m2L{l6da:o}' <0 {kubaM2Ca1aniL6da} 0 0>;\n"
                feaK61e += f"pos @kuba{kubaK2fe:o}ca1aniL{l6da:o}' <0 {ca1aniLift - ca1aniN2kL6da} 0 0>;\n"
            elif han2kK2fe == 0o2:
                kubaL6da = kubaM2Lift - 0o2 * kubaM2L6daSpan // 0o3
                feaK61e += f"pos @kuba{kubaK2fe:o}L{l6da:o}' @kuba{kubaK2fe + 0o1:o} <0 {kubaL6da} 0 0>;\n"
                feaK61e += f"pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {tallAraqL6da} 0 0>;\n"
                feaK61e += f"pos @kuba{kubaK2fe:o}ca1aniL{l6da:o}' <0 {tallAraqL6da} 0 0>;\n"
            else:
                kubaL6da = kubaM2Lift - kubaM2L6daSpan
                feaK61e += f"pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {kubaL6da} 0 0>;\n"
        feaK61e += f"}} kubaN2k{kubaK2fe:o};\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        feaK61e += f"lookup kubaSefini{kubaK2fe:o} {{\n"
        kubaAraq = kubaAraqK2fe(kubaK2fe)
        if kubaAraq >= 0o1 and kubaHan2kK2fe(kubaK2fe) == 0o0:
            kubaSefiniK61e = kubaAraqL6da
            kubaP2saSefini = kubaAraqL6da
            kubaN2kSefini = 0o2 * kubaAraqL6da
        else:
            kubaSefiniK61e = -0o340
            kubaP2saSefini = -0o340
            kubaN2kSefini = kubaAraqL6da - 0o340
        kubaSefiniCa1ara = [f"@kuba{kubaK2fe:o}"]
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            kubaSefiniCa1ara.append(f"@kuba{kubaK2fe:o}m2")
        if kubaHan2kK2fe(kubaK2fe) < 0o3:
            kubaSefiniCa1ara.append(f"@kuba{kubaK2fe:o}ca1ani")
        for sefiniK61e in kubaSefiniCa1ara:
            feaK61e += f"pos {sefiniK61e}' @nonStack <{kubaSefiniK61e} 0 {kubaN2kSefini} 0>;\n"
            feaK61e += f"pos {sefiniK61e}' <{kubaSefiniK61e} 0 {kubaP2saSefini} 0>;\n"
        feaK61e += f"}} kubaSefini{kubaK2fe:o};\n"
    feaK61e += "} ccmp;\n"
    addOpenTypeFeaturesFromString(laga, feaK61e)
    laga.save(k6h6Kuba)

    kubaLaga = TTFont(k6h6Kuba)
    assert kubaLaga["name"].getDebugName(0o1) == kp6Fani
    m2KubaK2feCa1ara = [kubaK2fe for kubaK2fe in range(0o1, kemafiKuba) if kubaHan2kK2fe(kubaK2fe) < 0o2]
    ca1aniKubaK2feCa1ara = [kubaK2fe for kubaK2fe in range(0o1, kemafiKuba) if kubaHan2kK2fe(kubaK2fe) < 0o3]
    assert kubaLaga["maxp"].numGlyphs == p2saLaga["maxp"].numGlyphs + len(aihBal2) + (kemafiKuba - 0o1) * len(m2Kp6Ca1ara) + (0o1 + len(m2KubaK2feCa1ara)) * len(m2Kp6Ca1ara) + (0o1 + len(ca1aniKubaK2feCa1ara)) * len(m2Kp6Ca1ara)
    assert "GSUB" in kubaLaga and "GPOS" in kubaLaga
    for kp6Ksaka in m2Kp6Ca1ara:
        p2saKsaka = kp6Ksaka[0o4:] if kp6Ksaka.startswith("aih_") else kp6Ksaka
        kefP2sa = p2saLaga["glyf"][p2saKsaka]
        kefM2 = kubaLaga["glyf"][m2Kp6Ksaka(kp6Ksaka)]
        kefP2sa.recalcBounds(p2saLaga["glyf"])
        kefM2.recalcBounds(kubaLaga["glyf"])
        kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(p2saLaga["glyf"])
        kefM2YMax = max(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
        kefM2YMin = min(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
        assert kefM2.xMin == kefP2sa.xMin and kefM2.xMax == kefP2sa.xMax, m2Kp6Ksaka(kp6Ksaka)
        assert abs(kefM2.yMax - kefM2YMax) <= 0o1, m2Kp6Ksaka(kp6Ksaka)
        assert abs(kefM2.yMin - kefM2YMin) <= 0o1, m2Kp6Ksaka(kp6Ksaka)
        ca1aniKsaka = ca1aniKp6Ksaka(kp6Ksaka)
        kefCa1ani = kubaLaga["glyf"][ca1aniKsaka]
        kefCa1ani.recalcBounds(kubaLaga["glyf"])
        kefCa1aniYMax = max(round(kefPointL6da * 0o3 / 0o4) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
        kefCa1aniYMin = min(round(kefPointL6da * 0o3 / 0o4) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
        assert kefCa1ani.xMin == kefP2sa.xMin and kefCa1ani.xMax == kefP2sa.xMax, ca1aniKsaka
        assert abs(kefCa1ani.yMax - kefCa1aniYMax) <= 0o1, ca1aniKsaka
        assert abs(kefCa1ani.yMin - kefCa1aniYMin) <= 0o1, ca1aniKsaka
    for kubaK2fe in range(0o1, kemafiKuba):
        for kp6Ksaka in m2Kp6Ca1ara:
            kubaKsaka = kubaKp6Ksaka(kp6Ksaka, kubaK2fe)
            p2saKsaka = kp6Ksaka[0o4:] if kp6Ksaka.startswith("aih_") else kp6Ksaka
            kefP2sa = p2saLaga["glyf"][p2saKsaka]
            kefKuba = kubaLaga["glyf"][kubaKsaka]
            kefP2sa.recalcBounds(p2saLaga["glyf"])
            kefKuba.recalcBounds(kubaLaga["glyf"])
            if kubaHan2kK2fe(kubaK2fe) >= 0o2:
                kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(p2saLaga["glyf"])
                kefM2YMax = max(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                kefM2YMin = min(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                assert kefKuba.xMin == kefP2sa.xMin and kefKuba.xMax == kefP2sa.xMax, kubaKsaka
                assert abs(kefKuba.yMax - kefM2YMax) <= 0o1, kubaKsaka
                assert abs(kefKuba.yMin - kefM2YMin) <= 0o1, kubaKsaka
            else:
                kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(p2saLaga["glyf"])
                kefL6daYMax = max(round(kefPointL6da * 0o7 / 0o6) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                kefL6daYMin = min(round(kefPointL6da * 0o7 / 0o6) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                assert kefKuba.xMin == kefP2sa.xMin and kefKuba.xMax == kefP2sa.xMax, kubaKsaka
                assert abs(kefKuba.yMax - kefL6daYMax) <= 0o1, kubaKsaka
                assert abs(kefKuba.yMin - kefL6daYMin) <= 0o1, kubaKsaka
                kubaM2Ksaka = kubaM2Kp6Ksaka(kp6Ksaka, kubaK2fe)
                kefKubaM2 = kubaLaga["glyf"][kubaM2Ksaka]
                kefKubaM2.recalcBounds(kubaLaga["glyf"])
                kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(p2saLaga["glyf"])
                kefM2YMax = max(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                kefM2YMin = min(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                assert kefKubaM2.xMin == kefP2sa.xMin and kefKubaM2.xMax == kefP2sa.xMax, kubaM2Ksaka
                assert abs(kefKubaM2.yMax - kefM2YMax) <= 0o1, kubaM2Ksaka
                assert abs(kefKubaM2.yMin - kefM2YMin) <= 0o1, kubaM2Ksaka
            if kubaHan2kK2fe(kubaK2fe) < 0o3:
                kubaCa1aniKsaka = kubaCa1aniKp6Ksaka(kp6Ksaka, kubaK2fe)
                kefKubaCa1ani = kubaLaga["glyf"][kubaCa1aniKsaka]
                kefKubaCa1ani.recalcBounds(kubaLaga["glyf"])
                kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(p2saLaga["glyf"])
                kefCa1aniYMax = max(round(kefPointL6da * 0o3 / 0o4) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                kefCa1aniYMin = min(round(kefPointL6da * 0o3 / 0o4) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                assert kefKubaCa1ani.xMin == kefP2sa.xMin and kefKubaCa1ani.xMax == kefP2sa.xMax, kubaCa1aniKsaka
                assert abs(kefKubaCa1ani.yMax - kefCa1aniYMax) <= 0o1, kubaCa1aniKsaka
                assert abs(kefKubaCa1ani.yMin - kefCa1aniYMin) <= 0o1, kubaCa1aniKsaka
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Kuba}")


if __name__ == "__main__":
    keve()
