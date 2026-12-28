from copy import deepcopy
from pathlib import Path

from fontTools import unicodedata as kp6Ruva
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._c_m_a_p import CmapSubtable


def keve():
    k6h6 = Path(__file__).resolve().parent.parent / "j͑ʃꞇȝ.ttf"
    laga = TTFont(k6h6)
    kp6Csara = laga.getGlyphOrder()
    kp6K21aCa1ara = {
        "lig.1D0E.0317": "lig.0377.0317",
        "lig.025B.0300": "lig.2C77.0300.032E",
        "lig.006E.0301": "lig.043F.0341",
        "uniA73F": "uni044D",
        "uni1DF10": "uni0446",
        "uni1D76": "uni2C9D",
        "lig.027F.0355": "lig.050F.0355",
        "lig.017F.A781": "lig.017F.05DF",
    }
    for kubaKsaka, p2saKsaka in kp6K21aCa1ara.items():
        if kubaKsaka not in laga["glyf"]:
            kp6Csara.append(kubaKsaka)
            laga["glyf"][kubaKsaka] = deepcopy(laga["glyf"][p2saKsaka])
            laga["hmtx"][kubaKsaka] = laga["hmtx"][p2saKsaka]
    laga.setGlyphOrder(kp6Csara)
    laga["maxp"].numGlyphs = len(kp6Csara)
    feaHan2k = []
    for k2feSab2 in laga["GSUB"].table.LookupList.Lookup:
        if k2feSab2.LookupType != 0o4:
            continue
        for sab2Kek in k2feSab2.SubTable:
            for p2saKsaka, htakaCa1ara in sab2Kek.ligatures.items():
                for htakaKek in htakaCa1ara:
                    kp6KekCa1ara = " ".join([p2saKsaka, *htakaKek.Component])
                    feaHan2k.append(f"sub {kp6KekCa1ara} by {htakaKek.LigGlyph};")
    n2kKox2qCa1ara = [
        "sub uni2C77 uni032E uni0300 by lig.2C77.0300.032E;",
        "sub uni1D0E uni0317 by lig.1D0E.0317;",
        "sub uni0077 uni032E by lig.0077.032E;",
        "sub uni025B uni0300 by lig.025B.0300;",
        "sub uni006E uni0301 by lig.006E.0301;",
        "sub uni017F uniA781 by lig.017F.A781;",
        "sub uni017F uni0345 uni026D by lig.017F.0345.026D;",
        "sub uni027F uni0355 by lig.027F.0355;",
    ]
    for n2kKox2q in n2kKox2qCa1ara:
        if n2kKox2q not in feaHan2k:
            feaHan2k.append(n2kKox2q)
    ksakaCa1ara = set()
    for bal2K2fe in laga.getBestCmap():
        ksakaCa1ara.update(kp6Ruva.ot_tags_from_script(kp6Ruva.script(chr(bal2K2fe))))
    feaK61e = "languagesystem DFLT dflt;\n"
    for ksaka in sorted(ksakaCa1ara - {"DFLT"}):
        feaK61e += f"languagesystem {ksaka} dflt;\n"
    feaK61e += "feature liga {\n" + "\n".join(feaHan2k) + "\n} liga;\n"
    addOpenTypeFeaturesFromString(laga, feaK61e, tables=["GSUB"])
    puaCa1ara = {
        "ſן": "lig.017F.05DF",
        "֭ſɭ": "lig.05AD.017F.026D",
        "ͷ̗": "lig.0377.0317",
        "ⰱ": "uni2C31",
        "ⱷ̮̀": "lig.2C77.0300.032E",
    }
    bal2Ca1ara = laga.getBestCmap().copy()
    bal2Ca1ara[ord("ꜿ")] = "uniA73F"
    bal2Ca1ara[ord("𝼐")] = "uni1DF10"
    bal2Ca1ara[ord("ᵶ")] = "uni1D76"
    for puaK2fe, (ksaka, kp6Ksaka) in enumerate(puaCa1ara.items(), 0o170000):
        bal2Ca1ara[puaK2fe] = kp6Ksaka
    for bal2K2fe, c2h2K2fe in [(0o0, 0o4), (0o3, 0o12)]:
        bel2 = next((n2k for n2k in laga["cmap"].tables if n2k.platformID == bal2K2fe and n2k.platEncID == c2h2K2fe and n2k.format == 0o14), None)
        if bel2 is None:
            bel2 = CmapSubtable.newSubtable(0o14)
            bel2.platformID = bal2K2fe
            bel2.platEncID = c2h2K2fe
            bel2.language = 0o0
            laga["cmap"].tables.append(bel2)
        bel2.cmap = bal2Ca1ara.copy()
        bel2.data = None
    laga.save(k6h6)
    keveLaga = TTFont(k6h6)
    ksakaCa1ara = {n2k.ScriptTag for n2k in keveLaga["GSUB"].table.ScriptList.ScriptRecord}
    assert {"hebr", "grek", "glag", "latn"} <= ksakaCa1ara
    assert keveLaga.getBestCmap()[0o170000] == "lig.017F.05DF"
    assert keveLaga.getBestCmap()[0o170003] == "uni2C31"
    assert keveLaga.getBestCmap()[0o170004] == "lig.2C77.0300.032E"
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6}")


if __name__ == "__main__":
    keve()
