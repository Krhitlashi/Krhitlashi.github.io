# -*- coding: utf-8 -*-

import math
import unicodedata
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import potrace
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw
from scipy import ndimage
from shapely.affinity import translate
from shapely.geometry import LineString, Point, box
from shapely.ops import unary_union
from skimage.morphology import skeletonize

# ⟪ ſןᴜ j͐ʃэ 📏 ⟫

lagaP2saL6da = 0o2000
lagaSaxeAraqL6da = 0o1700
lagaAraqL6da = 0o0
kp6SaxeL6da = 0o1700
kp6AraqSaxeL6da = 0o700
kp6SefiniL6da = 0o600
kp6SefiniKefa = 0o100
kp6SaneSefini = kp6SefiniL6da + kp6SefiniKefa
sakSefini = 0o70
sakSefiniTete = 0o60
sakSefini1ata = 0o40
teteSefini = 0o400
teteK2feL6da = 0o360
teteP2sa = 0o10
teteAraqP2sa = 0o11
teteAraqL6da = 0o560
teteQab6tem2 = 0o30
ptamaTeteSefini = 0o500
nasceSefini = (kp6SaneSefini - kp6SefiniL6da + sakSefini) // 0o2
fani = "ʃɜ j͐ʃɔ"
faniLa3os = "Bole"
lagaHunaq = 0o1
k21aK2ta = 0.5
kp6teK2p2Saxe = 0xE000

# ⟪ ɭʃᴜ ֭ſɭᴜȝ 🖼️ ⟫

tahaqCa1ara = {
    "ketu": "ſɭɔ ɭʃw",
    "waja": "ᶅſᴜ ɭl̀ᴜ",
    "kp6tete": "ſɭɘэ ɭʃɔ ɭʃɔ",
    "k2fe": "ſɭɹ ſȷɔ",
    "kp6te": "ſɭɘэ ɭʃɔ",
}
tahaqKesai = " ɭʃᴜ ֭ſɭᴜȝ.png"
tahaqSaxeSefini = 0o310
tahaqT6f = 0o240
tahaqP6zuk = 0o4
xahaCa1ara = {
    "ketuSane": {"seb2": 0o4, "cata": 1.25, "sak": 0o6, "xaha": 0o14, "thaya": 0o44},
    "ketuAraq": {"seb2": 0o3, "cata": 0.875, "sak": 0o3, "xaha": 0o11, "thaya": 0o54},
    "waja": {"seb2": 0o5, "cata": 1.375, "sak": 0o11, "xaha": 0o20, "thaya": 0o70},
    "kp6tete": {"seb2": 0o3, "cata": 0.875, "sak": 0o4, "xaha": 0o5, "thaya": 0o24},
    "k2fe": {"seb2": 0o4, "cata": 1.25, "sak": 0o7, "xaha": 0o14, "thaya": 0o50},
    "kp6te": {"seb2": 0o4, "cata": 1.0, "sak": 0o7, "xaha": 0o10, "thaya": 0o50},
    "m2m2": {"seb2": 0o3, "cata": 1.125, "sak": 0o4, "xaha": 0o5, "thaya": 0o30},
}

# ⟪ ſɭɔ ɭʃw 🔠 ⟫

ketuL6daCsara = [0o3376, 0o3213, 0o3035, 0o2657, 0o2501, 0o2316, 0o2133, 0o1762, 0o1604, 0o1433, 0o1262, 0o1072, 0o707, 0o531, 0o346, 0o202]
ketuSaneCsara = [0o353, 0o515, 0o642, 0o1015, 0o1170, 0o1351, 0o1515, 0o1664, 0o2025, 0o2176]
ketuAraqCsara = [0o416, 0o557, 0o714, 0o1063, 0o1243, 0o1414, 0o1565, 0o1727, 0o2070, 0o2234]
ketuKp6Csara = [
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o5, 0o7, 0o10),
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o7, 0o11),
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o7),
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o5, 0o6, 0o7, 0o10, 0o11),
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o5, 0o6, 0o7, 0o10, 0o11),
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o5, 0o7, 0o10),
    (0o0, 0o1, 0o2, 0o3, 0o4, 0o5, 0o7),
    (0o0, 0o1, 0o2, 0o7, 0o10),
    (0o0, 0o1, 0o2, 0o4, 0o5),
    (0o1, 0o2),
    (0o2,),
    (0o0, 0o2),
    (0o2,),
    (0o2,),
    (0o2, 0o6, 0o10),
    (0o1,),
]

# ⟪ ᶅſᴜ ɭl̀ᴜ 🔡 ⟫

wajaSefiniCsara = [0o454, 0o764, 0o1301, 0o1604, 0o2121]
wajaL6daCsara = [0o3326, 0o3042, 0o2563, 0o2277, 0o2020, 0o1534, 0o1262, 0o776, 0o524, 0o245]
wajaKp6Csara = [
    (0o0, 0o1, 0o4, 0o5, 0o10, 0o11),
    (0o2, 0o3, 0o4, 0o5, 0o6, 0o7),
    (0o1, 0o2, 0o3, 0o4, 0o5, 0o7, 0o10, 0o11),
    (0o1, 0o2, 0o3, 0o4, 0o5, 0o7, 0o10),
    (0o1, 0o2, 0o3, 0o4, 0o5, 0o7, 0o10),
]

# ⟪ ſɭɘэ ɭʃɔ ɭʃɔ 〰️ ⟫

teteSaneCsara = [
    (0o345, 0o3240, 0o444, 0o3350, 0o3224, 0o3427),
    (0o345, 0o2744, 0o444, 0o3132, 0o2744, 0o3126),
    (0o345, 0o2552, 0o444, 0o2627, 0o2466, 0o2672),
    (0o336, 0o2237, 0o450, 0o2332, 0o2177, 0o2414),
    (0o336, 0o1741, 0o460, 0o2060, 0o1720, 0o2125),
    (0o336, 0o1447, 0o420, 0o1631, 0o1451, 0o1650),
    (0o336, 0o1206, 0o430, 0o1312, 0o1165, 0o1361),
    (0o336, 0o722, 0o430, 0o1043, 0o665, 0o1077),
    (0o336, 0o372, 0o430, 0o477, 0o404, 0o610),
    (0o336, 0o171, 0o442, 0o240, 0o155, 0o344),
    (0o665, 0o3260, 0o744, 0o3337, 0o3252, 0o3422),
    (0o665, 0o2733, 0o744, 0o3027, 0o2744, 0o3136),
    (0o665, 0o2542, 0o744, 0o2622, 0o2464, 0o2664),
    (0o665, 0o2171, 0o744, 0o2252, 0o2166, 0o2404),
    (0o665, 0o1705, 0o752, 0o1777, 0o1721, 0o2104),
    (0o665, 0o1421, 0o744, 0o1517, 0o1442, 0o1642),
    (0o665, 0o1147, 0o744, 0o1250, 0o1156, 0o1347),
    (0o665, 0o642, 0o744, 0o740, 0o652, 0o1105),
    (0o665, 0o364, 0o744, 0o450, 0o370, 0o576),
    (0o665, 0o142, 0o752, 0o254, 0o151, 0o330),
    (0o1212, 0o3224, 0o1300, 0o3322, 0o3233, 0o3442),
    (0o1212, 0o2726, 0o1300, 0o3017, 0o2740, 0o3143),
    (0o1212, 0o2424, 0o1300, 0o2540, 0o2451, 0o2664),
    (0o1212, 0o2160, 0o1300, 0o2240, 0o2154, 0o2403),
    (0o1200, 0o1660, 0o1300, 0o1757, 0o1671, 0o2102),
    (0o1200, 0o1426, 0o1300, 0o1534, 0o1431, 0o1626),
    (0o1166, 0o1144, 0o1300, 0o1252, 0o1152, 0o1352),
    (0o1156, 0o644, 0o1254, 0o722, 0o650, 0o1072),
    (0o1212, 0o372, 0o1300, 0o460, 0o372, 0o602),
    (0o1202, 0o146, 0o1260, 0o236, 0o152, 0o344),
]
teteAraqCsara = [
    (0o504, 0o3352, 0o552, 0o3426), (0o504, 0o3050, 0o552, 0o3140), (0o504, 0o2632, 0o552, 0o2704), (0o500, 0o2342, 0o552, 0o2412),
    (0o504, 0o2036, 0o560, 0o2116), (0o504, 0o1604, 0o560, 0o1662), (0o504, 0o1275, 0o564, 0o1367), (0o504, 0o1030, 0o560, 0o1112),
    (0o504, 0o536, 0o564, 0o621), (0o510, 0o306, 0o560, 0o362),
    (0o1016, 0o3352, 0o1070, 0o3426), (0o1024, 0o3052, 0o1076, 0o3154), (0o1032, 0o2622, 0o1076, 0o2700), (0o1032, 0o2326, 0o1104, 0o2416),
    (0o1026, 0o2034, 0o1072, 0o2120), (0o1024, 0o1573, 0o1070, 0o1656), (0o1030, 0o1277, 0o1072, 0o1362), (0o1026, 0o1042, 0o1100, 0o1112),
    (0o1022, 0o540, 0o1066, 0o612), (0o1016, 0o262, 0o1102, 0o336),
    (0o1346, 0o3376, 0o1412, 0o3444), (0o1344, 0o3074, 0o1414, 0o3154), (0o1336, 0o2600, 0o1420, 0o2700), (0o1344, 0o2324, 0o1412, 0o2406),
    (0o1344, 0o2024, 0o1416, 0o2110), (0o1346, 0o1552, 0o1420, 0o1634), (0o1344, 0o1304, 0o1412, 0o1370), (0o1344, 0o1030, 0o1424, 0o1110),
    (0o1362, 0o524, 0o1416, 0o574), (0o1344, 0o266, 0o1410, 0o350),
]
teteJ2waCsara = [
    (0o1600, 0o3200, 0o1642, 0o3262), (0o1570, 0o2720, 0o1650, 0o3004), (0o1564, 0o2434, 0o1650, 0o2472), (0o1560, 0o2150, 0o1652, 0o2214),
    (0o1550, 0o1654, 0o1642, 0o1730), (0o1562, 0o1416, 0o1656, 0o1504), (0o1552, 0o1140, 0o1644, 0o1234), (0o1560, 0o626, 0o1632, 0o704),
    (0o1570, 0o362, 0o1630, 0o436), (0o1564, 0o142, 0o1626, 0o222),
    (0o2100, 0o3170, 0o2154, 0o3264), (0o2076, 0o2716, 0o2160, 0o3020), (0o2112, 0o2430, 0o2142, 0o2540),
]

