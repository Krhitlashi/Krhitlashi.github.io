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

lagaP2saL6da = 0o2000
lagaSaxeAraqL6da = 0o1700
lagaAraqL6da = 0o0
kp6SaxeL6da = 0o1700
kp6AraqSaxeL6da = 0o700
kp6AraqC2ta = 7.2
kp6AraqAraqL6da = 0o600
kp6Seb2Sefini = 0o70
kp6SefiniKefa = 0o120
kaguKsaka = "ɭʃᴜ ŋᷠᴜ ſɟᴜ ı],ɹͷ̗ ɭʃᴜ ֭ſɭᴜȝ.png"
kagu2Ksaka = "ɭʃᴜ ŋᷠᴜ j͑ʃɔ ſȷэⅎ ſɟᴜ ı],ɹͷ̗ ɭʃᴜ ֭ſɭᴜȝ.png"
ktsuLagaKsaka = "j͑ʃꞇȝ.ttf"
fani = "ɭʃᴜ ŋᷠᴜ"

haxaCa1ara = [
    ('C1_tall', 'tall', '\u014b\u1de0', (148, 431, 185, 558)),
    ('C1_tall', 'tall', '\u0283', (147, 580, 190, 709)),
    ('C1_tall', 'tall', '\u017f\u0237', (146, 726, 190, 857)),
    ('C1_tall', 'tall', '\u017f\u05df', (145, 873, 193, 1006)),
    ('C1_tall', 'tall', '\u1d85\u017f', (145, 1028, 190, 1158)),
    ('C1_short', 'short', 'c\u032d', (205, 504, 239, 557)),
    ('C1_short', 'short', '\u0240', (205, 664, 248, 711)),
    ('C1_short', 'short', '\u029e', (213, 810, 252, 858)),
    ('C1_short', 'short', '\u0258', (209, 954, 245, 1003)),
    ('C1_short', 'short', '\u043f\u0301', (207, 1106, 246, 1154)),
    ('C2_tall', 'tall', '}\u0283', (293, 137, 340, 266)),
    ('C2_tall', 'tall', 'j\u0351\u0283', (292, 293, 333, 419)),
    ('C2_tall', 'tall', '\u017f\u1d98', (293, 433, 334, 561)),
    ('C2_tall', 'tall', '\u026d\u0283', (289, 583, 333, 709)),
    ('C2_tall', 'tall', '\u026d(', (289, 725, 335, 860)),
    ('C2_tall', 'tall', 'j\u0351\u0283\u0027', (287, 876, 341, 1004)),
    ('C2_tall', 'tall', '\u027d\u0351\u0283\u0027', (290, 1031, 341, 1158)),
    ('C2_short', 'short', 'c\u0317', (355, 223, 386, 268)),
    ('C2_short', 'short', '\u0254\u02de', (351, 370, 397, 416)),
    ('C2_short', 'short', '\ua75b\u0317', (349, 510, 394, 559)),
    ('C2_short', 'short', '\u01a8', (349, 655, 386, 710)),
    ('C2_short', 'short', '\u050f\u0355', (349, 808, 391, 857)),
    ('C2_short', 'short', '\u2c31', (351, 957, 391, 1007)),
    ('C2_short', 'short', '\u01a3\u030b', (351, 1105, 389, 1157)),
    ('C3_tall', 'tall', '\u017f\u026d\u02ec', (423, 584, 473, 709)),
    ('C3_tall', 'tall', '\u017f\u026d,', (426, 722, 473, 858)),
    ('C3_tall', 'tall', '\u017f\u0300\u0237', (423, 877, 475, 1004)),
    ('C3_tall', 'tall', 'j\u0350\u0283', (428, 1026, 473, 1159)),
    ('C3_short', 'short', '\u026f', (487, 657, 529, 709)),
    ('C3_short', 'short', '\u01b4', (488, 809, 525, 862)),
    ('C3_short', 'short', '\u014b', (490, 956, 529, 1005)),
    ('C3_short', 'short', '\u0377\u0317', (482, 1108, 530, 1156)),
    ('C4_tall', 'tall', '\u017f\u0355\u0237', (582, 582, 625, 708)),
    ('C4_tall', 'tall', '\u0131],', (579, 722, 627, 867)),
    ('C4_tall', 'tall', '\u017f\u025f', (585, 876, 631, 1006)),
    ('C4_tall', 'tall', '\u026dl\u0300', (583, 1025, 627, 1159)),
    ('C4_short', 'short', '\u2c77\u032e\u0300', (640, 658, 684, 708)),
    ('C4_short', 'short', '\u1d97\u2039', (639, 811, 689, 865)),
    ('C4_short', 'short', '\u1d1c\u032d', (644, 955, 685, 1005)),
    ('C4_short', 'short', '\u1d0e', (639, 1105, 682, 1158)),
    ('C5_tall', 'tall', '\u017f\u0355\u026d', (737, 580, 779, 707)),
    ('C5_tall', 'tall', '\u05ad\u017f\u026d', (733, 720, 783, 861)),
    ('C5_tall', 'tall', '\u017f\u026d', (740, 875, 786, 1008)),
    ('C5_tall', 'tall', '\u017f\u0354\u026d', (738, 1024, 782, 1158)),
    ('C5_short', 'short', '\u021d', (798, 657, 837, 708)),
    ('C5_short', 'short', '\u1d1c\u0329', (800, 810, 839, 859)),
    ('C5_short', 'short', '\u01bd', (799, 955, 844, 1012)),
    ('C5_short', 'short', '\u0274', (793, 1103, 839, 1159)),
    ('C6_tall', 'tall', '\ua781\u0237\u0300', (949, 1022, 991, 1160)),
    ('C6_short', 'short', 'o', (949, 1053, 991, 1160)),
    ('C7_vowel', 'short', '\u044d', (1111, 210, 1153, 267)),
    ('C7_vowel', 'short', '\u025c', (1111, 358, 1154, 409)),
    ('C7_vowel', 'short', 'w', (1102, 507, 1153, 561)),
    ('C7_vowel', 'short', '\u1d1c', (1106, 654, 1148, 708)),
    ('C7_vowel', 'short', '\u0279', (1106, 803, 1154, 863)),
    ('C7_vowel', 'short', '\u0254', (1109, 955, 1153, 1012)),
    ('C7_vowel', 'short', '\ua787', (1104, 1100, 1148, 1157)),
    ('C8_diph', 'short', '\u214e_0', (1281, 1102, 1328, 1154)),
    ('C8_stack', 'stack', '\u044d\u214e', (1281, 733, 1330, 859)),
    ('C8_stack', 'stack', '\u025c\u214e', (1281, 881, 1331, 1001)),
    ('C8_stack', 'stack', '\u0254\u214e', (1281, 1030, 1328, 1154)),
    ('C9_tall', 'tall', 'o\u0311\u017f\u025f', (1455, 427, 1501, 557)),
    ('C9_tall', 'tall', 'o\u0311\u017f\u0300\u0237', (1446, 584, 1498, 711)),
    ('C9_tall', 'tall', 'o\u0311\u026d\u0283', (1451, 728, 1495, 854)),
    ('C9_tall', 'tall', 'o\u0311\u026d\u0283\u0027', (1447, 872, 1503, 999)),
    ('C9_tall', 'tall', 'o\u0311\u017f\u05df', (1455, 1021, 1502, 1152)),
    ('C9_short', 'short', '\u1d1c\u032do\u0311', (1514, 506, 1582, 556)),
    ('C9_short', 'short', '\u014bo\u0311', (1513, 663, 1577, 712)),
    ('C9_short', 'short', '\u01a8o\u0311', (1511, 800, 1574, 855)),
    ('C9_short', 'short', '\u2c77\u1dd0o\u0311', (1518, 949, 1578, 995)),
    ('C9_short', 'short', '\u0258o\u0311', (1519, 1100, 1582, 1149)),
    ('C10_tall', 'tall', 'o\u0311\u017f\u0355\u0237', (1635, 432, 1678, 558)),
    ('C10_tall', 'tall', 'o\u0311o\u0369\u017f\u0300\u0237', (1630, 580, 1682, 707)),
    ('C10_tall', 'tall', 'o\u0311}\u0283', (1637, 723, 1684, 852)),
    ('C10_tall', 'tall', 'o\u0311}\u0283\u0027', (1633, 876, 1682, 998)),
    ('C10_tall', 'tall', 'o\u0311\u014b\u1de0', (1637, 1024, 1677, 1152)),
    ('C10_short', 'short', '\u2c77\u032e\u0300o\u0311', (1690, 508, 1759, 559)),
    ('C10_short', 'short', '\u014bo\u0369o\u0311', (1695, 582, 1761, 685)),
    ('C10_short', 'short', 'c\u0317o\u0311', (1699, 809, 1760, 854)),
    ('C10_short', 'short', 'c\u030fo\u0311', (1694, 949, 1757, 998)),
    ('C10_short', 'short', 'c\u032do\u0311', (1694, 1097, 1759, 1150)),
]

