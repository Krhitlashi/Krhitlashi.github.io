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
    kefN2kCa1ara, kefTlakakCa1ara, kefS2tasCa1ara = kef.getCoordinates(laga["glyf"])
    kef.coordinates = GlyphCoordinates([(kefN2kSefini, round(kefN2kL6da / 0o2)) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara])
    return kef


def ca1aniKp6Ksaka(ksaka):
    return f"ca1ani_{ksaka}"


def kubaCa1aniKp6Ksaka(ksaka, kubaK2fe):
    return f"kuba{kubaK2fe:o}ca1ani_{ksaka}"


def ca1aniKp6(kef, laga):
    kefN2kCa1ara, kefTlakakCa1ara, kefS2tasCa1ara = kef.getCoordinates(laga["glyf"])
    kef.coordinates = GlyphCoordinates([(kefN2kSefini, round(kefN2kL6da * 0o11 / 0o16)) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara])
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
    kal2Ca1ani = []
    kal2Kuba = []
    for ksaka in kp6Ca1ara:
        m2Ksaka = m2Kp6Ksaka(ksaka)
        g2[m2Ksaka] = m2Kp6(deepcopy(g2[ksaka]), laga)
        hmtx[m2Ksaka] = hmtx[ksaka]
        kal2M2.append(m2Ksaka)
        ca1aniKsaka = ca1aniKp6Ksaka(ksaka)
        g2[ca1aniKsaka] = ca1aniKp6(deepcopy(g2[ksaka]), laga)
        hmtx[ca1aniKsaka] = hmtx[ksaka]
        kal2Ca1ani.append(ca1aniKsaka)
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
            if kubaHan2kK2fe(kubaK2fe) < 0o3:
                kubaCa1ani = kubaCa1aniKp6Ksaka(ksaka, kubaK2fe)
                g2[kubaCa1ani] = ca1aniKp6(deepcopy(g2[ksaka]), laga)
                hmtx[kubaCa1ani] = (0o0, 0o0)
                kal2Kuba.append(kubaCa1ani)
    kal2 = kp6Ciru + kal2M2 + kal2Ca1ani + kal2Kuba
    laga.setGlyphOrder(kal2)
    g2.glyphOrder = kal2
    laga["maxp"].numGlyphs = len(kal2)
    return kal2M2, kal2Ca1ani, kal2Kuba


def k2feK61e(laga):
    gsubVop2 = laga["GSUB"].table
    fea = "languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n"
    for feaKek in gsubVop2.FeatureList.FeatureRecord:
        k2feCa1ara = []
        for iibaN2k in feaKek.Feature.LookupListIndex:
            iibaKek = gsubVop2.LookupList.Lookup[iibaN2k]
            for iibaSost2 in iibaKek.SubTable:
                if iibaKek.LookupType == 0o1:
                    for ksaka in iibaSost2.mapping:
                        k2feCa1ara.append(f"  sub {ksaka} by {iibaSost2.mapping[ksaka]};")
                elif iibaKek.LookupType == 0o4:
                    for ksaka in iibaSost2.ligatures:
                        for kox2qKek in iibaSost2.ligatures[ksaka]:
                            k2feCa1ara.append("  sub " + " ".join([ksaka] + list(kox2qKek.Component)) + " by " + kox2qKek.LigGlyph + ";")
        fea += f"feature {feaKek.FeatureTag} {{\n" + "\n".join(k2feCa1ara) + f"\n}} {feaKek.FeatureTag};\n"
    return fea


