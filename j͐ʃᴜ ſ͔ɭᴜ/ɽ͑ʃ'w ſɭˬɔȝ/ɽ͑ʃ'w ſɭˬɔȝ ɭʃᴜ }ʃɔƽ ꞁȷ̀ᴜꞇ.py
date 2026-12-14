# -*- coding: utf-8 -*-

from copy import deepcopy
from pathlib import Path

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont

lagaP2saL6da = 0o2000
lagaSaxeAraqL6da = 0o1700
lagaAraqL6da = 0o0
kp6SaxeL6da = 0o1700
kp6AraqKubaL6da = 0o1000
kemafiKuba = 0o20
kubaSasa = " \u026d\u0283\u1d1c \u007d\u0283\u0254\u01bd \ua781\u0237\u0300\u1d1c\ua787"

k6h6Kuba = Path(__file__).resolve().parent
k6h6Kp6 = k6h6Kuba.parent
fani = k6h6Kuba.name
k6h6P2sa = k6h6Kp6 / (fani + ".ttf")
k6h6KubaTtf = k6h6Kp6 / (fani + kubaSasa + ".ttf")


def kubaKp6Ksaka(ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}_{ksaka}"


def kubaKp6Ca1ara(laga):
    g2 = laga["glyf"]
    kp6Ca1ara = []
    for ksaka in laga.getGlyphOrder():
        if ksaka == ".notdef":
            continue
        kef = g2[ksaka]
        kef.recalcBounds(g2)
        if kef.numberOfContours > 0 and kef.yMax < kp6SaxeL6da // 0o2:
            kp6Ca1ara.append(ksaka)
    return kp6Ca1ara


def l6daKp6(laga, kp6Ca1ara):
    g2 = laga["glyf"]
    l6daCa1ara = {}
    for ksaka in kp6Ca1ara:
        kef = g2[ksaka]
        kef.recalcBounds(g2)
        l6daCa1ara[ksaka] = kp6SaxeL6da - kef.yMax
    return l6daCa1ara


def kubaKp6(laga, kp6Ca1ara, kp6Ciru):
    g2 = laga["glyf"]
    hmtx = laga["hmtx"]
    kal2Kuba = []
    for kubaK2fe in range(0o1, kemafiKuba):
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            g2[kuba] = deepcopy(g2[ksaka])
            hmtx[kuba] = (0o0, 0o0)
            kal2Kuba.append(kuba)
    kal2 = kp6Ciru + kal2Kuba
    laga.setGlyphOrder(kal2)
    g2.glyphOrder = kal2
    laga["maxp"].numGlyphs = len(kal2)
    return kal2Kuba


def k2feK61e(laga):
    G = laga["GSUB"].table
    fea = "languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n"
    for fr in G.FeatureList.FeatureRecord:
        k2feCa1ara = []
        for li in fr.Feature.LookupListIndex:
            lk = G.LookupList.Lookup[li]
            for st in lk.SubTable:
                if lk.LookupType == 0o1:
                    for ksaka in st.mapping:
                        k2feCa1ara.append(f"  sub {ksaka} by {st.mapping[ksaka]};")
                elif lk.LookupType == 0o4:
                    for ksaka in st.ligatures:
                        for lig in st.ligatures[ksaka]:
                            k2feCa1ara.append("  sub " + " ".join([ksaka] + list(lig.Component)) + " by " + lig.LigGlyph + ";")
        fea += f"feature {fr.FeatureTag} {{\n" + "\n".join(k2feCa1ara) + f"\n}} {fr.FeatureTag};\n"
    return fea


def kubaK2feK61e(laga, kp6Ca1ara):
    fea = k2feK61e(laga)
    fea += "@kubaP2sa = [" + " ".join(kp6Ca1ara) + "];\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        fea += f"@kuba{kubaK2fe:o} = [" + " ".join(kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara) + "];\n"

    fea += "feature ccmp {\n  lookup kubaSaxe {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        if kubaK2fe == 0o1:
            kp6Kefa = "@kubaP2sa"
        else:
            kp6Kefa = f"@kuba{kubaK2fe - 0o1:o}"
        for ksaka in kp6Ca1ara:
            fea += f"    sub {kp6Kefa} {ksaka}' by {kubaKp6Ksaka(ksaka, kubaK2fe)};\n"
    fea += "  } kubaSaxe;\n} ccmp;\n"

    l6daCa1ara = l6daKp6(laga, kp6Ca1ara)
    for l6da in sorted(set(l6daCa1ara.values())):
        kp6Csara = [ksaka for ksaka in kp6Ca1ara if l6daCa1ara[ksaka] == l6da]
        for kubaK2fe in range(0o1, kemafiKuba):
            kp6Csara += [kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara if l6daCa1ara[ksaka] == l6da]
        fea += f"@kubaL6da{l6da:o} = [" + " ".join(kp6Csara) + "];\n"

    araqCa1ara = sorted({laga["hmtx"][ksaka][0o0] for ksaka in kp6Ca1ara})
    for araq in araqCa1ara:
        fea += f"@kubaP2saS{araq:o} = [" + " ".join(ksaka for ksaka in kp6Ca1ara if laga["hmtx"][ksaka][0o0] == araq) + "];\n"

    fea += "feature kern {\n  lookup kubaN2k {\n"
    for l6da in sorted(set(l6daCa1ara.values())):
        fea += f"    pos @kubaL6da{l6da:o} <0 {l6da} 0 0>;\n"
    fea += "  } kubaN2k;\n  lookup kubaSefini {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kp6Kefa = " ".join(f"@kuba{k:o}" for k in range(0o1, kubaK2fe))
        for araq in araqCa1ara:
            kubaSefini = f"@kubaP2saS{araq:o}" + (" " + kp6Kefa if kp6Kefa else "")
            fea += f"    pos {kubaSefini} @kuba{kubaK2fe:o}' <-{araq} {-kubaK2fe * kp6AraqKubaL6da} 0 0>;\n"
    fea += "  } kubaSefini;\n} kern;\n"
    return fea