tboCa1ara = {
    "\u017f\u05df": "\u017f\ua781",
    "\u05ad\u017f\u026d": "\u017f\u0345\u026d",
    "\u0377\u0317": "\u1d0e\u0317",
    "\u2c31": "w\u032e",
    "\u2c77\u032e\u0300": "\u025b\u0300",
    "\u043f\u0301": "n\u0301",
    "\u044d": "\ua73f",
    "\u0446": "\U0001df10",
    "\u050f\u0355": "\u027f\u0355",
    "\u2c9d": "\u1d76",
}

p2saCa1ara = {
    "\ua73f": "\u044d",
    "\U0001df10": "\u0446",
    "\u1d76": "\u2c9d",
}


def k2feK2fe(k61e):
    return unicodedata.normalize("NFD", k61e)


tboCa1ara = {k2feK2fe(ksaka): k2feK2fe(kef) for ksaka, kef in tboCa1ara.items()}
p2saCa1ara = {k2feK2fe(ksaka): k2feK2fe(kef) for ksaka, kef in p2saCa1ara.items()}
haxaCa1ara = [(saxe, k2fe, k2feK2fe(ksaka), tahaqKanto) for saxe, k2fe, ksaka, tahaqKanto in haxaCa1ara]


def b6tem2Kp6():
    k2feCa1ara = {}
    for saxe, k2fe, ksaka, tahaqKanto in haxaCa1ara:
        k2feCa1ara.setdefault(saxe, []).append((ksaka, k2fe, tahaqKanto))
    for saxe in k2feCa1ara:
        k2feCa1ara[saxe].sort(key=lambda ksak: -ksak[0o2][0o3])
    return k2feCa1ara