def kubaK2feK61e(laga, kp6Ca1ara):
    fea = k2feK61e(laga)
    fea += "@kubaP2sa = [" + " ".join(kp6Ca1ara) + "];\n"
    fea += "@m2P2sa = [" + " ".join(m2Kp6Ksaka(ksaka) for ksaka in kp6Ca1ara) + "];\n"
    fea += "@ca1aniP2sa = [" + " ".join(ca1aniKp6Ksaka(ksaka) for ksaka in kp6Ca1ara) + "];\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kubaKsakaCa1ara = [kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
        fea += f"@kuba{kubaK2fe:o} = [" + " ".join(kubaKsakaCa1ara) + "];\n"
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            kubaM2KsakaCa1ara = [kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
            fea += f"@kuba{kubaK2fe:o}m2 = [" + " ".join(kubaM2KsakaCa1ara) + "];\n"
            kubaKsakaCa1ara += kubaM2KsakaCa1ara
        if kubaHan2kK2fe(kubaK2fe) < 0o3:
            kubaCa1aniKsakaCa1ara = [kubaCa1aniKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara]
            fea += f"@kuba{kubaK2fe:o}ca1ani = [" + " ".join(kubaCa1aniKsakaCa1ara) + "];\n"
            kubaKsakaCa1ara += kubaCa1aniKsakaCa1ara
        fea += f"@kuba{kubaK2fe:o}Sefini = [" + " ".join(kubaKsakaCa1ara) + "];\n"

    fea += "feature ccmp {\n  lookup kubaSaxe useExtension {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        han2kK2fe = kubaHan2kK2fe(kubaK2fe)
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            if han2kK2fe == 0o0:
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' @kubaP2sa @kubaP2sa @kubaP2sa by {kubaM2Kp6Ksaka(ksaka, kubaK2fe)};\n"
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' @kubaP2sa @kubaP2sa by {kubaCa1aniKp6Ksaka(ksaka, kubaK2fe)};\n"
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' by {kuba};\n"
            elif han2kK2fe == 0o1:
                if kubaK2fe == 0o1:
                    m2P2saKuba = "@m2P2sa"
                    ca1aniP2saKuba = "@ca1aniP2sa"
                    p2saKuba = "@kubaP2sa"
                else:
                    m2P2saKuba = f"@kuba{kubaK2fe - 0o1:o}m2"
                    ca1aniP2saKuba = f"@kuba{kubaK2fe - 0o1:o}ca1ani"
                    p2saKuba = f"@kuba{kubaK2fe - 0o1:o}"
                fea += f"    sub {m2P2saKuba} {ksaka}' @kubaP2sa @kubaP2sa by {kubaM2Kp6Ksaka(ksaka, kubaK2fe)};\n"
                fea += f"    sub {ca1aniP2saKuba} {ksaka}' @kubaP2sa by {kubaCa1aniKp6Ksaka(ksaka, kubaK2fe)};\n"
                fea += f"    sub {p2saKuba} {ksaka}' by {kuba};\n"
            elif han2kK2fe == 0o2:
                fea += f"    sub @kuba{kubaK2fe - 0o1:o}m2 {ksaka}' by {kuba};\n"
                fea += f"    sub @kuba{kubaK2fe - 0o1:o}ca1ani {ksaka}' by {kubaCa1aniKp6Ksaka(ksaka, kubaK2fe)};\n"
            else:
                fea += f"    sub @kuba{kubaK2fe - 0o1:o} {ksaka}' by {kuba};\n"
    for ksaka in kp6Ca1ara:
        fea += f"    sub {ksaka}' @kubaP2sa @kubaP2sa @kubaP2sa by {m2Kp6Ksaka(ksaka)};\n"
        fea += f"    sub {ksaka}' @kubaP2sa @kubaP2sa by {ca1aniKp6Ksaka(ksaka)};\n"
    fea += "  } kubaSaxe;\n} ccmp;\n"

    l6daCa1ara = l6daKp6(laga, kp6Ca1ara)
    for l6da in sorted(set(l6daCa1ara.values())):
        kp6Csara = [ksaka for ksaka in kp6Ca1ara if l6daCa1ara[ksaka] == l6da]
        fea += f"@kubaP2saL{l6da:o} = [" + " ".join(kp6Csara) + "];\n"
        fea += f"@m2P2saL{l6da:o} = [" + " ".join(m2Kp6Ksaka(ksaka) for ksaka in kp6Csara) + "];\n"
        fea += f"@ca1aniP2saL{l6da:o} = [" + " ".join(ca1aniKp6Ksaka(ksaka) for ksaka in kp6Csara) + "];\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            kubaL6daCa1ara = [kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Csara]
            fea += f"@kuba{kubaK2fe:o}L{l6da:o} = [" + " ".join(kubaL6daCa1ara) + "];\n"
            if kubaHan2kK2fe(kubaK2fe) < 0o2:
                kubaM2L6daCa1ara = [kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Csara]
                fea += f"@kuba{kubaK2fe:o}m2L{l6da:o} = [" + " ".join(kubaM2L6daCa1ara) + "];\n"
            if kubaHan2kK2fe(kubaK2fe) < 0o3:
                kubaCa1aniL6daCa1ara = [kubaCa1aniKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Csara]
                fea += f"@kuba{kubaK2fe:o}ca1aniL{l6da:o} = [" + " ".join(kubaCa1aniL6daCa1ara) + "];\n"

    araqCa1ara = sorted({laga["hmtx"][ksaka][0o0] for ksaka in kp6Ca1ara})
    for araq in araqCa1ara:
        kp6SefiniCa1ara = [ksaka for ksaka in kp6Ca1ara if laga["hmtx"][ksaka][0o0] == araq]
        kp6SefiniCa1ara += [m2Kp6Ksaka(ksaka) for ksaka in kp6SefiniCa1ara]
        kp6SefiniCa1ara += [ca1aniKp6Ksaka(ksaka) for ksaka in kp6Ca1ara if laga["hmtx"][ksaka][0o0] == araq]
        fea += f"@kubaP2saS{araq:o} = [" + " ".join(kp6SefiniCa1ara) + "];\n"

    tanekKsakaCa1ara = set(kp6Ca1ara)
    tanekKsakaCa1ara.update(m2Kp6Ksaka(ksaka) for ksaka in kp6Ca1ara)
    tanekKsakaCa1ara.update(ca1aniKp6Ksaka(ksaka) for ksaka in kp6Ca1ara)
    for kubaK2fe in range(0o1, kemafiKuba):
        tanekKsakaCa1ara.update(kubaKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara)
        if kubaHan2kK2fe(kubaK2fe) < 0o2:
            tanekKsakaCa1ara.update(kubaM2Kp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara)
        if kubaHan2kK2fe(kubaK2fe) < 0o3:
            tanekKsakaCa1ara.update(kubaCa1aniKp6Ksaka(ksaka, kubaK2fe) for ksaka in kp6Ca1ara)
    ne1aTanekCa1ara = [ksaka for ksaka in laga.getGlyphOrder() if ksaka not in tanekKsakaCa1ara]
    fea += "@nonStack = [" + " ".join(ne1aTanekCa1ara) + "];\n"
    kubaAraqL6da = lagaP2saL6da // 0o10

    fea += "feature kern {\n  lookup kubaN2k useExtension {\n"
    for l6da in sorted(set(l6daCa1ara.values())):
        kubaM2Teqani = round((kp6SaxeL6da + l6da) / 0o2)
        fea += f"    pos @kubaP2saL{l6da:o}' <0 {l6da} 0 0>;\n"
        fea += f"    pos @m2P2saL{l6da:o}' <0 {kubaM2Teqani} 0 0>;\n"
        ca1aniSoza = round((kp6SaxeL6da - l6da) * 0o11 / 0o16)
        ca1aniTeqani = kp6SaxeL6da - ca1aniSoza
        ca1aniN2kL6da = (ca1aniTeqani - lagaAraqL6da) // 0o2
        fea += f"    pos @ca1aniP2saL{l6da:o}' <0 {ca1aniTeqani} 0 0>;\n"
        for kubaK2fe in range(0o1, kemafiKuba):
            han2kK2fe = kubaHan2kK2fe(kubaK2fe)
            if han2kK2fe == 0o0:
                kubaL6da = l6da
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {kubaL6da} 0 0>;\n"
                fea += f"    pos @kuba{kubaK2fe:o}m2L{l6da:o}' <0 {kubaM2Teqani} 0 0>;\n"
                fea += f"    pos @kuba{kubaK2fe:o}ca1aniL{l6da:o}' <0 {ca1aniTeqani} 0 0>;\n"
            elif han2kK2fe == 0o1:
                kubaL6da = l6da - kp6AraqKubaL6da
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {kubaL6da} 0 0>;\n"
                kubaM2L6da = kubaM2Teqani - kubaM2Teqani // 0o3
                kubaM2Ca1aniL6da = kubaM2Teqani - kubaM2Teqani // 0o2
                fea += f"    pos @kuba{kubaK2fe:o}m2L{l6da:o}' @kuba{kubaK2fe + 0o1:o} @kuba{kubaK2fe + 0o2:o} <0 {kubaM2L6da} 0 0>;\n"
                fea += f"    pos @kuba{kubaK2fe:o}m2L{l6da:o}' <0 {kubaM2Ca1aniL6da} 0 0>;\n"
                fea += f"    pos @kuba{kubaK2fe:o}ca1aniL{l6da:o}' <0 {ca1aniTeqani - ca1aniN2kL6da} 0 0>;\n"
            elif han2kK2fe == 0o2:
                kubaL6da = kubaM2Teqani - 0o2 * kubaM2Teqani // 0o3
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o}' @kuba{kubaK2fe + 0o1:o} <0 {kubaL6da} 0 0>;\n"
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {lagaAraqL6da} 0 0>;\n"
                fea += f"    pos @kuba{kubaK2fe:o}ca1aniL{l6da:o}' <0 {lagaAraqL6da} 0 0>;\n"
            else:
                kubaL6da = 0o0
                fea += f"    pos @kuba{kubaK2fe:o}L{l6da:o}' <0 {kubaL6da} 0 0>;\n"
    fea += "  } kubaN2k;\n  lookup kubaSefini {\n"
    for kubaK2fe in range(0o1, kemafiKuba):
        kp6Kefa = " ".join(f"@kuba{kekK2fe:o}Sefini" for kekK2fe in range(0o1, kubaK2fe))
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
    kal2M2, kal2Ca1ani, kal2Kuba = kubaKp6(p2sa, kp6Ca1ara, kp6Ciru)
    kefFani = v3ak2Fani(p2sa, fani + kubaSasa)
    addOpenTypeFeaturesFromString(p2sa, kubaK2feK61e(p2sa, kp6Ca1ara))
    p2sa.recalcTimestamp = False
    p2sa.save(k6h6KubaTtf)

    kp6Laga = TTFont(k6h6KubaTtf)
    lagaP2sa = TTFont(k6h6P2sa)
    g2P2sa = lagaP2sa["glyf"]
    g2Laga = kp6Laga["glyf"]
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(kp6Ca1ara), len(kal2Kuba), len(kp6Laga.getGlyphOrder()))
    assert kp6Laga["head"].unitsPerEm == lagaP2saL6da
    assert kp6Laga["head"].fontRevision == 0o35
    assert kp6Laga["hhea"].ascent == lagaSaxeAraqL6da
    assert kp6Laga["hhea"].descent == lagaAraqL6da
    assert kp6Laga["maxp"].numGlyphs == len(kp6Laga.getGlyphOrder())
    assert kp6Laga["maxp"].numGlyphs == len(kp6Ciru) + len(kal2M2) + len(kal2Ca1ani) + len(kal2Kuba)
    assert kp6Laga.getGlyphOrder()[:len(kp6Ciru)] == kp6Ciru
    assert kp6Laga.getBestCmap() == lagaP2sa.getBestCmap()
    for ksaka in kp6Ciru:
        assert kp6Laga["hmtx"][ksaka] == lagaP2sa["hmtx"][ksaka], ksaka
    for kuba in kal2Kuba:
        assert kp6Laga["hmtx"][kuba] == (0o0, 0o0), kuba
    for m2Ksaka in kal2M2:
        assert kp6Laga["hmtx"][m2Ksaka] == kp6Laga["hmtx"][m2Ksaka[0o3:]], m2Ksaka
    for ca1aniKsaka in kal2Ca1ani:
        assert kp6Laga["hmtx"][ca1aniKsaka] == kp6Laga["hmtx"][ca1aniKsaka[0o7:]], ca1aniKsaka
    for ksaka in kp6Ca1ara:
        m2Ksaka = m2Kp6Ksaka(ksaka)
        kefP2sa = g2P2sa[ksaka]
        kefM2 = g2Laga[m2Ksaka]
        kefP2sa.recalcBounds(g2P2sa)
        kefM2.recalcBounds(g2Laga)
        kefN2kCa1ara, kefTlakakCa1ara, kefS2tasCa1ara = kefP2sa.getCoordinates(g2P2sa)
        kefM2Soza = max(round(kefN2kL6da / 0o2) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
        kefM2Psaz = min(round(kefN2kL6da / 0o2) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
        assert kefM2.xMin == kefP2sa.xMin and kefM2.xMax == kefP2sa.xMax, m2Ksaka
        assert abs(kefM2.yMax - kefM2Soza) <= 0o1, m2Ksaka
        assert abs(kefM2.yMin - kefM2Psaz) <= 0o1, m2Ksaka
        ca1aniKsaka = ca1aniKp6Ksaka(ksaka)
        kefCa1ani = g2Laga[ca1aniKsaka]
        kefCa1ani.recalcBounds(g2Laga)
        kefCa1aniSoza = max(round(kefN2kL6da * 0o11 / 0o16) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
        kefCa1aniPsaz = min(round(kefN2kL6da * 0o11 / 0o16) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
        assert kefCa1ani.xMin == kefP2sa.xMin and kefCa1ani.xMax == kefP2sa.xMax, ca1aniKsaka
        assert abs(kefCa1ani.yMax - kefCa1aniSoza) <= 0o1, ca1aniKsaka
        assert abs(kefCa1ani.yMin - kefCa1aniPsaz) <= 0o1, ca1aniKsaka
    for kubaK2fe in range(0o1, kemafiKuba):
        for ksaka in kp6Ca1ara:
            kuba = kubaKp6Ksaka(ksaka, kubaK2fe)
            kefP2sa = g2P2sa[ksaka]
            kefKuba = g2Laga[kuba]
            kefP2sa.recalcBounds(g2P2sa)
            kefKuba.recalcBounds(g2Laga)
            if kubaHan2kK2fe(kubaK2fe) >= 0o2:
                kefN2kCa1ara, kefTlakakCa1ara, kefS2tasCa1ara = kefP2sa.getCoordinates(g2P2sa)
                kefM2Soza = max(round(kefN2kL6da / 0o2) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
                kefM2Psaz = min(round(kefN2kL6da / 0o2) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
                assert kefKuba.xMin == kefP2sa.xMin and kefKuba.xMax == kefP2sa.xMax, kuba
                assert abs(kefKuba.yMax - kefM2Soza) <= 0o1, kuba
                assert abs(kefKuba.yMin - kefM2Psaz) <= 0o1, kuba
            else:
                assert (kefKuba.yMin, kefKuba.yMax, kefKuba.xMin, kefKuba.xMax) == (kefP2sa.yMin, kefP2sa.yMax, kefP2sa.xMin, kefP2sa.xMax), kuba
                kubaM2 = kubaM2Kp6Ksaka(ksaka, kubaK2fe)
                kefKubaM2 = g2Laga[kubaM2]
                kefKubaM2.recalcBounds(g2Laga)
                kefN2kCa1ara, kefTlakakCa1ara, kefS2tasCa1ara = kefP2sa.getCoordinates(g2P2sa)
                kefM2Soza = max(round(kefN2kL6da / 0o2) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
                kefM2Psaz = min(round(kefN2kL6da / 0o2) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
                assert kefKubaM2.xMin == kefP2sa.xMin and kefKubaM2.xMax == kefP2sa.xMax, kubaM2
                assert abs(kefKubaM2.yMax - kefM2Soza) <= 0o1, kubaM2
                assert abs(kefKubaM2.yMin - kefM2Psaz) <= 0o1, kubaM2
            if kubaHan2kK2fe(kubaK2fe) < 0o3:
                kubaCa1ani = kubaCa1aniKp6Ksaka(ksaka, kubaK2fe)
                kefKubaCa1ani = g2Laga[kubaCa1ani]
                kefKubaCa1ani.recalcBounds(g2Laga)
                kefN2kCa1ara, kefTlakakCa1ara, kefS2tasCa1ara = kefP2sa.getCoordinates(g2P2sa)
                kefCa1aniSoza = max(round(kefN2kL6da * 0o11 / 0o16) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
                kefCa1aniPsaz = min(round(kefN2kL6da * 0o11 / 0o16) for (kefN2kSefini, kefN2kL6da) in kefN2kCa1ara)
                assert kefKubaCa1ani.xMin == kefP2sa.xMin and kefKubaCa1ani.xMax == kefP2sa.xMax, kubaCa1ani
                assert abs(kefKubaCa1ani.yMax - kefCa1aniSoza) <= 0o1, kubaCa1ani
                assert abs(kefKubaCa1ani.yMin - kefCa1aniPsaz) <= 0o1, kubaCa1ani
    for k61e in (0o1, 0o3, 0o4, 0o6):
        for n2k in kp6Laga["name"].names:
            if n2k.nameID == k61e:
                assert n2k.toUnicode() == kefFani[k61e], (k61e, ascii(n2k.toUnicode()), ascii(kefFani[k61e]))
    for k61e in (0o1, 0o3, 0o4):
        kefP2sa = lagaP2sa["name"].getDebugName(k61e)
        assert kefFani[k61e] == kefP2sa[:len(fani)] + kubaSasa + kefP2sa[len(fani):], k61e
    assert kefFani[0o6] == lagaP2sa["name"].getDebugName(0o6) + "-Kuba"
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", ascii(kefFani[0o1]))
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", ascii(kefFani[0o3]), ascii(kefFani[0o6]))
    gsubVop2 = kp6Laga["GSUB"].table
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) GSUB", [(feaKek.FeatureTag, len(feaKek.Feature.LookupListIndex)) for feaKek in gsubVop2.FeatureList.FeatureRecord], "lookups", len(gsubVop2.LookupList.Lookup))
    gposVop2 = kp6Laga["GPOS"].table
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) GPOS", [(feaKek.FeatureTag, len(feaKek.Feature.LookupListIndex)) for feaKek in gposVop2.FeatureList.FeatureRecord], "lookups", len(gposVop2.LookupList.Lookup), "subs", [len(iibaKek.SubTable) for iibaKek in gposVop2.LookupList.Lookup])
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", kp6Laga["maxp"].numGlyphs, "glyphs", len(kp6Laga.getBestCmap()), "cmap", ascii(k6h6KubaTtf.name))


if __name__ == "__main__":
    keve()
