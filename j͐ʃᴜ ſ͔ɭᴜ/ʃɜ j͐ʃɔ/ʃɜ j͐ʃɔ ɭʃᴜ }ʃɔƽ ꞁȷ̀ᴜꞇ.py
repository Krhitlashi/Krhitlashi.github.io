# -*- coding: utf-8 -*-

import importlib.util
import sys
from copy import deepcopy
from pathlib import Path

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont

sys.dont_write_bytecode = True
k6h6Kuba = Path(__file__).resolve().parent
k6h6Kp6 = k6h6Kuba.parent
fani = k6h6Kuba.name


def kf2Kek(ksaka, k6h6Kek):
    kekSpec = importlib.util.spec_from_file_location(ksaka, k6h6Kek)
    kek = importlib.util.module_from_spec(kekSpec)
    kekSpec.loader.exec_module(kek)
    return kek


# ⟪ ɭʃᴜ }ʃɔƽ 📚 ⟫

tanek = kf2Kek("tanek", k6h6Kp6 / "ɭʃᴜ ŋᷠᴜ" / ("ɭʃᴜ ŋᷠᴜ" + " ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ.py"))
bole = kf2Kek("bole", k6h6Kuba / (fani + ".py"))
tanek.fani = fani
tanek.kemafiKuba = 0o14
k6h6P2sa = k6h6Kp6 / (fani + ".ttf")
k6h6KubaTtf = k6h6Kp6 / (fani + tanek.kubaSasa + ".ttf")
k6h6Vop2 = k6h6Kuba / (fani + ".fea")


# j͑ʃ'ᴜ ŋᷠɹ ŋᷠɹ ʌ ſɭɘэ ɭʃɔ ɭʃɔ ⟅
def m2m2Tete(laga, ptamaCsara, kp6Ciru):
    g2 = laga["glyf"]
    m2m2Csara = []
    for ksaka in ptamaCsara:
        for ksakaKek, kp6 in [(tanek.m2Kp6Ksaka(ksaka), tanek.m2Kp6), (tanek.ca1aniKp6Ksaka(ksaka), tanek.ca1aniKp6)]:
            g2[ksakaKek] = kp6(deepcopy(g2[ksaka]), laga)
            laga["hmtx"][ksakaKek] = laga["hmtx"][ksaka]
            g2[ksakaKek].recalcBounds(g2)
            m2m2Csara.append(ksakaKek)
    laga.setGlyphOrder(kp6Ciru + m2m2Csara)
    g2.glyphOrder = laga.getGlyphOrder()
    return m2m2Csara