def p2saKp6(k2feCa1ara):
    kp6Ca1ara = []
    for saxe in ["C1", "C2", "C3", "C4", "C5", "C6"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_tall"]:
            kp6Ca1ara.append((ksaka, "tall", [tahaqKanto], False, 0o1))
    for saxe in ["C1", "C2", "C3", "C4", "C5", "C6"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_short"]:
            if ksaka == "o":
                kp6Ca1ara.append((ksaka, "short", [(38, 1317, 111, 1401)], False, 0o2))
            else:
                kp6Ca1ara.append((ksaka, "short", [tahaqKanto], False, 0o1))
    for saxe in ["C9", "C10"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_tall"]:
            kp6Ca1ara.append((ksaka, "tall", [tahaqKanto], False, 0o1))
    for saxe in ["C9", "C10"]:
        for ksaka, k2fe, tahaqKanto in k2feCa1ara[saxe + "_short"]:
            kp6Ca1ara.append((ksaka, "short", [tahaqKanto], False, 0o1))
    for ksaka, k2fe, tahaqKanto in k2feCa1ara["C7_vowel"]:
        kp6Ca1ara.append((ksaka, "short", [tahaqKanto], False, 0o1))
    kp6Ca1ara.append(("\u214e", "short", [k2feCa1ara["C8_diph"][0o0][0o2]], False, 0o1))
    for ksaka, k2fe, tahaqKanto in k2feCa1ara["C8_stack"]:
        kp6Ca1ara.append((ksaka, "stack", [tahaqKanto], False, 0o1))
    kp6Ca1ara.append(("\uff61", "short", [(53, 1900, 102, 1953)], False, 0o2))
    kp6Ca1ara.append(("\u27c5", "tall", [(43, 1491, 101, 1733)], False, 0o2))
    kp6Ca1ara.append(("\u2e93", "tall", [(40, 813, 201, 1108)], False, 0o2))
    kp6Ca1ara.append(("\u028c", "short", [(42, 660, 121, 739)], False, 0o2))
    kp6Ca1ara.append(("v", "short", [(35, 315, 115, 389)], False, 0o2))
    kp6Ca1ara.append(("1", "tall", [(513, 1715, 581, 1949)], False, 0o2))
    kp6Ca1ara.append(("\u0131", "short", [(606, 1886, 654, 1943)], False, 0o2))
    kp6Ca1ara.append(("2", "tall", [(516, 1464, 569, 1691)], False, 0o2))
    kp6Ca1ara.append(("\u027f", "short", [(616, 1617, 664, 1688)], False, 0o2))
    kp6Ca1ara.append(("3", "tall", [(503, 1127, 582, 1403)], False, 0o2))
    kp6Ca1ara.append(("\u0446", "short", [(618, 1301, 681, 1402)], False, 0o2))
    kp6Ca1ara.append(("4", "tall", [(517, 806, 584, 1088)], False, 0o2))
    kp6Ca1ara.append(("5", "tall", [(497, 450, 590, 757)], False, 0o2))
    kp6Ca1ara.append(("\ua79f", "short", [(628, 663, 705, 754)], False, 0o2))
    kp6Ca1ara.append(("6", "tall", [(483, 54, 588, 381)], False, 0o2))
    kp6Ca1ara.append(("\u0269", "short", [(641, 316, 697, 378)], False, 0o2))
    kp6Ca1ara.append(("7", "tall", [(712, 1706, 773, 1959)], False, 0o2))
    kp6Ca1ara.append(("8", "tall", [(707, 1421, 775, 1671)], False, 0o2))
    kp6Ca1ara.append(("\u01a8\u0335", "short", [(802, 1604, 855, 1680)], False, 0o2))
    kp6Ca1ara.append(("9", "tall", [(703, 1116, 779, 1391)], False, 0o2))
    kp6Ca1ara.append(("\u2c7b", "short", [(812, 1299, 863, 1392)], False, 0o2))
    kp6Ca1ara.append(("0", "tall", [(709, 803, 782, 1085)], False, 0o2))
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


def tbo(k61e):
    sunta = ""
    ruva = 0o0
    htakaKsaka = sorted(tboCa1ara, key=len, reverse=True)
    while ruva < len(k61e):
        xekox2q = False
        for ksaka in htakaKsaka:
            if k61e.startswith(ksaka, ruva):
                sunta += tboCa1ara[ksaka]
                ruva += len(ksaka)
                xekox2q = True
                break
        if not xekox2q:
            sunta += k61e[ruva]
            ruva += 0o1
    return sunta


def k2regawe(k61e):
    for ksaka, kef in p2saCa1ara.items():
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


def tboKp6(kp6Ca1ara, araqSaxeL6da):
    ksaka = [kef for han2k in kp6Ca1ara for kef in k2feKsaka(han2k)]
    ctamaN2k = min(kef[0o0] for kef in ksaka)
    ptamaN2k = max(kef[0o0] for kef in ksaka)
    sozaN2k = min(kef[0o1] for kef in ksaka)
    psazN2k = max(kef[0o1] for kef in ksaka)
    k2ta = araqSaxeL6da / (psazN2k - sozaN2k)
    sefini = round((ptamaN2k - ctamaN2k) * k2ta)
    kp6Sefini = sefini + kp6SefiniKefa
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
        k2ta = kp6SaxeL6da / (kef.yMax - kef.yMin)
        sefini = round((kef.xMax - kef.xMin) * k2ta)
        kp6Sefini = sefini + kp6SefiniKefa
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
    kagu = np.asarray(Image.open(k6h6Kuba / kaguKsaka).convert("RGB")).astype(int)
    kaguSeb2 = kagu.max(axis=0o2) < 0o156
    kaguSab2, kaguK2feK2fe = ndimage.label(kaguSeb2)
    kaguSab2Ca1ara = ndimage.find_objects(kaguSab2)
    kaguKekCa1ara = []
    for sab2K2fe, sab2 in enumerate(kaguSab2Ca1ara, start=0o1):
        l6daSwaraq, sefiniSwaraq = sab2
        if int((kaguSab2[l6daSwaraq, sefiniSwaraq] == sab2K2fe).sum()) < 0o17:
            continue
        kaguKekCa1ara.append((sab2K2fe, ((sefiniSwaraq.start + sefiniSwaraq.stop) / 0o2, (l6daSwaraq.start + l6daSwaraq.stop) / 0o2)))
    assert len(kaguKekCa1ara) == 0o231

    kagu2 = np.asarray(Image.open(k6h6Kuba / kagu2Ksaka).convert("RGB")).astype(int)
    kagu2Seb2 = kagu2.max(axis=0o2) < 0o200
    kagu2Sab2, kagu2K2feK2fe = ndimage.label(kagu2Seb2)
    kagu2Sab2Ca1ara = ndimage.find_objects(kagu2Sab2)
    kagu2KekCa1ara = []
    for sab2K2fe, sab2 in enumerate(kagu2Sab2Ca1ara, start=0o1):
        l6daSwaraq, sefiniSwaraq = sab2
        if int((kagu2Sab2[l6daSwaraq, sefiniSwaraq] == sab2K2fe).sum()) < 0o24:
            continue
        kagu2KekCa1ara.append((sab2K2fe, ((sefiniSwaraq.start + sefiniSwaraq.stop) / 0o2, (l6daSwaraq.start + l6daSwaraq.stop) / 0o2)))

    def kp6K6liq(tahaqKantoCa1ara, cuta, sab2Tsiq):
        ctamaN2k = min(tahaqKanto[0o0] for tahaqKanto in tahaqKantoCa1ara)
        sozaN2k = min(tahaqKanto[0o1] for tahaqKanto in tahaqKantoCa1ara)
        ptamaN2k = max(tahaqKanto[0o2] for tahaqKanto in tahaqKantoCa1ara)
        psazN2k = max(tahaqKanto[0o3] for tahaqKanto in tahaqKantoCa1ara)
        if cuta:
            return kaguSeb2[sozaN2k:psazN2k, ctamaN2k:ptamaN2k], []
        if sab2Tsiq == 0o2:
            sukf2qCa1ara = []
            for sab2K2fe, (kekSefini, kekL6da) in kagu2KekCa1ara:
                if ctamaN2k <= kekSefini <= ptamaN2k and sozaN2k <= kekL6da <= psazN2k:
                    sukf2qCa1ara.append(sab2K2fe)
            return np.isin(kagu2Sab2[sozaN2k:psazN2k, ctamaN2k:ptamaN2k], sukf2qCa1ara), sukf2qCa1ara
        sukf2qCa1ara = []
        for sab2K2fe, (kekSefini, kekL6da) in kaguKekCa1ara:
            if ctamaN2k <= kekSefini <= ptamaN2k and sozaN2k <= kekL6da <= psazN2k:
                sukf2qCa1ara.append(sab2K2fe)
        return np.isin(kaguSab2[sozaN2k:psazN2k, ctamaN2k:ptamaN2k], sukf2qCa1ara), sukf2qCa1ara

    glyfCa1ara = {}
    hmtxCa1ara = {}
    bal2Ca1ara = {}
    ktsuCa1ara = ktsuKp6(k6h6Ktsu, "0123456789")
    k2taCa1ara = set()
    kaksa3a = []
    kaguTboCa1ara = {}
    kagu2TboCa1ara = {}

    for ksaka, k2fe, tahaqKantoCa1ara, cuta, sab2Tsiq in kp6Ca1ara:
        kp6Ksaka = tboKp6Ksaka(ksaka)
        if k2fe == "ktsu":
            kp6Kek, kp6Sefini = ktsuCa1ara[ord(ksaka)]
            kp6Kek, kp6Sefini = bovaKp6(kp6Kek, kp6Sefini, kp6SaxeL6da, 0o600)
        else:
            han2kKp6, sukf2qCa1ara = kp6K6liq(tahaqKantoCa1ara, cuta, sab2Tsiq)
            assert han2kKp6.any(), ksaka
            for sab2K2fe in sukf2qCa1ara:
                if sab2Tsiq == 0o2:
                    kagu2TboCa1ara.setdefault(sab2K2fe, []).append(ksaka)
                else:
                    kaguTboCa1ara.setdefault(sab2K2fe, []).append(ksaka)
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
            if ksaka != "\uff61":
                seb2L6daC2ta = bovaSaxeL6da / (psazN2k - sozaN2k)
                seb2SefiniC2ta = bovaSefiniL6da / (ptamaN2k - ctamaN2k)
                seb2C2ta = float(np.sqrt(seb2L6daC2ta * seb2SefiniC2ta))
                seb2Vam2m2 = ndimage.binary_erosion(han2kKp6)
                seb2S2cax2l = 0o2 * float(han2kKp6.sum()) / max(0o1, float((han2kKp6 & ~seb2Vam2m2).sum()))
                seb2Neoo3ani = (kp6Seb2Sefini / seb2C2ta - seb2S2cax2l) / 0o2
                seb2Neoo3ani = max(min(seb2Neoo3ani, 0o10), max(-0o6, -seb2S2cax2l / 0o4))
                han2kSeb2 = np.repeat(np.repeat(np.pad(han2kKp6, 0o12), 0o2, axis=0o0), 0o2, axis=0o1)
                han2kKp6 = seb2Tbo(han2kSeb2, seb2Neoo3ani * 0o2)
            if k2fe == "short":
                araqSaxeL6da = min(round(kp6AraqC2ta * (psazN2k - sozaN2k)), kp6AraqSaxeL6da)
                araqSaxeL6da = max(araqSaxeL6da, kp6AraqAraqL6da)
            else:
                araqSaxeL6da = kp6SaxeL6da
            kp6Kek, kp6Sefini = tboKp6(kaguKp6(han2kKp6), araqSaxeL6da)
            kp6Kek, kp6Sefini = bovaKp6(kp6Kek, kp6Sefini, bovaSaxeL6da, bovaSefiniL6da)
        glyfCa1ara[kp6Ksaka] = kp6Kek
        hmtxCa1ara[kp6Ksaka] = (kp6Sefini, 0o0)
        if len(ksaka) == 0o1:
            bal2Ca1ara[ord(ksaka)] = kp6Ksaka
            k2taCa1ara.add(ksaka)
        else:
            kaksa3a.append(ksaka)

    assert len(kaguTboCa1ara) == 0o231
    for sab2K2fe, ksakaCa1ara in kaguTboCa1ara.items():
        assert len(ksakaCa1ara) <= 0o2, (sab2K2fe, ksakaCa1ara)
        if len(ksakaCa1ara) == 0o2:
            assert set(ksakaCa1ara) == {"\u214e", "\u0254\u214e"}
    assert len(kagu2TboCa1ara) == 0o44
    for sab2K2fe, ksakaCa1ara in kagu2TboCa1ara.items():
        assert len(ksakaCa1ara) == 0o1, (sab2K2fe, ksakaCa1ara)

    kaksa3a.sort(key=lambda k61e: tuple(ord(kek) for kek in k61e))
    for n2k, ksaka in enumerate(kaksa3a):
        bal2Ca1ara[0xF000 + n2k] = tboKp6Ksaka(ksaka)

    kefCa1ara = {kek for ksaka, k2fe, tahaqKanto, cuta, sab2Tsiq in kp6Ca1ara for kek in ksaka}
    kefCa1ara |= set("".join(tboCa1ara)) | set("".join(tboCa1ara.values()))
    kefCa1ara |= set("".join(p2saCa1ara)) | set("".join(p2saCa1ara.values()))
    kefCa1ara -= k2taCa1ara | set("0123456789")
    c2h2Ca1ara = sorted(kefCa1ara, key=ord)

    for kek in c2h2Ca1ara:
        kp6Ksaka = c2h2Ksaka(kek)
        glyfCa1ara[kp6Ksaka] = TTGlyphPen(None).glyph()
        hmtxCa1ara[kp6Ksaka] = (0o0, 0o0)
        bal2Ca1ara[ord(kek)] = kp6Ksaka

    notdefK21a = TTGlyphPen(None)
    notdefK21a.moveTo((0o0, 0o0))
    for kef in [(0o0, kp6SaxeL6da), (0o600, kp6SaxeL6da), (0o600, 0o0)]:
        notdefK21a.lineTo(kef)
    notdefK21a.closePath()
    glyfCa1ara[".notdef"] = notdefK21a.glyph()
    hmtxCa1ara[".notdef"] = (0o1400, 0o0)
    glyfCa1ara["space"] = TTGlyphPen(None).glyph()
    hmtxCa1ara["space"] = (0o700, 0o0)
    bal2Ca1ara[0o40] = "space"
    bal2Ca1ara[0o240] = "space"

    kp6Csara = [".notdef", "space"] + [tboKp6Ksaka(ksaka) for ksaka, k2fe, tahaqKanto, cuta, sab2Tsiq in kp6Ca1ara]
    kp6Csara += [c2h2Ksaka(kek) for kek in c2h2Ca1ara]

    kp6Laga = FontBuilder(lagaP2saL6da, isTTF=True)
    kp6Laga.font["head"].fontRevision = 0o35
    kp6Laga.font["head"].flags = 0o1
    kp6Laga.setupGlyphOrder(kp6Csara)
    kp6Laga.setupCharacterMap(bal2Ca1ara)
    kp6Laga.setupGlyf(glyfCa1ara)
    kp6Laga.setupHorizontalMetrics(hmtxCa1ara)
    kp6Laga.setupHorizontalHeader(ascent=lagaSaxeAraqL6da, descent=lagaAraqL6da, lineGap=0o0)
    kp6Laga.setupNameTable({
        "familyName": fani,
        "styleName": "Regular",
        "uniqueFontIdentifier": fani + " Regular 0o35",
        "fullName": fani + " Regular",
        "psName": "LshuNgu-Regular-29",
        "version": "Version 0o35",
        "manufacturer": "Krhitlashi",
        "designer": "Krhitlashi",
        "description": "Iikrhia printed glyphs traced from the green chart, with tall and short drawn forms, stacked diphthongs, click lattices, and large numerals.",
        "licenseDescription": "ISC",
    })
    kp6Laga.setupOS2(
        sTypoAscender=lagaSaxeAraqL6da, sTypoDescender=lagaAraqL6da, sTypoLineGap=0o0,
        usWinAscent=lagaSaxeAraqL6da, usWinDescent=-lagaAraqL6da,
        sxHeight=kp6AraqSaxeL6da, sCapHeight=kp6SaxeL6da,
        achVendID="KRIH",
    )
    kp6Laga.setupPost()
    kp6Laga.setupMaxp()

    feaK61e = "languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n"
    feaK61e += "feature ccmp {\n"
    for ksaka, kef in p2saCa1ara.items():
        feaK61e += "  sub " + bal2Ca1ara[ord(ksaka)] + " by " + bal2Ca1ara[ord(kef)] + ";\n"
    feaK61e += "} ccmp;\n"

    kaksa3aCa1ara = {}
    for ksaka, k2fe, tahaqKanto, cuta, sab2Tsiq in kp6Ca1ara:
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
    k6h6Ttf = k6h6Kuba.parent / (fani + ".ttf")
    k6h6Ktsu = k6h6Kuba.parent / ktsuLagaKsaka
    kp6Ca1ara, bal2Ca1ara = kf2Laga(k6h6Ttf, k6h6Ktsu)
    kp6Laga = TTFont(k6h6Ttf)
    kaksa3a = [ksaka for ksaka, k2fe, tahaqKanto, cuta, sab2Tsiq in kp6Ca1ara if len(ksaka) > 0o1]
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(kp6Ca1ara), len(kaksa3a), len(bal2Ca1ara))
    assert len(bal2Ca1ara) == len(set(bal2Ca1ara))
    assert kp6Laga["head"].unitsPerEm == lagaP2saL6da
    assert kp6Laga["head"].fontRevision == 0o35
    assert kp6Laga["hhea"].ascent == lagaSaxeAraqL6da
    assert kp6Laga["hhea"].descent == lagaAraqL6da
    assert kp6Laga["maxp"].numGlyphs == len(kp6Laga.getGlyphOrder())
    assert kp6Laga["name"].getDebugName(0o1) == fani
    assert kp6Laga["name"].getDebugName(0o6) == "LshuNgu-Regular-18"
    p2saLaga = TTFont(k6h6Kuba.parent / "ſ̀ȷᴜ ſɭɔƽ.ttf")
    kp6Bal2 = dict(kp6Laga.getBestCmap())
    p2saBal2 = dict(p2saLaga.getBestCmap())
    kp6Bal2.pop(0o2106, None)
    p2saBal2.pop(0o2106, None)
    assert kp6Bal2 == p2saBal2
    assert set(kp6Laga.getGlyphOrder()) ^ set(p2saLaga.getGlyphOrder()) == {"c2h2_0446", "u0446"}
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {k6h6Ttf}")
    print(f"( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ ) {kp6Laga['maxp'].numGlyphs} glyphs, {len(bal2Ca1ara)} cmap")


if __name__ == "__main__":
    keve()
