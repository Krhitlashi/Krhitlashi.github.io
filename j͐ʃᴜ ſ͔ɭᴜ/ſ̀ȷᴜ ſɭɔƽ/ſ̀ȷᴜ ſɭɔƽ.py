# -*- coding: utf-8 -*-

import unicodedata
from pathlib import Path

import numpy as np
import potrace
from scipy import ndimage
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from PIL import Image

UPEM = 0o2000
SAXE = 0o1700
ARAQ = 0o0
SEL6DA = 0o1700
ARARAQ = 0o700
SEB2SEFINI = 0o100
K2TA = 7.2
P2fo = 0o120
QAQUN2 = 0o700
KAGU = "ſ̀ȷᴜ ſɭɔƽ ſɭw ʃᴜ ſɟᴜ ı],ɹͷ̗ ɭʃᴜ ֭ſɭᴜȝ.png"
KAGU2 = "ſ̀ȷᴜ ſɭɔƽ j͑ʃɔ ſȷэⅎ ſɟᴜ ı],ɹͷ̗ ɭʃᴜ ֭ſɭᴜȝ.png"
KAGU_KP6 = "j͑ʃꞇȝ.ttf"
HAXA = [
    ('C10_short', 'short', 'c̭ȏ', (1331, 1139, 1396, 1189)),
    ('C10_short', 'short', 'c̏ȏ', (1328, 964, 1400, 1023)),
    ('C10_short', 'short', 'c̗ȏ', (1342, 811, 1416, 857)),
    ('C10_short', 'short', 'ŋoͩȏ', (1346, 595, 1429, 683)),
    ('C10_short', 'short', 'ⱷ̮̀ȏ', (1348, 422, 1428, 474)),
    ('C10_tall', 'tall', 'ȏŋᷠ', (1274, 1033, 1317, 1193)),
    ('C10_tall', 'tall', "ȏ}ʃ'", (1265, 879, 1313, 1018)),
    ('C10_tall', 'tall', 'ȏ}ʃ', (1262, 689, 1324, 861)),
    ('C10_tall', 'tall', 'ȏoͩſ̀ȷ', (1262, 494, 1324, 680)),
    ('C10_tall', 'tall', 'ȏſ͕ȷ', (1264, 320, 1326, 487)),
    ('C1_short', 'short', 'п́', (85, 1161, 128, 1208)),
    ('C1_short', 'short', 'ɘ', (96, 1010, 135, 1059)),
    ('C1_short', 'short', 'ʞ', (99, 861, 147, 899)),
    ('C1_short', 'short', 'ɀ', (92, 678, 138, 731)),
    ('C1_short', 'short', 'c̭', (79, 486, 122, 551)),
    ('C1_tall', 'tall', 'ᶅſ', (9, 1064, 65, 1215)),
    ('C1_tall', 'tall', 'ſן', (7, 918, 63, 1061)),
    ('C1_tall', 'tall', 'ſȷ', (6, 747, 64, 896)),
    ('C1_tall', 'tall', 'ʃ', (0, 566, 63, 734)),
    ('C1_tall', 'tall', 'ŋᷠ', (5, 380, 50, 550)),
    ('C2_short', 'short', 'ƣ̋', (246, 1145, 289, 1202)),
    ('C2_short', 'short', 'ⰱ', (245, 1017, 297, 1061)),
    ('C2_short', 'short', 'ԏ͕', (238, 851, 292, 894)),
    ('C2_short', 'short', 'ƨ', (246, 677, 285, 725)),
    ('C2_short', 'short', 'ꝛ̗', (248, 483, 299, 533)),
    ('C2_short', 'short', 'ɔ˞', (247, 315, 302, 370)),
    ('C2_short', 'short', 'c̗', (252, 141, 293, 195)),
    ('C2_tall', 'tall', "ɽ͑ʃ'", (161, 1071, 219, 1213)),
    ('C2_tall', 'tall', "j͑ʃ'", (163, 908, 220, 1058)),
    ('C2_tall', 'tall', 'ɭ(', (166, 729, 222, 892)),
    ('C2_tall', 'tall', 'ɭʃ', (162, 549, 224, 730)),
    ('C2_tall', 'tall', 'ſᶘ', (168, 385, 223, 537)),
    ('C2_tall', 'tall', 'j͑ʃ', (166, 202, 223, 367)),
    ('C2_tall', 'tall', '}ʃ', (163, 32, 222, 193)),
    ('C3_short', 'short', 'ͷ̗', (379, 1154, 438, 1204)),
    ('C3_short', 'short', 'ŋ', (392, 1014, 439, 1065)),
    ('C3_short', 'short', 'ƴ', (385, 841, 434, 890)),
    ('C3_short', 'short', 'ɯ', (378, 673, 436, 720)),
    ('C3_tall', 'tall', 'j͐ʃ', (316, 1070, 371, 1210)),
    ('C3_tall', 'tall', 'ſ̀ȷ', (313, 906, 371, 1064)),
    ('C3_tall', 'tall', 'ſɭ,', (310, 728, 363, 894)),
    ('C3_tall', 'tall', 'ſɭˬ', (309, 542, 369, 723)),
    ('C4_short', 'short', 'ᴎ', (519, 1152, 570, 1203)),
    ('C4_short', 'short', 'ᴜ̭', (530, 1000, 567, 1052)),
    ('C4_short', 'short', 'ᶗ‹', (527, 826, 583, 886)),
    ('C4_short', 'short', 'ⱷ̮̀', (515, 652, 575, 707)),
    ('C4_tall', 'tall', 'ɭl̀', (459, 1059, 506, 1209)),
    ('C4_tall', 'tall', 'ſɟ', (457, 898, 505, 1053)),
    ('C4_tall', 'tall', 'ı],', (450, 726, 505, 886)),
    ('C4_tall', 'tall', 'ſ͕ȷ', (449, 533, 503, 710)),
    ('C5_short', 'short', 'ɴ', (656, 1159, 709, 1199)),
    ('C5_short', 'short', 'ƽ', (660, 991, 709, 1045)),
    ('C5_short', 'short', 'ᴜ̩', (669, 821, 714, 876)),
    ('C5_short', 'short', 'ȝ', (676, 632, 729, 694)),
    ('C5_tall', 'tall', 'ſ͔ɭ', (595, 1053, 648, 1202)),
    ('C5_tall', 'tall', 'ſɭ', (593, 894, 648, 1048)),
    ('C5_tall', 'tall', '֭ſɭ', (592, 716, 645, 875)),
    ('C5_tall', 'tall', 'ſ͕ɭ', (591, 526, 648, 705)),
    ('C6_short', 'short', 'o', (802, 1155, 849, 1196)),
    ('C6_tall', 'tall', 'ꞁȷ̀', (735, 1043, 789, 1196)),
    ('C7_vowel', 'short', 'ꞇ', (892, 1139, 944, 1195)),
    ('C7_vowel', 'short', 'ɔ', (897, 989, 943, 1035)),
    ('C7_vowel', 'short', 'ɹ', (890, 827, 948, 876)),
    ('C7_vowel', 'short', 'w', (888, 639, 945, 680)),
    ('C7_vowel', 'short', 'ᴜ', (893, 454, 946, 512)),
    ('C7_vowel', 'short', 'ɜ', (889, 273, 937, 317)),
    ('C7_vowel', 'short', 'э', (892, 120, 932, 175)),
    ('C8_diph', 'short', 'ⅎ_0', (993, 1115, 1040, 1196)),
    ('C8_diph', 'short', 'ɔ_d', (988, 1072, 1038, 1123)),
    ('C8_diph', 'short', 'ⅎ_1', (995, 961, 1045, 1038)),
    ('C8_diph', 'short', 'ɜ_d', (993, 897, 1040, 951)),
    ('C8_diph', 'short', 'ⅎ_2', (994, 783, 1043, 864)),
    ('C8_diph', 'short', 'э_d', (999, 709, 1046, 774)),
    ('C9_short', 'short', 'ɘȏ', (1151, 1145, 1211, 1194)),
    ('C9_short', 'short', 'ⱷ᷐ȏ', (1147, 971, 1218, 1018)),
    ('C9_short', 'short', 'ƨȏ', (1155, 818, 1225, 859)),
    ('C9_short', 'short', 'ŋȏ', (1159, 622, 1236, 680)),
    ('C9_short', 'short', 'ᴜ̭ȏ', (1164, 425, 1235, 490)),
    ('C9_tall', 'tall', 'ȏſן', (1088, 1039, 1139, 1202)),
    ('C9_tall', 'tall', "ȏɭʃ'", (1087, 884, 1143, 1027)),
    ('C9_tall', 'tall', 'ȏɭʃ', (1086, 696, 1148, 873)),
    ('C9_tall', 'tall', 'ȏſ̀ȷ', (1078, 503, 1139, 677)),
    ('C9_tall', 'tall', 'ȏſɟ', (1080, 323, 1142, 496)),
]