# ⟪ ſɭɹ ſȷɔ 🔢 ⟫

k2feSefiniCsara = [0o411, 0o613, 0o1003, 0o1205, 0o1402, 0o1604, 0o2001, 0o2171]
k2feL6daCsara = [0o3326, 0o3035, 0o2551, 0o2272, 0o2020, 0o1534, 0o1255, 0o776, 0o505, 0o245]
k2feXacaraN2kCsara = [
    (0o101, 0o2110, 0o1147, 0o2152, 0o1234),
    (0o102, 0o2202, 0o1147, 0o2253, 0o1224),
    (0o103, 0o2110, 0o1234, 0o2152, 0o1313),
    (0o104, 0o2206, 0o1246, 0o2246, 0o1313),
    (0o105, 0o2120, 0o1320, 0o2136, 0o1414),
    (0o106, 0o2162, 0o1320, 0o2176, 0o1415),
    (0o107, 0o2226, 0o1316, 0o2242, 0o1417),
    (0o160, 0o2130, 0o120, 0o2166, 0o214),
    (0o161, 0o2212, 0o120, 0o2256, 0o207),
    (0o162, 0o2121, 0o245, 0o2166, 0o324),
    (0o163, 0o2224, 0o233, 0o2250, 0o341),
]
k2feK6h6SefiniCsara = [(0o2102, 0o2135), (0o2135, 0o2166), (0o2166, 0o2223), (0o2223, 0o2270)]
k2feK6h6L6daCsara = [(0o656, 0o724), (0o724, 0o771), (0o771, 0o1051), (0o1051, 0o1123)]

# ⟪ ſɭɘэ ɭʃɔ 🔣 ⟫

kp6teKp6Csara = [
    (0x00, "kp6te", [(0o524, 0o3136, 0o632, 0o3422)]),
    (0x01, "kp6te", [(0o543, 0o2570, 0o632, 0o3061)]),
    (0x02, "nin2k", [(0o536, 0o2443, 0o620, 0o2537)]),
    (0x03, "kp6te", [(0o524, 0o1712, 0o613, 0o2215)]),
    (0x04, "kp6te", [(0o522, 0o1356, 0o610, 0o1652)]),
    (0x05, "kp6te", [(0o500, 0o1015, 0o632, 0o1310)]),
    (0x06, "soza", [(0o674, 0o442, 0o740, 0o556)]),
    (0x86, "psaz", [(0o402, 0o677, 0o444, 0o770)]),
    (0x07, "sost2", [(0o435, 0o336, 0o507, 0o414)]),
    (0x87, "sost2", [(0o610, 0o336, 0o664, 0o416)]),
    (0x10, "kp6te", [(0o1161, 0o3112, 0o1220, 0o3440)]),
    (0x90, "kp6te", [(0o1347, 0o3112, 0o1416, 0o3434)]),
    (0x11, "kp6te", [(0o1220, 0o2626, 0o1342, 0o3032)]),
    (0x12, "psaz", [(0o1222, 0o2410, 0o1304, 0o2530)]),
    (0x13, "psaz", [(0o1270, 0o2070, 0o1312, 0o2200)]),
    (0x14, "soza", [(0o1146, 0o1314, 0o1206, 0o1450)]),
    (0x94, "psaz", [(0o1400, 0o1560, 0o1442, 0o1703)]),
    (0x15, "soza", [(0o1205, 0o1010, 0o1402, 0o1101)]),
    (0x95, "psaz", [(0o1221, 0o1206, 0o1407, 0o1272)]),
    (0x16, "soza", [(0o1410, 0o442, 0o1450, 0o516)]),
    (0x96, "psaz", [(0o1173, 0o705, 0o1227, 0o752)]),
    (0x17, "soza", [(0o1234, 0o312, 0o1377, 0o377)]),
    (0x20, "soza", [(0o1671, 0o3134, 0o1753, 0o3254)]),
    (0xA0, "psaz", [(0o1671, 0o3303, 0o1760, 0o3431)]),
    (0x28, "soza", [(0o1766, 0o3140, 0o2034, 0o3235)]),
    (0xA8, "psaz", [(0o1765, 0o3330, 0o2033, 0o3424)]),
    (0x29, "soza", [(0o2063, 0o3160, 0o2120, 0o3231)]),
    (0xA9, "psaz", [(0o2056, 0o3326, 0o2113, 0o3400)]),
    (0x2A, "soza", [(0o2146, 0o3203, 0o2202, 0o3232)]),
    (0xAA, "psaz", [(0o2137, 0o3334, 0o2174, 0o3363)]),
    (0x21, "soza", [(0o1671, 0o2577, 0o2110, 0o2671)]),
    (0x22, "soza", [(0o1645, 0o2244, 0o1713, 0o2315), (0o2100, 0o2227, 0o2136, 0o2275)]),
    (0xA2, "psaz", [(0o1630, 0o2453, 0o1671, 0o2521), (0o2064, 0o2455, 0o2125, 0o2525)]),
    (0x23, "kp6te", [(0o1733, 0o1713, 0o2021, 0o2172)]),
    (0x24, "sost2", [(0o1704, 0o1405, 0o1743, 0o1552)]),
    (0x25, "k2fe", [(0o1713, 0o1033, 0o2026, 0o1257)]),
    (0xA5, "psaz", [(0o2077, 0o1207, 0o2154, 0o1266)]),
    (0x26, "kp6te", [(0o1757, 0o505, 0o2023, 0o747)]),
    (0x27, "kp6te", [(0o1727, 0o170, 0o2054, 0o424)]),
]

# ⟪ ſɟᴜ ı],ɔ ſȷɹ 🔤 ⟫

# ⟨ ſɭɔ ɭʃw 🔠 ⟩
ketuCaxef2Csara = {
    0x00: ("ᶅſ", "п́"), 0x01: ("ſן", "ɘ"), 0x02: ("ſȷ", "ʞ"), 0x07: ("ŋᷠ", "c̭"), 0x08: ("ʃ", "ɀ"),
    0x31: ("ɭʃ'", ""), 0x32: ("j͑ʃ'", "ⰱ"), 0x33: ("ɽ͑ʃ'", "ƣ̋"), 0x37: ("}ʃ'", "c̏"),
    0x41: ("ɭʃ", "ƨ"), 0x42: ("j͑ʃ", "ɔ˞"), 0x46: ("j͐ʃ", "ͷ̗"), 0x47: ("}ʃ", "c̗"), 0x48: ("ɭ(", "ԏ͕"),
    0x58: ("ſɭ,", "ƴ"), 0x60: ("ɭl̀", "ᴎ"), 0x61: ("ſɟ", "ᴜ̭"), 0x62: ("ı],", "ᶗ‹"), 0x67: ("ſ͕ȷ", "ⱷ̮̀"),
    0x71: ("ſɭ", "ƽ"), 0x72: ("֭ſɭ", "ᴜ̩"), 0x77: ("ſ͕ɭ", "ȝ"), 0x78: ("ſ͔ɭ", "ɴ"),
    0xE2: ("ſᶘ", "ꝛ̗"), 0xE6: ("ſ̀ȷ", "ŋ"), 0xE8: ("ſɭˬ", "ɯ"), 0xF1: ("ꞁȷ̀", "o"),
}
# ⟨ ᶅſᴜ ɭl̀ᴜ 🔡 ⟩
wajaCaxef2Csara = {0x00: "ꞇ", 0x14: "ɹ", 0x25: "w", 0x27: "ɜ", 0x31: "ɔ", 0x42: "ᴜ", 0x47: "э"}
# ⟨ ſɭɹ ſȷɔ 🔢 ⟩
k2feCaxef2Csara = ["ɔ", "ı", "ɿ", "ц", "э", "ꞟ", "ɩ", "ƨ", "ƨ̵", "ⱻ", "ɜ́", "ԏ", "u̵", "ᶔ", "ⲁ", "⌅̊"]
# ⟨ ſɭɘэ ɭʃɔ 🔣 ⟩
kp6teCaxef2Csara = {
    0xE600: "⟅", 0xE602: "｡", 0xE604: "⸾", 0xE606: "⸙", 0xE607: "⋄", 0xE687: "⌑", 0xE625: "ʌ", 0xE626: "v",
    0xE620: "≺⧼", 0xE6A0: "⧽≻", 0xE628: "≺", 0xE6A8: "≻", 0xE629: "⟪", 0xE6A9: "⟫", 0xE62A: "⟨", 0xE6AA: "⟩",
    0xE610: "(", 0xE690: ")",
}
# ⟨ ſɭɘэ ɭʃɔ ɭʃɔ 〰️ ⟩
teteCaxef2Csara = {0xE518: "ⅎ"}
# ⟨ ſɭɘэ ɭʃɔ ɭʃɔ 〰️ ⟩
psazTeteCsara = {0xE514, 0xE515, 0xE518, 0xE519, 0xE520, 0xE521, 0xE522, 0xE523, 0xE524, 0xE525, 0xE526}
tlohk2TeteCsara = {0xE403, 0xE404}
c2h2TeteK2p2 = 0xE401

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
}


