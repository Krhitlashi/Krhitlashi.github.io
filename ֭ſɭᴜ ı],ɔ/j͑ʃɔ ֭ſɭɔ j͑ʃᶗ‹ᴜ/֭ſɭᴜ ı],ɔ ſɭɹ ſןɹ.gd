# ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
class_name HaxeWeh2
extends RefCounted

class HaxeT2l2MahaQoCa1araSak extends Node2D:
	var haxeVefal: Callable
	func _process(_delta: float) -> void:
		if haxeVefal.is_valid():
			haxeVefal.call()

static var haxeTafkaq: float = 0.0
static var haxeC2w2qSaxe: StringName = &"horizontal-tb"
static var haxeS2banaSaxe: StringName = &"ltr"
static var haxeGawe: String = "aih"
static var haxeKa5ikAraqSaxeni: bool = false
static var haxeKa5ikQoVepabok: Dictionary = {}
static var haxeT2l2Saxe: int = 0
static var haxeT2l2S2yot2baSaxe: int = 0
const HAXE_T2L2_QUN2: int = 0
const HAXE_T2L2_TAHAQ: int = 1
const HAXE_T2L2_S2YOT2BA_T2L2: int = 0
const HAXE_T2L2_S2YOT2BA_KEK: int = 1
const HAXE_MAHA_S2YOT2BA: float = 1.125
const HAXE_CAN2K_ALFA: float = 0.4375
const HAXE_CAN2K_WAK: float = 7
const HAXE_CAN2K_L6DA: float = 2
const HAXE_CAN2K_PET: float = 2
const HAXE_CAN2K_KA5IK: float = 1

const HAXE_HUNANI: Dictionary = {
	&"t2l2_geles": Color(0, 0, 0, 1),
	&"t2l2_w2d2": Color(0, 0, 0, 0.627451),
	&"kef_geles": Color(1, 1, 1, 1),
	&"kef_sost2": Color(0.784314, 0.784314, 0.784314, 1),
	&"tanek_c2c2he": Color(1, 1, 1, 0.062745),
	&"tanek_sost2": Color(1, 1, 1, 0.12549),
	&"tanek_3ohe": Color(1, 1, 1, 0.188235),
	&"tanek_hunani": Color(0, 0, 0, 0.12549),
}

const HAXE_1IJE: Dictionary = {
	&"t2l2_geles": Color(1, 1, 1, 1),
	&"t2l2_w2d2": Color(1, 1, 1, 0.627451),
	&"kef_geles": Color(0, 0, 0, 1),
	&"kef_sost2": Color(0.282353, 0.282353, 0.282353, 1),
	&"tanek_c2c2he": Color(0, 0, 0, 0.031373),
	&"tanek_sost2": Color(0, 0, 0, 0.094118),
	&"tanek_3ohe": Color(0, 0, 0, 0.156863),
	&"tanek_hunani": Color(1, 1, 1, 0.094118),
}

const HAXE_KA5IK: Dictionary = {
	&"ka5ik": Vector2(0.5, 0.25),
	&"c2q": Vector2(0.5, 0.5),
}

const HAXE_KA5IK_KIMEXO: Dictionary = {
	&"ka5ik": Vector2(3, 1),
	&"c2q": Vector2(6, 6),
}

const HAXE_QAQUN2: Dictionary = {
	&"qaqun2_puf2": 16,
	&"qaqun2_sost2": 12,
	&"qaqun2_x2x2q": 8,
	&"qaqun2_m2m2": 4,
}

const HAXE_PSE12: Dictionary = {
	&"pse12_sost2": 0.2336092320164805,
	&"pse12_puf2": 0.467218464032961,
	&"pse12_m2m2": 0.11680461600824026,
}

const HAXE_CATU5EK: Dictionary = {
	&"catu5ek_1": { &"pal6": 1, &"weh2": &"tanek_sost2" },
	&"catu5ek_2": { &"pal6": 1, &"weh2": &"tanek_3ohe" },
	&"catu5ek_hunani": { &"pal6": 1, &"weh2": &"tanek_hunani" },
}

const HAXE_C2W2Q: Dictionary = {
	&"horizontal-tb": {
		&"c2w2q": &"horizontal-tb",
		&"sakKanto": &"tapu",
		&"s2banaKanto": &"cepu",
		&"soza": &"ctamasai",
		&"psaz": &"ptamasai",
		&"saxeni": &"soza",
		&"kimexo": &"psaz",
		&"tafkaq": 0,
	},
	&"horizontal-bt": {
		&"c2w2q": &"horizontal-bt",
		&"sakKanto": &"tapu",
		&"s2banaKanto": &"cepu",
		&"soza": &"psaz",
		&"psaz": &"soza",
		&"saxeni": &"ctamasai",
		&"kimexo": &"ptamasai",
		&"tafkaq": 0,
	},
	&"vertical-rl": {
		&"c2w2q": &"vertical-rl",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"soza",
		&"psaz": &"psaz",
		&"saxeni": &"ptamasai",
		&"kimexo": &"ctamasai",
		&"tafkaq": 90,
	},
	&"vertical-lr": {
		&"c2w2q": &"vertical-lr",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"soza",
		&"psaz": &"psaz",
		&"saxeni": &"ctamasai",
		&"kimexo": &"ptamasai",
		&"tafkaq": 90,
	},
	&"sideways-rl": {
		&"c2w2q": &"sideways-rl",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"soza",
		&"psaz": &"psaz",
		&"saxeni": &"ptamasai",
		&"kimexo": &"ctamasai",
		&"tafkaq": 90,
	},
	&"sideways-lr": {
		&"c2w2q": &"sideways-lr",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"psaz",
		&"psaz": &"soza",
		&"saxeni": &"ctamasai",
		&"kimexo": &"ptamasai",
		&"tafkaq": 270,
	},
}

const HAXE_1EL2SAI_SKEXA: Dictionary = {
	&"soza": &"1el2sai_soza",
	&"psaz": &"1el2sai_psaz",
	&"ctamasai": &"1el2sai_ctamasai",
	&"ptamasai": &"1el2sai_ptamasai",
}