def tanekKp6Ksaka(kp6Ca1ara):
    m2Csara = [tanek.m2Kp6Ksaka(ksaka) for ksaka in kp6Ca1ara]
    ca1aniCsara = [tanek.ca1aniKp6Ksaka(ksaka) for ksaka in kp6Ca1ara]
    l2haCsara = list(kp6Ca1ara)
    for kubaK2fe in range(0o1, tanek.kemafiKuba):
        han2kK2fe = tanek.kubaHan2kK2fe(kubaK2fe)
        (l2haCsara if han2kK2fe < 0o2 else m2Csara).extend(tanek.kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara)
        if han2kK2fe < 0o2:
            m2Csara += [tanek.kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
        if han2kK2fe < 0o3:
            ca1aniCsara += [tanek.kubaCa1aniKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
    return l2haCsara, m2Csara, ca1aniCsara


# ſɭʞɹ ʌ ɭʃɀɜ ʌ ɭl̀э ſɭɘэ ɭʃɔ ɭʃɔ ⟅
def tanekTeteVop2(kp6Ca1ara, ptamaCsara):
    l2haCsara, m2Csara, ca1aniCsara = tanekKp6Ksaka(kp6Ca1ara)
    vop2 = "@m2Hate = [" + " ".join(m2Csara) + "];\n@ca1aniHate = [" + " ".join(ca1aniCsara) + "];\n@ptamaL2ha = [" + " ".join(ptamaCsara) + "];\n"
    for ksaka, kf2Ksaka in [("m2", tanek.m2Kp6Ksaka), ("ca1ani", tanek.ca1aniKp6Ksaka)]:
        vop2 += f"lookup santaTete_{ksaka} {{\n  sub @ptamaL2ha by [" + " ".join(kf2Ksaka(kek) for kek in ptamaCsara) + f"];\n}} santaTete_{ksaka};\n"
    vop2 += "feature ccmp {\n  lookup santaTete useExtension {\n    sub @m2Hate @ptamaL2ha' lookup santaTete_m2;\n    sub @ca1aniHate @ptamaL2ha' lookup santaTete_ca1ani;\n  } santaTete;\n} ccmp;\n"
    return vop2


# ſɭʞɹ ʌ ſ͕ɭᴜ ſ͕ɭw }ʃɹ ⟅
def tanekXafaVop2(kp6Ca1ara):
    vop2 = "@kuba0Sefini = [" + " ".join(kp6Ca1ara) + " " + " ".join(tanek.m2Kp6Ksaka(ksaka) for ksaka in kp6Ca1ara) + " " + " ".join(tanek.ca1aniKp6Ksaka(ksaka) for ksaka in kp6Ca1ara) + "];\n"
    vop2 += "feature kern {\n  lookup ptamaXafa useExtension {\n"
    for saxeKuba in range(0o0, tanek.kemafiKuba, 0o4):
        for l6daKek in range(0o3, -0o1, -0o1):
            hate = f"@kuba{saxeKuba + l6daKek:o}Sefini"
            if l6daKek < 0o3:
                ksoz = f"@kuba{saxeKuba + l6daKek + 0o1:o}Sefini"
                vop2 += f"    ignore pos {hate}' {ksoz};\n    ignore pos {hate}' @ptamaTete {ksoz};\n"
            for teteKiife in range(0o1, 0o2 ** (l6daKek + 0o1)):
                saxe = "".join(f"@kuba{saxeKuba + kiife:o}Sefini " + ("@ptamaTete " if teteKiife >> kiife & 0o1 else "") for kiife in range(l6daKek))
                vop2 += f"    pos {saxe}{hate}' <0 0 {bole.ptamaTeteSefini} 0>" + (" @ptamaTete" if teteKiife >> l6daKek & 0o1 else "") + ";\n"
    return vop2 + "  } ptamaXafa;\n} kern;\n"


# ſɭʞɹ ʌ ɭʃɀɜ ʌ ɭl̀э ֭ſɭᴜ ɭʃɔ ⟅
def tanekSaxeVop2(kp6Ca1ara):
    haxeCsara = [("m2P2sa", tanek.m2Kp6Ksaka), ("ca1aniP2sa", tanek.ca1aniKp6Ksaka)]
    vop2 = ""
    ks2Csara = {}
    for ksaka, kf2Ksaka in haxeCsara:
        ks2Csara[ksaka] = "@" + ksaka
    for kubaK2fe in range(0o1, tanek.kemafiKuba):
        ks2Csara[f"kuba{kubaK2fe:o}"] = f"@kuba{kubaK2fe:o}"
        if tanek.kubaHan2kK2fe(kubaK2fe) < 0o2:
            ks2Csara[f"kuba{kubaK2fe:o}m2"] = f"@kuba{kubaK2fe:o}m2"
        if tanek.kubaHan2kK2fe(kubaK2fe) < 0o3:
            ks2Csara[f"kuba{kubaK2fe:o}ca1ani"] = f"@kuba{kubaK2fe:o}ca1ani"
    for ksaka, hate in ks2Csara.items():
        vop2 += f"lookup santa_{ksaka} useExtension {{\n  sub @kubaP2sa by {hate};\n}} santa_{ksaka};\n"

    def ks2(saxe, tlakakK2fe, ksaka):
        saxeKek = saxe + " " if saxe else ""
        return "    sub " + saxeKek + f"@kubaP2sa' lookup santa_{ksaka}" + " @kubaP2sa" * tlakakK2fe + ";\n"

    vop2 += "feature ccmp {\n  lookup kubaSaxe useExtension {\n    lookupflag IgnoreMarks;\n"
    for kubaK2fe in range(0o1, tanek.kemafiKuba):
        han2kK2fe = tanek.kubaHan2kK2fe(kubaK2fe)
        kuba = f"kuba{kubaK2fe:o}"
        saxe = f"@kuba{kubaK2fe - 0o1:o}"
        if han2kK2fe == 0o0:
            vop2 += ks2(saxe, 0o3, kuba + "m2") + ks2(saxe, 0o2, kuba + "ca1ani") + ks2(saxe, 0o0, kuba)
        elif han2kK2fe == 0o1:
            m2Saxe, ca1aniSaxe, p2saSaxe = ("@m2P2sa", "@ca1aniP2sa", "@kubaP2sa") if kubaK2fe == 0o1 else (saxe + "m2", saxe + "ca1ani", saxe)
            vop2 += ks2(m2Saxe, 0o2, kuba + "m2") + ks2(ca1aniSaxe, 0o1, kuba + "ca1ani") + ks2(p2saSaxe, 0o0, kuba)
        elif han2kK2fe == 0o2:
            vop2 += ks2(saxe + "m2", 0o0, kuba) + ks2(saxe + "ca1ani", 0o0, kuba + "ca1ani")
        else:
            vop2 += ks2(saxe, 0o0, kuba)
    vop2 += ks2("", 0o3, "m2P2sa") + ks2("", 0o2, "ca1aniP2sa")
    return vop2 + "  } kubaSaxe;\n} ccmp;\n"


def tanekVop2(laga, kp6Ca1ara, ptamaCsara, m2m2Csara):
    saneVop2 = k6h6Vop2.read_text(encoding="utf8")
    tanek.k2feK61e = lambda kek: saneVop2
    l2haVop2 = tanek.kubaK2feK61e(laga, kp6Ca1ara)
    saxe = l2haVop2.index("feature ccmp {\n  lookup kubaSaxe")
    tlakakKef = "  } kubaSaxe;\n} ccmp;\n"
    tlakak = l2haVop2.index(tlakakKef) + len(tlakakKef)
    l2haVop2 = l2haVop2[:saxe] + tanekSaxeVop2(kp6Ca1ara) + tanekTeteVop2(kp6Ca1ara, ptamaCsara) + l2haVop2[tlakak:]
    for ksaka in ("lookup kubaN2k useExtension {\n", "lookup kubaSefini {\n"):
        assert l2haVop2.count(ksaka) == 0o1
        l2haVop2 = l2haVop2.replace(ksaka, ksaka + "    lookupflag IgnoreMarks;\n")
    araqCsara = [kek for csara in tanekKp6Ksaka(kp6Ca1ara) for kek in csara]
    return l2haVop2 + bole.araqTeteVop2(laga, araqCsara, ptamaCsara + m2m2Csara) + tanekXafaVop2(kp6Ca1ara)


def keve():
    laga = TTFont(k6h6P2sa)
    kp6Ca1ara, psazCsara, ptamaCsara = bole.araqKp6(bole.kp6Csara())
    m2m2Csara = m2m2Tete(laga, ptamaCsara, laga.getGlyphOrder()[:])
    kp6Ciru = laga.getGlyphOrder()[:]
    kal2M2, kal2Ca1ani, kal2Kuba = tanek.kubaKp6(laga, kp6Ca1ara, kp6Ciru)
    kefFani = tanek.v3ak2Fani(laga, fani + tanek.kubaSasa)
    addOpenTypeFeaturesFromString(laga, tanekVop2(laga, kp6Ca1ara, ptamaCsara, m2m2Csara))
    laga.recalcTimestamp = False
    laga.save(k6h6KubaTtf)

    p2sa = TTFont(k6h6P2sa)
    kuba = TTFont(k6h6KubaTtf)
    assert kuba.getBestCmap() == p2sa.getBestCmap()
    assert kuba.getGlyphOrder()[:len(kp6Ciru)] == kp6Ciru
    assert kuba["maxp"].numGlyphs == len(kp6Ciru) + len(kal2M2) + len(kal2Ca1ani) + len(kal2Kuba)
    assert kuba["name"].getDebugName(0o1) == kefFani[0o1] == fani + tanek.kubaSasa
    for ksaka in p2sa.getGlyphOrder():
        assert kuba["hmtx"][ksaka] == p2sa["hmtx"][ksaka], ksaka
    for ksaka in kal2Kuba:
        assert kuba["hmtx"][ksaka][0o0] == 0o0, ksaka
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(kp6Ca1ara), len(kal2Kuba), kuba["maxp"].numGlyphs)
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", ascii(k6h6KubaTtf.name))


if __name__ == "__main__":
    keve()