def k2feK2fe(caxef2):
    return unicodedata.normalize("NFD", caxef2)


tboCa1ara = {k2feK2fe(ksaka): k2feK2fe(kef) for ksaka, kef in tboCa1ara.items()}


def kp6Ksaka(kp6teK2p2):
    return f"u{kp6teK2p2:04X}"


# ſɭɹʞ ʌ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃᴜ ſɭɘэ ɭʃɔ ⟅
def kp6Csara():
    csara = []

    def neq2q(kp6teK2p2, haxe, tahaq, kubaCsara, sozaL6da=None, psazL6da=None):
        csara.append({"k2p2": kp6teK2p2, "haxe": haxe, "tahaq": tahaq, "kuba": kubaCsara, "soza": sozaL6da, "psaz": psazL6da})

    for raqa, kp6K2feCsara in enumerate(ketuKp6Csara):
        l6da = ketuL6daCsara[raqa]
        for k21e in kp6K2feCsara:
            sost2 = (ketuSaneCsara[k21e] + ketuAraqCsara[k21e]) // 0o2
            neq2q(0xE100 + raqa * 0o20 + k21e, "sane", "ketu", [(ketuSaneCsara[k21e] - 0o30, l6da - 0o100, sost2, l6da + 0o100)])
            neq2q(0xE200 + raqa * 0o20 + k21e, "araq", "ketu", [(sost2, l6da - 0o50, ketuAraqCsara[k21e] + 0o34, l6da + 0o100)])
    for teze, kp6K2feCsara in enumerate(wajaKp6Csara):
        for kanto in kp6K2feCsara:
            sefini = wajaSefiniCsara[teze]
            l6da = wajaL6daCsara[kanto]
            neq2q(0xE300 + teze * 0o20 + kanto, "araq", "waja", [(sefini - 0o70, l6da - 0o110, sefini + 0o70, l6da + 0o110)])
    for k21e, (ctama, soza, ptama, psaz, sozaL6da, psazL6da) in enumerate(teteSaneCsara):
        kp6teK2p2 = (k21e // 0o12) * 0o20 + k21e % 0o12
        neq2q(0xE400 + kp6teK2p2, "teteSane", "kp6tete", [(ctama, soza, ptama, psaz)], sozaL6da, psazL6da)
        neq2q(0xE500 + kp6teK2p2, "teteAraqPsaz" if 0xE500 + kp6teK2p2 in psazTeteCsara else "teteAraq", "kp6tete", [teteAraqCsara[k21e]], sozaL6da, psazL6da)
    for k21e, kuba in enumerate(teteJ2waCsara):
        neq2q(0xE430 + (k21e // 0o12) * 0o20 + k21e % 0o12, "teteJ2wa", "kp6tete", [kuba])
    for k21e in range(0o11 * 0o12):
        kanto, raqa = divmod(k21e, 0o12)
        if kanto == 0o7 and raqa in (0o6, 0o7, 0o11) or kanto > 0o7:
            continue
        sefini = k2feSefiniCsara[kanto]
        l6da = k2feL6daCsara[raqa]
        kuba = [(sefini - 0o76, l6da - 0o124, sefini + 0o76, l6da + 0o124)]
        if k21e == 0o0:
            neq2q(0xE040, "sane", "k2fe", kuba)
        elif k21e <= 0o30:
            neq2q(0xE000 + k21e - 0o1, "k2fe", "k2fe", kuba)
            neq2q(0xE080 + k21e - 0o1, "teteK2fe", "k2fe", kuba)
        elif k21e <= 0o50:
            neq2q(0xE020 + k21e - 0o30, "k2fe", "k2fe", kuba)
        else:
            neq2q(0xE700 + k21e - 0o51, "ca1ani", "k2fe", kuba)
    for kp6teK2p2, ctama, soza, ptama, psaz in k2feXacaraN2kCsara:
        neq2q(0xE700 + kp6teK2p2, "ca1aniAraq", "k2fe", [(ctama, soza, ptama, psaz)])
    for raqa, (soza, psaz) in enumerate(k2feK6h6L6daCsara):
        for kanto, (ctama, ptama) in enumerate(k2feK6h6SefiniCsara):
            neq2q(0xE700 + 0o120 + raqa * 0o4 + kanto, "ca1aniM2m2", "k2fe", [(ctama, soza, ptama, psaz)])
    for kp6teK2p2, haxe, kubaCsara in kp6teKp6Csara:
        neq2q(0xE600 + kp6teK2p2, haxe, "kp6te", kubaCsara)
    return csara


# ⟪ j͑ʃᴜƽ 〰️ ⟫

def sakSost2(seb2, xaha):
    seb2 = np.pad(seb2, 0o4).astype(float)
    seb2 = ndimage.zoom(seb2, tahaqP6zuk, order=0o1)
    seb2 = ndimage.gaussian_filter(seb2, xaha) > 0.5
    return skeletonize(seb2), ndimage.distance_transform_edt(seb2)


# ſɟᴜ ɭʃᴜ ʌ j͑ʃᴜƽ ⟅
def sakCsaraKf2(sost2Seb2, sefiniSeb2, cataSahak):
    n2kCsara = {(int(l6da), int(sefini)) for l6da, sefini in zip(*np.nonzero(sost2Seb2))}

    def siraqN2k(n2k):
        l6da, sefini = n2k
        csara = []
        for kekL6da, kekSefini in [(0o0, 0o1), (0o1, 0o0), (0o0, -0o1), (-0o1, 0o0), (0o1, 0o1), (0o1, -0o1), (-0o1, 0o1), (-0o1, -0o1)]:
            siraq = (l6da + kekL6da, sefini + kekSefini)
            if siraq not in n2kCsara:
                continue
            if kekL6da and kekSefini and ((l6da + kekL6da, sefini) in n2kCsara or (l6da, sefini + kekSefini) in n2kCsara):
                continue
            csara.append(siraq)
        return csara

    siraqCa1ara = {n2k: siraqN2k(n2k) for n2k in n2kCsara}
    c2kN2k = {n2k for n2k, siraq in siraqCa1ara.items() if len(siraq) > 0o2}
    c2kKsaka = {}
    c2kSost2 = []
    for n2k in sorted(c2kN2k):
        if n2k in c2kKsaka:
            continue
        hate = [n2k]
        c2kKsaka[n2k] = len(c2kSost2)
        for kek in hate:
            for siraq in siraqCa1ara[kek]:
                if siraq in c2kN2k and siraq not in c2kKsaka:
                    c2kKsaka[siraq] = len(c2kSost2)
                    hate.append(siraq)
        c2kSost2.append(tuple(np.mean(np.array(hate, float), axis=0o0)))

    sakCsara = []
    t2baCsara = set()

    def h2lSak(saxe, ksoz):
        sak = [saxe, ksoz]
        while sak[-0o1] not in c2kN2k:
            t2baCsara.add(sak[-0o1])
            ksozCsara = [siraq for siraq in siraqCa1ara[sak[-0o1]] if siraq != sak[-0o2]]
            if not ksozCsara:
                break
            sak.append(ksozCsara[0o0])
            if sak[-0o1] == saxe:
                break
        return sak

    for n2k in sorted(c2kN2k):
        for siraq in siraqCa1ara[n2k]:
            if siraq in c2kN2k or siraq in t2baCsara:
                continue
            sak = h2lSak(n2k, siraq)
            tlakak = c2kKsaka.get(sak[-0o1])
            sakCsara.append([list(sak), c2kKsaka[n2k], tlakak])
    for n2k in sorted(n2kCsara):
        if n2k in t2baCsara or n2k in c2kN2k or len(siraqCa1ara[n2k]) > 0o1:
            continue
        t2baCsara.add(n2k)
        if siraqCa1ara[n2k]:
            sakCsara.append([h2lSak(n2k, siraqCa1ara[n2k][0o0]), None, None])
        else:
            sakCsara.append([[n2k, n2k], None, None])
    for n2k in sorted(n2kCsara):
        if n2k in t2baCsara or n2k in c2kN2k:
            continue
        t2baCsara.add(n2k)
        sakCsara.append([h2lSak(n2k, siraqCa1ara[n2k][0o0]), -0o1, -0o1])

    c2kKiife = [sum((saxe == ksaka) + (tlakak == ksaka) for sak, saxe, tlakak in sakCsara) for ksaka in range(len(c2kSost2))]
    ksozCsara = []
    for sak, saxe, tlakak in sorted(sakCsara, key=lambda sak: len(sak[0o0])):
        sak = np.array(sak, float)
        if saxe is not None and saxe >= 0o0:
            sak = np.vstack([[c2kSost2[saxe]], sak[0o1:]])
        if tlakak is not None and tlakak >= 0o0:
            sak = np.vstack([sak[:-0o1], [c2kSost2[tlakak]]])
        sahak = float(np.hypot(*np.diff(sak, axis=0o0).T).sum())
        sefini = float(sefiniSeb2[int(sak[0o0][0o0]), int(sak[0o0][0o1])])
        ksaka = tlakak if saxe is None else saxe
        if (saxe is None) != (tlakak is None) and sahak < cataSahak * sefini and c2kKiife[ksaka] > 0o2:
            c2kKiife[ksaka] -= 0o1
            continue
        ksozCsara.append([sak, saxe, tlakak])
    return ksozCsara, c2kSost2


# ſɟɹƽ ʌ j͑ʃᴜƽ ⟅
def c2kSak(sakCsara, c2kSost2):
    sakCsara = [list(sak) for sak in sakCsara]

    def c2w2q(sak, saxeni):
        n2kCsara = sak[0o0] if saxeni else sak[0o0][::-0o1]
        tlakak = n2kCsara[min(len(n2kCsara) - 0o1, 0o24)]
        kek = tlakak - n2kCsara[0o0]
        return kek / max(1e-6, np.hypot(*kek))

    for ksaka in range(len(c2kSost2)):
        kekCsara = []
        for sak in sakCsara:
            if sak[0o1] == ksaka:
                kekCsara.append((sak, True))
            if sak[0o2] == ksaka:
                kekCsara.append((sak, False))
        kcakcaCsara = []
        for saxeN2k in range(len(kekCsara)):
            for ksozN2k in range(saxeN2k + 0o1, len(kekCsara)):
                if kekCsara[saxeN2k][0o0] is kekCsara[ksozN2k][0o0]:
                    continue
                kcakcaCsara.append((float(np.dot(c2w2q(*kekCsara[saxeN2k]), c2w2q(*kekCsara[ksozN2k]))), saxeN2k, ksozN2k))
        kcakcaCsara.sort()
        t2baCsara = set()
        for kanaq, saxeN2k, ksozN2k in kcakcaCsara:
            if kanaq > -0.6 or saxeN2k in t2baCsara or ksozN2k in t2baCsara:
                continue
            saxeSak, saxeSaxeni = kekCsara[saxeN2k]
            ksozSak, ksozSaxeni = kekCsara[ksozN2k]
            if saxeSak is ksozSak or not any(sak is saxeSak for sak in sakCsara) or not any(sak is ksozSak for sak in sakCsara):
                continue
            t2baCsara |= {saxeN2k, ksozN2k}
            xaqadi = saxeSak[0o0][::-0o1] if saxeSaxeni else saxeSak[0o0]
            xaqadiKsaka = saxeSak[0o2] if saxeSaxeni else saxeSak[0o1]
            ksoz = ksozSak[0o0] if ksozSaxeni else ksozSak[0o0][::-0o1]
            ksozKsaka = ksozSak[0o2] if ksozSaxeni else ksozSak[0o1]
            sefSak = [np.vstack([xaqadi, ksoz[0o1:]]), xaqadiKsaka, ksozKsaka]
            for kekN2k, (kek, kekSaxeni) in enumerate(kekCsara):
                if kek is ksozSak and kekN2k != ksozN2k:
                    kekCsara[kekN2k] = (sefSak, kekSaxeni)
                if kek is saxeSak and kekN2k != saxeN2k:
                    kekCsara[kekN2k] = (sefSak, kekSaxeni)
            sakCsara = [sak for sak in sakCsara if sak is not saxeSak and sak is not ksozSak] + [sefSak]
    return sakCsara


def sahakN2k(n2kCsara):
    kekSahak = np.hypot(*np.diff(n2kCsara, axis=0o0).T)
    sahak = np.concatenate([[0o0], np.cumsum(kekSahak)])
    n2kSahak = np.linspace(0o0, sahak[-0o1], max(0o4, int(sahak[-0o1])) + 0o1)
    return np.stack([np.interp(n2kSahak, sahak, n2kCsara[:, kanto]) for kanto in (0o0, 0o1)], axis=0o1), sahak[-0o1]


def xahaN2k(n2kCsara, xahaKek, b6qai):
    if b6qai:
        n2kCsara = ndimage.gaussian_filter1d(n2kCsara[:-0o1], xahaKek, axis=0o0, mode="wrap")
        return np.vstack([n2kCsara, n2kCsara[:0o1]])
    saxeKek = 0o2 * n2kCsara[0o0] - n2kCsara[0o1:][::-0o1]
    tlakakKek = 0o2 * n2kCsara[-0o1] - n2kCsara[:-0o1][::-0o1]
    puf2 = ndimage.gaussian_filter1d(np.vstack([saxeKek, n2kCsara, tlakakKek]), xahaKek, axis=0o0)
    return puf2[len(saxeKek):len(saxeKek) + len(n2kCsara)]


# ⟨ j͑ʃɔ ſȷᴜƽ ʌ j͑ʃᴜƽ 📏 ⟩
def thayaSak(n2kCsara, sakCata, thayaSahak, b6qai):
    n2kCsara = np.array(LineString(n2kCsara).simplify(sakCata).coords)
    for kiife in range(len(n2kCsara) - 0o1):
        kek = n2kCsara[kiife + 0o1] - n2kCsara[kiife]
        sahak = np.hypot(*kek)
        for kanto in (0o0, 0o1):
            if sahak >= thayaSahak and abs(kek[kanto]) <= 0.1875 * sahak:
                sost2 = (n2kCsara[kiife][kanto] + n2kCsara[kiife + 0o1][kanto]) / 0o2
                n2kCsara[kiife][kanto] = sost2
                n2kCsara[kiife + 0o1][kanto] = sost2
    if b6qai:
        n2kCsara[-0o1] = n2kCsara[0o0]
    return n2kCsara


# j͑ʃ'ᴜ ı],ᴜ ֭ſɭᴜ ʌ j͑ʃᴜƽ ⟅
def vaxahaSak(sak, xahaKef):
    n2kCsara, saxe, tlakak = sak
    if np.hypot(*(n2kCsara.max(axis=0o0) - n2kCsara.min(axis=0o0))) < 0o2:
        return n2kCsara
    b6qai = saxe == -0o1 or (saxe is not None and saxe == tlakak)
    n2kCsara, sahak = sahakN2k(n2kCsara)
    n2kCsara = xahaN2k(n2kCsara, min(0o4, sahak / 0o20), b6qai)
    n2kCsara = thayaSak(n2kCsara, xahaKef["sak"], xahaKef["thaya"], b6qai)
    n2kCsara, sahak = sahakN2k(n2kCsara)
    return xahaN2k(n2kCsara, min(xahaKef["xaha"], sahak / 0o10), b6qai)


# ⟪ ſɭɘэ ɭʃɔ ✒️ ⟫

def k2taKp6(kp6Kek, sakSahakCsara):
    haxe = kp6Kek["haxe"]
    n2kCsara = np.vstack(sakSahakCsara) / tahaqP6zuk
    soza, ctama = n2kCsara.min(axis=0o0)
    psaz, ptama = n2kCsara.max(axis=0o0)
    sefini = max(ptama - ctama, 1e-3)
    l6da = max(psaz - soza, 1e-3)
    seb2 = sakSefini
    if haxe == "sane":
        l6daKek = kp6SaxeL6da
        sefiniKek = kp6SefiniL6da
        k2taL6da = (l6daKek - seb2) / l6da
        k2taSefini = min((sefiniKek - seb2) / sefini, k2taL6da * 0o2)
        psazKek = 0o0
        saneSefini = kp6SaneSefini
    elif haxe in ("araq", "k2fe", "teteAraqPsaz"):
        k2taL6da = (kp6AraqSaxeL6da - seb2) / l6da
        k2taSefini = min((kp6SefiniL6da - seb2) / sefini, k2taL6da * 0o2)
        psazKek = 0o0
        saneSefini = kp6SaneSefini
    elif haxe == "teteK2fe":
        seb2 = sakSefini1ata
        k2taL6da = (teteK2feL6da - 0o20 - seb2) / l6da
        k2taSefini = min((teteSefini - 0o40 - seb2) / sefini, k2taL6da * 1.5)
        psazKek = kp6SaxeL6da - teteK2feL6da + 0o20
        saneSefini = teteSefini
    elif haxe in ("teteSane", "teteJ2wa"):
        seb2 = sakSefiniTete
        k2taL6da = teteP2sa
        k2taSefini = teteP2sa * (0.5 if kp6Kek["k2p2"] == c2h2TeteK2p2 else 0o1)
        l6daPuf2 = l6da * k2taL6da + seb2
        if haxe == "teteSane":
            sost2 = kp6Kek["tahaqSoza"] - 0o4 + (soza + psaz) / 0o2
            kanaq = (sost2 - kp6Kek["soza"]) / (kp6Kek["psaz"] - kp6Kek["soza"])
            psazKek = kp6SaxeL6da * (0o1 - kanaq) - l6daPuf2 / 0o2
        else:
            psazKek = kp6SaxeL6da
        psazKek = min(max(psazKek, 0o0), kp6SaxeL6da - l6daPuf2)
        saneSefini = int(round(sefini * k2taSefini + seb2))
    elif haxe == "teteAraq":
        seb2 = sakSefiniTete
        k2taL6da = min(teteAraqP2sa, (teteAraqL6da - seb2) / l6da, (ptamaTeteSefini - 0o2 * teteQab6tem2 - seb2) / sefini)
        k2taSefini = k2taL6da
        psazTahaq = kp6Kek["tahaqSoza"] - 0o4 + psaz
        psazKek = min(max((kp6Kek["psaz"] - psazTahaq) * k2taL6da, 0o0), 0o100)
        saneSefini = int(round(sefini * k2taSefini + seb2))
    elif haxe == "kp6te":
        k2taL6da = (kp6SaxeL6da - seb2) / l6da
        k2taSefini = k2taL6da
        psazKek = 0o0
        saneSefini = None
    elif haxe in ("ca1ani", "ca1aniAraq", "ca1aniM2m2"):
        if haxe == "ca1aniM2m2":
            seb2 = sakSefini1ata
        k2taL6da = min((kp6SaxeL6da - seb2) / l6da, 0o1400 / sefini) if haxe == "ca1ani" else min(0o20 if haxe == "ca1aniM2m2" else 0o12, (kp6SaxeL6da - seb2) / l6da)
        k2taSefini = k2taL6da
        psazKek = (kp6SaxeL6da - l6da * k2taL6da - seb2) / 0o2
        saneSefini = None
    elif haxe == "nin2k":
        k2taL6da = (0o240 - seb2) / l6da
        k2taSefini = (0o240 - seb2) / sefini
        psazKek = 0o0
        saneSefini = None
    else:
        k2taL6da = min(0o7, (kp6SaxeL6da - seb2) / l6da)
        k2taSefini = k2taL6da
        l6daPuf2 = l6da * k2taL6da + seb2
        psazKek = {"soza": kp6SaxeL6da - l6daPuf2, "psaz": 0o0, "sost2": (kp6SaxeL6da - l6daPuf2) / 0o2}[haxe]
        saneSefini = None
    sefiniPuf2 = sefini * k2taSefini + seb2
    if saneSefini is None:
        saneSefini = int(round(sefiniPuf2)) + kp6SefiniKefa
    if haxe in ("teteSane", "teteJ2wa", "teteAraq"):
        ctamaKek = 0o0
    elif haxe == "teteK2fe":
        ctamaKek = saneSefini - sefiniPuf2
    else:
        ctamaKek = (saneSefini - sefiniPuf2) / 0o2
    sakCsara = []
    for sak in sakSahakCsara:
        sak = sak / tahaqP6zuk
        n2kSefini = (sak[:, 0o1] - ctama) * k2taSefini + ctamaKek + seb2 / 0o2
        n2kL6da = (psaz - sak[:, 0o0]) * k2taL6da + psazKek + seb2 / 0o2
        sakCsara.append(np.stack([n2kSefini, n2kL6da], axis=0o1))
    return sakCsara, seb2, int(round(saneSefini))


def kp6Sak(sakCsara, seb2):
    kekCsara = []
    for sak in sakCsara:
        if np.hypot(*(sak.max(axis=0o0) - sak.min(axis=0o0))) < 0o2:
            kekCsara.append(Point(*sak[0o0]).buffer(seb2 / 0o2, 0o20))
        else:
            kekCsara.append(LineString(sak).simplify(0.25).buffer(seb2 / 0o2, 0o20))
    return unary_union(kekCsara)


def k21aKp6(kp6Sab2):
    kekCsara = list(kp6Sab2.geoms) if hasattr(kp6Sab2, "geoms") else [kp6Sab2]
    ctama, psaz, ptama, soza = kp6Sab2.bounds
    kefa = 0o4
    sefini = int(math.ceil((ptama - ctama) * k21aK2ta)) + kefa * 0o2
    l6da = int(math.ceil((soza - psaz) * k21aK2ta)) + kefa * 0o2
    seb2Tahaq = Image.new("L", (sefini, l6da), 0o0)
    seb2K2f = ImageDraw.Draw(seb2Tahaq)
    for kek in kekCsara:
        seb2K2f.polygon([((n2kSefini - ctama) * k21aK2ta + kefa, (soza - n2kL6da) * k21aK2ta + kefa) for n2kSefini, n2kL6da in kek.exterior.coords], fill=0o377)
        for loq in kek.interiors:
            seb2K2f.polygon([((n2kSefini - ctama) * k21aK2ta + kefa, (soza - n2kL6da) * k21aK2ta + kefa) for n2kSefini, n2kL6da in loq.coords], fill=0o0)
    sab2Csara = potrace.Bitmap(0o377 - np.asarray(seb2Tahaq)).trace(turdsize=0o4, alphamax=1.0, opticurve=0o1, opttolerance=0.4)

    def kf2N2k(n2k):
        return (min(max((n2k.x - kefa) / k21aK2ta + ctama, ctama), ptama), max(min(soza - (n2k.y - kefa) / k21aK2ta, soza), psaz))

    k21a = TTGlyphPen(None)
    cu2quK21a = Cu2QuPen(k21a, 0.75, reverse_direction=True)
    for sab2 in sab2Csara:
        cu2quK21a.moveTo(kf2N2k(sab2.start_point))
        for kek in sab2.segments:
            if kek.is_corner:
                cu2quK21a.lineTo(kf2N2k(kek.c))
                cu2quK21a.lineTo(kf2N2k(kek.end_point))
            else:
                cu2quK21a.curveTo(kf2N2k(kek.c1), kf2N2k(kek.c2), kf2N2k(kek.end_point))
        cu2quK21a.closePath()
    return k21a.glyph()


# ſɭʞɹ ʌ ſɭэ ֭ſɭэ ʌ ɭl̀э ſɟᴜ ı],ɔ ſȷɹ ⟅
def k2feSaneK6h6():
    ctama = (kp6SaneSefini - kp6SefiniL6da + sakSefini) / 0o2
    csara = []
    for kiife in range(0o3):
        soza = 0o1300 - kiife * 0o300
        puf2 = [(0o0, 0o0), (0o150, -0o20), (0o210, -0o60), (0o210, -0o220), (0o150, -0o260), (0o0, -0o300)]
        n2kCsara = np.array([(ctama + kekSefini, soza + kekL6da) for kekSefini, kekL6da in puf2], float)
        sahak = np.concatenate([[0o0], np.cumsum(np.hypot(*np.diff(n2kCsara, axis=0o0).T))])
        n2kSahak = np.linspace(0o0, sahak[-0o1], 0o100)
        n2kCsara = np.stack([np.interp(n2kSahak, sahak, n2kCsara[:, kanto]) for kanto in (0o0, 0o1)], axis=0o1)
        csara.append(ndimage.gaussian_filter1d(n2kCsara, 0o4, axis=0o0, mode="nearest"))
    return csara


def kf2Kp6(kefKek):
    kp6Kek, seb2 = kefKek
    xahaKsaka = kp6Kek["tahaq"]
    if xahaKsaka == "ketu":
        xahaKsaka = "ketuSane" if kp6Kek["haxe"] == "sane" else "ketuAraq"
    elif kp6Kek["haxe"] == "ca1aniM2m2":
        xahaKsaka = "m2m2"
    xahaKef = xahaCa1ara[xahaKsaka]
    sost2Seb2, sefiniSeb2 = sakSost2(seb2, xahaKef["seb2"])
    sakCsara, c2kSost2 = sakCsaraKf2(sost2Seb2, sefiniSeb2, xahaKef["cata"])
    sakCsara = c2kSak(sakCsara, c2kSost2)
    sakCsara = [vaxahaSak(sak, xahaKef) for sak in sakCsara]
    sakCsara, sakSeb2, saneSefini = k2taKp6(kp6Kek, sakCsara)
    if kp6Kek["k2p2"] == 0xE040:
        sakCsara += k2feSaneK6h6()
    return kp6Kek["k2p2"], k21aKp6(kp6Sak(sakCsara, sakSeb2)), saneSefini, sakCsara, sakSeb2


# ⟪ j͐ʃᴜ ſ͔ɭᴜ 📖 ⟫

# j͑ʃw ſɭʞɹȝ ʌ j͑ʃᴜƽ ʌ ɭl̀э ɭʃᴜ ֭ſɭᴜȝ ⟅
def seb2Csara(csara):
    k6h6Kuba = Path(__file__).resolve().parent
    sab2Ca1ara = {}
    for ksaka, kesai in tahaqCa1ara.items():
        tahaq = np.asarray(Image.open(k6h6Kuba / (fani + " " + kesai + tahaqKesai)).convert("RGB")).max(axis=0o2) > tahaqT6f
        tahaq[:, :tahaqSaxeSefini] = False
        sab2, sab2K2fe = ndimage.label(tahaq, np.ones((0o3, 0o3)))
        sost2Csara = []
        ksakaCsara = ndimage.find_objects(sab2)
        for l6daKek, sefiniKek in ksakaCsara:
            sost2Csara.append(((sefiniKek.start + sefiniKek.stop) / 0o2, (l6daKek.start + l6daKek.stop) / 0o2))
        sab2Ca1ara[ksaka] = (sab2, sost2Csara, ksakaCsara)
    pu1e0ni = []
    t2baCa1ara = {ksaka: {} for ksaka in tahaqCa1ara}
    for kp6Kek in csara:
        sab2, sost2Csara, ksakaCsara = sab2Ca1ara[kp6Kek["tahaq"]]
        sukf2qCsara = set()
        for ctama, soza, ptama, psaz in kp6Kek["kuba"]:
            for ksaka, (sefini, l6da) in enumerate(sost2Csara, start=0o1):
                if ctama <= sefini < ptama and soza <= l6da < psaz:
                    sukf2qCsara.add(ksaka)
        assert sukf2qCsara, hex(kp6Kek["k2p2"])
        for ksaka in sukf2qCsara:
            t2baCa1ara[kp6Kek["tahaq"]].setdefault(ksaka, []).append(kp6Kek["k2p2"])
        l6daCsara = [ksakaCsara[ksaka - 0o1][0o0] for ksaka in sukf2qCsara]
        sefiniCsara = [ksakaCsara[ksaka - 0o1][0o1] for ksaka in sukf2qCsara]
        soza = min(kek.start for kek in l6daCsara)
        psaz = max(kek.stop for kek in l6daCsara)
        ctama = min(kek.start for kek in sefiniCsara)
        ptama = max(kek.stop for kek in sefiniCsara)
        seb2 = np.isin(sab2[soza:psaz, ctama:ptama], sorted(sukf2qCsara))
        kp6Kek["tahaqSoza"] = soza
        pu1e0ni.append((kp6Kek, seb2))
    # ſɭʞɹ ʌ ſɟᴜ ı],ɔ ſȷɹ ʌ ɭl̀э ſɭɹ ſȷɔ ⟅
    seb2Ca1ara = {kp6Kek["k2p2"]: seb2 for kp6Kek, seb2 in pu1e0ni}
    pu1e0ni = [(kp6Kek, seb2Ca1ara[{0xE040: 0xE171, 0xE419: 0xE519}.get(kp6Kek["k2p2"], kp6Kek["k2p2"])]) for kp6Kek, seb2 in pu1e0ni]
    for ksaka, (sab2, sost2Csara, ksakaCsara) in sab2Ca1ara.items():
        for sab2K2fe in range(0o1, len(sost2Csara) + 0o1):
            k2p2Csara = [k2p2 for k2p2 in t2baCa1ara[ksaka].get(sab2K2fe, []) if not 0xE080 <= k2p2 <= 0xE0FF]
            assert len(k2p2Csara) == 0o1, (ksaka, sab2K2fe, sost2Csara[sab2K2fe - 0o1], [hex(k2p2) for k2p2 in k2p2Csara])
    return pu1e0ni


def caxef2Csara():
    csara = []
    for k2p2, (sane, araq) in ketuCaxef2Csara.items():
        if sane != "ɭʃ'":
            csara.append((sane, [0xE100 + k2p2]))
        if araq:
            csara.append((araq, [0xE200 + k2p2]))
    for k2p2, waja in wajaCaxef2Csara.items():
        csara.append((waja, [0xE300 + k2p2]))
    for k2p2, k2fe in enumerate(k2feCaxef2Csara):
        if k2fe != "э":
            csara.append((k2fe, [0xE000 + k2p2]))
    for k2p2, kp6te in {**kp6teCaxef2Csara, **teteCaxef2Csara}.items():
        csara.append((kp6te, [k2p2]))
    csara.append(("ꞙɭ", [0xE040]))
    csara += [
        ("ȏſן", [0xE101, 0xE403]), ("ȏɭʃ'", [0xE131, 0xE403]), ("ȏſ̀ȷ", [0xE1E6, 0xE403]), ("ȏſɟ", [0xE161, 0xE403]), ("ȏɭʃ", [0xE141, 0xE403]),
        ("ȏŋᷠ", [0xE107, 0xE403]), ("ȏ}ʃ'", [0xE137, 0xE403]), ("ȏoͩſ̀ȷ", [0xE1E6, 0xE403, 0xE418]), ("ȏſ͕ȷ", [0xE167, 0xE403]), ("ȏ}ʃ", [0xE147, 0xE403]),
    ]
    puf2Csara = {}
    for caxef2, k2p2Csara in csara:
        caxef2 = k2feK2fe(caxef2)
        saxeCsara = {caxef2}
        tboCaxef2 = caxef2
        for ksaka in sorted(tboCa1ara, key=len, reverse=True):
            if ksaka in tboCaxef2 and tboCa1ara[ksaka] not in tboCaxef2:
                tboCaxef2 = tboCaxef2.replace(ksaka, tboCa1ara[ksaka])
        saxeCsara.add(tboCaxef2)
        for saxe in saxeCsara:
            puf2Csara.setdefault(saxe, k2p2Csara)
    return puf2Csara


# ɭʃɀɜ ʌ ſɟᴜ ı],ɔ ſȷɹ ⟅
def caxef2Vop2(bal2Ca1ara):
    csara = caxef2Csara()
    vop2 = "feature ccmp {\n"
    ks2Csara = []
    for caxef2 in sorted(csara, key=lambda kek: (-len(kek), kek)):
        k2p2Csara = csara[caxef2]
        kp6Kek = [bal2Ca1ara[ord(kek)] for kek in caxef2]
        if len(caxef2) == 0o1:
            continue
        if len(k2p2Csara) == 0o1:
            vop2 += "  sub " + " ".join(kp6Kek) + " by " + kp6Ksaka(k2p2Csara[0o0]) + ";\n"
        else:
            ksaka = "c2k_" + "_".join(f"{k2p2:04X}" for k2p2 in k2p2Csara)
            if ksaka not in [kek for kek, kekCsara in ks2Csara]:
                ks2Csara.append((ksaka, k2p2Csara))
            vop2 += "  sub " + " ".join(kp6Kek) + " by " + ksaka + ";\n"
    vop2 += "} ccmp;\n"
    if ks2Csara:
        vop2 += "feature ccmp {\n  lookup kaltok {\n"
        for ksaka, k2p2Csara in ks2Csara:
            vop2 += "    sub " + ksaka + " by " + " ".join(kp6Ksaka(k2p2) for k2p2 in k2p2Csara) + ";\n"
        vop2 += "  } kaltok;\n} ccmp;\n"
    return vop2, [ksaka for ksaka, k2p2Csara in ks2Csara]


# ⟪ ſɭɘэ ɭʃɔ ɭʃɔ 〰️ ⟫

# ſɭʞɹ ʌ ſɟᴜ ɭʃᴜ ʌ ɭl̀э }ʃᴜ j͑ʃᴜ̭ɔ ⟅
def nasceCata(sakCsara, psazCata, sozaCata, tlohk2):
    raqa = box(-0o4000, psazCata, nasceSefini + 0o50, sozaCata)
    pu1e0ni = []
    t2ba = False
    for sak in sakCsara:
        sakKek = LineString(sak) if len(sak) > 0o1 else Point(*sak[0o0])
        cata = sakKek.intersection(raqa)
        if cata.is_empty:
            pu1e0ni.append(sak)
            continue
        t2ba = True
        ctama, psaz, ptama, soza = cata.bounds
        if ptama > nasceSefini + 0o44 or cata.length > 1.25 * (soza - psaz) + 0o10:
            return None
        kufu = sakKek.difference(raqa)
        for kek in getattr(kufu, "geoms", [kufu]):
            if kek.is_empty:
                continue
            ctama, psaz, ptama, soza = kek.bounds
            if ptama <= nasceSefini + 0o50 and (kek.length < 0o60 or (psaz >= sozaCata - 0o1 and not tlohk2)):
                continue
            pu1e0ni.append(np.array(kek.coords))
    return pu1e0ni if t2ba else sakCsara


# j͑ʃᴜc̗ ɭʃᴜ j͐ʃ ʌ ſɭɘэ ɭʃɔ ɭʃɔ ʌ ɭl̀э }ʃᴜ j͑ʃᴜ̭ɔ ⟅
def teteRaqa(kefKek):
    saneK2p2, saneSak, saneSeb2, teteCsara = kefKek
    saneKp6 = kp6Sak(saneSak, saneSeb2).simplify(0.5)
    cataCa1ara = {}
    raqaCsara = {}
    for teteK2p2, teteKp6 in teteCsara:
        ctama, psaz, ptama, soza = teteKp6.bounds
        c2h2 = teteK2p2 == c2h2TeteK2p2
        sost2 = (ctama + ptama) / 0o2
        sost2Kek = kp6SaneSefini / 0o2 if c2h2 else nasceSefini + 0o20
        raqa = None
        for kiife in range(0o14):
            xafaL6da = (kiife + 0o1) // 0o2 * 0o40 * (-0o1 if kiife % 0o2 else 0o1)
            if psaz + xafaL6da < 0o0 or soza + xafaL6da > kp6SaxeL6da:
                continue
            kek = translate(teteKp6, sost2Kek - sost2, xafaL6da)
            if kek.distance(saneKp6) >= (0o20 if c2h2 else teteQab6tem2):
                raqa = (sost2Kek, xafaL6da, None)
                break
            if c2h2:
                continue
            kefa = teteQab6tem2 + saneSeb2 / 0o2
            psazCata = math.floor((psaz + xafaL6da - kefa) / 0o40) * 0o40
            sozaCata = math.ceil((soza + xafaL6da + kefa) / 0o40) * 0o40
            cataKsaka = (psazCata, sozaCata, teteK2p2 in tlohk2TeteCsara)
            if cataKsaka not in cataCa1ara:
                cataSak = nasceCata(saneSak, *cataKsaka)
                cataCa1ara[cataKsaka] = (cataSak, kp6Sak(cataSak, saneSeb2).simplify(0.5) if cataSak else None)
            cataSak, cataKp6 = cataCa1ara[cataKsaka]
            if cataKp6 is not None and kek.distance(cataKp6) >= teteQab6tem2 - 0o4:
                raqa = (sost2Kek, xafaL6da, cataKsaka)
                break
        if raqa is None:
            sost2Kek = saneKp6.bounds[0o0] + (ptama - ctama) / 0o2
            while translate(teteKp6, sost2Kek - sost2, 0o0).distance(saneKp6) < teteQab6tem2:
                sost2Kek -= 0o10
            raqa = (sost2Kek, 0o0, None)
        raqaCsara[teteK2p2] = raqa
    t2baCsara = {raqa[0o2] for raqa in raqaCsara.values() if raqa[0o2]}
    cataCsara = [(cataKsaka, k21aKp6(cataCa1ara[cataKsaka][0o1])) for cataKsaka in sorted(t2baCsara)]
    return saneK2p2, raqaCsara, cataCsara, saneKp6.bounds[0o0]


def cataKsakaKf2(saneK2p2, cataKsaka):
    psazCata, sozaCata, tlohk2 = cataKsaka
    return f"cata{psazCata + 0o1000:o}_{sozaCata:o}{'t' if tlohk2 else ''}_{kp6Ksaka(saneK2p2)}"


# ſɟɹƽ ʌ ſɭɘэ ɭʃɔ ɭʃɔ ⟅
def saneTeteVop2(teteRaqaCsara, teteBoundsCsara, k2feCsara):
    vop2 = ""
    teteCsara = sorted(teteBoundsCsara)
    cataCsara = {teteK2p2: {} for teteK2p2 in teteCsara}
    xafaCsara = {}
    baseVop2 = ""
    for saneK2p2, raqaCsara, cataKp6Csara, ctamaSane in teteRaqaCsara:
        ksakaCsara = {None: kp6Ksaka(saneK2p2)}
        for cataKsaka, kp6 in cataKp6Csara:
            ksakaCsara[cataKsaka] = cataKsakaKf2(saneK2p2, cataKsaka)
        k2feRaqa = f" <anchor {int(ctamaSane) - teteQab6tem2} 0> mark @k2feC2k"
        c2kCsara = {ksaka: k2feRaqa for ksaka in ksakaCsara.values()}
        for teteK2p2, (sost2Kek, xafaL6da, cataKsaka) in raqaCsara.items():
            ctama, psaz, ptama, soza = teteBoundsCsara[teteK2p2]
            ksaka = ksakaCsara[cataKsaka]
            c2kCsara[ksaka] += f" <anchor {int(round(sost2Kek))} {xafaL6da}> mark @c2k_{kp6Ksaka(teteK2p2)}"
            if cataKsaka:
                cataCsara[teteK2p2][kp6Ksaka(saneK2p2)] = ksaka
            xafa = max(0o0, 0o20 - (sost2Kek - (ptama - ctama) / 0o2))
            xafa = int(math.ceil(xafa / 0o20) * 0o20)
            if xafa:
                xafaCsara.setdefault((xafa, teteK2p2), []).append(ksaka)
        for ksaka, raqaKek in c2kCsara.items():
            baseVop2 += f"    pos base {ksaka}{raqaKek};\n"
    saneCsara = sorted({kek for raqaKek in teteRaqaCsara for kek in [kp6Ksaka(raqaKek[0o0])] + [cataKsakaKf2(raqaKek[0o0], cataKsaka) for cataKsaka, kp6 in raqaKek[0o2]]})
    vop2 += "@sane = [" + " ".join(saneCsara) + "];\n"
    vop2 += "@tete = [" + " ".join(kp6Ksaka(k2p2) for k2p2 in teteCsara) + "];\n"
    vop2 += "@teteK2fe = [" + " ".join(kp6Ksaka(k2p2) for k2p2 in k2feCsara) + "];\n"

    for teteK2p2, cataKek in cataCsara.items():
        if cataKek:
            vop2 += f"lookup cata_{kp6Ksaka(teteK2p2)} {{\n" + "".join(f"  sub {ksaka} by {kef};\n" for ksaka, kef in cataKek.items()) + f"}} cata_{kp6Ksaka(teteK2p2)};\n"
    vop2 += "feature ccmp {\n  lookup cataSane {\n"
    for teteK2p2, cataKek in cataCsara.items():
        if cataKek:
            vop2 += "    sub [" + " ".join(cataKek) + f"]' lookup cata_{kp6Ksaka(teteK2p2)} {kp6Ksaka(teteK2p2)};\n"
    vop2 += "  } cataSane;\n} ccmp;\n"

    for teteK2p2 in teteCsara:
        ctama, psaz, ptama, soza = teteBoundsCsara[teteK2p2]
        vop2 += f"markClass {kp6Ksaka(teteK2p2)} <anchor {int(round((ctama + ptama) / 0o2))} 0> @c2k_{kp6Ksaka(teteK2p2)};\n"
        vop2 += f"markClass {kp6Ksaka(teteK2p2)} <anchor {int(round(ptama))} 0> @teteC2k;\n"
    vop2 += f"markClass @teteK2fe <anchor {teteSefini} 0> @k2feC2k;\n"

    vop2 += "feature kern {\n  lookup teteXafa useExtension {\n"
    for (xafa, teteK2p2), ksakaCsara in sorted(xafaCsara.items()):
        vop2 += "    pos [" + " ".join(ksakaCsara) + f"]' <{xafa} 0 {xafa} 0> {kp6Ksaka(teteK2p2)};\n"
    vop2 += "  } teteXafa;\n"
    xafa = 0o400
    for tete in (0o1, 0o2):
        vop2 += f"  lookup teteXafa{tete:o} {{\n    pos @sane'" + f" <{xafa} 0 {xafa} 0>" + " @tete" * (tete + 0o1) + f";\n  }} teteXafa{tete:o};\n"
    xafa = teteSefini + teteQab6tem2
    vop2 += "  lookup k2feXafa {\n"
    for tete in range(0o4):
        vop2 += f"    pos @sane' <{xafa} 0 {xafa} 0>" + " @tete" * tete + " @teteK2fe;\n"
    vop2 += "  } k2feXafa;\n} kern;\n"

    vop2 += "feature mark {\n  lookup teteMark useExtension {\n" + baseVop2 + "  } teteMark;\n} mark;\n"
    vop2 += "feature mkmk {\n  lookup teteMkmk {\n"
    for teteK2p2 in teteCsara:
        ctama, psaz, ptama, soza = teteBoundsCsara[teteK2p2]
        ctamaKek = (ctama + ptama) / 0o2 - kp6SaneSefini / 0o2 + 0o40 if teteK2p2 == c2h2TeteK2p2 else ctama
        ctamaKek = int(round(ctamaKek)) - teteQab6tem2
        vop2 += f"    pos mark {kp6Ksaka(teteK2p2)} <anchor {ctamaKek} 0> mark @teteC2k <anchor {ctamaKek} 0> mark @k2feC2k;\n"
    vop2 += f"    pos mark @teteK2fe <anchor {-teteQab6tem2} 0> mark @teteC2k <anchor {teteSefini} {-teteK2feL6da}> mark @k2feC2k;\n"
    vop2 += "  } teteMkmk;\n} mkmk;\n"
    return vop2


# j͑ʃᴜc̗ ɭʃᴜ j͐ʃ ʌ ſɭɘэ ɭʃɔ ɭʃɔ ʌ ɭl̀э ſɭɔ˞ɜ ſɭɜ ⟅
def araqTeteVop2(laga, araqCsara, ptamaCsara):
    g2 = laga["glyf"]
    vop2 = "@ptamaTete = [" + " ".join(ptamaCsara) + "];\nmarkClass @ptamaTete <anchor 0 0> @ptamaC2k;\n"
    ptamaRaqaCsara = {}
    for ksaka in araqCsara:
        ptamaRaqaCsara.setdefault(g2[ksaka].xMax + teteQab6tem2, []).append(ksaka)
    vop2 += "feature mark {\n  lookup ptamaMark useExtension {\n"
    for raqa, ksakaCsara in sorted(ptamaRaqaCsara.items()):
        vop2 += "    pos base [" + " ".join(ksakaCsara) + f"] <anchor {raqa} 0> mark @ptamaC2k;\n"
    vop2 += "  } ptamaMark;\n} mark;\nfeature mkmk {\n  lookup ptamaMkmk {\n"
    for ksaka in ptamaCsara:
        vop2 += f"    pos mark {ksaka} <anchor {g2[ksaka].xMax + teteQab6tem2} 0> mark @ptamaC2k;\n"
    return vop2 + "  } ptamaMkmk;\n} mkmk;\n"


def araqKp6(csara):
    araqCsara = [kp6Ksaka(kek["k2p2"]) for kek in csara if kek["haxe"] in ("araq", "k2fe", "teteAraqPsaz") and kek["k2p2"] < 0xE600]
    psazCsara = [kp6Ksaka(kek["k2p2"]) for kek in csara if kek["haxe"] == "teteAraqPsaz"]
    ptamaCsara = [kp6Ksaka(kek["k2p2"]) for kek in csara if kek["haxe"] == "teteAraq"]
    return araqCsara, psazCsara, ptamaCsara


# j͑ʃᴜc̗ ɭʃᴜ j͐ʃ ʌ ſɭɘэ ɭʃɔ ɭʃɔ ʌ ɭl̀э ſןɔ˞ᴜƴ ⟅
def psazTeteVop2(araqCsara, psazCsara):
    raqa = kp6SaneSefini
    vop2 = "@araq = [" + " ".join(ksaka for ksaka in araqCsara if ksaka not in psazCsara) + "];\n@psazTete = [" + " ".join(psazCsara) + "];\n"
    vop2 += "feature kern {\n  lookup psazTeteN2k {\n    lookupflag IgnoreMarks;\n"
    vop2 += f"    pos @araq' <0 {kp6SaxeL6da - kp6AraqSaxeL6da} 0 0> @psazTete;\n    pos @araq @psazTete' <-{raqa} 0 -{raqa} 0>;\n"
    vop2 += "  } psazTeteN2k;\n  lookup ptamaXafa {\n    lookupflag 0;\n"
    vop2 += f"    pos [@araq @psazTete]' <0 0 {ptamaTeteSefini} 0> @ptamaTete;\n    pos @araq @ptamaTete @psazTete' <-{ptamaTeteSefini} 0 0 0>;\n"
    return vop2 + "  } ptamaXafa;\n} kern;\n"


def kf2Laga(k6h6Laga, k6h6Vop2):
    csara = kp6Csara()
    assert len({kek["k2p2"] for kek in csara}) == len(csara)
    kefCsara = seb2Csara(csara)
    glyfCa1ara = {}
    hmtxCa1ara = {}
    bal2Ca1ara = {}
    sakCa1ara = {}
    with ProcessPoolExecutor(max_workers=0o6) as hate:
        for k2p2, kp6, saneSefini, sakCsara, sakSeb2 in hate.map(kf2Kp6, kefCsara, chunksize=0o10):
            glyfCa1ara[kp6Ksaka(k2p2)] = kp6
            hmtxCa1ara[kp6Ksaka(k2p2)] = (saneSefini, 0o0)
            bal2Ca1ara[k2p2] = kp6Ksaka(k2p2)
            sakCa1ara[k2p2] = (sakCsara, sakSeb2)
        teteCsara = [(kek["k2p2"], kp6Sak(*sakCa1ara[kek["k2p2"]]).simplify(0.5)) for kek in csara if kek["haxe"] in ("teteSane", "teteJ2wa")]
        saneCsara = [(kek["k2p2"], *sakCa1ara[kek["k2p2"]], teteCsara) for kek in csara if 0xE100 <= kek["k2p2"] <= 0xE1FF or kek["k2p2"] == 0xE040]
        teteRaqaCsara = list(hate.map(teteRaqa, saneCsara, chunksize=0o4))
    for saneK2p2, raqaCsara, cataCsara, ctamaSane in teteRaqaCsara:
        for cataKsaka, kp6 in cataCsara:
            glyfCa1ara[cataKsakaKf2(saneK2p2, cataKsaka)] = kp6
            hmtxCa1ara[cataKsakaKf2(saneK2p2, cataKsaka)] = hmtxCa1ara[kp6Ksaka(saneK2p2)]

    caxef2Ca1ara = caxef2Csara()
    for caxef2, k2p2Csara in caxef2Ca1ara.items():
        if len(caxef2) == 0o1:
            bal2Ca1ara[ord(caxef2)] = kp6Ksaka(k2p2Csara[0o0])
    kekCsara = sorted({kek for caxef2 in caxef2Ca1ara for kek in caxef2 if ord(kek) not in bal2Ca1ara}, key=ord)
    for kek in kekCsara:
        ksaka = f"kek_{ord(kek):04X}"
        glyfCa1ara[ksaka] = TTGlyphPen(None).glyph()
        hmtxCa1ara[ksaka] = (0o0, 0o0)
        bal2Ca1ara[ord(kek)] = ksaka

    vop2, c2kCsara = caxef2Vop2(bal2Ca1ara)
    for ksaka in c2kCsara:
        glyfCa1ara[ksaka] = TTGlyphPen(None).glyph()
        hmtxCa1ara[ksaka] = (0o0, 0o0)

    qun2K21a = TTGlyphPen(None)
    qun2K21a.moveTo((0o100, 0o0))
    for n2k in [(0o100, kp6SaxeL6da), (0o600, kp6SaxeL6da), (0o600, 0o0)]:
        qun2K21a.lineTo(n2k)
    qun2K21a.closePath()
    glyfCa1ara[".notdef"] = qun2K21a.glyph()
    hmtxCa1ara[".notdef"] = (kp6SaneSefini, 0o0)
    glyfCa1ara["space"] = TTGlyphPen(None).glyph()
    hmtxCa1ara["space"] = (0o400, 0o0)
    bal2Ca1ara[0o40] = "space"
    bal2Ca1ara[0o240] = "space"

    htakaCsara = [".notdef", "space"] + [kp6Ksaka(kek["k2p2"]) for kek in csara]
    htakaCsara += [ksaka for ksaka in glyfCa1ara if ksaka not in set(htakaCsara)]

    laga = FontBuilder(lagaP2saL6da, isTTF=True)
    laga.font["head"].fontRevision = lagaHunaq
    laga.font["head"].flags = 0o1
    laga.setupGlyphOrder(htakaCsara)
    laga.setupCharacterMap(bal2Ca1ara)
    laga.setupGlyf(glyfCa1ara)
    laga.setupHorizontalMetrics({ksaka: (sane, laga.font["glyf"][ksaka].xMin if laga.font["glyf"][ksaka].numberOfContours > 0o0 else 0o0) for ksaka, (sane, kefa) in hmtxCa1ara.items()})
    laga.setupHorizontalHeader(ascent=lagaSaxeAraqL6da, descent=lagaAraqL6da, lineGap=0o0)
    laga.setupNameTable({
        "familyName": fani,
        "styleName": "Regular",
        "uniqueFontIdentifier": fani + " Regular 0o1",
        "fullName": fani + " Regular",
        "psName": faniLa3os + "-Regular",
        "version": "Version 0o1",
        "manufacturer": "Krhitlashi",
        "designer": "Krhitlashi",
        "licenseDescription": "ISC",
    })
    laga.setupOS2(
        sTypoAscender=lagaSaxeAraqL6da, sTypoDescender=lagaAraqL6da, sTypoLineGap=0o0,
        usWinAscent=lagaSaxeAraqL6da, usWinDescent=-lagaAraqL6da,
        sxHeight=kp6AraqSaxeL6da, sCapHeight=kp6SaxeL6da,
        achVendID="KRIH",
    )
    laga.setupPost()
    laga.setupMaxp()
    vop2 = "languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n" + vop2
    vop2 += saneTeteVop2(teteRaqaCsara, {k2p2: kp6.bounds for k2p2, kp6 in teteCsara}, [kek["k2p2"] for kek in csara if kek["haxe"] == "teteK2fe"])
    k6h6Vop2.write_text(vop2, encoding="utf8", newline="\n")
    araqCsara, psazCsara, ptamaCsara = araqKp6(csara)
    addOpenTypeFeaturesFromString(laga.font, vop2 + araqTeteVop2(laga.font, araqCsara, ptamaCsara) + psazTeteVop2(araqCsara, psazCsara))
    raqaHaxeCsara = [raqa for raqaKek in teteRaqaCsara for raqa in raqaKek[0o1].values()]
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(raqaHaxeCsara), sum(raqa[0o0] > 0o0 for raqa in raqaHaxeCsara), sum(raqa[0o2] is not None for raqa in raqaHaxeCsara), sum(len(raqaKek[0o2]) for raqaKek in teteRaqaCsara))
    laga.save(k6h6Laga)
    return csara, bal2Ca1ara


# ⟪ ſɭɔ j͑ʃ'ɔ 🔌 ⟫

def keve():
    k6h6Laga = Path(__file__).resolve().parent.parent / (fani + ".ttf")
    csara, bal2Ca1ara = kf2Laga(k6h6Laga, Path(__file__).resolve().with_suffix(".fea"))
    laga = TTFont(k6h6Laga)
    assert laga["head"].unitsPerEm == lagaP2saL6da
    assert laga["hhea"].ascent == lagaSaxeAraqL6da
    assert laga["hhea"].descent == lagaAraqL6da
    assert laga["name"].getDebugName(0o1) == fani
    g2 = laga["glyf"]
    for kek in csara:
        kp6 = g2[kp6Ksaka(kek["k2p2"])]
        assert kp6.numberOfContours > 0o0, hex(kek["k2p2"])
        assert -0o10 <= kp6.yMin and kp6.yMax <= kp6SaxeL6da + 0o10, (hex(kek["k2p2"]), kp6.yMin, kp6.yMax)
        assert -0o10 <= kp6.xMin and kp6.xMax <= laga["hmtx"][kp6Ksaka(kek["k2p2"])][0o0] + 0o10, hex(kek["k2p2"])
        if kek["haxe"] in ("araq", "k2fe", "teteAraqPsaz"):
            assert kp6.yMax <= kp6AraqSaxeL6da + 0o10, hex(kek["k2p2"])
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", len(csara), len(bal2Ca1ara), laga["maxp"].numGlyphs)
    print("( ꞁȷ̀ɹ ʃᴜ ſɭɹ ſןɹ )", ascii(k6h6Laga.name))


if __name__ == "__main__":
    keve()