const HAXE_QO: Dictionary = {
	&"thala": {
		&"ksakaLa3os": &"thala",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"column",
		&"sefak": &"stretch",
	},
	&"ca12na": {
		&"ksakaLa3os": &"ca12na",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"tanek_3ohe",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"c2q",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"56px",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"cat2ba": {
		&"ksakaLa3os": &"cat2ba",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"tanek_3ohe",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"kef_sost2",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_puf2",
		&"qaqun2SakTlakak": &"qaqun2_puf2",
		&"qaqun2S2banaSaxeni": &"qaqun2_puf2",
		&"qaqun2S2banaTlakak": &"qaqun2_puf2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"ksaka": {
		&"ksakaLa3os": &"ksaka",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"c2q",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_puf2",
		&"qaqun2SakTlakak": &"qaqun2_puf2",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"maha",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"ksakaKek": {
		&"ksakaLa3os": &"ksakaKek",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"tanek_3ohe",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"c2q",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"32px",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"sak": {
		&"ksakaLa3os": &"sak",
		&"weh2": &"kef_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"c2q",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"32px",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": false,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"flak": {
		&"ksakaLa3os": &"flak",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"column",
		&"sefak": &"stretch",
	},
	&"sozanu": {
		&"ksakaLa3os": &"sozanu",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"maha",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"column",
		&"sefak": &"stretch",
	},
	&"cakaxa": {
		&"ksakaLa3os": &"cakaxa",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"maha",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"vem2": {
		&"ksakaLa3os": &"vem2",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"c2q",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"sukf2qani": {
		&"ksakaLa3os": &"sukf2qani",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"weh2": {
		&"ksakaLa3os": &"weh2",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"cab6tem2": {
		&"ksakaLa3os": &"cab6tem2",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"c2q",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"cab6tem2Kek": {
		&"ksakaLa3os": &"cab6tem2Kek",
		&"weh2": &"kef_geles",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_hunani",
		&"ka5ik": &"c2q",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"12px",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": false,
		&"kanto": &"row",
		&"sefak": &"center",
	},
	&"c2w2qkuba": {
		&"ksakaLa3os": &"c2w2qkuba",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"row",
		&"sefak": &"flex-start",
	},
	&"thalaN2tase": {
		&"ksakaLa3os": &"thalaN2tase",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"ka5ik",
		&"ka5ikC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"maha",
		&"ks2bu": &"",
		&"t2l2": true,
		&"kanto": &"column",
		&"sefak": &"stretch",
	},
}

static func kf2HaxeC2w2qFal1iqai(c2w2q: StringName) -> Dictionary:
	return HAXE_C2W2Q[c2w2q]

static func kf2HaxeKantoQo(c2w2q: StringName, s2bana: StringName = &"ltr") -> Dictionary:
	var haxeFal1iqai: Dictionary = kf2HaxeC2w2qFal1iqai(c2w2q)
	var haxeSakSaxeni: StringName = haxeFal1iqai[&"soza"]
	var haxeSakTlakak: StringName = haxeFal1iqai[&"psaz"]
	if kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana):
		if haxeSakSaxeni == &"ctamasai":
			haxeSakSaxeni = &"ptamasai"
		elif haxeSakSaxeni == &"ptamasai":
			haxeSakSaxeni = &"ctamasai"
		elif haxeSakSaxeni == &"soza":
			haxeSakSaxeni = &"psaz"
		else:
			haxeSakSaxeni = &"soza"
		if haxeSakTlakak == &"ctamasai":
			haxeSakTlakak = &"ptamasai"
		elif haxeSakTlakak == &"ptamasai":
			haxeSakTlakak = &"ctamasai"
		elif haxeSakTlakak == &"soza":
			haxeSakTlakak = &"psaz"
		else:
			haxeSakTlakak = &"soza"
	return {
		&"c2w2q": c2w2q,
		&"s2bana": s2bana,
		&"sakKanto": haxeFal1iqai[&"sakKanto"],
		&"s2banaKanto": haxeFal1iqai[&"s2banaKanto"],
		&"sakSaxeni": haxeSakSaxeni,
		&"sakTlakak": haxeSakTlakak,
		&"s2banaSaxeni": haxeFal1iqai[&"saxeni"],
		&"s2banaTlakak": haxeFal1iqai[&"kimexo"],
		&"tafkaq": haxeFal1iqai[&"tafkaq"],
	}

static func kf2HaxeKantoQoKek(kantoQo: Dictionary, kanto: StringName, saxeni: bool) -> StringName:
	if kanto == &"sak":
		return kantoQo[&"sakSaxeni"] if saxeni else kantoQo[&"sakTlakak"]
	return kantoQo[&"s2banaSaxeni"] if saxeni else kantoQo[&"s2banaTlakak"]

static func kf2HaxePal6(kantoQo: Dictionary, sakPal6: float, s2banaPal6: float) -> Vector2:
	if kantoQo[&"sakKanto"] == &"tapu":
		return Vector2(sakPal6, s2banaPal6)
	return Vector2(s2banaPal6, sakPal6)

static func kf2HaxeQoSoza(kantoQo: Dictionary, sakSaxeni: float, sakTlakak: float, s2banaSaxeni: float, s2banaTlakak: float) -> Dictionary:
	var haxeQoQaqun2Hat: Dictionary = { &"soza": 0.0, &"psaz": 0.0, &"ctamasai": 0.0, &"ptamasai": 0.0 }
	haxeQoQaqun2Hat[kantoQo[&"sakSaxeni"]] = sakSaxeni
	haxeQoQaqun2Hat[kantoQo[&"sakTlakak"]] = sakTlakak
	haxeQoQaqun2Hat[kantoQo[&"s2banaSaxeni"]] = s2banaSaxeni
	haxeQoQaqun2Hat[kantoQo[&"s2banaTlakak"]] = s2banaTlakak
	return haxeQoQaqun2Hat

static func kf2HaxeQoQaqun2Hat(kantoQo: Dictionary, sakSaxeni: float, sakTlakak: float, s2banaSaxeni: float, s2banaTlakak: float) -> Vector4:
	var haxeQoQaqun2Hat: Dictionary = kf2HaxeQoSoza(kantoQo, sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak)
	return Vector4(haxeQoQaqun2Hat[&"soza"], haxeQoQaqun2Hat[&"ptamasai"], haxeQoQaqun2Hat[&"psaz"], haxeQoQaqun2Hat[&"ctamasai"])

static func kf2HaxeQaqun2(kantoQo: Dictionary, sakQaqun2: float, s2banaQaqun2: float) -> Vector4:
	return kf2HaxeQoQaqun2Hat(kantoQo, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2)

static func _kf2HaxeSefakKanto(kantoQo: Dictionary, kanto: StringName, sefak: StringName, haxeSefak: Vector2) -> Vector2:
	if sefak == &"sost2":
		return haxeSefak
	var haxeKanto: StringName = kantoQo[&"sakKanto"] if kanto == &"sak" else kantoQo[&"s2banaKanto"]
	var haxeSaxeni: StringName = kantoQo[&"sakSaxeni"] if kanto == &"sak" else kantoQo[&"s2banaSaxeni"]
	var haxeTlakak: StringName = kantoQo[&"sakTlakak"] if kanto == &"sak" else kantoQo[&"s2banaTlakak"]
	var haxeSoza: StringName = haxeSaxeni if sefak == &"saxeni" else haxeTlakak
	var haxePal6: float = -1.0 if haxeSoza == &"ctamasai" else (1.0 if haxeSoza == &"ptamasai" else 0.0)
	if haxeKanto == &"tapu":
		return Vector2(haxePal6, haxeSefak.y)
	return Vector2(haxeSefak.x, haxePal6)

static func kf2HaxeSefak(kantoQo: Dictionary, sakSefak: StringName, s2banaSefak: StringName) -> Vector2:
	var haxeSefak: Vector2 = Vector2.ZERO
	haxeSefak = _kf2HaxeSefakKanto(kantoQo, &"sak", sakSefak, haxeSefak)
	return _kf2HaxeSefakKanto(kantoQo, &"s2bana", s2banaSefak, haxeSefak)

static func kf2Haxe1el2saiSoza() -> Dictionary:
	var haxeKan: Rect2i = DisplayServer.get_display_safe_area()
	var haxeK6h6: Vector2i = DisplayServer.window_get_position()
	var haxePal6: Vector2i = DisplayServer.window_get_size()
	return {
		&"soza": maxf(0.0, float(haxeKan.position.y - haxeK6h6.y)),
		&"psaz": maxf(0.0, float((haxeK6h6.y + haxePal6.y) - haxeKan.end.y)),
		&"ctamasai": maxf(0.0, float(haxeKan.position.x - haxeK6h6.x)),
		&"ptamasai": maxf(0.0, float((haxeK6h6.x + haxePal6.x) - haxeKan.end.x)),
	}

static func kf2Haxe1el2saiKantoQo(kantoQo: Dictionary, haxe1el2sai: Dictionary) -> Dictionary:
	return {
		&"sakSaxeni": haxe1el2sai[kantoQo[&"sakSaxeni"]],
		&"sakTlakak": haxe1el2sai[kantoQo[&"sakTlakak"]],
		&"s2banaSaxeni": haxe1el2sai[kantoQo[&"s2banaSaxeni"]],
		&"s2banaTlakak": haxe1el2sai[kantoQo[&"s2banaTlakak"]],
	}

static func kf2Haxe1el2saiSozaKantoQo(kantoQo: Dictionary) -> Dictionary:
	return kf2Haxe1el2saiKantoQo(kantoQo, kf2Haxe1el2saiSoza())

static func kf2HaxeKantoK2f(c2w2q: StringName) -> bool:
	return c2w2q == &"vertical-lr" or c2w2q == &"horizontal-bt"

static func kf2HaxeKantoK2fKanta(kanta: Node, c2w2q: StringName) -> void:
	var haxeKantoK2f: bool = kf2HaxeKantoK2f(c2w2q)
	if bool(kanta.get_meta(&"haxeKantoK2f", false)) == haxeKantoK2f:
		return
	kanta.set_meta(&"haxeKantoK2f", haxeKantoK2f)
	var haxeKekCa1ara: Array[Node] = kanta.get_children()
	for haxeKek in haxeKekCa1ara:
		kanta.remove_child(haxeKek)
	haxeKekCa1ara.reverse()
	for haxeKek in haxeKekCa1ara:
		kanta.add_child(haxeKek)
static func kf2HaxeKantoK2fKuba(malaaxema: Node, c2w2q: StringName) -> void:
	if malaaxema is VBoxContainer:
		kf2HaxeKantoK2fKanta(malaaxema, c2w2q)
	for haxeQoKek in malaaxema.get_children():
		kf2HaxeKantoK2fKuba(haxeQoKek, c2w2q)

static func kf2HaxeC2w2qSiraqPsazK2f(malaaxema: Node) -> void:
	if malaaxema is ScrollContainer:
		(malaaxema as ScrollContainer).set_deferred(&"scroll_vertical", 1 << 20)
	for haxeQoKek in malaaxema.get_children():
		kf2HaxeC2w2qSiraqPsazK2f(haxeQoKek)

static func kf2HaxeK2fQoK2fKek(tazu: Control, c2w2q: StringName, s2bana: StringName = &"ltr") -> void:
	s2bana = &"rtl" if kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) else &"ltr"
	tazu.layout_direction = Control.LAYOUT_DIRECTION_RTL if s2bana == &"rtl" else Control.LAYOUT_DIRECTION_LTR
	tazu.rotation_degrees = float(kf2HaxeC2w2qFal1iqai(c2w2q)[&"tafkaq"])

static func kf2HaxeC2w2qKantoQoK2f(ptalu: Control, tsef: Control, c2w2q: StringName, s2bana: StringName = &"ltr") -> void:
	s2bana = &"rtl" if kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) else &"ltr"
	ptalu.layout_direction = Control.LAYOUT_DIRECTION_RTL if s2bana == &"rtl" else Control.LAYOUT_DIRECTION_LTR
	var haxeQoTafkaq: float = float(kf2HaxeC2w2qFal1iqai(c2w2q)[&"tafkaq"])
	haxeTafkaq = haxeQoTafkaq
	haxeC2w2qSaxe = c2w2q
	haxeS2banaSaxe = s2bana
	kf2HaxeKantoK2fKuba(ptalu, c2w2q)
	if c2w2q == &"horizontal-bt" or c2w2q == &"vertical-lr":
		kf2HaxeC2w2qSiraqPsazK2f(ptalu)
	if tsef.size.x <= 0.0 or tsef.size.y <= 0.0:
		return
	if haxeQoTafkaq == 0.0:
		ptalu.size = tsef.size
		ptalu.position = Vector2.ZERO
		ptalu.pivot_offset = Vector2.ZERO
		ptalu.rotation_degrees = 0.0
		return
	ptalu.size = Vector2(tsef.size.y, tsef.size.x)
	ptalu.pivot_offset = ptalu.size * 0.5
	ptalu.position = (tsef.size - ptalu.size) * 0.5
	ptalu.rotation_degrees = haxeQoTafkaq

static func kf2HaxeVacepu(k61e: String) -> PackedStringArray:
	var haxeK61e: String = kf2HaxeTbo(k61e).replace("\r", " ").replace("\n", " ").replace("	", " ").strip_edges()
	if haxeK61e == "":
		return PackedStringArray()
	return haxeK61e.split(" ", false)

static func kf2HaxeC2w2qCepu(c2w2q: StringName) -> bool:
	return c2w2q != &"horizontal-tb" and c2w2q != &"horizontal-bt"

static func kf2HaxeC2w2qRl(c2w2q: StringName) -> bool:
	return c2w2q == &"vertical-rl" or c2w2q == &"sideways-rl"

static func kf2HaxeC2w2qS2banaK2f(c2w2q: StringName, s2bana: StringName) -> bool:
	if c2w2q == &"horizontal-tb" or c2w2q == &"horizontal-bt":
		return s2bana == &"rtl"
	return c2w2q == &"vertical-rl" or c2w2q == &"sideways-rl"

static func kf2HaxeC2w2qVacepuK2f(k61e: String, c2w2q: StringName, s2bana: StringName) -> String:
	var haxeCa1ara: PackedStringArray = kf2HaxeVacepu(k61e)
	if kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana):
		haxeCa1ara.reverse()
	return ("\n" if kf2HaxeC2w2qCepu(c2w2q) else " ").join(haxeCa1ara)

static func kf2HaxeC2w2qLaqazK2f(haxeQoK2fKek: PanelContainer, c2w2q: StringName, s2bana: StringName) -> void:
	for haxeKek in haxeQoK2fKek.get_children():
		if haxeKek.has_meta(&"haxeT2l2MahaQoKek"):
			continue
		haxeQoK2fKek.remove_child(haxeKek)
		haxeKek.queue_free()
	var haxeQoQaqun2: int = int(float(HAXE_QAQUN2[&"qaqun2_x2x2q"]))
	haxeQoK2fKek.custom_minimum_size = Vector2(160 if c2w2q == &"horizontal-tb" or c2w2q == &"horizontal-bt" else 320, 0)
	var haxeKanta: VBoxContainer = VBoxContainer.new()
	haxeKanta.add_theme_constant_override(&"separation", haxeQoQaqun2)
	haxeQoK2fKek.add_child(haxeKanta)
	var haxeKef: Label = Label.new()
	haxeKef.text = "ſɭw ʃᴜ j͑ʃᴜꞇ ʌ ſɭɔ˞ᴜ ſɭᴜ"
	haxeKef.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	haxeKanta.add_child(haxeKef)
	var haxeSaxeni: LineEdit = LineEdit.new()
	haxeSaxeni.placeholder_text = "j͑ʃɹ ʃᴜ }ʃᴜ }ʃꞇ"
	haxeSaxeni.alignment = HORIZONTAL_ALIGNMENT_CENTER
	haxeKanta.add_child(haxeSaxeni)
	var haxeSefak: Button = Button.new()
	haxeSefak.text = "ſ͔ɭɔ j͐ʃɔɔ˞ ʌ ſɟᴜ ſᶘɹ }ʃᴜ"
	haxeKanta.add_child(haxeSefak)
	var haxeKubaP6zuk: Node = haxeQoK2fKek.get_parent()
	if haxeKubaP6zuk is Control:
		(haxeKubaP6zuk as Control).custom_minimum_size = haxeQoK2fKek.get_combined_minimum_size()
	kf2HaxeKantoK2fKanta(haxeKanta, c2w2q)
	kf2HaxeC2w2qQoK61eKubaK2f(haxeQoK2fKek, haxeTafkaq)

static func kf2HaxeC2w2qQoK61eCiik(tazu: Control, tafkaq: float, cepu: bool = false) -> void:
	if tazu.has_meta(&"haxeC2w2qQoK61eCiik"):
		return
	tazu.set_meta(&"haxeC2w2qQoK61eCiik", true)
	tazu.set_meta(&"haxeC2w2qHagaWeh2", tazu.get_theme_color(&"font_color"))
	tazu.set_meta(&"haxeC2w2qHagaQoK61eKekWeh2", tazu.get_theme_color(&"font_placeholder_color"))
	tazu.set_meta(&"haxeC2w2qHagaQoPal6", tazu.get_theme_font_size(&"font_size"))
	if cepu:
		tazu.add_theme_font_size_override(&"font_size", 1)
	if tazu is Label:
		tazu.add_theme_color_override(&"font_color", Color(0, 0, 0, 0))
		tazu.add_theme_color_override(&"font_shadow_color", Color(0, 0, 0, 0))
		tazu.add_theme_color_override(&"font_outline_color", Color(0, 0, 0, 0))
	elif tazu is Button:
		for haxeWeh2Ksaka in [&"font_color", &"font_hover_color", &"font_pressed_color", &"font_focus_color", &"font_hover_pressed_color", &"font_disabled_color"]:
			tazu.add_theme_color_override(haxeWeh2Ksaka, Color(0, 0, 0, 0))
	elif tazu is LineEdit:
		tazu.add_theme_color_override(&"font_color", Color(0, 0, 0, 0))
		tazu.add_theme_color_override(&"font_placeholder_color", Color(0, 0, 0, 0))
	elif tazu is TextEdit:
		tazu.add_theme_color_override(&"font_color", Color(0, 0, 0, 0))
		tazu.add_theme_color_override(&"font_placeholder_color", Color(0, 0, 0, 0))
	var haxeSozanuKekRuva: GDScript = preload("res://ſɭɘэ ɭʃɔ ſɭɹ ſןɹ.gd")
	var haxeSozanuKek: Control = Control.new()
	haxeSozanuKek.set_script(haxeSozanuKekRuva)
	haxeSozanuKek.mouse_filter = Control.MOUSE_FILTER_IGNORE
	haxeSozanuKek.set_meta(&"haxeC2w2qQoK61eSozanuKek", true)
	haxeSozanuKek.set(&"haxe1iq", tazu)
	haxeSozanuKek.set(&"haxeTafkaq", tafkaq)
	haxeSozanuKek.set(&"haxeCepu", cepu)
	tazu.add_child(haxeSozanuKek)
	haxeSozanuKek.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)

static func kf2HaxeC2w2qQoK61eKubaK2f(malaaxema: Node, tafkaq: float = -1.0) -> void:
	var haxeQoTafkaq: float = haxeTafkaq if tafkaq < 0.0 else tafkaq
	var haxeRtlTafal: bool = (haxeQoTafkaq == 0.0 or haxeQoTafkaq == 180.0) and HaxeWeh2.haxeS2banaSaxe == &"rtl"
	if haxeQoTafkaq != 90.0 and haxeQoTafkaq != 270.0 and not haxeRtlTafal:
		return
	if malaaxema is Control and not malaaxema.has_meta(&"haxeC2w2qQoK61eSozanuKek"):
		if malaaxema is Label or malaaxema is Button or malaaxema is OptionButton or malaaxema is LineEdit or malaaxema is TextEdit:
			kf2HaxeC2w2qQoK61eCiik(malaaxema, haxeQoTafkaq)
	for haxeQoKek in malaaxema.get_children():
		if haxeQoKek.has_meta(&"haxeC2w2qQoK61eSozanuKek"):
			continue
		kf2HaxeC2w2qQoK61eKubaK2f(haxeQoKek, haxeQoTafkaq)

static func kf2HaxeC2w2qQoK61eKubaCepuK2f(malaaxema: Node) -> void:
	if malaaxema is Control and not malaaxema.has_meta(&"haxeC2w2qQoK61eSozanuKek"):
		if malaaxema is Label or malaaxema is Button or malaaxema is OptionButton or malaaxema is LineEdit or malaaxema is TextEdit:
			kf2HaxeC2w2qQoK61eCiik(malaaxema, 0.0, true)
	for haxeQoKek in malaaxema.get_children():
		if haxeQoKek.has_meta(&"haxeC2w2qQoK61eSozanuKek"):
			continue
		kf2HaxeC2w2qQoK61eKubaCepuK2f(haxeQoKek)

static func kf2HaxeKs2buWeh2(haxe1ijesai: bool) -> Color:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeQoSoza: Color = haxeSkexa[&"tanek_c2c2he"]
	var haxePsaz: Color = haxeSkexa[&"t2l2_w2d2"]
	var haxeW2d2: float = haxeQoSoza.a + haxePsaz.a * (1.0 - haxeQoSoza.a)
	if haxeW2d2 <= 0.0:
		return Color(0, 0, 0, 0)
	var haxeWela: float = (haxeQoSoza.r * haxeQoSoza.a + haxePsaz.r * haxePsaz.a * (1.0 - haxeQoSoza.a)) / haxeW2d2
	var haxeLha: float = (haxeQoSoza.g * haxeQoSoza.a + haxePsaz.g * haxePsaz.a * (1.0 - haxeQoSoza.a)) / haxeW2d2
	var haxeC2s2k: float = (haxeQoSoza.b * haxeQoSoza.a + haxePsaz.b * haxePsaz.a * (1.0 - haxeQoSoza.a)) / haxeW2d2
	return Color(haxeWela, haxeLha, haxeC2s2k, haxeW2d2)

static func kf2HaxeQoWeh2(qo: Dictionary, haxe1ijesai: bool) -> Color:
	if qo[&"ks2bu"] != &"":
		return kf2HaxeKs2buWeh2(haxe1ijesai)
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	return haxeSkexa[qo[&"weh2"]]

static func kf2HaxeKa5ikPal6(ka5ik: StringName, haxeQoPal6: Vector2, haxeRupa: bool = false) -> Vector2:
	var haxePal6 = HAXE_KA5IK[ka5ik]
	var haxeKekQoCsara: Array = haxePal6 if typeof(haxePal6) == TYPE_ARRAY else [haxePal6.x, haxePal6.y] if typeof(haxePal6) == TYPE_VECTOR2 else [float(haxePal6), float(haxePal6)]
	var haxePuf2: float = float(HAXE_QAQUN2[&"qaqun2_puf2"])
	var haxeTlakak: Vector2 = HAXE_KA5IK_KIMEXO[ka5ik]
	var haxeQoHat: float = maxf(minf(haxeQoPal6.x, haxeQoPal6.y), 0.0)
	var haxeR1: float = minf(haxeQoHat * float(haxeKekQoCsara[0]), haxePuf2 * haxeTlakak.x)
	var haxeR2: float = minf(haxeQoHat * float(haxeKekQoCsara[1] if haxeKekQoCsara.size() > 1 else haxeKekQoCsara[0]), haxePuf2 * haxeTlakak.y)
	if not haxeRupa and (haxeTafkaq == 90.0 or haxeTafkaq == 270.0):
		return Vector2(haxeR2, haxeR1)
	return Vector2(haxeR1, haxeR2)

static func kf2HaxeRupaKa5ikPal6(ka5ik: StringName, haxeQoPal6: Vector2) -> Vector2:
	var haxePal6 = HAXE_KA5IK[ka5ik]
	var haxeKekQoCsara: Array = haxePal6 if typeof(haxePal6) == TYPE_ARRAY else [haxePal6.x, haxePal6.y] if typeof(haxePal6) == TYPE_VECTOR2 else [float(haxePal6), float(haxePal6)]
	var haxePuf2: float = float(HAXE_QAQUN2[&"qaqun2_puf2"])
	var haxeTlakak: Vector2 = HAXE_KA5IK_KIMEXO[ka5ik]
	var haxeQoHat: float = maxf(minf(haxeQoPal6.x, haxeQoPal6.y), 0.0)
	var haxeR1: float = minf(haxeQoHat * float(haxeKekQoCsara[0]), haxePuf2 * haxeTlakak.x)
	var haxeR2: float = minf(haxeQoHat * float(haxeKekQoCsara[1] if haxeKekQoCsara.size() > 1 else haxeKekQoCsara[0]), haxePuf2 * haxeTlakak.y)
	return Vector2(haxeR1, haxeR2)

static func kf2HaxeKa5ikQoKa5ikHat(ka5ik: StringName, haxeQoPal6: Vector2, haxeRupa: bool = false) -> Array:
	var haxePal6: Vector2 = kf2HaxeKa5ikPal6(ka5ik, haxeQoPal6, haxeRupa)
	return [float(haxePal6.x), float(haxePal6.y), float(haxePal6.x), float(haxePal6.y)]

static func kf2HaxeGodotQoT2l2Kek(malaaxema: Node) -> int:
	var haxeQoT2l2Kek: int = 0
	var haxeKubaP6zuk: Node = malaaxema.get_parent()
	while haxeKubaP6zuk != null:
		haxeQoT2l2Kek += 1
		haxeKubaP6zuk = haxeKubaP6zuk.get_parent()
	return haxeQoT2l2Kek

static func kf2HaxeKa5ikSaxeniK2fe() -> void:
	if HaxeWeh2.haxeKa5ikAraqSaxeni:
		return
	var haxeTsef: SceneTree = Engine.get_main_loop() as SceneTree
	if haxeTsef == null:
		return
	HaxeWeh2.haxeKa5ikAraqSaxeni = true
	haxeTsef.process_frame.connect(func() -> void:
		HaxeWeh2.haxeKa5ikAraqSaxeni = false
		HaxeWeh2.kf2HaxeKa5ikQoQun2()
	, CONNECT_ONE_SHOT)

static func kf2HaxeKa5ikSiigawe(tazu: Control, kuba: StyleBoxFlat, ka5ik: StringName, haxeRupa: bool) -> void:
	if tazu == null or not is_instance_valid(tazu):
		return
	var haxeN2kQo: int = tazu.get_instance_id()
	var haxeAraq: Dictionary = HaxeWeh2.haxeKa5ikQoVepabok.get(haxeN2kQo, {})
	if haxeAraq.is_empty():
		haxeAraq = { &"tazu": weakref(tazu), &"kxawaCsara": [], &"habatajii": -1 }
		HaxeWeh2.haxeKa5ikQoVepabok[haxeN2kQo] = haxeAraq
		tazu.resized.connect(func() -> void:
			HaxeWeh2.kf2HaxeKa5ikSaxeniK2fe()
		)
	var haxeNatakatomasai: Array = haxeAraq[&"kxawaCsara"]
	var haxeSakKekN2k: int = -1
	for haxeN2k in range(haxeNatakatomasai.size()):
		if haxeNatakatomasai[haxeN2k][&"kuba"] == kuba:
			haxeSakKekN2k = haxeN2k
			break
	if haxeSakKekN2k < 0:
		haxeNatakatomasai.append({ &"kuba": kuba, &"skexa": ka5ik, &"rupa": haxeRupa })
		haxeSakKekN2k = haxeNatakatomasai.size() - 1
	else:
		haxeNatakatomasai[haxeSakKekN2k][&"skexa"] = ka5ik
		haxeNatakatomasai[haxeSakKekN2k][&"rupa"] = haxeRupa
	if int(haxeAraq[&"habatajii"]) < 0:
		haxeAraq[&"habatajii"] = haxeSakKekN2k
	HaxeWeh2.kf2HaxeKa5ikSaxeniK2fe()

static func kf2HaxeKa5ikQaqun2Pal6(tazu: Control) -> Control:
	var haxeQaqun2Pal6: Control = tazu
	var haxeTafkaqKek: Control = null
	var haxeKubaP6zuk: Node = tazu.get_parent()
	while haxeKubaP6zuk is Control:
		var haxeQoK2fKek: Control = haxeKubaP6zuk as Control
		haxeQaqun2Pal6 = haxeQoK2fKek
		if absf(haxeQoK2fKek.rotation) > 0.0001:
			haxeTafkaqKek = haxeQoK2fKek
		haxeKubaP6zuk = haxeQoK2fKek.get_parent()
	return haxeTafkaqKek if haxeTafkaqKek != null else haxeQaqun2Pal6

static func kf2HaxeKa5ikQoQun2() -> void:
	var haxeCatlaqCsara: Array = HaxeWeh2.haxeKa5ikQoVepabok.keys()
	var haxeAraqHat: Array = []
	for haxeCatlaq in haxeCatlaqCsara:
		var haxeAraq: Dictionary = HaxeWeh2.haxeKa5ikQoVepabok[haxeCatlaq]
		var haxeQoK2fKek: Control = haxeAraq[&"tazu"].get_ref() as Control
		if haxeQoK2fKek == null or not is_instance_valid(haxeQoK2fKek):
			HaxeWeh2.haxeKa5ikQoVepabok.erase(haxeCatlaq)
			continue
		if not haxeQoK2fKek.is_inside_tree() or haxeQoK2fKek.size.x <= 0.0 or haxeQoK2fKek.size.y <= 0.0:
			continue
		var haxeSost2: int = int(haxeAraq[&"habatajii"])
		var haxeNatakatomasai: Array = haxeAraq[&"kxawaCsara"]
		if haxeSost2 < 0 or haxeSost2 >= haxeNatakatomasai.size():
			continue
		var haxeXiila: Dictionary = haxeNatakatomasai[haxeSost2]
		var haxeQoPal6: Vector2 = haxeQoK2fKek.size
		var haxeKuba: StyleBoxFlat = haxeXiila[&"kuba"]
		var haxeQaqun2Pal6: Control = HaxeWeh2.kf2HaxeKa5ikQaqun2Pal6(haxeQoK2fKek)
		var haxeXf: Transform2D = haxeQaqun2Pal6.get_global_transform().affine_inverse() * haxeQoK2fKek.get_global_transform()
		haxeAraqHat.append({
			&"control": haxeQoK2fKek,
			&"kxawaCsara": haxeNatakatomasai,
			&"habatajii": haxeSost2,
			&"size": haxeQoPal6,
			&"raqa": Rect2(haxeXf.origin, haxeQoPal6),
			&"margin": Vector4(haxeKuba.content_margin_left, haxeKuba.content_margin_top, haxeKuba.content_margin_right, haxeKuba.content_margin_bottom),
			&"ciina": HaxeWeh2.kf2HaxeGodotQoT2l2Kek(haxeQoK2fKek),
			&"visible": haxeQoK2fKek.is_visible_in_tree() and haxeQoK2fKek.modulate.a > 0.0,
			&"k2feKek": HaxeWeh2.kf2HaxeKa5ikQoKa5ikHat(haxeXiila[&"skexa"], haxeQoPal6, haxeXiila[&"rupa"]),
		})
	if haxeAraqHat.is_empty():
		return
	haxeAraqHat.sort_custom(func(haxeA: Dictionary, haxeB: Dictionary) -> bool: return int(haxeA[&"ciina"]) > int(haxeB[&"ciina"]) )
	var haxeAraqK2fQoQoK2fKek: Dictionary = {}
	for haxeSak in haxeAraqHat:
		haxeAraqK2fQoQoK2fKek[haxeSak[&"control"].get_instance_id()] = haxeSak
	var haxePiica: Dictionary = {}
	for haxeSak in haxeAraqHat:
		var haxeAlaHat: bool = false
		for haxeR in haxeSak[&"k2feKek"]:
			if float(haxeR) > 0.0:
				haxeAlaHat = true
		if not haxeAlaHat:
			continue
		var haxeKubaP6zuk: Node = haxeSak[&"control"].get_parent()
		while haxeKubaP6zuk != null:
			var haxeKubaP6zukN2kQo: int = haxeKubaP6zuk.get_instance_id()
			if haxeAraqK2fQoQoK2fKek.has(haxeKubaP6zukN2kQo):
				if not haxePiica.has(haxeKubaP6zukN2kQo):
					haxePiica[haxeKubaP6zukN2kQo] = []
				haxePiica[haxeKubaP6zukN2kQo].append(haxeSak)
			haxeKubaP6zuk = haxeKubaP6zuk.get_parent()
	var haxeTol: float = 2.0
	for haxeN2k in range(haxeAraqHat.size()):
		var haxeSak: Dictionary = haxeAraqHat[haxeN2k]
		if not bool(haxeSak[&"visible"]):
			continue
		var haxeQoKa5ikKek: Array = haxeSak[&"k2feKek"]
		var haxeAlaHat: bool = false
		for haxeR in haxeQoKa5ikKek:
			if float(haxeR) > 0.0:
				haxeAlaHat = true
		if not haxeAlaHat:
			continue
		var haxeQoK2fKek: Control = haxeSak[&"control"]
		var haxeWelaLha: Rect2 = haxeSak[&"raqa"]
		var haxeQaqun2Kuba: Vector4 = haxeSak[&"margin"]
		var haxeQoHunaniCtama: float = haxeWelaLha.position.x + haxeQaqun2Kuba.x
		var haxeQoHunaniQoSoza: float = haxeWelaLha.position.y + haxeQaqun2Kuba.y
		var haxeQoHunaniPtama: float = haxeWelaLha.end.x - haxeQaqun2Kuba.z
		var haxeQoHunaniPsaz: float = haxeWelaLha.end.y - haxeQaqun2Kuba.w
		var haxeSakN2kQo: int = haxeQoK2fKek.get_instance_id()
		if not haxePiica.has(haxeSakN2kQo):
			continue
		var haxeSaxeKekCsara: Array = haxePiica[haxeSakN2kQo]
		var haxeTlakak: Array = [-1.0, -1.0, -1.0, -1.0]
		for haxeAlaKek in haxeSaxeKekCsara:
			if not bool(haxeAlaKek[&"visible"]):
				continue
			var haxeAlaKekQoKa5ikKek: Array = haxeAlaKek[&"k2feKek"]
			var haxeAlaKekAlaHat: bool = false
			for haxeR in haxeAlaKekQoKa5ikKek:
				if float(haxeR) > 0.0:
					haxeAlaKekAlaHat = true
			if not haxeAlaKekAlaHat:
				continue
			var haxeOWelaLha: Rect2 = haxeAlaKek[&"raqa"]
			var haxeDxCtama: float = haxeOWelaLha.position.x - haxeWelaLha.position.x
			var haxeDxPtama: float = haxeWelaLha.end.x - haxeOWelaLha.end.x
			var haxeDyQoSoza: float = haxeOWelaLha.position.y - haxeWelaLha.position.y
			var haxeDyPsaz: float = haxeWelaLha.end.y - haxeOWelaLha.end.y
			if absf(haxeOWelaLha.position.x - haxeQoHunaniCtama) <= haxeTol and absf(haxeOWelaLha.position.y - haxeQoHunaniQoSoza) <= haxeTol:
				haxeTlakak[0] = maxf(float(haxeTlakak[0]), float(haxeAlaKekQoKa5ikKek[0]) + minf(haxeDxCtama, haxeDyQoSoza))
			if absf(haxeOWelaLha.end.x - haxeQoHunaniPtama) <= haxeTol and absf(haxeOWelaLha.position.y - haxeQoHunaniQoSoza) <= haxeTol:
				haxeTlakak[1] = maxf(float(haxeTlakak[1]), float(haxeAlaKekQoKa5ikKek[1]) + minf(haxeDxPtama, haxeDyQoSoza))
			if absf(haxeOWelaLha.end.x - haxeQoHunaniPtama) <= haxeTol and absf(haxeOWelaLha.end.y - haxeQoHunaniPsaz) <= haxeTol:
				haxeTlakak[2] = maxf(float(haxeTlakak[2]), float(haxeAlaKekQoKa5ikKek[2]) + minf(haxeDxPtama, haxeDyPsaz))
			if absf(haxeOWelaLha.position.x - haxeQoHunaniCtama) <= haxeTol and absf(haxeOWelaLha.end.y - haxeQoHunaniPsaz) <= haxeTol:
				haxeTlakak[3] = maxf(float(haxeTlakak[3]), float(haxeAlaKekQoKa5ikKek[3]) + minf(haxeDxCtama, haxeDyPsaz))
		for haxeC in range(4):
			if float(haxeTlakak[haxeC]) >= 0.0 and float(haxeTlakak[haxeC]) < float(haxeQoKa5ikKek[haxeC]):
				haxeQoKa5ikKek[haxeC] = haxeTlakak[haxeC]
	for haxeSak in haxeAraqHat:
		var haxeQoK2fKek: Control = haxeSak[&"control"]
		var haxeNatakatomasai: Array = haxeSak[&"kxawaCsara"]
		var haxeSost2: int = int(haxeSak[&"habatajii"])
		var haxeQoPal6: Vector2 = haxeSak[&"size"]
		var haxeK2feCsara: Array = haxeSak[&"k2feKek"]
		for haxeTi in range(haxeNatakatomasai.size()):
			var haxeSakKek: Dictionary = haxeNatakatomasai[haxeTi]
			var haxePal6: Vector2 = kf2HaxeKa5ikPal6(haxeSakKek[&"skexa"], haxeQoPal6, haxeSakKek[&"rupa"]) 
			var haxeQoKa5ikCsara: Array = [float(haxePal6.x), float(haxePal6.y), float(haxePal6.x), float(haxePal6.y)]
			if haxeTi == haxeSost2:
				haxeQoKa5ikCsara = haxeK2feCsara
			var haxeR0: int = int(round(float(haxeQoKa5ikCsara[0])))
			var haxeR1: int = int(round(float(haxeQoKa5ikCsara[1])))
			var haxeR2: int = int(round(float(haxeQoKa5ikCsara[2])))
			var haxeR3: int = int(round(float(haxeQoKa5ikCsara[3])))
			var haxeKuba: StyleBoxFlat = haxeSakKek[&"kuba"]
			if haxeKuba.corner_radius_top_left != haxeR0 or haxeKuba.corner_radius_top_right != haxeR1 or haxeKuba.corner_radius_bottom_right != haxeR2 or haxeKuba.corner_radius_bottom_left != haxeR3:
				haxeKuba.corner_radius_top_left = haxeR0
				haxeKuba.corner_radius_top_right = haxeR1
				haxeKuba.corner_radius_bottom_right = haxeR2
				haxeKuba.corner_radius_bottom_left = haxeR3
				haxeKuba.emit_changed()
		haxeQoK2fKek.queue_redraw()

static func kf2HaxeQoSozanuQo(kanto: StringName) -> StringName:
	if kanto == &"soza": return &"cakaxa"
	if kanto == &"psaz": return &"ksaka"
	return &"sozanu"

static func kf2HaxeQoSozanuQoQaqun2() -> float: return float(HAXE_QAQUN2[&"qaqun2_puf2"])
static func kf2HaxeQoSozanuKantoS2bana() -> float: return float(HAXE_QAQUN2[&"qaqun2_puf2"]) * 3.0
static func kf2HaxeQoSozanuQaqun2Puf2() -> float: return float(HAXE_QAQUN2[&"qaqun2_puf2"]) * 5.0 + float(HAXE_QAQUN2[&"qaqun2_x2x2q"])
static func kf2HaxeQoSozanuWelaKek() -> float: return float(HAXE_QAQUN2[&"qaqun2_puf2"]) * 32.0

static func kf2HaxeQoSozanuRaqa(tazu: Control) -> Vector2:
	var raqa: Vector2 = tazu.size
	if raqa.x <= 0.0 or raqa.y <= 0.0:
		raqa = tazu.get_viewport_rect().size
		if haxeTafkaq == 90.0 or haxeTafkaq == 270.0:
			raqa = Vector2(raqa.y, raqa.x)
	return raqa

static func kf2HaxeQoSozanuM2m2QoPal6(haxeQoK2fKek: Control) -> Vector2:
	var haxeKanta: Control = haxeQoK2fKek.get_node_or_null("haxeSiraq/haxeKanta") as Control
	if haxeKanta == null:
		haxeKanta = haxeQoK2fKek.get_node_or_null("haxeKanta") as Control
	if haxeKanta == null:
		return haxeQoK2fKek.get_combined_minimum_size()
	var haxeKuba: StyleBox = haxeQoK2fKek.get_theme_stylebox(&"panel")
	return haxeKanta.get_combined_minimum_size() + haxeKuba.get_minimum_size()

static func kf2HaxeQoSozanuKuba(kanto: StringName, haxeQoK2fKek: Control = null) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[kf2HaxeQoSozanuQo(kanto)], false, &"", haxeQoK2fKek)

static func kf2HaxeQoSozanuSaxeniKuba(tazu: Control, kanto: StringName, raqa: Vector2, tapu: bool, haxeKekPal6: Vector2 = Vector2.ZERO) -> void:
	var qaqunii: float = kf2HaxeQoSozanuQoQaqun2()
	var kantoQaqunii: float = kf2HaxeQoSozanuQaqun2Puf2()
	var nariisa: float = kf2HaxeQoSozanuKantoS2bana()
	var haxeS2banaPtama: bool = haxeS2banaSaxe == &"rtl"
	var kekPal6: Vector2 = haxeKekPal6 if haxeKekPal6.x > 0.0 or haxeKekPal6.y > 0.0 else kf2HaxeQoSozanuM2m2QoPal6(tazu)
	var liihaSefini: float = maxf(0.0, raqa.x - qaqunii * 2.0)
	var liihaBukii: float = maxf(0.0, raqa.y - qaqunii * 2.0)
	kekPal6.x = minf(kekPal6.x, liihaSefini)
	if kanto == &"soza":
		kekPal6.y = minf(kekPal6.y, liihaBukii)
		tazu.anchor_left = 0.0
		tazu.anchor_right = 1.0
		tazu.anchor_top = 0.0
		tazu.anchor_bottom = 0.0
		tazu.offset_left = qaqunii
		tazu.offset_right = -qaqunii
		tazu.offset_top = qaqunii
		tazu.offset_bottom = qaqunii + kekPal6.y
		tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
		tazu.grow_vertical = Control.GROW_DIRECTION_END
	elif kanto == &"psaz":
		kekPal6.y = minf(kekPal6.y, liihaBukii)
		tazu.anchor_left = 0.0
		tazu.anchor_right = 1.0
		tazu.anchor_top = 1.0
		tazu.anchor_bottom = 1.0
		tazu.offset_left = qaqunii
		tazu.offset_right = -qaqunii
		tazu.offset_bottom = -qaqunii
		tazu.offset_top = tazu.offset_bottom - kekPal6.y
		tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
		tazu.grow_vertical = Control.GROW_DIRECTION_BEGIN
	else:
		var ctamaKanto: bool = (kanto == &"ctama") != haxeS2banaPtama
		tazu.anchor_top = 0.0
		tazu.anchor_bottom = 1.0
		tazu.offset_top = kantoQaqunii
		tazu.offset_bottom = -kantoQaqunii
		if ctamaKanto:
			tazu.anchor_left = 0.0
			tazu.anchor_right = 0.0
			tazu.offset_left = qaqunii
			tazu.offset_right = qaqunii + nariisa
			tazu.grow_horizontal = Control.GROW_DIRECTION_END
		else:
			tazu.anchor_left = 1.0
			tazu.anchor_right = 1.0
			tazu.offset_left = -qaqunii - nariisa
			tazu.offset_right = -qaqunii
			tazu.grow_horizontal = Control.GROW_DIRECTION_BEGIN
		tazu.grow_vertical = Control.GROW_DIRECTION_BOTH
	tazu.clip_contents = true

static func kf2HaxeQoS2banaSozanuKek(haxeQoK61e: String, haxeCa12na: Button) -> float:
	var haxeHaga: Font = haxeCa12na.get_theme_font(&"font")
	if haxeHaga == null: haxeHaga = ThemeDB.fallback_font
	var haxeHagaQoPal6: int = haxeCa12na.get_theme_font_size(&"font_size")
	if haxeHagaQoPal6 <= 0: haxeHagaQoPal6 = 16
	var haxeM2m2W: float = kf2HaxeQoSozanuKantoS2bana() + float(HAXE_QAQUN2[&"qaqun2_x2x2q"])
	var haxeQaqunii: float = kf2HaxeQoSozanuQoQaqun2() + float(HAXE_QAQUN2[&"qaqun2_x2x2q"])
	if haxeTafkaq == 90.0 or haxeTafkaq == 270.0:
		var haxeK61eCsara: PackedStringArray = haxeQoK61e.split(" ", false)
		return maxf(haxeM2m2W, float(haxeK61eCsara.size()) * float(haxeHagaQoPal6) * 1.75 + haxeQaqunii)
	return maxf(haxeM2m2W, haxeHaga.get_string_size(haxeQoK61e, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaQoPal6).x + haxeQaqunii)

static func kf2HaxeQoS2banaSozanuKuba(tazu: Control, raqa: Vector2, haxeKekPal6: Vector2 = Vector2.ZERO) -> void:
	if raqa.x <= 0.0 or raqa.y <= 0.0: return
	var qaqunii: float = kf2HaxeQoSozanuQoQaqun2()
	var miimii: float = kf2HaxeQoSozanuWelaKek()
	var miimiiCepu: bool = raqa.x <= miimii and raqa.x <= raqa.y
	var miimiiTapu: bool = raqa.y <= miimii and raqa.x > raqa.y
	var tafkaq: float = haxeTafkaq
	var kekPal6: Vector2 = haxeKekPal6 if haxeKekPal6.x > 0.0 or haxeKekPal6.y > 0.0 else kf2HaxeQoSozanuM2m2QoPal6(tazu)
	kekPal6.x = minf(kekPal6.x, maxf(0.0, raqa.x - qaqunii * 2.0))
	kekPal6.y = minf(kekPal6.y, maxf(0.0, raqa.y - qaqunii * 2.0))
	if not miimiiCepu and not miimiiTapu:
		tazu.anchor_left = 0.5
		tazu.anchor_right = 0.5
		tazu.anchor_top = 0.5
		tazu.anchor_bottom = 0.5
		tazu.offset_left = -kekPal6.x * 0.5
		tazu.offset_right = kekPal6.x * 0.5
		tazu.offset_top = -kekPal6.y * 0.5
		tazu.offset_bottom = kekPal6.y * 0.5
		tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
		tazu.grow_vertical = Control.GROW_DIRECTION_BOTH
		return
	if miimiiCepu and tafkaq != 270.0 or miimiiTapu and tafkaq == 90.0:
		if miimiiCepu and tafkaq == 90.0:
			tazu.anchor_left = 1.0
			tazu.anchor_right = 1.0
			tazu.anchor_top = 0.0
			tazu.anchor_bottom = 1.0
			tazu.offset_left = -qaqunii - kekPal6.x
			tazu.offset_right = -qaqunii
			tazu.offset_top = qaqunii
			tazu.offset_bottom = -qaqunii
			tazu.grow_horizontal = Control.GROW_DIRECTION_BEGIN
			tazu.grow_vertical = Control.GROW_DIRECTION_BOTH
		else:
			tazu.anchor_left = 0.0
			tazu.anchor_right = 1.0
			tazu.anchor_top = 1.0
			tazu.anchor_bottom = 1.0
			tazu.offset_left = qaqunii
			tazu.offset_right = -qaqunii
			tazu.offset_bottom = -qaqunii
			tazu.offset_top = tazu.offset_bottom - kekPal6.y
			tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
			tazu.grow_vertical = Control.GROW_DIRECTION_BEGIN
		return
	if miimiiTapu and tafkaq == 270.0:
		tazu.anchor_left = 0.0
		tazu.anchor_right = 1.0
		tazu.anchor_top = 0.0
		tazu.anchor_bottom = 0.0
		tazu.offset_left = qaqunii
		tazu.offset_right = -qaqunii
		tazu.offset_top = qaqunii
		tazu.offset_bottom = qaqunii + kekPal6.y
		tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
		tazu.grow_vertical = Control.GROW_DIRECTION_END
		return
	tazu.anchor_left = 0.0
	tazu.anchor_right = 0.0
	tazu.anchor_top = 0.0
	tazu.anchor_bottom = 1.0
	tazu.offset_left = qaqunii
	tazu.offset_right = qaqunii + kekPal6.x
	tazu.offset_top = qaqunii
	tazu.offset_bottom = -qaqunii
	tazu.grow_horizontal = Control.GROW_DIRECTION_END
	tazu.grow_vertical = Control.GROW_DIRECTION_BOTH

static func kf2HaxeQoSozanuQoHunaniK2f(malaaxema: Node) -> void:
	if malaaxema.has_meta(&"haxeC2w2qQoK61eSozanuKek"): return
	if malaaxema is PanelContainer:
		var haxeKanta: Control = malaaxema.get_node_or_null("haxeKanta") as Control
		if haxeKanta != null and haxeKanta.get_parent() == malaaxema:
			var haxeSiraq: ScrollContainer = ScrollContainer.new()
			haxeSiraq.name = "haxeSiraq"
			haxeSiraq.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
			haxeSiraq.vertical_scroll_mode = ScrollContainer.SCROLL_MODE_AUTO
			haxeSiraq.size_flags_horizontal = Control.SIZE_EXPAND_FILL
			haxeSiraq.size_flags_vertical = Control.SIZE_EXPAND_FILL
			malaaxema.remove_child(haxeKanta)
			haxeSiraq.add_child(haxeKanta)
			haxeKanta.size_flags_horizontal = Control.SIZE_EXPAND_FILL
			malaaxema.add_child(haxeSiraq)
	if malaaxema is Label:
		(malaaxema as Label).autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	elif malaaxema is Button:
		(malaaxema as Button).autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		(malaaxema as Button).clip_text = false
	for haxeQoKek in malaaxema.get_children():
		kf2HaxeQoSozanuQoHunaniK2f(haxeQoKek)

static func kf2HaxeRupaSefak(tazu: Control, sefak: StringName, wak: float, l6da: float, tlakakKek: float = 0.0, psazKek: float = 0.0, puf2: float = -1.0) -> void:
	if puf2 < 0.0:
		puf2 = float(HAXE_QAQUN2[&"qaqun2_puf2"])
	var haxeCtama: float = 0.0
	var haxeQoSoza: float = 0.0
	var haxePtama: float = 0.0
	var haxePsaz: float = 0.0
	var haxeSefak: StringName = sefak
	if haxeS2banaSaxe == &"rtl":
		if haxeSefak == &"top-left": haxeSefak = &"top-right"
		elif haxeSefak == &"top-right": haxeSefak = &"top-left"
		elif haxeSefak == &"center-left": haxeSefak = &"center-right"
		elif haxeSefak == &"center-right": haxeSefak = &"center-left"
		elif haxeSefak == &"bottom-left": haxeSefak = &"bottom-right"
		elif haxeSefak == &"bottom-right": haxeSefak = &"bottom-left"
	if haxeSefak == &"top-left":
		tazu.anchor_left = 0.0
		tazu.anchor_right = 0.0
		tazu.anchor_top = 0.0
		tazu.anchor_bottom = 0.0
		haxeCtama = puf2
		haxeQoSoza = puf2
		haxePtama = puf2 + wak
		haxePsaz = puf2 + l6da
	elif haxeSefak == &"top-right":
		tazu.anchor_left = 1.0
		tazu.anchor_right = 1.0
		tazu.anchor_top = 0.0
		tazu.anchor_bottom = 0.0
		haxeCtama = -puf2 - wak
		haxeQoSoza = puf2
		haxePtama = -puf2
		haxePsaz = puf2 + l6da
	elif haxeSefak == &"top-center":
		tazu.anchor_left = 0.5
		tazu.anchor_right = 0.5
		tazu.anchor_top = 0.0
		tazu.anchor_bottom = 0.0
		haxeCtama = -wak * 0.5
		haxeQoSoza = puf2
		haxePtama = wak * 0.5
		haxePsaz = puf2 + l6da
	elif haxeSefak == &"center-left":
		tazu.anchor_left = 0.0
		tazu.anchor_right = 0.0
		tazu.anchor_top = 0.5
		tazu.anchor_bottom = 0.5
		haxeCtama = puf2
		haxeQoSoza = -l6da * 0.5
		haxePtama = puf2 + wak
		haxePsaz = l6da * 0.5
	elif haxeSefak == &"center-right":
		tazu.anchor_left = 1.0
		tazu.anchor_right = 1.0
		tazu.anchor_top = 0.5
		tazu.anchor_bottom = 0.5
		haxeCtama = -puf2 - wak - tlakakKek
		haxeQoSoza = -l6da * 0.5
		haxePtama = -puf2 - tlakakKek
		haxePsaz = l6da * 0.5
	elif haxeSefak == &"bottom-left":
		tazu.anchor_left = 0.0
		tazu.anchor_right = 0.0
		tazu.anchor_top = 1.0
		tazu.anchor_bottom = 1.0
		haxeCtama = puf2
		haxeQoSoza = -puf2 - l6da - psazKek
		haxePtama = puf2 + wak
		haxePsaz = -puf2 - psazKek
	elif haxeSefak == &"bottom-right":
		tazu.anchor_left = 1.0
		tazu.anchor_right = 1.0
		tazu.anchor_top = 1.0
		tazu.anchor_bottom = 1.0
		haxeCtama = -puf2 - wak - tlakakKek
		haxeQoSoza = -puf2 - l6da - psazKek
		haxePtama = -puf2 - tlakakKek
		haxePsaz = -puf2 - psazKek
	elif haxeSefak == &"bottom-center":
		tazu.anchor_left = 0.5
		tazu.anchor_right = 0.5
		tazu.anchor_top = 1.0
		tazu.anchor_bottom = 1.0
		haxeCtama = -wak * 0.5
		haxeQoSoza = -puf2 - l6da - psazKek
		haxePtama = wak * 0.5
		haxePsaz = -puf2 - psazKek
	else:
		tazu.anchor_left = 0.5
		tazu.anchor_right = 0.5
		tazu.anchor_top = 0.5
		tazu.anchor_bottom = 0.5
		haxeCtama = -wak * 0.5
		haxeQoSoza = -l6da * 0.5
		haxePtama = wak * 0.5
		haxePsaz = l6da * 0.5
	tazu.offset_left = haxeCtama
	tazu.offset_top = haxeQoSoza
	tazu.offset_right = haxePtama
	tazu.offset_bottom = haxePsaz
	tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
	tazu.grow_vertical = Control.GROW_DIRECTION_BOTH

static func kf2HaxeQoKuba(qo: Dictionary, haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO, haxeRupa: bool = false) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeQoKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeQoKuba.set_meta(&"haxeT2l2Tanek", qo[&"t2l2"] == true)
	if (kefSefak == &"saxeni" or kefSefak == &"saxe") and qo[&"weh2Saxeni"] != &"":
		haxeQoKuba.bg_color = haxeSkexa[qo[&"weh2Saxeni"]]
	elif kefSefak == &"c2x" and qo[&"weh2C2x"] != &"":
		haxeQoKuba.bg_color = haxeSkexa[qo[&"weh2C2x"]]
	else:
		haxeQoKuba.bg_color = kf2HaxeQoWeh2(qo, haxe1ijesai)
	var haxeCatu5ek: Dictionary = HAXE_CATU5EK[qo[&"catu5ek"]]
	haxeQoKuba.border_color = haxeSkexa[haxeCatu5ek[&"weh2"]]
	haxeQoKuba.set_border_width_all(int(haxeCatu5ek[&"pal6"]))
	var haxeKa5ikKsaka: StringName = qo[&"ka5ik"]
	if kefSefak == &"c2x" and qo[&"ka5ikC2x"] != &"":
		haxeKa5ikKsaka = qo[&"ka5ikC2x"]
	var haxeKa5ik: Vector2 = kf2HaxeKa5ikPal6(haxeKa5ikKsaka, haxeQoPal6, haxeRupa)
	haxeQoKuba.corner_radius_top_left = int(haxeKa5ik.x + 0.5)
	haxeQoKuba.corner_radius_top_right = int(haxeKa5ik.y + 0.5)
	haxeQoKuba.corner_radius_bottom_right = int(haxeKa5ik.x + 0.5)
	haxeQoKuba.corner_radius_bottom_left = int(haxeKa5ik.y + 0.5)
	kf2HaxeKa5ikSiigawe(haxeQoK2fKek, haxeQoKuba, haxeKa5ikKsaka, haxeRupa)
	var haxeKantoQo: Dictionary = (kf2HaxeKantoQo(&"horizontal-tb", &"ltr") if haxeRupa else kf2HaxeKantoQo(haxeC2w2qSaxe, haxeS2banaSaxe))
	var haxeQoQaqun2Hat: Vector4 = kf2HaxeQoQaqun2Hat(
		haxeKantoQo,
		float(HAXE_QAQUN2.get(qo[&"qaqun2SakSaxeni"], 0.0)),
		float(HAXE_QAQUN2.get(qo[&"qaqun2SakTlakak"], 0.0)),
		float(HAXE_QAQUN2.get(qo[&"qaqun2S2banaSaxeni"], 0.0)),
		float(HAXE_QAQUN2.get(qo[&"qaqun2S2banaTlakak"], 0.0)),
	)
	haxeQoKuba.content_margin_top = haxeQoQaqun2Hat.x
	haxeQoKuba.content_margin_right = haxeQoQaqun2Hat.y
	haxeQoKuba.content_margin_bottom = haxeQoQaqun2Hat.z
	haxeQoKuba.content_margin_left = haxeQoQaqun2Hat.w
	return haxeQoKuba

static func kf2HaxeThalaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thala"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeRupaQoKuba(qo: Dictionary, haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(qo, haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6, true)

static func kf2HaxeRupaThalaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thala"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6, true)

static func kf2HaxeRupaCa12naKuba(haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ca12na"], haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6, true)

static func kf2HaxeRupaKsakaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ksaka"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6, true)


static func kf2HaxeCa12naKuba(haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ca12na"], haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeCat2baKuba(haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"cat2ba"], haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeKsakaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ksaka"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeFlakKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"flak"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeFlakKefKekKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO, haxeSaxeni: bool = false) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeKuba.set_meta(&"haxeT2l2Tanek", false)
	haxeKuba.bg_color = Color(0, 0, 0, 0)
	haxeKuba.border_color = haxeSkexa[&"tanek_3ohe"] if haxeSaxeni else haxeSkexa[&"tanek_sost2"]
	haxeKuba.set_border_width_all(int(round(2)))
	var haxeKa5ik: Vector2 = kf2HaxeKa5ikPal6(HAXE_QO[&"flak"][&"ka5ik"], haxeQoPal6)
	haxeKuba.corner_radius_top_left = int(haxeKa5ik.x + 0.5)
	haxeKuba.corner_radius_top_right = int(haxeKa5ik.y + 0.5)
	haxeKuba.corner_radius_bottom_right = int(haxeKa5ik.x + 0.5)
	haxeKuba.corner_radius_bottom_left = int(haxeKa5ik.y + 0.5)
	kf2HaxeKa5ikSiigawe(haxeQoK2fKek, haxeKuba, HAXE_QO[&"flak"][&"ka5ik"], false)
	var haxeKantoQo: Dictionary = kf2HaxeKantoQo(haxeC2w2qSaxe, haxeS2banaSaxe)
	var haxeQaqun2: float = 12
	var haxeQoQaqun2Hat: Vector4 = kf2HaxeQoQaqun2Hat(
		haxeKantoQo,
		haxeQaqun2,
		haxeQaqun2,
		haxeQaqun2,
		haxeQaqun2,
	)
	haxeKuba.content_margin_top = haxeQoQaqun2Hat.x
	haxeKuba.content_margin_right = haxeQoQaqun2Hat.y
	haxeKuba.content_margin_bottom = haxeQoQaqun2Hat.z
	haxeKuba.content_margin_left = haxeQoQaqun2Hat.w
	return haxeKuba

static func kf2HaxeQoS2banaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"sukf2qani"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeVem2QoKubaLha() -> float:
	return float(HAXE_QAQUN2[&"qaqun2_puf2"]) + float(HAXE_QAQUN2[&"qaqun2_x2x2q"]) + float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 2.0

static func kf2HaxeVem2QoKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeVem2Qo: Dictionary = HAXE_QO[&"vem2"]
	var haxeKuba: StyleBoxFlat = kf2HaxeQoKuba(haxeVem2Qo, haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
	haxeKuba.bg_color = haxeSkexa[haxeVem2Qo[&"weh2"]]
	var haxePal6: float = float(HAXE_CATU5EK[haxeVem2Qo[&"catu5ek"]][&"pal6"])
	haxeKuba.set_border_width_all(int(round(haxePal6)))
	var haxeVem2Kanto: float = kf2HaxeVem2QoKubaLha()
	var haxeQaqunii: float = maxf(0.0, (haxeVem2Kanto - haxePal6 * 2.0) / 2.0)
	haxeKuba.content_margin_top = haxeQaqunii
	haxeKuba.content_margin_bottom = haxeQaqunii
	return haxeKuba

static func kf2HaxeVem2QoC2xKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeVem2Kanto: float = kf2HaxeVem2QoKubaLha()
	var haxeKa5ikPal6: float = kf2HaxeRupaKa5ikPal6(HAXE_QO[&"vem2"][&"ka5ik"], Vector2(haxeVem2Kanto, haxeVem2Kanto)).x
	var haxeKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeKuba.bg_color = haxeSkexa[&"kef_geles"]
	haxeKuba.border_color = haxeSkexa[&"kef_geles"]
	haxeKuba.set_border_width_all(0)
	haxeKuba.set_corner_radius_all(int(round(haxeKa5ikPal6)))
	haxeKuba.expand_margin_left = float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 4.0
	haxeKuba.expand_margin_right = haxeKa5ikPal6
	haxeKuba.expand_margin_top = 0.0
	haxeKuba.expand_margin_bottom = 0.0
	return haxeKuba

static func kf2HaxeWeh2Kuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"weh2"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeCab6tem2Kuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"cab6tem2"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeCab6tem2KekKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"cab6tem2Kek"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeCakaxaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"cakaxa"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeSozanuKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"sozanu"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeC2w2qkubaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"c2w2qkuba"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeSakKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"sak"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeSkakefaniKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeKuba.set_meta(&"haxeT2l2Tanek", false)
	haxeKuba.bg_color = haxeSkexa[&"kef_geles"]
	haxeKuba.border_color = haxeSkexa[&"tanek_sost2"]
	haxeKuba.set_border_width_all(int(round(float(HAXE_CATU5EK[&"catu5ek_1"][&"pal6"]))))
	var haxeKa5ikPal6: int = int(round(float(HAXE_QAQUN2[&"qaqun2_m2m2"])))
	haxeKuba.corner_radius_top_left = haxeKa5ikPal6
	haxeKuba.corner_radius_top_right = haxeKa5ikPal6
	haxeKuba.corner_radius_bottom_right = haxeKa5ikPal6
	haxeKuba.corner_radius_bottom_left = haxeKa5ikPal6
	return haxeKuba

static func kf2HaxeThalaN2taseKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thalaN2tase"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)

static func kf2HaxeRupaThalaN2taseKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thalaN2tase"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6, true)

static func kf2HaxeK2feS2banaKekKuba(haxe1ijesai: bool, sukfiiq: bool, haxeQoK2fKek: Control = null) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeKuba.set_meta(&"haxeT2l2Tanek", true)
	haxeKuba.bg_color = haxeSkexa[&"tanek_3ohe"] if sukfiiq else haxeSkexa[&"tanek_sost2"]
	haxeKuba.border_color = haxeSkexa[&"kef_geles"] if sukfiiq else haxeSkexa[&"tanek_sost2"]
	haxeKuba.set_border_width_all(int(HAXE_CATU5EK[&"catu5ek_1"][&"pal6"]))
	var haxeKa5ikPal6: int = int(round(float(HAXE_QAQUN2[&"qaqun2_m2m2"])))
	haxeKuba.corner_radius_top_left = haxeKa5ikPal6
	haxeKuba.corner_radius_top_right = haxeKa5ikPal6
	haxeKuba.corner_radius_bottom_right = haxeKa5ikPal6
	haxeKuba.corner_radius_bottom_left = haxeKa5ikPal6
	return haxeKuba

static func kf2HaxeQoN2kKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeKuba.bg_color = haxeSkexa[&"kef_geles"]
	var haxeKa5ikPal6: int = int(round(float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 2.0))
	haxeKuba.corner_radius_top_left = haxeKa5ikPal6
	haxeKuba.corner_radius_top_right = haxeKa5ikPal6
	haxeKuba.corner_radius_bottom_right = haxeKa5ikPal6
	haxeKuba.corner_radius_bottom_left = haxeKa5ikPal6
	return haxeKuba

static var haxeSkakefani: Dictionary = {}

static func kf2HaxeSkakefaniSaxeni(ca1ara: Dictionary) -> void:
	haxeSkakefani = ca1ara.duplicate()

static func kf2HaxeSkakefani(k61e: String) -> String:
	var haxeKefSkexa: Variant = haxeSkakefani.get(StringName(k61e))
	if haxeKefSkexa == null:
		return k61e
	return str(haxeKefSkexa[1]) if haxeGawe == "en" else str(haxeKefSkexa[0])

static func kf2HaxeVefal() -> void:
	var haxeCa1araKek: ConfigFile = ConfigFile.new()
	if haxeCa1araKek.load("user://haxe.cfg") != OK:
		return
	var haxeC2w2qK2fe: String = str(haxeCa1araKek.get_value("haxe", "haxeC2w2q", "horizontal-tb"))
	if not HAXE_C2W2Q.has(StringName(haxeC2w2qK2fe)):
		haxeC2w2qK2fe = "horizontal-tb"
	haxeC2w2qSaxe = StringName(haxeC2w2qK2fe)
	var haxeS2banaK2fe: StringName = &"rtl" if str(haxeCa1araKek.get_value("haxe", "haxeS2bana", "ltr")) == "rtl" else &"ltr"
	haxeS2banaSaxe = &"rtl" if kf2HaxeC2w2qS2banaK2f(haxeC2w2qSaxe, haxeS2banaK2fe) else &"ltr"
	haxeT2l2Saxe = HAXE_T2L2_TAHAQ if str(haxeCa1araKek.get_value("haxe", "haxeT2l2", "qun2")) == "tahaq" else HAXE_T2L2_QUN2
	haxeT2l2S2yot2baSaxe = HAXE_T2L2_S2YOT2BA_KEK if str(haxeCa1araKek.get_value("haxe", "haxeT2l2S2yot2ba", "t2l2")) == "kek" else HAXE_T2L2_S2YOT2BA_T2L2
	haxeGawe = "en" if str(haxeCa1araKek.get_value("haxe", "haxeGawe", "aih")) == "en" else "aih"

static func kf2HaxeVe3aq() -> void:
	var haxeCa1araKek: ConfigFile = ConfigFile.new()
	haxeCa1araKek.set_value("haxe", "haxeC2w2q", str(haxeC2w2qSaxe))
	haxeCa1araKek.set_value("haxe", "haxeS2bana", str(haxeS2banaSaxe))
	haxeCa1araKek.set_value("haxe", "haxeT2l2", "tahaq" if haxeT2l2Saxe == HAXE_T2L2_TAHAQ else "qun2")
	haxeCa1araKek.set_value("haxe", "haxeT2l2S2yot2ba", "kek" if haxeT2l2S2yot2baSaxe == HAXE_T2L2_S2YOT2BA_KEK else "t2l2")
	haxeCa1araKek.set_value("haxe", "haxeGawe", haxeGawe)
	haxeCa1araKek.save("user://haxe.cfg")

static func kf2HaxeGaweSaxeni(gawe: String) -> void:
	haxeGawe = "en" if gawe == "en" else "aih"
	kf2HaxeVe3aq()

const HAXE_TBO: Dictionary = {
	&"ſן": "ſꞁ",
	&"֭ſɭ": "ſͅɭ",
	&"ͷ̗": "ᴎ̗",
	&"ⰱ": "w̮",
	&"ⱷ̮̀": "ɛ̀",
	&"п́": "ń",
	&"э": "ꜿ",
	&"ц": "𝼐",
	&"ԏ͕": "ɿ͕",
	&"ⲝ": "ᵶ",
}

static func kf2HaxeTbo(k61e: String) -> String:
	var haxeK61e: String = kf2HaxeSkakefani(k61e)
	var sunta: String = ""
	var ruva: int = 0
	var ksakaCa1ara: Array = HAXE_TBO.keys()
	ksakaCa1ara.sort_custom(func(haxeKek, haxeKekTol6): return haxeKek.length() > haxeKekTol6.length())
	while ruva < haxeK61e.length():
		var xekox2q: bool = false
		for ksaka in ksakaCa1ara:
			if haxeK61e.substr(ruva, ksaka.length()) == ksaka:
				sunta += HAXE_TBO[ksaka]
				ruva += ksaka.length()
				xekox2q = true
				break
		if !xekox2q:
			sunta += haxeK61e.substr(ruva, 1)
			ruva += 1
	return sunta

static func kf2HaxeT2l2Nesakfaani() -> Shader:
	var haxeNesakfaani: Shader = Shader.new()
	haxeNesakfaani.code = """
shader_type canvas_item;
uniform sampler2D haxeCafasLko : hint_screen_texture, repeat_disable, filter_linear;
uniform vec2 haxeQoPal6 = vec2(100.0, 100.0);
uniform vec4 haxeQoKa5ikCsara = vec4(0.0);
uniform float haxeRupa = 1.0;
void fragment() {
	vec2 haxeC2ta = SCREEN_PIXEL_SIZE * 90.0;
	vec4 haxeWeh2 = texture(haxeCafasLko, SCREEN_UV) * 0.36;
	haxeWeh2 += (texture(haxeCafasLko, SCREEN_UV + vec2(haxeC2ta.x, 0.0)) + texture(haxeCafasLko, SCREEN_UV - vec2(haxeC2ta.x, 0.0))) * 0.11;
	haxeWeh2 += (texture(haxeCafasLko, SCREEN_UV + vec2(0.0, haxeC2ta.y)) + texture(haxeCafasLko, SCREEN_UV - vec2(0.0, haxeC2ta.y))) * 0.11;
	haxeWeh2 += (texture(haxeCafasLko, SCREEN_UV + vec2(haxeC2ta.x * 2.0, 0.0)) + texture(haxeCafasLko, SCREEN_UV - vec2(haxeC2ta.x * 2.0, 0.0))) * 0.05;
	haxeWeh2 += (texture(haxeCafasLko, SCREEN_UV + vec2(0.0, haxeC2ta.y * 2.0)) + texture(haxeCafasLko, SCREEN_UV - vec2(0.0, haxeC2ta.y * 2.0))) * 0.05;
	vec3 haxeCh2 = mix(haxeWeh2.rgb, COLOR.rgb, COLOR.a);
	float haxeW2d2 = 1.0;
	if (haxeRupa > 0.5) {
		vec2 haxeSost2 = haxeQoPal6 * 0.5;
		vec2 haxeRaqa = UV * haxeQoPal6;
		float haxeKa5ik = haxeRaqa.x < haxeSost2.x ? (haxeRaqa.y < haxeSost2.y ? haxeQoKa5ikCsara.x : haxeQoKa5ikCsara.w) : (haxeRaqa.y < haxeSost2.y ? haxeQoKa5ikCsara.y : haxeQoKa5ikCsara.z);
		vec2 haxeKakoHat = abs(haxeRaqa - haxeSost2) - (haxeSost2 - vec2(haxeKa5ik, haxeKa5ik));
		float haxeKako = length(max(haxeKakoHat, vec2(0.0))) + min(max(haxeKakoHat.x, haxeKakoHat.y), 0.0) - haxeKa5ik;
		haxeW2d2 = 1.0 - smoothstep(-1.0, 1.0, haxeKako);
	}
	COLOR = vec4(haxeCh2, haxeW2d2);
}
"""
	return haxeNesakfaani

static func kf2HaxeT2l2AraqKekWeh2() -> Color:
	if haxeT2l2Saxe == HAXE_T2L2_TAHAQ and haxeT2l2S2yot2baSaxe == HAXE_T2L2_S2YOT2BA_KEK:
		return kf2HaxeKs2buWeh2(false)
	return HAXE_HUNANI[&"tanek_c2c2he"]

static func kf2HaxeT2l2MahaWelaLha(haxeWeh2: Color, haxeRupa: bool = true) -> ColorRect:
	var haxeMahaQoKuba: ColorRect = ColorRect.new()
	haxeMahaQoKuba.color = haxeWeh2
	haxeMahaQoKuba.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var haxeSkekii: ShaderMaterial = ShaderMaterial.new()
	haxeSkekii.shader = kf2HaxeT2l2Nesakfaani()
	haxeSkekii.set_shader_parameter(&"haxeRupa", 1.0 if haxeRupa else 0.0)
	haxeSkekii.set_shader_parameter(&"haxeQoKa5ikCsara", Vector4.ZERO)
	haxeMahaQoKuba.material = haxeSkekii
	return haxeMahaQoKuba

static func kf2HaxeT2l2QoCaqiiqte(tazu: Control) -> StringName:
	if tazu is BaseButton:
		var haxeSaxe: int = (tazu as BaseButton).get_draw_mode()
		if haxeSaxe == BaseButton.DRAW_PRESSED or haxeSaxe == BaseButton.DRAW_HOVER_PRESSED:
			return &"pressed"
		if haxeSaxe == BaseButton.DRAW_HOVER:
			return &"hover"
		if haxeSaxe == BaseButton.DRAW_DISABLED:
			return &"disabled"
		return &"normal"
	if tazu is LineEdit:
		return &"normal"
	if tazu is HSlider:
		return &"slider"
	if tazu is ProgressBar:
		return &"background"
	return &"panel"

static func kf2HaxeT2l2QoK2fKekTanek(tazu: Control) -> bool:
	if not (tazu is Panel or tazu is PanelContainer or tazu is BaseButton or tazu is LineEdit or tazu is HSlider or tazu is ProgressBar):
		return false
	var haxeKuba: StyleBox = tazu.get_theme_stylebox(kf2HaxeT2l2QoCaqiiqte(tazu))
	return haxeKuba != null and haxeKuba.get_meta(&"haxeT2l2Tanek", false) == true

static func kf2HaxeT2l2T2l2KubaVefal(haxeQoK2fKek: Control, hunanu: ColorRect) -> void:
	if not is_instance_valid(haxeQoK2fKek) or not is_instance_valid(hunanu):
		return
	hunanu.position = Vector2.ZERO
	hunanu.size = haxeQoK2fKek.size
	var haxeSkekii: ShaderMaterial = hunanu.material as ShaderMaterial
	if haxeSkekii == null:
		return
	haxeSkekii.set_shader_parameter(&"haxeQoPal6", haxeQoK2fKek.size)
	var haxeKuba: StyleBox = haxeQoK2fKek.get_theme_stylebox(kf2HaxeT2l2QoCaqiiqte(haxeQoK2fKek))
	if haxeKuba is StyleBoxFlat:
		var haxeTapii: StyleBoxFlat = haxeKuba as StyleBoxFlat
		haxeSkekii.set_shader_parameter(&"haxeQoKa5ikCsara", Vector4(float(haxeTapii.corner_radius_top_left), float(haxeTapii.corner_radius_top_right), float(haxeTapii.corner_radius_bottom_right), float(haxeTapii.corner_radius_bottom_left)))
	else:
		haxeSkekii.set_shader_parameter(&"haxeQoKa5ikCsara", Vector4.ZERO)

static func kf2HaxeT2l2MahaQoCa1ara(haxeQoK2fKek: Control, hunanu: ColorRect, haxeQun2S2bana: bool = true) -> Node2D:
	var haxeQoCa1ara: HaxeT2l2MahaQoCa1araSak = HaxeT2l2MahaQoCa1araSak.new()
	haxeQoCa1ara.name = &"haxeT2l2MahaQoKek" if haxeQun2S2bana else &"haxeT2l2MahaQoCa1ara"
	if haxeQun2S2bana:
		haxeQoCa1ara.set_meta(&"haxeT2l2MahaQoKek", true)
	haxeQoCa1ara.show_behind_parent = true
	haxeQoK2fKek.add_child(haxeQoCa1ara)
	haxeQoK2fKek.move_child(haxeQoCa1ara, 0)
	haxeQoCa1ara.add_child(hunanu)
	hunanu.mouse_filter = Control.MOUSE_FILTER_IGNORE
	haxeQoCa1ara.haxeVefal = func() -> void:
		kf2HaxeT2l2T2l2KubaVefal(haxeQoK2fKek, hunanu)
	haxeQoCa1ara.haxeVefal.call_deferred()
	return haxeQoCa1ara

static func kf2HaxeT2l2KubaK2f(haxeT2l2Kuba: Control, tahaq: int, thaweni: int, haxeT2l2T2l2SakKek: Texture2D = null) -> void:
	for haxeQoKek in haxeT2l2Kuba.get_children():
		haxeT2l2Kuba.remove_child(haxeQoKek)
		haxeQoKek.queue_free()
	haxeT2l2Kuba.mouse_filter = Control.MOUSE_FILTER_IGNORE
	haxeT2l2Kuba.set_meta(&"haxeT2l2KubaKek", true)
	if tahaq != HAXE_T2L2_TAHAQ:
		var haxeXabciis: ColorRect = ColorRect.new()
		haxeXabciis.color = HAXE_HUNANI[&"t2l2_geles"]
		haxeXabciis.mouse_filter = Control.MOUSE_FILTER_IGNORE
		haxeT2l2Kuba.add_child(haxeXabciis)
		haxeXabciis.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
		return
	var haxeWelaLha: TextureRect = TextureRect.new()
	haxeWelaLha.mouse_filter = Control.MOUSE_FILTER_IGNORE
	haxeWelaLha.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	haxeWelaLha.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	if haxeT2l2T2l2SakKek != null:
		haxeWelaLha.texture = haxeT2l2T2l2SakKek
	haxeT2l2Kuba.add_child(haxeWelaLha)
	haxeWelaLha.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	if thaweni == HAXE_T2L2_S2YOT2BA_T2L2:
		var haxeXemaNeksaba: BackBufferCopy = BackBufferCopy.new()
		haxeXemaNeksaba.copy_mode = BackBufferCopy.COPY_MODE_VIEWPORT
		haxeT2l2Kuba.add_child(haxeXemaNeksaba)
		var haxeMaha: ColorRect = kf2HaxeT2l2MahaWelaLha(kf2HaxeKs2buWeh2(false), false)
		haxeT2l2Kuba.add_child(haxeMaha)
		haxeMaha.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var haxeXema: BackBufferCopy = BackBufferCopy.new()
	haxeXema.copy_mode = BackBufferCopy.COPY_MODE_VIEWPORT
	haxeT2l2Kuba.add_child(haxeXema)

static func kf2HaxeT2l2AraqFal1iqaiK2f(tsef: Node, cetle: bool, haxeKubaFal1iqai: bool = false) -> void:
	if tsef.has_meta(&"haxeT2l2MahaQoKek") or (tsef is ColorRect and tsef.name == &"haxeT2l2Maha"):
		return
	var haxeQoKekT2l2Kuba: bool = haxeKubaFal1iqai
	if tsef is Control:
		var haxeQoK2fKek: Control = tsef
		for haxeQoKek in haxeQoK2fKek.get_children():
			if haxeQoKek.has_meta(&"haxeT2l2MahaQoKek"):
				haxeQoK2fKek.remove_child(haxeQoKek)
				haxeQoKek.queue_free()
		if haxeQoK2fKek.get_meta(&"haxeT2l2KubaKek", false) != true:
			var haxeT2l2Kuba: bool = kf2HaxeT2l2QoK2fKekTanek(haxeQoK2fKek)
			if cetle and not haxeKubaFal1iqai and haxeT2l2Kuba:
				var haxeMahaWeh2: Color = kf2HaxeKs2buWeh2(false) if haxeT2l2S2yot2baSaxe == HAXE_T2L2_S2YOT2BA_KEK else Color(0, 0, 0, 0)
				var haxeMahaAraqKek: ColorRect = kf2HaxeT2l2MahaWelaLha(haxeMahaWeh2, true)
				haxeMahaAraqKek.name = &"haxeT2l2Maha"
				kf2HaxeT2l2MahaQoCa1ara(haxeQoK2fKek, haxeMahaAraqKek, true)
			if haxeT2l2Kuba:
				haxeQoKekT2l2Kuba = true
	for haxeQoKek2 in tsef.get_children():
		kf2HaxeT2l2AraqFal1iqaiK2f(haxeQoKek2, cetle, haxeQoKekT2l2Kuba)

static func kf2HaxeTom6nu(haxe1ijesai: bool) -> Theme:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeTom6nu: Theme = Theme.new()
	var haxeKefHaga: Font = null
	for haxeK6h6 in ["res://fonts/gawekiif-ligatures.ttf", "res://fonts/gawekiif.ttf", "res://fonts/gawekiif-fallback-a.ttf", "res://fonts/gawekiif-fallback-b.ttf"]:
		if ResourceLoader.exists(haxeK6h6):
			haxeKefHaga = load(haxeK6h6)
			break
	if haxeKefHaga != null:
		haxeTom6nu.default_font = haxeKefHaga
	haxeTom6nu.default_font_size = 14
	var haxeKubaQoPal6: Vector2 = Vector2(200, 160)
	var haxeCa12naPal6: Vector2 = Vector2(160, 48)
	haxeTom6nu.set_stylebox(&"panel", &"PanelContainer", kf2HaxeThalaKuba(haxe1ijesai, null, haxeKubaQoPal6))
	haxeTom6nu.set_stylebox(&"panel", &"Panel", kf2HaxeThalaKuba(haxe1ijesai, null, haxeKubaQoPal6))
	haxeTom6nu.set_stylebox(&"normal", &"Button", kf2HaxeCa12naKuba(haxe1ijesai, &"", null, haxeCa12naPal6))
	haxeTom6nu.set_stylebox(&"hover", &"Button", kf2HaxeCa12naKuba(haxe1ijesai, &"saxeni", null, haxeCa12naPal6))
	haxeTom6nu.set_stylebox(&"pressed", &"Button", kf2HaxeCa12naKuba(haxe1ijesai, &"c2x", null, haxeCa12naPal6))
	haxeTom6nu.set_stylebox(&"focus", &"Button", kf2HaxeCa12naKuba(haxe1ijesai, &"", null, haxeCa12naPal6))
	haxeTom6nu.set_stylebox(&"disabled", &"Button", kf2HaxeCa12naKuba(haxe1ijesai, &"", null, haxeCa12naPal6))
	haxeTom6nu.set_color(&"font_color", &"Button", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_color(&"font_hover_color", &"Button", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_color(&"font_pressed_color", &"Button", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_color(&"font_focus_color", &"Button", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_stylebox(&"normal", &"LineEdit", kf2HaxeCat2baKuba(haxe1ijesai, &"", null, haxeCa12naPal6))
	haxeTom6nu.set_stylebox(&"focus", &"LineEdit", kf2HaxeCat2baKuba(haxe1ijesai, &"saxeni", null, haxeCa12naPal6))
	haxeTom6nu.set_color(&"font_color", &"LineEdit", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_color(&"font_placeholder_color", &"LineEdit", haxeSkexa[&"kef_sost2"])
	haxeTom6nu.set_color(&"font_color", &"Label", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_stylebox(&"panel", &"PopupPanel", kf2HaxeThalaKuba(haxe1ijesai, null, haxeKubaQoPal6))
	haxeTom6nu.set_stylebox(&"panel", &"PopupMenu", kf2HaxeThalaKuba(haxe1ijesai, null, haxeKubaQoPal6))
	haxeTom6nu.set_stylebox(&"hover", &"PopupMenu", kf2HaxeCa12naKuba(haxe1ijesai, &"saxeni", null, Vector2(160, 36)))
	haxeTom6nu.set_stylebox(&"slider", &"HSlider", kf2HaxeVem2QoKuba(haxe1ijesai, null, Vector2(160, 26)))
	haxeTom6nu.set_stylebox(&"grabber_area", &"HSlider", kf2HaxeVem2QoC2xKuba(haxe1ijesai, null, Vector2(160, 26)))
	haxeTom6nu.set_stylebox(&"grabber_area_highlight", &"HSlider", kf2HaxeVem2QoC2xKuba(haxe1ijesai, null, Vector2(160, 26)))
	var haxeVem2KekKubaQoPal6: float = float(HAXE_QAQUN2[&"qaqun2_puf2"]) * 1.0
	var haxeVem2KekKubaQoKa5ik: float = haxeVem2KekKubaQoPal6 / 2.0
	var haxeVem2KekKubaQoCatu5ek: float = float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 2.0
	var haxeVem2KekKubaT2l2Sak: Image = Image.create(int(haxeVem2KekKubaQoPal6), int(haxeVem2KekKubaQoPal6), false, Image.FORMAT_RGBA8)
	for haxeY in int(haxeVem2KekKubaQoPal6):
		for haxeX in int(haxeVem2KekKubaQoPal6):
			var haxeKako: float = Vector2(haxeX + 0.5, haxeY + 0.5).distance_to(Vector2(haxeVem2KekKubaQoKa5ik, haxeVem2KekKubaQoKa5ik))
			if haxeKako > haxeVem2KekKubaQoKa5ik:
				haxeVem2KekKubaT2l2Sak.set_pixel(haxeX, haxeY, Color(0, 0, 0, 0))
			elif haxeKako > haxeVem2KekKubaQoKa5ik - haxeVem2KekKubaQoCatu5ek:
				haxeVem2KekKubaT2l2Sak.set_pixel(haxeX, haxeY, haxeSkexa[&"t2l2_geles"])
			else:
				haxeVem2KekKubaT2l2Sak.set_pixel(haxeX, haxeY, haxeSkexa[&"kef_geles"])
	var haxeVem2KekKuba: ImageTexture = ImageTexture.create_from_image(haxeVem2KekKubaT2l2Sak)
	haxeTom6nu.set_icon(&"grabber", &"HSlider", haxeVem2KekKuba)
	haxeTom6nu.set_icon(&"grabber_highlight", &"HSlider", haxeVem2KekKuba)
	haxeTom6nu.set_stylebox(&"background", &"ProgressBar", kf2HaxeCab6tem2Kuba(haxe1ijesai, null, Vector2(160, 22)))
	haxeTom6nu.set_stylebox(&"fill", &"ProgressBar", kf2HaxeCab6tem2KekKuba(haxe1ijesai, null, Vector2(160, 22)))
	return haxeTom6nu