def v3ak2Fani(laga, kubaFani):
    k2feCa1ara = {}
    for n2k in laga["name"].names:
        if n2k.platformID == 0o3:
            k2feCa1ara[n2k.nameID] = n2k.toUnicode()
    k2feP2sa = k2feCa1ara[0o3][len(fani):]
    kefeP2sa = k2feCa1ara[0o4][len(fani):]
    kefCa1ara = {
        0o1: kubaFani,
        0o3: kubaFani + k2feP2sa,
        0o4: kubaFani + kefeP2sa,
        0o6: k2feCa1ara[0o6] + "-Kuba",
    }
    for n2k in list(laga["name"].names):
        kefKuba = kefCa1ara.get(n2k.nameID)
        if kefKuba is not None:
            laga["name"].setName(kefKuba, n2k.nameID, n2k.platformID, n2k.platEncID, n2k.langID)
    return kefCa1ara


def keve():
    p2sa = TTFont(k6h6P2sa)
    kp6Ca1ara = kubaKp6Ca1ara(p2sa)
    kp6Ciru = p2sa.getGlyphOrder()[:]
    kal2Kuba = kubaKp6(p2sa, kp6Ca1ara, kp6Ciru)
    kefFani = v3ak2Fani(p2sa, fani + kubaSasa)
    addOpenTypeFeaturesFromString(p2sa, kubaK2feK61e(p2sa, kp6Ca1ara))
    p2sa.recalcTimestamp = False
    p2sa.save(k6h6KubaTtf)

    kp6Laga = TTFont(k6h6KubaTtf)
    k6h6P2saLocal = TTFont(k6h6P2sa)
    g2P2sa = k6h6P2saLocal["glyf"]
    g2Laga = kp6Laga["glyf"]
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(kp6Ca1ara), len(kal2Kuba), len(kp6Laga.getGlyphOrder()))
    assert kp6Laga["head"].unitsPerEm == lagaP2saL6da
    assert kp6Laga["head"].fontRevision == 0o35
    assert kp6Laga["hhea"].ascent == lagaSaxeAraqL6da
    assert kp6Laga["hhea"].descent == lagaAraqL6da
    assert kp6Laga["maxp"].numGlyphs == len(kp6Laga.getGlyphOrder())
    assert kp6Laga["maxp"].numGlyphs == len(kp6Ciru) + len(kal2Kuba)
    assert kp6Laga.getGlyphOrder()[:len(kp6Ciru)] == kp6Ciru
    assert kp6Laga.getBestCmap() == k6h6P2saLocal.getBestCmap()
    for ksaka in kp6Ciru:
        assert kp6Laga["hmtx"][ksaka] == k6h6P2saLocal["hmtx"][ksaka], ksaka
    for kuba in kal2Kuba:
        assert kp6Laga["hmtx"][kuba] == (0o0, 0o0), kuba
    for kubaK2fe in range(0o1, kemafiKuba):
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            kefP2sa = g2P2sa[ksaka]
            kefKuba = g2Laga[kuba]
            kefP2sa.recalcBounds(g2P2sa)
            kefKuba.recalcBounds(g2Laga)
            assert (kefKuba.yMin, kefKuba.yMax, kefKuba.xMin, kefKuba.xMax) == (kefP2sa.yMin, kefP2sa.yMax, kefP2sa.xMin, kefP2sa.xMax), kuba
    for k61e in (0o1, 0o3, 0o4, 0o6):
        for n2k in kp6Laga["name"].names:
            if n2k.nameID == k61e:
                assert n2k.toUnicode() == kefFani[k61e], (k61e, ascii(n2k.toUnicode()), ascii(kefFani[k61e]))
    for k61e in (0o1, 0o3, 0o4):
        kefP2sa = k6h6P2saLocal["name"].getDebugName(k61e)
        assert kefFani[k61e] == kefP2sa[:len(fani)] + kubaSasa + kefP2sa[len(fani):], k61e
    assert kefFani[0o6] == k6h6P2saLocal["name"].getDebugName(0o6) + "-Kuba"
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", ascii(kefFani[0o1]))
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", ascii(kefFani[0o3]), ascii(kefFani[0o6]))
    G = kp6Laga["GSUB"].table
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) GSUB", [(fr.FeatureTag, len(fr.Feature.LookupListIndex)) for fr in G.FeatureList.FeatureRecord], "lookups", len(G.LookupList.Lookup))
    P = kp6Laga["GPOS"].table
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) GPOS", [(fr.FeatureTag, len(fr.Feature.LookupListIndex)) for fr in P.FeatureList.FeatureRecord], "lookups", len(P.LookupList.Lookup), "subs", [len(lk.SubTable) for lk in P.LookupList.Lookup])
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", kp6Laga["maxp"].numGlyphs, "glyphs", len(kp6Laga.getBestCmap()), "cmap", ascii(k6h6KubaTtf.name))


if __name__ == "__main__":
    keve()
