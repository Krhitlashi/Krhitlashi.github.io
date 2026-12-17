# -*- coding: utf-8 -*-

from copy import deepcopy
from pathlib import Path

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates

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


def m2Kp6Ksaka(ksaka):
    return f"m2_{ksaka}"


def kubaM2Kp6Ksaka(ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}m2_{ksaka}"


def m2Kp6(kef, laga):
    kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kef.getCoordinates(laga["glyf"])
    kef.coordinates = GlyphCoordinates([(kefPointSefini, round(kefPointL6da / 0o2)) for (kefPointSefini, kefPointL6da) in kefPointCa1ara])
    return kef


def kubaAraqK2fe(kubaK2fe):
    return kubaK2fe // 0o4


def kubaHan2kK2fe(kubaK2fe):
    return kubaK2fe % 0o4


def kubaHan2kL6da(kubaK2fe):
    han2kK2fe = kubaHan2kK2fe(kubaK2fe)
    if han2kK2fe == 0o0:
        return 0o0
    return -(kp6AraqKubaL6da + (han2kK2fe - 0o1) * (kp6AraqKubaL6da // 0o2))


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
    kal2M2 = []
    kal2Kuba = []
    for ksaka in kp6Ca1ara:
        m2Ksaka = m2Kp6Ksaka(ksaka)
        g2[m2Ksaka] = m2Kp6(deepcopy(g2[ksaka]), laga)
        hmtx[m2Ksaka] = hmtx[ksaka]
        kal2M2.append(m2Ksaka)
    for kubaK2fe in range(0o1, kemafiKuba):
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            kefKuba = deepcopy(g2[ksaka])
            if kubaHan2kK2fe(kubaK2fe) >= 0o2:
                kefKuba = m2Kp6(kefKuba, laga)
            g2[kuba] = kefKuba
            hmtx[kuba] = (0o0, 0o0)
            kal2Kuba.append(kuba)
            if kubaHan2kK2fe(kubaK2fe) < 0o2:
                kubaM2 = kubaM2Kp6Ksaka(ksaka, kubaK2fe)
                g2[kubaM2] = m2Kp6(deepcopy(g2[ksaka]), laga)
                hmtx[kubaM2] = (0o0, 0o0)
                kal2Kuba.append(kubaM2)
    kal2 = kp6Ciru + kal2M2 + kal2Kuba
    laga.setGlyphOrder(kal2)
    g2.glyphOrder = kal2
    laga["maxp"].numGlyphs = len(kal2)
    return kal2M2, kal2Kuba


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
    fea += "@m2P2sa = [" + " ".join(m2Kp6Ksaka(ksaka) for ksaka in kp6Ca1ara) + "];\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kubaKsakaCa1ara = [kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
        fea += f"@kuba{kubaK2fe:o} = [" + " ".join(kubaKsakaCa1ara) + "];\n"
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            kubaM2KsakaCa1ara = [kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
            fea += f"@kuba{kubaK2fe:o}m2 = [" + " ".join(kubaM2KsakaCa1ara) + "];\n"
            kubaKsakaCa1ara += kubaM2KsakaCa1ara
        fea += f"@kuba{kubaK2fe:o}Sefini = [" + " ".join(kubaKsakaCa1ara) + "];\n"

    fea += "feature ccmp {\n  lookup kubaSaxe {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        han2kK2fe = kubaHan2kK2fe(kubaK2fe)
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            if han2kK2fe == 0o0:
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' @kubaP2sa @kubaP2sa by {kubaM2Kp6Ksaka(ksaka, kubaK2fe)};\n"
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' by {kuba};\n"
            elif han2kK2fe == 0o1:
                if kubaK2fe == 0o1:
                    m2P2saKuba = "@m2P2sa"
                    p2saKuba = "@kubaP2sa"
                else:
                    m2P2saKuba = f"@kuba{kubaK2fe - 0o1:o}m2"
                    p2saKuba = f"@kuba{kubaK2fe - 0o1:o}"
                fea += f"    sub {m2P2saKuba} {ksaka}' @kubaP2sa by {kubaM2Kp6Ksaka(ksaka, kubaK2fe)};\n"
                fea += f"    sub {p2saKuba} {ksaka}' by {kuba};\n"
            elif han2kK2fe == 0o2:
                fea += f"    sub @kuba{kubaK2fe - 0o1:o}m2 {ksaka}' by {kuba};\n"
            else:
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' by {kuba};\n"
    for ksaka in kp6Ca1ara:
        fea += f"    sub {ksaka}' @kubaP2sa @kubaP2sa by {m2Kp6Ksaka(ksaka)};\n"
    fea += "  } kubaSaxe;\n} ccmp;\n"

    l6daCa1ara = l6daKp6(laga, kp6Ca1ara)
    for l6da in sorted(set(l6daCa1ara.values())):
        kp6Csara = [ksaka for ksaka in kp6Ca1ara if l6daCa1ara[ksaka] == l6da]
        fea += f"@kubaP2saL{l6da:o} = [" + " ".join(kp6Csara) + "];\n"
        fea += f"@m2P2saL{l6da:o} = [" + " ".join(m2Kp6Ksaka(ksaka) for ksaka in kp6Csara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaL6daCa1ara = [kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Csara]
            fea += f"@kuba{kubaK2fe:o}L{l6da:o} = [" + " ".join(kubaL6daCa1ara) + "];\n"
            if kubaHan2kK2fe(kubaK2fe) < 0o2:
                kubaM2L6daCa1ara = [kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Csara]
                fea += f"@kuba{kubaK2fe:o}m2L{l6da:o} = [" + " ".join(kubaM2L6daCa1ara) + "];\n"

    araqCa1ara = sorted({laga["hmtx"][ksaka][0o0] for ksaka in kp6Ca1ara})
    for araq in araqCa1ara:
        kp6SefiniCa1ara = [ksaka for ksaka in kp6Ca1ara if laga["hmtx"][ksaka][0o0] == araq]
        kp6SefiniCa1ara += [m2Kp6Ksaka(ksaka) for ksaka in kp6SefiniCa1ara]
        fea += f"@kubaP2saS{araq:o} = [" + " ".join(kp6SefiniCa1ara) + "];\n"

    stackableKsakaCa1ara = set(kp6Ca1ara)
    stackableKsakaCa1ara.update(m2Kp6Ksaka(ksaka) for ksaka in kp6Ca1ara)
    for kubaK2fe in range(0o1, kemafiKuba):
        stackableKsakaCa1ara.update(kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara)
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            stackableKsakaCa1ara.update(kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara)
    nonStackCa1ara = [ksaka for ksaka in laga.getGlyphOrder() if ksaka not in stackableKsakaCa1ara]
    fea += "@nonStack = [" + " ".join(nonStackCa1ara) + "];\n"
    kubaAraqL6da = lagaP2saL6da // 0o10

    fea += "feature kern {\n  lookup kubaN2k {\n"
    for l6da in sorted(set(l6daCa1ara.values())):
        kubaM2Lift = round((kp6SaxeL6da + l6da) / 0o2)
        fea += f"    pos @kubaP2saL{l6da:o} <0 {l6da} 0 0>;\n"
        fea += f"    pos @m2P2saL{l6da:o} <0 {kubaM2Lift} 0 0>;\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            han2kK2fe = kubaHan2kK2fe(kubaK2fe)
            if han2kK2fe < 0o2:
                kubaL6da = l6da + kubaHan2kL6da(kubaK2fe)
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o} <0 {kubaL6da} 0 0>;\n"
                kubaM2L6da = kubaM2Lift - (han2kK2fe * kubaM2Lift) // 0o3
                fea += f"    pos @kuba{kubaK2fe:o}m2L{l6da:o} <0 {kubaM2L6da} 0 0>;\n"
            else:
                kubaL6da = kubaM2Lift - (han2kK2fe * kubaM2Lift) // 0o3
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o} <0 {kubaL6da} 0 0>;\n"
    fea += "  } kubaN2k;\n  lookup kubaSefini {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kp6Kefa = " ".join(f"@kuba{k:o}Sefini" for k in range(0o1, kubaK2fe))
        for araq in araqCa1ara:
            kubaSefini = f"@kubaP2saS{araq:o}" + (" " + kp6Kefa if kp6Kefa else "")
            if kubaAraqK2fe(kubaK2fe) >= 0o1 and kubaHan2kK2fe(kubaK2fe) == 0o0:
                araqSefini = kubaAraqL6da
                kubaP2saSefini = araq + kubaAraqL6da
                kubaN2kSefini = araq + 0o2 * kubaAraqL6da
            else:
                araqSefini = -araq
                kubaP2saSefini = 0o0
                kubaN2kSefini = kubaAraqL6da
            fea += f"    pos {kubaSefini} @kuba{kubaK2fe:o}Sefini' @nonStack <{araqSefini} 0 {kubaN2kSefini} 0>;\n"
            fea += f"    pos {kubaSefini} @kuba{kubaK2fe:o}Sefini' <{araqSefini} 0 {kubaP2saSefini} 0>;\n"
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
    kal2M2, kal2Kuba = kubaKp6(p2sa, kp6Ca1ara, kp6Ciru)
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
    assert kp6Laga["maxp"].numGlyphs == len(kp6Ciru) + len(kal2M2) + len(kal2Kuba)
    assert kp6Laga.getGlyphOrder()[:len(kp6Ciru)] == kp6Ciru
    assert kp6Laga.getBestCmap() == k6h6P2saLocal.getBestCmap()
    for ksaka in kp6Ciru:
        assert kp6Laga["hmtx"][ksaka] == k6h6P2saLocal["hmtx"][ksaka], ksaka
    for kuba in kal2Kuba:
        assert kp6Laga["hmtx"][kuba] == (0o0, 0o0), kuba
    for m2Ksaka in kal2M2:
        assert kp6Laga["hmtx"][m2Ksaka] == kp6Laga["hmtx"][m2Ksaka[0o3:]], m2Ksaka
    for ksaka in kp6Ca1ara:
        m2Ksaka = m2Kp6Ksaka(ksaka)
        kefP2sa = g2P2sa[ksaka]
        kefM2 = g2Laga[m2Ksaka]
        kefP2sa.recalcBounds(g2P2sa)
        kefM2.recalcBounds(g2Laga)
        kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(g2P2sa)
        kefM2YMax = max(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
        kefM2YMin = min(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
        assert kefM2.xMin == kefP2sa.xMin and kefM2.xMax == kefP2sa.xMax, m2Ksaka
        assert abs(kefM2.yMax - kefM2YMax) <= 0o1, m2Ksaka
        assert abs(kefM2.yMin - kefM2YMin) <= 0o1, m2Ksaka
    for kubaK2fe in range(0o1, kemafiKuba):
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            kefP2sa = g2P2sa[ksaka]
            kefKuba = g2Laga[kuba]
            kefP2sa.recalcBounds(g2P2sa)
            kefKuba.recalcBounds(g2Laga)
            if kubaHan2kK2fe(kubaK2fe) >= 0o2:
                kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(g2P2sa)
                kefM2YMax = max(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                kefM2YMin = min(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                assert kefKuba.xMin == kefP2sa.xMin and kefKuba.xMax == kefP2sa.xMax, kuba
                assert abs(kefKuba.yMax - kefM2YMax) <= 0o1, kuba
                assert abs(kefKuba.yMin - kefM2YMin) <= 0o1, kuba
            else:
                assert (kefKuba.yMin, kefKuba.yMax, kefKuba.xMin, kefKuba.xMax) == (kefP2sa.yMin, kefP2sa.yMax, kefP2sa.xMin, kefP2sa.xMax), kuba
                kubaM2 = kubaM2Kp6Ksaka(ksaka, kubaK2fe)
                kefKubaM2 = g2Laga[kubaM2]
                kefKubaM2.recalcBounds(g2Laga)
                kefPointCa1ara, kefEndCa1ara, kefFlagCa1ara = kefP2sa.getCoordinates(g2P2sa)
                kefM2YMax = max(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                kefM2YMin = min(round(kefPointL6da / 0o2) for (kefPointSefini, kefPointL6da) in kefPointCa1ara)
                assert kefKubaM2.xMin == kefP2sa.xMin and kefKubaM2.xMax == kefP2sa.xMax, kubaM2
                assert abs(kefKubaM2.yMax - kefM2YMax) <= 0o1, kubaM2
                assert abs(kefKubaM2.yMin - kefM2YMin) <= 0o1, kubaM2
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