TBO = {
    "ſן": "ſꞁ",
    "֭ſɭ": "ſͅɭ",
    "ͷ̗": "ᴎ̗",
    "ⰱ": "w̮",
    "ⱷ̮̀": "ɛ̀",
    "п́": "ń",
    "э": "ꜿ",
    "ц": "𝼐",
    "ԏ͕": "ɿ͕",
    "ⲝ": "ᵶ",
}

P2SA = {
    "ꜿ": "э",
    "𝼐": "ц",
    "ᵶ": "ⲝ",
}

def k2feK2fe(k61e):
    return unicodedata.normalize("NFD", k61e)


TBO = {k2feK2fe(ksaka): k2feK2fe(kef) for ksaka, kef in TBO.items()}
P2SA = {k2feK2fe(ksaka): k2feK2fe(kef) for ksaka, kef in P2SA.items()}
HAXA = [(saxe, k2fe, k2feK2fe(ksaka), tahaqKanto) for saxe, k2fe, ksaka, tahaqKanto in HAXA]

HAXA2 = [
    ('\uff61', 'short', (71, 1849, 138, 1923)),
    ('\u27c5', 'tall', (73, 1233, 143, 1590)),
    ('\u2e93', 'tall', (61, 854, 226, 1197)),
    ('\u028c', 'short', (79, 685, 160, 802)),
    ('v', 'short', (82, 376, 189, 473)),
    ('1', 'tall', (375, 1586, 460, 1919)),
    ('\u0131', 'short', (530, 1816, 596, 1916)),
    ('2', 'tall', (361, 1190, 460, 1533)),
    ('\u027f', 'short', (519, 1471, 597, 1590)),
    ('3', 'tall', (350, 829, 467, 1155)),
    ('4', 'tall', (355, 461, 466, 783)),
    ('5', 'tall', (341, 62, 472, 399)),
    ('\ua79f', 'short', (517, 297, 594, 405)),
    ('6', 'tall', (663, 1582, 770, 1930)),
    ('\u0269', 'short', (800, 1822, 880, 1934)),
    ('7', 'tall', (662, 1196, 763, 1560)),
    ('8', 'tall', (636, 826, 748, 1168)),
    ('\u01a8\u0335', 'short', (802, 1075, 880, 1168)),
    ('9', 'tall', (634, 450, 739, 783)),
    ('\u2c7b', 'short', (794, 696, 876, 794)),
    ('0', 'tall', (652, 58, 737, 401)),
]
HAXA2 = [(k2feK2fe(ksaka), k2fe, tahaqKanto) for ksaka, k2fe, tahaqKanto in HAXA2]


def b6tem2Kp6():
    k2feCa1ara = {}
    for saxe, k2fe, ksaka, tahaqKanto in HAXA:
        k2feCa1ara.setdefault(saxe, []).append((ksaka, k2fe, tahaqKanto))
    for saxe in k2feCa1ara:
        k2feCa1ara[saxe].sort(key=lambda ksak: -ksak[0o2][0o3])
    return k2feCa1ara


def p2saKp6(k2feCa1ara):
    kp6Ca1ara = []
    for saxe in ["C1", "C2", "C3", "C4", "C5", "C6"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_tall"]:
            kp6Ca1ara.append((ksaka, "tall", [tahaqKanto], 0o1))
    for saxe in ["C1", "C2", "C3", "C4", "C5", "C6"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_short"]:
            kp6Ca1ara.append((ksaka, "short", [tahaqKanto], 0o1))
    for saxe in ["C9", "C10"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_tall"]:
            kp6Ca1ara.append((ksaka, "tall", [tahaqKanto], 0o1))
    for saxe in ["C9", "C10"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_short"]:
            kp6Ca1ara.append((ksaka, "short", [tahaqKanto], 0o1))
    for ksaka, k2fe, tahaqKanto in k2feCa1ara["C7_vowel"]:
        kp6Ca1ara.append((ksaka, "short", [tahaqKanto], 0o1))
    kagu = k2feCa1ara["C8_diph"]
    kp6Ca1ara.append(("ⅎ", "short", [kagu[0o0][0o2]], 0o1))
    for n2k in range(0o1, 0o6, 0o2):
        kp6Ca1ara.append((kagu[n2k][0o0][:-0o2] + "ⅎ", "stack", [kagu[n2k - 0o1][0o2], kagu[n2k][0o2]], 0o1))
    for ksaka, k2fe, tahaqKanto in HAXA2:
        kp6Ca1ara.append((ksaka, k2fe, [tahaqKanto], 0o2))
    return kp6Ca1ara


def ss01Kp6Ca1ara(k2feCa1ara):
    ss01Ca1ara = []
    for saxe in ["C1", "C2", "C3", "C4", "C5", "C6", "C9", "C10"]:
        kula = k2feCa1ara[saxe + "_tall"]
        araq = k2feCa1ara[saxe + "_short"]
        assert len(kula) == len(araq)
        for kulaKek, araqKek in zip(kula, araq):
            ss01Ca1ara.append((kulaKek[0o0], araqKek[0o0]))
    return ss01Ca1ara


def tboKp6Ksaka(ksaka):
    saxe = "u" if len(ksaka) == 0o1 else "lig_"
    return saxe + "_".join(f"{ord(kek):04X}" for kek in ksaka)


def c2h2Ksaka(kek):
    return f"c2h2_{ord(kek):04X}"


def ss01Ksaka(kek):
    return f"ss01_{ord(kek):04X}"


def tbo(k61e):
    sunta = ""
    ruva = 0o0
    for ksaka in sorted(TBO, key=len, reverse=True):
        pass
    htakaKsaka = sorted(TBO, key=len, reverse=True)
    while ruva < len(k61e):
        xekox2q = False
        for ksaka in htakaKsaka:
            if k61e.startswith(ksaka, ruva):
                sunta += TBO[ksaka]
                ruva += len(ksaka)
                xekox2q = True
                break
        if not xekox2q:
            sunta += k61e[ruva]
            ruva += 0o1
    return sunta


def k2regawe(k61e):
    for ksaka, kef in P2SA.items():
        k61e = k61e.replace(ksaka, kef)
    return k61e


def kaguKp6(han2kKp6):
    k2feSab2 = potrace.Bitmap(np.where(han2kKp6, 0o0, 0o377).astype(np.uint8)).trace(
        turdsize=0o2, alphamax=1.0, opticurve=0o1, opttolerance=0.2)
    kp6Ca1ara = []
    for k2fe in k2feSab2:
        han2k = [("M", (k2fe.start_point.x, k2fe.start_point.y))]
        for s2k in k2fe.segments:
            if s2k.is_corner:
                han2k.append(("L", (s2k.c.x, s2k.c.y)))
                han2k.append(("L", (s2k.end_point.x, s2k.end_point.y)))
            else:
                han2k.append(("C", ((s2k.c1.x, s2k.c1.y), (s2k.c2.x, s2k.c2.y), (s2k.end_point.x, s2k.end_point.y))))
        kp6Ca1ara.append(han2k)
    return kp6Ca1ara


def k2feKsaka(han2k):
    ksaka = []
    for k2fe, kef in han2k:
        if k2fe == "C":
            ksaka.extend(kef)
        else:
            ksaka.append(kef)
    return ksaka


def tboKp6(kp6Ca1ara, saxeL6da):
    ksaka = [kef for han2k in kp6Ca1ara for kef in k2feKsaka(han2k)]
    ctamaN2k = min(kef[0o0] for kef in ksaka)
    ptamaN2k = max(kef[0o0] for kef in ksaka)
    sozaN2k = min(kef[0o1] for kef in ksaka)
    psazN2k = max(kef[0o1] for kef in ksaka)
    k2ta = saxeL6da / (psazN2k - sozaN2k)
    sefini = round((ptamaN2k - ctamaN2k) * k2ta)
    kp6Sefini = sefini + P2fo
    kp6Kefa = (kp6Sefini - sefini) // 0o2

    def kf2Kef(kef):
        return ((kef[0o0] - ctamaN2k) * k2ta + kp6Kefa, (psazN2k - kef[0o1]) * k2ta)

    kp6Ca1ara = [[(k2fe, tuple(kf2Kef(kek) for kek in kef) if k2fe == "C" else kf2Kef(kef)) for k2fe, kef in han2k] for han2k in kp6Ca1ara]
    sunta = 0o0
    for han2k in kp6Ca1ara:
        ksaka = k2feKsaka(han2k)
        for n2k in range(len(ksaka)):
            ksak = ksaka[n2k]
            ksakAraq = ksaka[(n2k + 0o1) % len(ksaka)]
            sunta += ksak[0o0] * ksakAraq[0o1] - ksakAraq[0o0] * ksak[0o1]

    kp6K21a = TTGlyphPen(None)
    cu2quK21a = Cu2QuPen(kp6K21a, 0.5, reverse_direction=sunta > 0o0)
    for han2k in kp6Ca1ara:
        k2fe, kef = han2k[0o0]
        cu2quK21a.moveTo(kef)
        for k2fe, kef in han2k[0o1:]:
            if k2fe == "L":
                cu2quK21a.lineTo(kef)
            else:
                cu2quK21a.curveTo(kef[0o0], kef[0o1], kef[0o2])
        cu2quK21a.closePath()
    return kp6K21a.glyph(), kp6Sefini


def ktsuKp6(k6h6Ktsu, kekCa1ara):
    ktsu = TTFont(k6h6Ktsu)
    bal2 = ktsu.getBestCmap()
    ktsuK21a = ktsu.getGlyphSet()
    ktsuKp6 = ktsu["glyf"]
    kp6Ca1ara = {}
    for kek in kekCa1ara:
        kp6Ksaka = bal2[ord(kek)]
        kef = ktsuKp6[kp6Ksaka]
        kef.recalcBounds(ktsuKp6)
        k2ta = SEL6DA / (kef.yMax - kef.yMin)
        sefini = round((kef.xMax - kef.xMin) * k2ta)
        kp6Sefini = sefini + P2fo
        kp6Kefa = (kp6Sefini - sefini) // 0o2
        kp6K21a = TTGlyphPen(None)
        ktsuK21a[kp6Ksaka].draw(TransformPen(Cu2QuPen(kp6K21a, 0.5), (k2ta, 0o0, 0o0, k2ta, kp6Kefa - kef.xMin * k2ta, -kef.yMin * k2ta)))
        kp6Ca1ara[ord(kek)] = (kp6K21a.glyph(), kp6Sefini)
    return kp6Ca1ara


def seb2Tbo(han2kKp6, seb2Neoo3ani):
    if seb2Neoo3ani > 0.75:
        return ndimage.distance_transform_edt(~han2kKp6) <= seb2Neoo3ani
    if seb2Neoo3ani < -0.75:
        return ndimage.distance_transform_edt(han2kKp6) > -seb2Neoo3ani
    return han2kKp6


def bovaKp6(kp6Kek, kp6Sefini, saxeL6da, sefiniL6da):
    kp6Kek.recalcBounds(None)
    kekL6da = kp6Kek.yMax - kp6Kek.yMin
    kekSefini = kp6Kek.xMax - kp6Kek.xMin
    if kekL6da <= 0o0 or kekSefini <= 0o0:
        return kp6Kek, kp6Sefini
    c2taL6da = saxeL6da / kekL6da
    c2taSefini = sefiniL6da / kekSefini
    sefiniKef = sefiniL6da + 0o100
    kp6Kefa = (sefiniKef - kekSefini * c2taSefini) / 0o2 - kp6Kek.xMin * c2taSefini
    l6daKefa = -kp6Kek.yMin * c2taL6da
    bovaK21a = TTGlyphPen(None)
    kp6Kek.draw(TransformPen(bovaK21a, (c2taSefini, 0o0, 0o0, c2taL6da, kp6Kefa, l6daKefa)), None)
    kef = bovaK21a.glyph()
    kef.recalcBounds(None)
    return kef, sefiniKef


def kf2Laga(k6h6Ttf, k6h6Ktsu):
    k6h6Kuba = Path(__file__).resolve().parent
    k2feCa1ara = b6tem2Kp6()
    kp6Ca1ara = p2saKp6(k2feCa1ara)
    ss01Ca1ara = ss01Kp6Ca1ara(k2feCa1ara)
    kagu = np.asarray(Image.open(k6h6Kuba / KAGU).convert("RGB"))
    kaguKp6Kuba = (kagu > 0o310).all(axis=2)
    kagu2 = np.asarray(Image.open(k6h6Kuba / KAGU2).convert("RGB"))
    kagu2Kp6Kuba = (kagu2 > 0o310).all(axis=2)

    glyfCa1ara = {}
    hmtxCa1ara = {}
    bal2Ca1ara = {}
    ktsuCa1ara = ktsuKp6(k6h6Ktsu, "0123456789")
    k2taCa1ara = set()
    kaksa3a = []

    for ksaka, k2fe, tahaqKantoCa1ara, tsiqN2k in kp6Ca1ara:
        kp6Ksaka = tboKp6Ksaka(ksaka)
        if k2fe == "ktsu":
            kp6Kek, kp6Sefini = ktsuCa1ara[ord(ksaka)]
            kp6Kek, kp6Sefini = bovaKp6(kp6Kek, kp6Sefini, SEL6DA, 0o600)
        else:
            ctamaN2k = min(tahaqKanto[0o0] for tahaqKanto in tahaqKantoCa1ara)
            sozaN2k = min(tahaqKanto[0o1] for tahaqKanto in tahaqKantoCa1ara)
            ptamaN2k = max(tahaqKanto[0o2] for tahaqKanto in tahaqKantoCa1ara)
            psazN2k = max(tahaqKanto[0o3] for tahaqKanto in tahaqKantoCa1ara)
            if ksaka == "\uff61":
                bovaSaxeL6da = 0o200
                bovaSefiniL6da = 0o200
            elif ksaka == "\u2e93":
                bovaSaxeL6da = 0o1700
                bovaSefiniL6da = 0o1500
            elif k2fe == "short":
                bovaSaxeL6da = 0o700
                bovaSefiniL6da = 0o600
            else:
                bovaSaxeL6da = 0o1700
                bovaSefiniL6da = 0o600
            han2kKp6 = (kaguKp6Kuba if tsiqN2k == 0o1 else kagu2Kp6Kuba)[sozaN2k:psazN2k, ctamaN2k:ptamaN2k]
            if ksaka != "\uff61":
                seb2L6daC2ta = bovaSaxeL6da / (psazN2k - sozaN2k)
                seb2SefiniC2ta = bovaSefiniL6da / (ptamaN2k - ctamaN2k)
                seb2C2ta = float(np.sqrt(seb2L6daC2ta * seb2SefiniC2ta))
                seb2Vam2m2 = ndimage.binary_erosion(han2kKp6)
                seb2S2cax2l = 0o2 * float(han2kKp6.sum()) / max(0o1, float((han2kKp6 & ~seb2Vam2m2).sum()))
                seb2Neoo3ani = (SEB2SEFINI / seb2C2ta - seb2S2cax2l) / 0o2
                seb2Neoo3ani = max(min(seb2Neoo3ani, 0o10), max(-0o6, -seb2S2cax2l / 0o4))
                han2kSeb2 = np.repeat(np.repeat(np.pad(han2kKp6, 0o12), 0o4, axis=0o0), 0o4, axis=0o1)
                han2kKp6 = seb2Tbo(han2kSeb2, seb2Neoo3ani * 0o4)
            if k2fe == "short":
                saxeL6da = min(round(K2TA * (psazN2k - sozaN2k)), ARARAQ)
            else:
                saxeL6da = SEL6DA
            kp6Kek, kp6Sefini = tboKp6(kaguKp6(han2kKp6), saxeL6da)
            kp6Kek, kp6Sefini = bovaKp6(kp6Kek, kp6Sefini, bovaSaxeL6da, bovaSefiniL6da)
        glyfCa1ara[kp6Ksaka] = kp6Kek
        hmtxCa1ara[kp6Ksaka] = (kp6Sefini, 0o0)
        if len(ksaka) == 0o1:
            bal2Ca1ara[ord(ksaka)] = kp6Ksaka
            k2taCa1ara.add(ksaka)
        else:
            kaksa3a.append(ksaka)

    kaksa3a.sort(key=lambda k61e: tuple(ord(kek) for kek in k61e))
    for n2k, ksaka in enumerate(kaksa3a):
        bal2Ca1ara[0xF000 + n2k] = tboKp6Ksaka(ksaka)

    kefCa1ara = {kek for ksaka, k2fe, tahaqKanto, tsiqN2k in kp6Ca1ara for kek in ksaka}
    kefCa1ara |= set("".join(TBO)) | set("".join(TBO.values()))
    kefCa1ara |= set("".join(P2SA)) | set("".join(P2SA.values()))
    kefCa1ara -= k2taCa1ara | set("0123456789")
    c2h2Ca1ara = sorted(kefCa1ara, key=ord)

    for kek in c2h2Ca1ara:
        kp6Ksaka = c2h2Ksaka(kek)
        glyfCa1ara[kp6Ksaka] = TTGlyphPen(None).glyph()
        hmtxCa1ara[kp6Ksaka] = (0o0, 0o0)
        bal2Ca1ara[ord(kek)] = kp6Ksaka

    notdefK21a = TTGlyphPen(None)
    notdefK21a.moveTo((0o0, 0o0))
    for kef in [(0o0, SEL6DA), (0o600, SEL6DA), (0o600, 0o0)]:
        notdefK21a.lineTo(kef)
    notdefK21a.closePath()
    glyfCa1ara[".notdef"] = notdefK21a.glyph()
    hmtxCa1ara[".notdef"] = (0o1400, 0o0)
    glyfCa1ara["space"] = TTGlyphPen(None).glyph()
    hmtxCa1ara["space"] = (QAQUN2, 0o0)
    bal2Ca1ara[0o40] = "space"
    bal2Ca1ara[0o240] = "space"

    kp6Csara = [".notdef", "space"] + [tboKp6Ksaka(ksaka) for ksaka, k2fe, tahaqKanto, tsiqN2k in kp6Ca1ara]
    kp6Csara += [c2h2Ksaka(kek) for kek in c2h2Ca1ara]

    kp6Laga = FontBuilder(UPEM, isTTF=True)
    kp6Laga.font["head"].fontRevision = 32.0
    kp6Laga.font["head"].flags = 0o1
    kp6Laga.setupGlyphOrder(kp6Csara)
    kp6Laga.setupCharacterMap(bal2Ca1ara)
    kp6Laga.setupGlyf(glyfCa1ara)
    kp6Laga.setupHorizontalMetrics(hmtxCa1ara)
    kp6Laga.setupHorizontalHeader(ascent=SAXE, descent=ARAQ, lineGap=0o0)
    kp6Laga.setupNameTable({
        "familyName": "ſ̀ȷᴜ ſɭɔƽ",
        "styleName": "Regular",
        "uniqueFontIdentifier": "ſ̀ȷᴜ ſɭɔƽ Regular 0o40",
        "fullName": "ſ̀ȷᴜ ſɭɔƽ Regular",
        "psName": "Ciita-Regular-32",
        "version": "Version 0o40",
        "manufacturer": "Krhitlashi",
        "designer": "Krhitlashi",
        "description": "Iikrhia calligraphic glyphs with tall and short drawn forms, stacked diphthongs, click lattices, and large numerals.",
        "licenseDescription": "ISC",
    })
    kp6Laga.setupOS2(
        sTypoAscender=SAXE, sTypoDescender=ARAQ, sTypoLineGap=0o0,
        usWinAscent=SAXE, usWinDescent=-ARAQ,
        sxHeight=ARARAQ, sCapHeight=SEL6DA,
        achVendID="KRIH",
    )
    kp6Laga.setupPost()
    kp6Laga.setupMaxp()

    feaK61e = "languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n"
    feaK61e += "feature ccmp {\n"

    for ksaka, kef in P2SA.items():
        feaK61e += "  sub " + bal2Ca1ara[ord(ksaka)] + " by " + bal2Ca1ara[ord(kef)] + ";\n"
    feaK61e += "} ccmp;\n"

    kaksa3aCa1ara = {}
    for ksaka, k2fe, tahaqKanto, tsiqN2k in kp6Ca1ara:
        if len(ksaka) == 0o1:
            continue
        for k61e in {k2regawe(ksaka), k2regawe(tbo(ksaka))}:
            kaksa3aCa1ara[k61e] = tboKp6Ksaka(ksaka)
    feaK61e += "feature liga {\n"
    for k61e in sorted(kaksa3aCa1ara, key=lambda kek: (-len(kek), kek)):
        feaK61e += "  sub " + " ".join(bal2Ca1ara[ord(kek)] for kek in k61e) + " by " + kaksa3aCa1ara[k61e] + ";\n"
    feaK61e += "} liga;\n"

    feaK61e += "feature ss01 {\n"
    for kula, araq in ss01Ca1ara:
        feaK61e += "  sub " + tboKp6Ksaka(kula) + " by " + tboKp6Ksaka(araq) + ";\n"
    feaK61e += "} ss01;\n"

    addOpenTypeFeaturesFromString(kp6Laga.font, feaK61e)
    kp6Laga.save(k6h6Ttf)
    return kp6Ca1ara, bal2Ca1ara


def keve():
    k6h6Kuba = Path(__file__).resolve().parent
    k6h6Ttf = k6h6Kuba.parent / "ſ̀ȷᴜ ſɭɔƽ.ttf"
    k6h6Ktsu = k6h6Kuba.parent / KAGU_KP6
    kp6Ca1ara, bal2Ca1ara = kf2Laga(k6h6Ttf, k6h6Ktsu)
    kp6Laga = TTFont(k6h6Ttf)
    kaksa3a = [ksaka for ksaka, k2fe, tahaqKanto, tsiqN2k in kp6Ca1ara if len(ksaka) > 0o1]
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(kp6Ca1ara), len(kaksa3a), len(bal2Ca1ara))
    assert len(bal2Ca1ara) == len(set(bal2Ca1ara))
    assert kp6Laga["head"].unitsPerEm == UPEM
    assert kp6Laga["head"].fontRevision == 32.0
    assert kp6Laga["hhea"].ascent == SAXE
    assert kp6Laga["hhea"].descent == ARAQ
    assert kp6Laga["maxp"].numGlyphs == len(kp6Laga.getGlyphOrder())
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Ttf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {kp6Laga['maxp'].numGlyphs} glyphs, {len(bal2Ca1ara)} cmap")


if __name__ == "__main__":
    keve()
