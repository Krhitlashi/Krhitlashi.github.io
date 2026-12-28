# ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
class_name HaxeWeh2
extends RefCounted

class HaxeT2l2MahaQoCa1araSak extends Node2D:
	var haxeVefal: Callable
	func kf2HaxeVefal() -> void:
		if haxeVefal.is_valid():
			haxeVefal.call()

class HaxeSiraqKanto extends RefCounted:
	static var haxeCa1ara: Array[WeakRef] = []
	var haxeKanto: int = Vector2.AXIS_Y
	var haxeSiraq: ScrollContainer
	var haxeQaqun2: Vector2 = Vector2.ZERO
	var haxeKekCsara: Dictionary = {}
	var haxeSaxe: bool = false

	static func kf2HaxeS2tosaxHat() -> void:
		haxeCa1ara = haxeCa1ara.filter(func(haxeKef: WeakRef) -> bool: return haxeKef.get_ref() != null)
		for haxeKef in haxeCa1ara:
			haxeKef.get_ref().kf2HaxeS2tosaxKek({})

	static func kf2HaxeK2fHat() -> void:
		for haxeKef in haxeCa1ara:
			var haxeKek: HaxeSiraqKanto = haxeKef.get_ref()
			if haxeKek != null:
				haxeKek.kf2HaxeK2f()

	func kf2HaxeSaxeni() -> void:
		haxeKanto = Vector2.AXIS_Y if haxeSiraq.horizontal_scroll_mode == ScrollContainer.SCROLL_MODE_DISABLED else Vector2.AXIS_X
		for haxeKek in [haxeSiraq.get_h_scroll_bar(), haxeSiraq.get_v_scroll_bar()]:
			haxeKek.value_changed.connect(func(_haxeRaqa: float) -> void: kf2HaxeK2f())
		haxeSiraq.resized.connect(kf2HaxeSaxe)
		(haxeSiraq.get_child(0) as Control).resized.connect(kf2HaxeSaxe)
		haxeCa1ara.append(weakref(self))
		kf2HaxeSaxe()

	func kf2HaxeSaxe() -> void:
		if haxeSaxe:
			return
		haxeSaxe = true
		kf2HaxeK2f.call_deferred()

	func kf2HaxeS2tosaxKek(haxeTlakakCsara: Dictionary) -> void:
		var haxeKekHat: Dictionary = haxeKekCsara
		haxeKekCsara = haxeTlakakCsara
		for haxeCatlaq in haxeKekHat:
			var haxeTazu: Control = instance_from_id(haxeCatlaq) as Control if is_instance_id_valid(haxeCatlaq) else null
			if haxeTazu != null and not haxeTlakakCsara.has(haxeCatlaq):
				haxeTazu.offset_transform_enabled = false
				haxeTazu.modulate.a = 1.0
				_kf2HaxeKubaK2f(haxeTazu, 0.0, 0.0, -1.0)

	func kf2HaxeK2f() -> void:
		haxeSaxe = false
		if not is_instance_valid(haxeSiraq) or haxeSiraq.get_child_count() == 0 or not haxeSiraq.is_visible_in_tree():
			return
		var haxeTlakakCsara: Dictionary = {}
		var haxeKanta: Control = haxeSiraq.get_child(0) as Control
		if haxeKanta.size[haxeKanto] > haxeSiraq.size[haxeKanto] + 0.5:
			_kf2HaxeKekHat(haxeKanta, haxeKanta.position[haxeKanto], haxeQaqun2.x, haxeSiraq.size[haxeKanto] - haxeQaqun2.y, haxeTlakakCsara)
		kf2HaxeS2tosaxKek(haxeTlakakCsara)

	func _kf2HaxeKekHat(haxeTazu: Control, haxeRaqa: float, haxeSaxeni: float, haxeKimexo: float, haxeTlakakCsara: Dictionary) -> void:
		for haxeKek in haxeTazu.get_children():
			if haxeKek is Control and haxeKek.visible:
				_kf2HaxeKek(haxeKek, haxeRaqa + haxeKek.position[haxeKanto], haxeSaxeni, haxeKimexo, haxeTlakakCsara)

	func _kf2HaxeKek(haxeTazu: Control, haxeRaqa: float, haxeSaxeni: float, haxeKimexo: float, haxeTlakakCsara: Dictionary) -> void:
		var haxeLha: float = haxeTazu.size[haxeKanto]
		var haxeKekSaxeni: float = maxf(haxeSaxeni - haxeRaqa, 0.0)
		var haxeKekKimexo: float = minf(haxeKimexo - haxeRaqa, haxeLha)
		var haxeKekLha: float = haxeKekKimexo - haxeKekSaxeni
		if haxeLha <= 0.0 or haxeKekLha >= haxeLha - 0.5 or haxeRaqa > haxeSiraq.size[haxeKanto] or haxeRaqa + haxeLha < 0.0:
			return
		var haxePuf2: float = float(HaxeWeh2.HAXE_QAQUN2[&"qaqun2_puf2"])
		var haxeXez: bool = haxeTazu is Label or haxeTazu is BaseButton or haxeTazu is LineEdit or haxeTazu is Range or haxeTazu is ScrollContainer
		var haxeKuba: bool = HaxeWeh2.haxeKa5ikQoVepabok.has(haxeTazu.get_instance_id()) and not haxeTazu is Range
		if not haxeKuba and not haxeXez and (haxeTazu is Container or haxeLha > haxePuf2 * 4):
			_kf2HaxeKekHat(haxeTazu, haxeRaqa, haxeSaxeni, haxeKimexo, haxeTlakakCsara)
			return
		haxeTlakakCsara[haxeTazu.get_instance_id()] = true
		haxeTazu.offset_transform_enabled = true
		if haxeKekLha <= 0.0:
			haxeTazu.modulate.a = 0.0
			haxeTazu.queue_redraw()
			return
		var haxeM2m2: float = haxeLha
		if haxeKuba:
			haxeM2m2 = minf(haxeLha, haxePuf2 * 2)
			if haxeXez:
				haxeM2m2 = clampf(haxeLha - haxeTazu.get_theme_stylebox(&"normal").get_minimum_size()[haxeKanto], haxeM2m2, haxeLha)
		var haxePal6: float = clampf(haxeKekLha / haxeM2m2, 0.0, 1.0)
		var haxeKantoLha: float = maxf(haxeKekLha, haxeM2m2)
		var haxeSost2: float = (haxeKekSaxeni + haxeKekKimexo) * 0.5
		var haxeKantoSoza: float = (haxeLha - haxeKantoLha) * 0.5 if haxeXez or not haxeKuba else clampf(haxeSost2 - haxeKantoLha * 0.5, 0.0, haxeLha - haxeKantoLha)
		haxeTazu.offset_transform_scale = Vector2.ONE * haxePal6
		var haxeRaqaKek: Vector2 = Vector2.ZERO
		haxeRaqaKek[haxeKanto] = haxeSost2 - haxeLha * 0.5 - (haxeKantoSoza + haxeKantoLha * 0.5 - haxeLha * 0.5) * haxePal6
		haxeTazu.offset_transform_position = haxeRaqaKek
		haxeTazu.modulate.a = haxePal6
		if not haxeKuba:
			return
		var haxePuf2Kek: float = minf(haxeLha, haxePuf2 * 4)
		var haxeKa5ikPal6: float = clampf((haxePuf2Kek - haxeKantoLha) / (haxePuf2Kek - haxeM2m2) if haxePuf2Kek > haxeM2m2 else (1.0 - haxePal6) * 2.0, 0.0, 1.0)
		_kf2HaxeKubaK2f(haxeTazu, haxeKantoSoza, haxeLha - haxeKantoSoza - haxeKantoLha, haxeKa5ikPal6 * haxeKa5ikPal6)
		if not haxeXez:
			var haxeQaqun2Kek: float = minf(float(HaxeWeh2.HAXE_QAQUN2[&"qaqun2_sost2"]), haxeKekLha / 4)
			_kf2HaxeKekHat(haxeTazu, haxeRaqa, haxeRaqa + haxeKekSaxeni + haxeQaqun2Kek if haxeKekSaxeni > 0.0 else haxeSaxeni, haxeRaqa + haxeKekKimexo - haxeQaqun2Kek if haxeKekKimexo < haxeLha else haxeKimexo, haxeTlakakCsara)

	func _kf2HaxeKubaK2f(haxeTazu: Control, haxeSaxeni: float, haxeKimexo: float, haxePal6: float) -> void:
		var haxeAraq: Dictionary = HaxeWeh2.haxeKa5ikQoVepabok.get(haxeTazu.get_instance_id(), {})
		if haxeAraq.is_empty() or haxeTazu is Range:
			return
		var haxeKantoLha: float = haxeTazu.size[haxeKanto] - haxeSaxeni - haxeKimexo
		var haxeSost2: Vector4 = Vector4.ONE * minf(haxeTazu.size[1 - haxeKanto], haxeKantoLha) * 0.5
		for haxeXiila in haxeAraq[&"kxawaCsara"]:
			var haxeKuba: StyleBoxFlat = haxeXiila[&"kuba"].get_ref()
			if haxeKuba == null or not haxeXiila.has(&"ka5ik"):
				continue
			var haxeKa5ik: Vector4 = haxeXiila[&"ka5ik"]
			if haxePal6 >= 0.0:
				var haxeKa5ikHat: float = maxf(haxeKa5ik.x + haxeKa5ik.w, haxeKa5ik.y + haxeKa5ik.z) if haxeKanto == Vector2.AXIS_Y else maxf(haxeKa5ik.x + haxeKa5ik.y, haxeKa5ik.z + haxeKa5ik.w)
				haxeKa5ik = (haxeKa5ik * minf(1.0, haxeKantoLha / maxf(1.0, haxeKa5ikHat))).lerp(haxeSost2, haxePal6)
			haxeKuba.set_block_signals(true)
			haxeKuba.set_expand_margin(SIDE_TOP if haxeKanto == Vector2.AXIS_Y else SIDE_LEFT, -haxeSaxeni)
			haxeKuba.set_expand_margin(SIDE_BOTTOM if haxeKanto == Vector2.AXIS_Y else SIDE_RIGHT, -haxeKimexo)
			HaxeWeh2.kf2HaxeKa5ikK2f(haxeKuba, haxeKa5ik)
			haxeKuba.set_block_signals(false)
		haxeTazu.queue_redraw()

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
const HAXE_CAN2K_W2D2: float = 0.4375
const HAXE_CAN2K_WAK: float = 7
const HAXE_CAN2K_L6DA: float = 2
const HAXE_CAN2K_PET: float = 2
const HAXE_CAN2K_KA5IK: float = 1
const HAXE_KEF_PAL6: Dictionary = { &"ksaka": 48, &"kp6te": 40, &"ksakap2sa": 30, &"ksakat2xa": 21, &"kef": 16, &"niitanu": 12 }
const HAXE_K2F_S2YOT2BA: Dictionary = { &"ca12na": 0.96875, &"flak": 0.9375, &"saxe": 0.875, &"vem2": 1.25 }
const HAXE_K2F_KA5IK: Array[float] = [0.25,0.1,0.25,1]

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
	&"tanek_sost2": Color(0, 0, 0, 0.062745),
	&"tanek_3ohe": Color(0, 0, 0, 0.12549),
	&"tanek_hunani": Color(1, 1, 1, 0.094118),
}

const HAXE_KA5IK: Dictionary = {
	&"ka5ik": [ 0.5, 0.25, 3, 1 ],
	&"c2q": [ 0.5, 0.5, 6, 6 ],
	&"sukf2quthala": [ 0.5, 0.5, 3, 3 ],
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
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
	&"sukf2quthala": {
		&"ksakaLa3os": &"sukf2quthala",
		&"weh2": &"tanek_3ohe",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kef_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_1",
		&"ka5ik": &"sukf2quthala",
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
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"maha": &"",
		&"ks2bu": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"qaqun2SakSaxeni": &"",
		&"qaqun2SakTlakak": &"",
		&"qaqun2S2banaSaxeni": &"",
		&"qaqun2S2banaTlakak": &"",
		&"qaqun2": &"",
		&"pal6Sak": &"32px",
		&"pal6S2bana": &"4px",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"maha": &"",
		&"ks2bu": &"",
		&"kanto": &"",
		&"sefak": &"",
		&"t2l2": false,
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
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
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
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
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
		&"maha": &"",
		&"ks2bu": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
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
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": false,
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
		&"kanto": &"row",
		&"sefak": &"flex-start",
		&"t2l2": true,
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
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
}

static func kf2HaxeC2w2qFal1iqai(c2w2q: StringName) -> Dictionary:
	return HAXE_C2W2Q[c2w2q]

const HAXE_SOZA_K2F: Dictionary = { &"ctamasai": &"ptamasai", &"ptamasai": &"ctamasai", &"soza": &"psaz", &"psaz": &"soza" }

static func kf2HaxeKantoQo(c2w2q: StringName, s2bana: StringName = &"ltr") -> Dictionary:
	var haxeFal1iqai: Dictionary = kf2HaxeC2w2qFal1iqai(c2w2q)
	var haxeK2f: bool = kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)
	return {
		&"c2w2q": c2w2q,
		&"s2bana": s2bana,
		&"sakKanto": haxeFal1iqai[&"sakKanto"],
		&"s2banaKanto": haxeFal1iqai[&"s2banaKanto"],
		&"sakSaxeni": HAXE_SOZA_K2F[haxeFal1iqai[&"soza"]] if haxeK2f else haxeFal1iqai[&"soza"],
		&"sakTlakak": HAXE_SOZA_K2F[haxeFal1iqai[&"psaz"]] if haxeK2f else haxeFal1iqai[&"psaz"],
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
	var haxeSefini: int = (kanta as GridContainer).columns if kanta is GridContainer else 1
	for haxeKek in kanta.get_children():
		kanta.move_child(haxeKek, haxeKek.get_index() % haxeSefini)

static func kf2HaxeKantoK2fKuba(malaaxema: Node, c2w2q: StringName) -> void:
	if malaaxema is VBoxContainer or malaaxema is GridContainer:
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
	if kf2HaxeKantoK2f(c2w2q):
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

static func kf2HaxeC2w2qPsaz(c2w2q: StringName) -> bool:
	return c2w2q in [&"sideways-rl", &"sideways-lr", &"horizontal-bt"]

static func kf2HaxeC2w2qRl(c2w2q: StringName) -> bool:
	return c2w2q == &"vertical-rl" or c2w2q == &"sideways-rl"

static func kf2HaxeC2w2qS2banaK2f(c2w2q: StringName, s2bana: StringName) -> bool:
	return kf2HaxeC2w2qRl(c2w2q) if kf2HaxeC2w2qCepu(c2w2q) else s2bana == &"rtl"

static func kf2HaxeTafkaqCepu() -> bool:
	return haxeTafkaq == 90.0 or haxeTafkaq == 270.0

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
	haxeQoK2fKek.custom_minimum_size = Vector2(208 if not kf2HaxeC2w2qCepu(c2w2q) else 320, 0)
	var haxeKef: Label = kf2HaxeKef("ſɭw ʃᴜ j͑ʃᴜꞇ ʌ ſɭɔ˞ᴜ ſɭᴜ", &"ksakat2xa")
	var haxeCa12na: Button = kf2HaxeCa12na("ſ͔ɭɔ j͐ʃɔɔ˞ ʌ ſɟᴜ ſᶘɹ }ʃᴜ")
	haxeKef.autowrap_mode = TextServer.AUTOWRAP_OFF
	haxeCa12na.autowrap_mode = TextServer.AUTOWRAP_OFF
	var haxeKanta: BoxContainer = kf2HaxeKanta(VBoxContainer.new(), [haxeKef, kf2HaxeCat2ba("j͑ʃɹ ʃᴜ }ʃᴜ"), haxeCa12na])
	haxeQoK2fKek.add_child(haxeKanta)
	var haxeKubaP6zuk: Node = haxeQoK2fKek.get_parent()
	if haxeKubaP6zuk is Control:
		(haxeKubaP6zuk as Control).custom_minimum_size = haxeQoK2fKek.get_combined_minimum_size()
	kf2HaxeKantoK2fKanta(haxeKanta, c2w2q)
	kf2HaxeC2w2qQoK61eKubaK2f(haxeQoK2fKek, haxeTafkaq)

const HAXE_K61E_WEH2_CA1ARA: Array[StringName] = [&"font_color", &"font_shadow_color", &"font_outline_color", &"font_placeholder_color", &"font_hover_color", &"font_pressed_color", &"font_focus_color", &"font_hover_pressed_color", &"font_disabled_color"]

static func kf2HaxeC2w2qQoK61eCiik(tazu: Control, tafkaq: float, cepu: bool = false) -> void:
	if tazu.has_meta(&"haxeC2w2qQoK61eCiik"):
		return
	tazu.set_meta(&"haxeC2w2qQoK61eCiik", true)
	tazu.set_meta(&"haxeC2w2qHagaWeh2", tazu.get_theme_color(&"font_color"))
	tazu.set_meta(&"haxeC2w2qHagaQoK61eKekWeh2", tazu.get_theme_color(&"font_placeholder_color"))
	tazu.set_meta(&"haxeC2w2qHagaQoPal6", tazu.get_theme_font_size(&"font_size"))
	if cepu:
		tazu.add_theme_font_size_override(&"font_size", 1)
	for haxeWeh2Ksaka in HAXE_K61E_WEH2_CA1ARA:
		tazu.add_theme_color_override(haxeWeh2Ksaka, Color.TRANSPARENT)
	var haxeSozanuKek: Control = Control.new()
	haxeSozanuKek.set_script(preload("res://ſɭɘэ ɭʃɔ ſɭɹ ſןɹ.gd"))
	haxeSozanuKek.mouse_filter = Control.MOUSE_FILTER_IGNORE
	haxeSozanuKek.set_meta(&"haxeC2w2qQoK61eSozanuKek", true)
	haxeSozanuKek.set(&"haxe1iq", tazu)
	haxeSozanuKek.set(&"haxeTafkaq", tafkaq)
	haxeSozanuKek.set(&"haxeCepu", cepu)
	tazu.add_child(haxeSozanuKek)
	haxeSozanuKek.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)

static func _kf2HaxeQoK61eCiikKuba(malaaxema: Node, tafkaq: float, cepu: bool) -> void:
	if malaaxema.has_meta(&"haxeC2w2qQoK61eSozanuKek"):
		return
	if malaaxema is Label or malaaxema is Button or malaaxema is LineEdit or malaaxema is TextEdit:
		kf2HaxeC2w2qQoK61eCiik(malaaxema, tafkaq, cepu)
	for haxeQoKek in malaaxema.get_children():
		_kf2HaxeQoK61eCiikKuba(haxeQoKek, tafkaq, cepu)

static func kf2HaxeC2w2qQoK61eKubaK2f(malaaxema: Node, tafkaq: float = -1.0) -> void:
	var haxeQoTafkaq: float = haxeTafkaq if tafkaq < 0.0 else tafkaq
	if haxeQoTafkaq == 90.0 or haxeQoTafkaq == 270.0 or haxeS2banaSaxe == &"rtl":
		_kf2HaxeQoK61eCiikKuba(malaaxema, haxeQoTafkaq, false)

static func kf2HaxeC2w2qQoK61eKubaCepuK2f(malaaxema: Node) -> void:
	_kf2HaxeQoK61eCiikKuba(malaaxema, 0.0, true)

static func kf2HaxeKs2buWeh2(haxe1ijesai: bool) -> Color:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxePsaz: Color = haxeSkexa[&"t2l2_w2d2"]
	return haxePsaz.blend(haxeSkexa[&"tanek_c2c2he"])

static func kf2HaxeQoWeh2(qo: Dictionary, haxe1ijesai: bool) -> Color:
	if qo[&"ks2bu"] != &"":
		return kf2HaxeKs2buWeh2(haxe1ijesai)
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	return haxeSkexa[qo[&"weh2"]]

static func kf2HaxeKa5ikPal6(ka5ik: StringName, haxeQoPal6: Vector2, haxeRupa: bool = false) -> Vector2:
	var haxePal6: Array = HAXE_KA5IK[ka5ik]
	var haxePuf2: float = float(HAXE_QAQUN2[&"qaqun2_puf2"])
	var haxeSefiniAla: bool = haxeQoPal6.x > 0.0 and haxeQoPal6.x < INF
	var haxeL6daAla: bool = haxeQoPal6.y > 0.0 and haxeQoPal6.y < INF
	var haxeQoHat: float = minf(haxeQoPal6.x, haxeQoPal6.y) if haxeSefiniAla and haxeL6daAla else (haxeQoPal6.x if haxeSefiniAla else (haxeQoPal6.y if haxeL6daAla else 0.0))
	var haxeWela: float = minf(haxeQoHat * float(haxePal6[0]), haxePuf2 * float(haxePal6[2]))
	var haxeLha: float = minf(haxeQoHat * float(haxePal6[1]), haxePuf2 * float(haxePal6[3]))
	if not haxeRupa and kf2HaxeTafkaqCepu():
		return Vector2(haxeLha, haxeWela)
	return Vector2(haxeWela, haxeLha)

static func kf2HaxeRupaKa5ikPal6(ka5ik: StringName, haxeQoPal6: Vector2) -> Vector2:
	return kf2HaxeKa5ikPal6(ka5ik, haxeQoPal6, true)

static func kf2HaxeKa5ikQoKa5ikHat(ka5ik: StringName, haxeQoPal6: Vector2, haxeRupa: bool = false) -> Vector4:
	var haxePal6: Vector2 = kf2HaxeKa5ikPal6(ka5ik, haxeQoPal6, haxeRupa)
	return Vector4(haxePal6.x, haxePal6.y, haxePal6.x, haxePal6.y)

static func kf2HaxeKa5ikKubaQo(kuba: StyleBoxFlat) -> Vector4:
	return Vector4(kuba.corner_radius_top_left, kuba.corner_radius_top_right, kuba.corner_radius_bottom_right, kuba.corner_radius_bottom_left)

static func kf2HaxeKa5ikK2f(kuba: StyleBoxFlat, haxeKa5ik: Vector4) -> bool:
	var haxePal6: Vector4 = haxeKa5ik.round()
	if kf2HaxeKa5ikKubaQo(kuba) == haxePal6:
		return false
	kuba.corner_radius_top_left = int(haxePal6.x)
	kuba.corner_radius_top_right = int(haxePal6.y)
	kuba.corner_radius_bottom_right = int(haxePal6.z)
	kuba.corner_radius_bottom_left = int(haxePal6.w)
	return true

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
	if not haxeKa5ikQoVepabok.has(haxeN2kQo):
		haxeKa5ikQoVepabok[haxeN2kQo] = { &"tazu": weakref(tazu), &"kxawaCsara": [] }
		tazu.resized.connect(kf2HaxeKa5ikSaxeniK2fe)
	haxeKa5ikQoVepabok[haxeN2kQo][&"kxawaCsara"].append({ &"kuba": weakref(kuba), &"skexa": ka5ik, &"rupa": haxeRupa })
	kf2HaxeKa5ikSaxeniK2fe()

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
	HaxeSiraqKanto.kf2HaxeS2tosaxHat()
	var haxeAraqHat: Array[Dictionary] = []
	var haxeAraqK2fQoQoK2fKek: Dictionary = {}
	for haxeCatlaq in haxeKa5ikQoVepabok.keys():
		var haxeAraq: Dictionary = haxeKa5ikQoVepabok[haxeCatlaq]
		var haxeQoK2fKek: Control = haxeAraq[&"tazu"].get_ref() as Control
		if haxeQoK2fKek == null:
			haxeKa5ikQoVepabok.erase(haxeCatlaq)
			continue
		haxeAraq[&"kxawaCsara"] = haxeAraq[&"kxawaCsara"].filter(func(haxeXiila: Dictionary) -> bool: return haxeXiila[&"kuba"].get_ref() != null)
		var haxeNatakatomasai: Array = haxeAraq[&"kxawaCsara"]
		var haxeQoPal6: Vector2 = haxeQoK2fKek.size
		if haxeNatakatomasai.is_empty() or not haxeQoK2fKek.is_inside_tree() or haxeQoPal6.x <= 0.0 or haxeQoPal6.y <= 0.0:
			continue
		var haxeXiila: Dictionary = haxeNatakatomasai[0]
		var haxeKuba: StyleBoxFlat = haxeXiila[&"kuba"].get_ref()
		var haxeCaxo: Transform2D = kf2HaxeKa5ikQaqun2Pal6(haxeQoK2fKek).get_global_transform().affine_inverse() * haxeQoK2fKek.get_global_transform()
		var haxeRaqa: Rect2 = Rect2(haxeCaxo.origin, haxeQoPal6)
		var haxeSak: Dictionary = {
			&"control": haxeQoK2fKek,
			&"kxawaCsara": haxeNatakatomasai,
			&"raqa": haxeRaqa,
			&"bana": haxeRaqa.grow_individual(-haxeKuba.content_margin_left, -haxeKuba.content_margin_top, -haxeKuba.content_margin_right, -haxeKuba.content_margin_bottom),
			&"ciina": kf2HaxeGodotQoT2l2Kek(haxeQoK2fKek),
			&"visible": haxeQoK2fKek.is_visible_in_tree() and haxeQoK2fKek.modulate.a > 0.0,
			&"k2feKek": kf2HaxeKa5ikQoKa5ikHat(haxeXiila[&"skexa"], haxeQoPal6, haxeXiila[&"rupa"]),
			&"tsiizo": [],
		}
		haxeAraqHat.append(haxeSak)
		haxeAraqK2fQoQoK2fKek[haxeQoK2fKek] = haxeSak
	haxeAraqHat.sort_custom(func(haxeSaxeni: Dictionary, haxeTlakak: Dictionary) -> bool: return haxeSaxeni[&"ciina"] > haxeTlakak[&"ciina"])
	for haxeSak in haxeAraqHat:
		if not haxeSak[&"visible"] or haxeSak[&"k2feKek"] == Vector4.ZERO:
			continue
		var haxeKubaP6zuk: Node = haxeSak[&"control"].get_parent()
		while haxeKubaP6zuk != null:
			if haxeAraqK2fQoQoK2fKek.has(haxeKubaP6zuk):
				haxeAraqK2fQoQoK2fKek[haxeKubaP6zuk][&"tsiizo"].append(haxeSak)
			haxeKubaP6zuk = haxeKubaP6zuk.get_parent()
	for haxeSak in haxeAraqHat:
		if haxeSak[&"visible"] and not haxeSak[&"tsiizo"].is_empty():
			haxeSak[&"k2feKek"] = _kf2HaxeKa5ikTsiizoK2f(haxeSak)
		var haxeQoK2fKek: Control = haxeSak[&"control"]
		var haxeNatakatomasai: Array = haxeSak[&"kxawaCsara"]
		var haxeKekQo: bool = false
		for haxeN2k in haxeNatakatomasai.size():
			var haxeXiila: Dictionary = haxeNatakatomasai[haxeN2k]
			var haxeKa5ik: Vector4 = haxeSak[&"k2feKek"] if haxeN2k == 0 else kf2HaxeKa5ikQoKa5ikHat(haxeXiila[&"skexa"], haxeQoK2fKek.size, haxeXiila[&"rupa"])
			haxeXiila[&"ka5ik"] = haxeKa5ik
			haxeKekQo = kf2HaxeKa5ikK2f(haxeXiila[&"kuba"].get_ref(), haxeKa5ik) or haxeKekQo
		if haxeKekQo:
			haxeQoK2fKek.queue_redraw()
	HaxeSiraqKanto.kf2HaxeK2fHat()

static func _kf2HaxeKa5ikTsiizoK2f(haxeSak: Dictionary) -> Vector4:
	const HAXE_XEKUXA: float = 2.0
	var haxeRaqa: Rect2 = haxeSak[&"raqa"]
	var haxeBana: Rect2 = haxeSak[&"bana"]
	var haxeKa5ik: Vector4 = haxeSak[&"k2feKek"]
	var haxeTlakak: Vector4 = Vector4(-1.0, -1.0, -1.0, -1.0)
	for haxeAlaKek in haxeSak[&"tsiizo"]:
		var haxeKek: Rect2 = haxeAlaKek[&"raqa"]
		var haxeKa5ikKek: Vector4 = haxeAlaKek[&"k2feKek"]
		for haxeN2k in 4:
			var haxeCtama: bool = haxeN2k == 0 or haxeN2k == 3
			var haxeQoSoza: bool = haxeN2k < 2
			var haxeBanaTapu: float = haxeKek.position.x - haxeBana.position.x if haxeCtama else haxeBana.end.x - haxeKek.end.x
			var haxeBanaCepu: float = haxeKek.position.y - haxeBana.position.y if haxeQoSoza else haxeBana.end.y - haxeKek.end.y
			if absf(haxeBanaTapu) > HAXE_XEKUXA or absf(haxeBanaCepu) > HAXE_XEKUXA:
				continue
			var haxeTapu: float = haxeKek.position.x - haxeRaqa.position.x if haxeCtama else haxeRaqa.end.x - haxeKek.end.x
			var haxeCepu: float = haxeKek.position.y - haxeRaqa.position.y if haxeQoSoza else haxeRaqa.end.y - haxeKek.end.y
			haxeTlakak[haxeN2k] = maxf(haxeTlakak[haxeN2k], haxeKa5ikKek[haxeN2k] + minf(haxeTapu, haxeCepu))
	for haxeN2k in 4:
		if haxeTlakak[haxeN2k] >= 0.0:
			haxeKa5ik[haxeN2k] = minf(haxeKa5ik[haxeN2k], haxeTlakak[haxeN2k])
	return haxeKa5ik

static func kf2HaxeQoSozanuQo(kanto: StringName) -> StringName:
	if kanto == &"soza": return &"cakaxa"
	if kanto == &"psaz": return &"ksaka"
	return &"sozanu"

static func kf2HaxeQoSozanuQoQaqun2() -> float: return float(HAXE_QAQUN2[&"qaqun2_puf2"])
static func kf2HaxeQoSozanuWelaKek() -> float: return float(HAXE_QAQUN2[&"qaqun2_puf2"]) * 32.0

const HAXE_KANTO_CSARA: Array[StringName] = [&"soza", &"ptama", &"psaz", &"ctama"]

static func kf2HaxeQoSozanuCafas(haxePete: Callable) -> Control:
	var haxeCafas: Control = Control.new()
	haxeCafas.layout_direction = Control.LAYOUT_DIRECTION_LTR
	haxeCafas.visible = false
	haxeCafas.gui_input.connect(func(qucal: InputEvent) -> void:
		if qucal is InputEventMouseButton and qucal.pressed:
			haxePete.call()
	)
	return haxeCafas

static func kf2HaxeQoSozanuSaxe(kanto: StringName, haxeRupa: bool, haxeCa1ara: Array) -> PanelContainer:
	var haxeQoSozanu: PanelContainer = PanelContainer.new()
	var haxeKuba: StyleBoxFlat = kf2HaxeThalaN2taseKuba(false, haxeQoSozanu)
	_kf2HaxeQaqun2K2f(haxeKuba, _kf2HaxeQoQaqun2(HAXE_QO[kf2HaxeQoSozanuQo(kanto)], kf2HaxeKantoQo(haxeC2w2qSaxe, haxeS2banaSaxe)))
	haxeQoSozanu.add_theme_stylebox_override(&"panel", haxeKuba)
	haxeQoSozanu.layout_direction = Control.LAYOUT_DIRECTION_LTR
	kf2HaxeSozanuMahaK2f(haxeQoSozanu)
	haxeQoSozanu.visible = false
	var haxeKanta: BoxContainer = kf2HaxeKanta(VBoxContainer.new(), haxeCa1ara)
	haxeKanta.name = "haxeKanta"
	haxeKanta.size_flags_vertical = Control.SIZE_EXPAND_FILL
	haxeKanta.alignment = BoxContainer.ALIGNMENT_END if kf2HaxeKantoK2f(haxeC2w2qSaxe) else BoxContainer.ALIGNMENT_BEGIN
	var haxeSiraq: ScrollContainer = kf2HaxeSiraq(haxeKanta)
	haxeSiraq.name = "haxeSiraq"
	haxeSiraq.layout_direction = Control.LAYOUT_DIRECTION_RTL if haxeS2banaSaxe == &"rtl" else Control.LAYOUT_DIRECTION_LTR
	haxeQoSozanu.add_child(haxeSiraq)
	kf2HaxeSiraqKantoK2f(haxeSiraq)
	var haxeSefakK2f: Callable = func() -> void: kf2HaxeQoSozanuSefakK2f(haxeQoSozanu, kanto, haxeRupa)
	haxeKanta.minimum_size_changed.connect(haxeSefakK2f, CONNECT_DEFERRED)
	haxeQoSozanu.tree_entered.connect(func() -> void: haxeQoSozanu.get_parent().resized.connect(haxeSefakK2f))
	haxeQoSozanu.visibility_changed.connect(haxeSefakK2f)
	return haxeQoSozanu

static func kf2HaxeQoSozanuSefakK2f(haxeQoSozanu: PanelContainer, kanto: StringName, haxeRupa: bool) -> void:
	if not is_instance_valid(haxeQoSozanu) or not haxeQoSozanu.is_visible_in_tree():
		return
	var haxeRaqa: Vector2 = (haxeQoSozanu.get_parent() as Control).size
	var haxeCaxema: Vector2 = haxeQoSozanu.get_viewport_rect().size
	var haxeKanto: StringName = kanto
	if kanto == &"sukf2qani" and minf(haxeCaxema.x, haxeCaxema.y) <= kf2HaxeQoSozanuWelaKek():
		haxeKanto = &"psaz" if haxeCaxema.x <= haxeCaxema.y else &"ctama"
	elif not haxeRupa and haxeS2banaSaxe == &"rtl" and kanto in [&"ctama", &"ptama"]:
		haxeKanto = &"ptama" if kanto == &"ctama" else &"ctama"
	var haxeN2k: int = HAXE_KANTO_CSARA.find(haxeKanto)
	if haxeN2k >= 0:
		haxeKanto = HAXE_KANTO_CSARA[posmod(haxeN2k - int(haxeTafkaq / 90.0), 4)]
	kf2HaxeSefiniK2f(haxeQoSozanu, haxeKanto in [&"soza", &"psaz"])
	var qaqunii: float = kf2HaxeQoSozanuQoQaqun2()
	var haxeKanta: Control = haxeQoSozanu.get_node("haxeSiraq/haxeKanta") as Control
	var haxePal6: Vector2 = (haxeKanta.get_combined_minimum_size() + haxeQoSozanu.get_theme_stylebox(&"panel").get_minimum_size()).min((haxeRaqa - Vector2.ONE * qaqunii * 2.0).max(Vector2.ZERO))
	if haxeN2k < 0:
		_kf2HaxeRaqaK2f(haxeQoSozanu, Vector2.ONE * 0.5, Vector2.ONE * 0.5, Rect2(haxePal6 * -0.5, haxePal6))
	else:
		_kf2HaxeKantoRaqaK2f(haxeQoSozanu, haxeKanto, qaqunii, haxePal6)

static func kf2HaxeKefSefini(haxeKek: Control) -> float:
	if not (haxeKek is Label or haxeKek is Button):
		return haxeKek.custom_minimum_size.x
	var haxePal6: int = haxeKek.get_theme_font_size(&"font_size")
	var haxeSefini: float = float(haxeKek.text.split(" ", false).size() * haxePal6) * 1.75 if kf2HaxeTafkaqCepu() else haxeKek.get_theme_font(&"font").get_string_size(haxeKek.text, HORIZONTAL_ALIGNMENT_LEFT, -1, haxePal6).x + 1.0
	return haxeSefini + haxeKek.get_theme_stylebox(&"normal").get_minimum_size().x

static func kf2HaxeSefiniK2f(malaaxema: Node, haxeTapu: bool) -> void:
	if malaaxema is Label or malaaxema is Button:
		malaaxema.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART if haxeTapu else TextServer.AUTOWRAP_OFF
		malaaxema.clip_text = not haxeTapu
		malaaxema.custom_minimum_size.x = 0.0 if haxeTapu else kf2HaxeKefSefini(malaaxema)
	for haxeQoKek in malaaxema.get_children():
		kf2HaxeSefiniK2f(haxeQoKek, haxeTapu)
	if haxeTapu and malaaxema.has_meta(&"haxeKantaTapu"):
		kf2HaxeKantaTapuK2f(malaaxema)

static func _kf2HaxeRaqaK2f(tazu: Control, saxeni: Vector2, kimexo: Vector2, raqa: Rect2) -> void:
	tazu.anchor_left = saxeni.x
	tazu.anchor_top = saxeni.y
	tazu.anchor_right = kimexo.x
	tazu.anchor_bottom = kimexo.y
	tazu.offset_left = raqa.position.x
	tazu.offset_top = raqa.position.y
	tazu.offset_right = raqa.end.x
	tazu.offset_bottom = raqa.end.y
	tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH if saxeni.x != kimexo.x or saxeni.x == 0.5 else (Control.GROW_DIRECTION_END if saxeni.x == 0.0 else Control.GROW_DIRECTION_BEGIN)
	tazu.grow_vertical = Control.GROW_DIRECTION_BOTH if saxeni.y != kimexo.y or saxeni.y == 0.5 else (Control.GROW_DIRECTION_END if saxeni.y == 0.0 else Control.GROW_DIRECTION_BEGIN)

static func _kf2HaxeKantoRaqaK2f(tazu: Control, kanto: StringName, qaqunii: float, pal6: Vector2) -> void:
	match kanto:
		&"soza":
			_kf2HaxeRaqaK2f(tazu, Vector2.ZERO, Vector2.RIGHT, Rect2(qaqunii, qaqunii, -qaqunii * 2.0, pal6.y))
		&"psaz":
			_kf2HaxeRaqaK2f(tazu, Vector2.DOWN, Vector2.ONE, Rect2(qaqunii, -qaqunii - pal6.y, -qaqunii * 2.0, pal6.y))
		&"ctama":
			_kf2HaxeRaqaK2f(tazu, Vector2.ZERO, Vector2.DOWN, Rect2(qaqunii, qaqunii, pal6.x, -qaqunii * 2.0))
		_:
			_kf2HaxeRaqaK2f(tazu, Vector2.RIGHT, Vector2.ONE, Rect2(-qaqunii - pal6.x, qaqunii, pal6.x, -qaqunii * 2.0))

static func kf2HaxeSiraqKantoK2f(haxeSiraq: ScrollContainer, haxeQaqun2: Vector2 = Vector2.ZERO) -> void:
	var haxeKanto: HaxeSiraqKanto = HaxeSiraqKanto.new()
	haxeKanto.haxeSiraq = haxeSiraq
	haxeKanto.haxeQaqun2 = haxeQaqun2
	haxeSiraq.set_meta(&"haxeSiraqKanto", haxeKanto)
	haxeKanto.kf2HaxeSaxeni()

static func kf2HaxeSiraq(haxeKek: Control, haxeTapu: bool = false) -> ScrollContainer:
	var haxeSiraq: ScrollContainer = ScrollContainer.new()
	haxeSiraq.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_SHOW_NEVER if haxeTapu else ScrollContainer.SCROLL_MODE_DISABLED
	haxeSiraq.vertical_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED if haxeTapu else ScrollContainer.SCROLL_MODE_SHOW_NEVER
	haxeSiraq.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	haxeSiraq.size_flags_vertical = Control.SIZE_EXPAND_FILL
	haxeKek.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	haxeSiraq.add_child(haxeKek)
	return haxeSiraq

static func kf2HaxeSiraqTapu(haxeCa1ara: Array) -> ScrollContainer:
	var haxeKanta: BoxContainer = kf2HaxeKanta(HBoxContainer.new(), haxeCa1ara)
	var haxeSiraq: ScrollContainer = kf2HaxeSiraq(haxeKanta, true)
	haxeSiraq.ready.connect(func() -> void:
		kf2HaxeSefiniK2f(haxeKanta, false)
		if haxeSiraq.is_layout_rtl():
			haxeSiraq.set_deferred(&"scroll_horizontal", 1 << 20)
	)
	kf2HaxeSiraqKantoK2f(haxeSiraq)
	return haxeSiraq

static func kf2HaxeKanta(haxeKanta: BoxContainer, haxeCa1ara: Array = []) -> BoxContainer:
	haxeKanta.add_theme_constant_override(&"separation", int(float(HAXE_QAQUN2[&"qaqun2_x2x2q"])))
	haxeKanta.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	for haxeKek in haxeCa1ara:
		haxeKanta.add_child(haxeKek)
	return haxeKanta

static func kf2HaxeKubaKek(haxeKsaka: StringName, haxeKek: Control = null) -> PanelContainer:
	var haxeKuba: PanelContainer = PanelContainer.new()
	haxeKuba.add_theme_stylebox_override(&"panel", kf2HaxeQoKuba(HAXE_QO[haxeKsaka], false, &"", haxeKuba))
	if haxeKek != null:
		haxeKuba.add_child(haxeKek)
	return haxeKuba

static func kf2HaxeThala(haxeCa1ara: Array = []) -> PanelContainer:
	return kf2HaxeKubaKek(&"thala", kf2HaxeKanta(VBoxContainer.new(), haxeCa1ara))

static func kf2HaxeThalaHate(haxeCa1ara: Array) -> BoxContainer:
	for haxeKek in haxeCa1ara:
		haxeKek.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	return kf2HaxeKanta(HBoxContainer.new(), haxeCa1ara)

static func kf2HaxeKantaTapu(haxeCa1ara: Array) -> BoxContainer:
	var haxeKanta: BoxContainer = kf2HaxeKanta(HBoxContainer.new(), haxeCa1ara)
	haxeKanta.alignment = BoxContainer.ALIGNMENT_CENTER
	haxeKanta.set_meta(&"haxeKantaTapu", true)
	haxeKanta.resized.connect(kf2HaxeKantaTapuK2f.bind(haxeKanta))
	return haxeKanta

static func kf2HaxeKantaTapuK2f(haxeKanta: BoxContainer) -> void:
	var haxeSefiniCsara: Array[float] = []
	var haxeSefini: float = float(HAXE_QAQUN2[&"qaqun2_x2x2q"]) * (haxeKanta.get_child_count() - 1)
	for haxeKek in haxeKanta.get_children():
		var haxeKekSefini: float = kf2HaxeKefSefini(haxeKek)
		haxeSefiniCsara.append(haxeKekSefini)
		haxeSefini += haxeKekSefini
	for haxeN2k in haxeSefiniCsara.size():
		var haxeKek: Control = haxeKanta.get_child(haxeN2k)
		if not (haxeKek is Label or haxeKek is Button):
			continue
		haxeKek.custom_minimum_size.x = haxeSefiniCsara[haxeN2k] if haxeSefini <= haxeKanta.size.x + 1.0 else 0.0
		haxeKek.size_flags_horizontal = Control.SIZE_SHRINK_CENTER if haxeSefini <= haxeKanta.size.x + 1.0 else Control.SIZE_EXPAND_FILL

static func kf2HaxeKef(haxeK61e: String, haxeKsaka: StringName = &"kef") -> Label:
	var haxeKef: Label = Label.new()
	haxeKef.text = kf2HaxeTbo(haxeK61e)
	haxeKef.add_theme_font_size_override(&"font_size", HAXE_KEF_PAL6[haxeKsaka])
	haxeKef.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	haxeKef.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	haxeKef.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	haxeKef.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return haxeKef

static func _kf2HaxeK2fKa5ik(haxeVem2: float) -> float:
	var haxeSaxeni: float = 0.0
	var haxeKimexo: float = 1.0
	for haxeN2k in 12:
		var haxeSost2: float = (haxeSaxeni + haxeKimexo) * 0.5
		if bezier_interpolate(0.0, HAXE_K2F_KA5IK[0], HAXE_K2F_KA5IK[2], 1.0, haxeSost2) < haxeVem2:
			haxeSaxeni = haxeSost2
		else:
			haxeKimexo = haxeSost2
	return bezier_interpolate(0.0, HAXE_K2F_KA5IK[1], HAXE_K2F_KA5IK[3], 1.0, haxeSaxeni)

static func kf2HaxeK2f(tazu: Control, pse12: StringName, haxeK2fCsara: Array, haxeTlakak: Callable = Callable(), haxeKsaka: StringName = &"haxeK2f") -> void:
	if tazu.has_meta(haxeKsaka):
		tazu.get_meta(haxeKsaka).kill()
		tazu.remove_meta(haxeKsaka)
	if not tazu.is_inside_tree() or DisplayServer.accessibility_should_reduce_animation() == 1:
		for haxeKek in haxeK2fCsara:
			if haxeKek is Callable:
				haxeKek.call(1.0)
			else:
				tazu.set_indexed(haxeKek[0], haxeKek[1])
		if haxeTlakak.is_valid():
			haxeTlakak.call()
		return
	var haxeK2f: Tween = tazu.create_tween().set_parallel(true)
	for haxeKek in haxeK2fCsara:
		if haxeKek is Callable:
			haxeK2f.tween_method(func(haxeVem2: float) -> void: haxeKek.call(_kf2HaxeK2fKa5ik(haxeVem2)), 0.0, 1.0, HAXE_PSE12[pse12])
		else:
			haxeK2f.tween_property(tazu, haxeKek[0], haxeKek[1], HAXE_PSE12[pse12]).set_custom_interpolator(_kf2HaxeK2fKa5ik)
	if haxeTlakak.is_valid():
		haxeK2f.finished.connect(haxeTlakak)
	tazu.set_meta(haxeKsaka, haxeK2f)

static func kf2HaxeC2xPal6K2f(tazu: Control, haxeC2x: bool, haxeKsaka: StringName = &"ca12na") -> void:
	if not tazu.get_meta(&"haxeC2x", false):
		if not haxeC2x or tazu.offset_transform_enabled:
			return
		tazu.offset_transform_position = Vector2.ZERO
		tazu.offset_transform_scale = Vector2.ONE
		tazu.offset_transform_enabled = true
		tazu.set_meta(&"haxeC2x", true)
	kf2HaxeK2f(tazu, &"pse12_m2m2", [["offset_transform_scale", Vector2.ONE * (float(HAXE_K2F_S2YOT2BA[haxeKsaka]) if haxeC2x else 1.0)]], func() -> void:
		if not haxeC2x:
			tazu.set_meta(&"haxeC2x", false)
			tazu.offset_transform_enabled = false
			HaxeSiraqKanto.kf2HaxeK2fHat()
	)

static func kf2HaxeWeh2K2f(tazu: Control, haxeSaxe: StyleBoxFlat, kuba: StyleBoxFlat, pse12: StringName) -> void:
	if haxeSaxe == null or kuba == null or haxeSaxe == kuba:
		return
	if not kuba.has_meta(&"haxeWeh2"):
		kuba.set_meta(&"haxeWeh2", [kuba.bg_color, kuba.border_color])
	var haxeSaxeniWeh2: Array = [haxeSaxe.bg_color, haxeSaxe.border_color]
	var haxeTlakakWeh2: Array = kuba.get_meta(&"haxeWeh2")
	var haxeWeh2K2f: Callable = func(haxeVem2: float) -> void:
		kuba.set_block_signals(true)
		kuba.bg_color = haxeSaxeniWeh2[0].lerp(haxeTlakakWeh2[0], haxeVem2)
		kuba.border_color = haxeSaxeniWeh2[1].lerp(haxeTlakakWeh2[1], haxeVem2)
		kuba.set_block_signals(false)
		tazu.queue_redraw()
	haxeWeh2K2f.call(0.0)
	kf2HaxeK2f(tazu, pse12, [haxeWeh2K2f], Callable(), &"haxeWeh2K2f")

static func kf2HaxeKubaK2f(tazu: Control, kuba: StyleBoxFlat, pse12: StringName) -> void:
	var haxeSaxe: StyleBoxFlat = tazu.get_theme_stylebox(&"panel") as StyleBoxFlat if tazu.has_theme_stylebox_override(&"panel") else null
	tazu.add_theme_stylebox_override(&"panel", kuba)
	kf2HaxeWeh2K2f(tazu, haxeSaxe, kuba, pse12)

static func _kf2HaxeCa12naWeh2K2f(haxeCa12na: Button) -> void:
	var haxeKuba: StyleBoxFlat = haxeCa12na.get_theme_stylebox(kf2HaxeT2l2QoCaqiiqte(haxeCa12na)) as StyleBoxFlat
	var haxeSaxe: StyleBoxFlat = haxeCa12na.get_meta(&"haxeKuba")
	haxeCa12na.set_meta(&"haxeKuba", haxeKuba)
	kf2HaxeWeh2K2f(haxeCa12na, haxeSaxe, haxeKuba, &"pse12_m2m2")

static func kf2HaxeSukfiiqK2f(haxeCa12na: Button, haxeSukfiiq: bool) -> void:
	haxeCa12na.set_pressed_no_signal(haxeSukfiiq)
	_kf2HaxeCa12naWeh2K2f(haxeCa12na)

static func kf2HaxeThaweniK2f(tazu: Control, haxeSaxeni: bool) -> void:
	if tazu.get_meta(&"haxeSaxeni", tazu.visible) == haxeSaxeni:
		return
	tazu.set_meta(&"haxeSaxeni", haxeSaxeni)
	var haxeHunani: float = 0.00390625
	if haxeSaxeni and not tazu.visible:
		tazu.modulate.a = haxeHunani
		tazu.visible = true
		if tazu.is_inside_tree():
			for haxeN2k in 3:
				await tazu.get_tree().process_frame
		if not tazu.get_meta(&"haxeSaxeni"):
			return
		tazu.offset_transform_scale = Vector2.ONE * haxeHunani
	tazu.offset_transform_enabled = true
	var haxePal6: float = 1.0 if haxeSaxeni else haxeHunani
	kf2HaxeK2f(tazu, &"pse12_sost2", [["offset_transform_scale", Vector2.ONE * haxePal6], ["modulate:a", haxePal6]], func() -> void:
		tazu.visible = haxeSaxeni
		tazu.offset_transform_enabled = false
		kf2HaxeKa5ikSaxeniK2fe()
	)

static func kf2HaxeSaxeK2f(tazu: Control) -> void:
	tazu.offset_transform_scale = Vector2.ONE * float(HAXE_K2F_S2YOT2BA[&"saxe"])
	tazu.modulate.a = float(HAXE_K2F_S2YOT2BA[&"saxe"])
	tazu.offset_transform_enabled = true
	kf2HaxeK2f(tazu, &"pse12_sost2", [["offset_transform_scale", Vector2.ONE], ["modulate:a", 1.0]], func() -> void:
		tazu.offset_transform_enabled = false
		kf2HaxeKa5ikSaxeniK2fe()
	)

static func kf2HaxeFlakHate(haxeKek: Control) -> Control:
	var haxeFlakHate: Control = Control.new()
	var haxeKantoK2f: bool = kf2HaxeKantoK2f(haxeC2w2qSaxe)
	haxeFlakHate.clip_contents = true
	haxeFlakHate.visible = false
	haxeFlakHate.add_child(haxeKek)
	haxeKek.set_anchors_preset(Control.PRESET_BOTTOM_WIDE if haxeKantoK2f else Control.PRESET_TOP_WIDE)
	haxeKek.grow_vertical = Control.GROW_DIRECTION_BEGIN if haxeKantoK2f else Control.GROW_DIRECTION_END
	haxeKek.offset_top = float(HAXE_QAQUN2[&"qaqun2_x2x2q"]) * (-1.0 if haxeKantoK2f else 1.0)
	haxeKek.offset_bottom = haxeKek.offset_top
	haxeKek.minimum_size_changed.connect(func() -> void:
		if haxeFlakHate.get_meta(&"haxeSaxeni", false):
			kf2HaxeFlakHateK2f(haxeFlakHate, true)
	, CONNECT_DEFERRED)
	return haxeFlakHate

static func kf2HaxeFlakHateK2f(haxeFlakHate: Control, haxeSaxeni: bool) -> void:
	haxeFlakHate.set_meta(&"haxeSaxeni", haxeSaxeni)
	if haxeSaxeni and not haxeFlakHate.visible:
		haxeFlakHate.modulate.a = 0.0
		haxeFlakHate.visible = true
		for haxeN2k in 2:
			await haxeFlakHate.get_tree().process_frame
		if not haxeFlakHate.get_meta(&"haxeSaxeni"):
			return
	var haxeL6da: float = (haxeFlakHate.get_child(0) as Control).get_combined_minimum_size().y + float(HAXE_QAQUN2[&"qaqun2_x2x2q"]) if haxeSaxeni else 0.0
	kf2HaxeK2f(haxeFlakHate, &"pse12_sost2", [["custom_minimum_size:y", haxeL6da], ["modulate:a", float(haxeSaxeni)]], func() -> void: haxeFlakHate.visible = haxeSaxeni)

static func kf2HaxeVem2K2f(haxeVem2: HSlider) -> HSlider:
	var haxeKek: TextureRect = TextureRect.new()
	haxeKek.mouse_filter = Control.MOUSE_FILTER_IGNORE
	haxeKek.visible = false
	haxeVem2.add_child(haxeKek)
	var haxeRaqaK2f: Callable = func(_haxePal6: float) -> void:
		var haxeRaqa: float = 1.0 - haxeVem2.ratio if haxeVem2.is_layout_rtl() else haxeVem2.ratio
		haxeKek.position = (haxeVem2.size - haxeKek.size) * Vector2(haxeRaqa, 0.5)
	haxeVem2.value_changed.connect(haxeRaqaK2f)
	haxeVem2.drag_started.connect(func() -> void:
		haxeKek.texture = haxeVem2.get_theme_icon(&"grabber")
		haxeKek.size = haxeKek.texture.get_size()
		haxeKek.pivot_offset = haxeKek.size * 0.5
		haxeRaqaK2f.call(0.0)
		haxeKek.visible = true
		kf2HaxeK2f(haxeKek, &"pse12_sost2", [["scale", Vector2.ONE * float(HAXE_K2F_S2YOT2BA[&"vem2"])]])
	)
	haxeVem2.drag_ended.connect(func(_haxeKimexo: bool) -> void:
		kf2HaxeK2f(haxeKek, &"pse12_sost2", [["scale", Vector2.ONE]], func() -> void: haxeKek.visible = false)
	)
	return haxeVem2

static func kf2HaxeCa12naK2f(haxeCa12na: Button, haxeKsaka: StringName = &"ca12na", haxeRupa: bool = false, haxeSukfiiq: bool = false) -> Button:
	for haxeSefak in [[&"normal", &""], [&"hover", &"saxe"], [&"pressed", &"c2x"]]:
		haxeCa12na.add_theme_stylebox_override(haxeSefak[0], kf2HaxeQoKuba(HAXE_QO[haxeKsaka], false, &"c2x" if haxeSukfiiq else haxeSefak[1], haxeCa12na, Vector2.ZERO, haxeRupa))
	if not haxeCa12na.has_meta(&"haxeKuba"):
		for haxeC2x in [true, false]:
			(haxeCa12na.button_down if haxeC2x else haxeCa12na.button_up).connect(kf2HaxeC2xPal6K2f.bind(haxeCa12na, haxeC2x))
		for haxeSak in [haxeCa12na.button_down, haxeCa12na.button_up, haxeCa12na.mouse_entered, haxeCa12na.mouse_exited]:
			haxeSak.connect(_kf2HaxeCa12naWeh2K2f.bind(haxeCa12na), CONNECT_DEFERRED)
	haxeCa12na.set_meta(&"haxeKuba", haxeCa12na.get_theme_stylebox(kf2HaxeT2l2QoCaqiiqte(haxeCa12na)))
	return haxeCa12na

static func kf2HaxeCa12na(haxeK61e: String, haxePete: Callable = Callable(), haxeKsaka: StringName = &"ca12na", haxeRupa: bool = false) -> Button:
	var haxeCa12na: Button = Button.new()
	haxeCa12na.text = kf2HaxeTbo(haxeK61e)
	haxeCa12na.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	haxeCa12na.custom_minimum_size = Vector2(0, 56)
	if haxePete.is_valid():
		haxeCa12na.pressed.connect(haxePete)
	return kf2HaxeCa12naK2f(haxeCa12na, haxeKsaka, haxeRupa)

static func kf2HaxeSukfiiq(haxeK61e: String, haxeSukfiiq: bool, haxePete: Callable = Callable(), haxeKsaka: StringName = &"ca12na") -> Button:
	var haxeCa12na: Button = kf2HaxeCa12na(haxeK61e, haxePete, haxeKsaka)
	haxeCa12na.toggle_mode = true
	kf2HaxeSukfiiqK2f(haxeCa12na, haxeSukfiiq)
	return haxeCa12na

static func kf2HaxeCat2ba(haxeK61e: String) -> LineEdit:
	var haxeCat2ba: LineEdit = LineEdit.new()
	haxeCat2ba.placeholder_text = kf2HaxeTbo(haxeK61e)
	haxeCat2ba.alignment = HORIZONTAL_ALIGNMENT_CENTER
	haxeCat2ba.custom_minimum_size = Vector2(0, 56)
	haxeCat2ba.add_theme_stylebox_override(&"normal", kf2HaxeCat2baKuba(false, &"", haxeCat2ba))
	haxeCat2ba.add_theme_stylebox_override(&"focus", kf2HaxeCat2baKuba(false, &"saxeni", haxeCat2ba))
	return haxeCat2ba

static func kf2HaxeRupaSefak(tazu: Control, sefak: StringName, wak: float, l6da: float, tlakakKek: float = 0.0, psazKek: float = 0.0, puf2: float = -1.0) -> void:
	if puf2 < 0.0:
		puf2 = float(HAXE_QAQUN2[&"qaqun2_puf2"])
	var haxeKekCsara: PackedStringArray = String(sefak).split("-")
	var haxeRtl: bool = haxeS2banaSaxe == &"rtl"
	var haxeNek2: float = 0.0 if haxeKekCsara.has("top") else tlakakKek
	var haxeCtamaSai: bool = haxeKekCsara.has("right" if haxeRtl else "left")
	var haxePtamaSai: bool = haxeKekCsara.has("left" if haxeRtl else "right")
	var haxeSaxeni: Vector2 = Vector2(0.5, 0.5)
	var haxeRaqa: Vector2 = Vector2(wak, l6da) * -0.5
	if haxeCtamaSai:
		haxeSaxeni.x = 0.0
		haxeRaqa.x = puf2 + (haxeNek2 if haxeRtl else 0.0)
	elif haxePtamaSai:
		haxeSaxeni.x = 1.0
		haxeRaqa.x = -puf2 - wak - (0.0 if haxeRtl else haxeNek2)
	if haxeKekCsara.has("top"):
		haxeSaxeni.y = 0.0
		haxeRaqa.y = puf2
	elif haxeKekCsara.has("bottom"):
		haxeSaxeni.y = 1.0
		haxeRaqa.y = -puf2 - l6da - psazKek
	_kf2HaxeRaqaK2f(tazu, haxeSaxeni, haxeSaxeni, Rect2(haxeRaqa, Vector2(wak, l6da)))
	tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
	tazu.grow_vertical = Control.GROW_DIRECTION_BOTH

static func _kf2HaxeQoQaqun2(qo: Dictionary, kantoQo: Dictionary) -> Vector4:
	return kf2HaxeQoQaqun2Hat(
		kantoQo,
		float(HAXE_QAQUN2.get(qo[&"qaqun2SakSaxeni"], 0.0)),
		float(HAXE_QAQUN2.get(qo[&"qaqun2SakTlakak"], 0.0)),
		float(HAXE_QAQUN2.get(qo[&"qaqun2S2banaSaxeni"], 0.0)),
		float(HAXE_QAQUN2.get(qo[&"qaqun2S2banaTlakak"], 0.0)),
	)

static func _kf2HaxeQaqun2K2f(kuba: StyleBoxFlat, qaqun2: Vector4) -> void:
	kuba.content_margin_top = qaqun2.x
	kuba.content_margin_right = qaqun2.y
	kuba.content_margin_bottom = qaqun2.z
	kuba.content_margin_left = qaqun2.w

static func kf2HaxeQoKuba(qo: Dictionary, haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO, haxeRupa: bool = false) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeQoKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeQoKuba.set_meta(&"haxeT2l2Tanek", qo[&"t2l2"] == true)
	var haxeWeh2Ksaka: StringName = &""
	if kefSefak == &"saxeni" or kefSefak == &"saxe":
		haxeWeh2Ksaka = qo[&"weh2Saxeni"]
	elif kefSefak == &"c2x":
		haxeWeh2Ksaka = qo[&"weh2C2x"]
	haxeQoKuba.bg_color = haxeSkexa[haxeWeh2Ksaka] if haxeWeh2Ksaka != &"" else kf2HaxeQoWeh2(qo, haxe1ijesai)
	var haxeCatu5ek: Dictionary = HAXE_CATU5EK[qo[&"catu5ek"]]
	haxeQoKuba.border_color = haxeSkexa[haxeCatu5ek[&"weh2"]]
	haxeQoKuba.set_border_width_all(int(haxeCatu5ek[&"pal6"]))
	var haxeKa5ikKsaka: StringName = qo[&"ka5ikC2x"] if kefSefak == &"c2x" and qo[&"ka5ikC2x"] != &"" else qo[&"ka5ik"]
	kf2HaxeKa5ikK2f(haxeQoKuba, kf2HaxeKa5ikQoKa5ikHat(haxeKa5ikKsaka, haxeQoPal6, haxeRupa))
	kf2HaxeKa5ikSiigawe(haxeQoK2fKek, haxeQoKuba, haxeKa5ikKsaka, haxeRupa)
	_kf2HaxeQaqun2K2f(haxeQoKuba, _kf2HaxeQoQaqun2(qo, kf2HaxeKantoQo(&"horizontal-tb") if haxeRupa else kf2HaxeKantoQo(haxeC2w2qSaxe, haxeS2banaSaxe)))
	return haxeQoKuba

static func _kf2HaxeQun2Kuba(weh2: Color, catu5ekWeh2: Color, catu5ekPal6: float, ka5ikPal6: float, t2l2: bool = false) -> StyleBoxFlat:
	var haxeKuba: StyleBoxFlat = StyleBoxFlat.new()
	haxeKuba.set_meta(&"haxeT2l2Tanek", t2l2)
	haxeKuba.bg_color = weh2
	haxeKuba.border_color = catu5ekWeh2
	haxeKuba.set_border_width_all(roundi(catu5ekPal6))
	haxeKuba.set_corner_radius_all(roundi(ka5ikPal6))
	return haxeKuba

static func kf2HaxeThalaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thala"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeSukf2quthalaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"sukf2quthala"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeCa12naKuba(haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ca12na"], haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeCat2baKuba(haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"cat2ba"], haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeKsakaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ksaka"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeFlakKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"flak"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeQoS2banaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"sukf2qani"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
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
static func kf2HaxeThalaN2taseKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thalaN2tase"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
static func kf2HaxeRupaThalaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thala"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6, true)
static func kf2HaxeRupaCa12naKuba(haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ca12na"], haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6, true)
static func kf2HaxeRupaKsakaKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"ksaka"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6, true)
static func kf2HaxeRupaThalaN2taseKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(HAXE_QO[&"thalaN2tase"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6, true)

static func kf2HaxeRupaQoKuba(qo: Dictionary, haxe1ijesai: bool, kefSefak: StringName = &"", haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2HaxeQoKuba(qo, haxe1ijesai, kefSefak, haxeQoK2fKek, haxeQoPal6, true)

static func kf2HaxeFlakKefKekKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO, haxeSaxeni: bool = false) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	var haxeKa5ikKsaka: StringName = HAXE_QO[&"flak"][&"ka5ik"]
	var haxeKuba: StyleBoxFlat = _kf2HaxeQun2Kuba(Color.TRANSPARENT, haxeSkexa[&"tanek_3ohe"] if haxeSaxeni else haxeSkexa[&"tanek_sost2"], 2, 0.0)
	kf2HaxeKa5ikK2f(haxeKuba, kf2HaxeKa5ikQoKa5ikHat(haxeKa5ikKsaka, haxeQoPal6))
	kf2HaxeKa5ikSiigawe(haxeQoK2fKek, haxeKuba, haxeKa5ikKsaka, false)
	haxeKuba.set_content_margin_all(12)
	return haxeKuba

static func kf2HaxeVem2QoKubaLha() -> float:
	return float(HAXE_QAQUN2[&"qaqun2_puf2"]) + float(HAXE_QAQUN2[&"qaqun2_x2x2q"]) + float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 2.0

static func kf2HaxeVem2QoKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeKuba: StyleBoxFlat = kf2HaxeQoKuba(HAXE_QO[&"vem2"], haxe1ijesai, &"", haxeQoK2fKek, haxeQoPal6)
	haxeKuba.content_margin_top = kf2HaxeVem2QoKubaLha() / 2.0
	haxeKuba.content_margin_bottom = kf2HaxeVem2QoKubaLha() / 2.0
	return haxeKuba

static func kf2HaxeVem2QoC2xKuba(haxe1ijesai: bool, _haxeQoK2fKek: Control = null, _haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeWeh2: Color = (HAXE_1IJE if haxe1ijesai else HAXE_HUNANI)[&"kef_geles"]
	var haxeVem2QoKa5ik: float = float(HAXE_QAQUN2[&"qaqun2_m2m2"]) + float(HAXE_CATU5EK[HAXE_QO[&"vem2"][&"catu5ek"]][&"pal6"])
	var haxeKa5ikPal6: float = maxf(0.0, kf2HaxeVem2QoKubaLha() - haxeVem2QoKa5ik * 2.0) / 2.0
	var haxeVem2QoRtl: bool = kf2HaxeC2w2qS2banaK2f(haxeC2w2qSaxe, haxeS2banaSaxe)
	var haxeKuba: StyleBoxFlat = _kf2HaxeQun2Kuba(haxeWeh2, haxeWeh2, 0.0, haxeKa5ikPal6)
	haxeKuba.set_expand_margin_all(-haxeVem2QoKa5ik)
	haxeKuba.set_expand_margin(SIDE_LEFT if haxeVem2QoRtl else SIDE_RIGHT, haxeKa5ikPal6)
	return haxeKuba

static func kf2HaxeCab6tem2C2xKuba(haxe1ijesai: bool, haxeQoK2fKek: Control = null, haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeKuba: StyleBoxFlat = kf2HaxeCab6tem2KekKuba(haxe1ijesai, haxeQoK2fKek, haxeQoPal6)
	haxeKuba.set_expand_margin_all(-float(HAXE_QAQUN2[&"qaqun2_m2m2"]) - float(HAXE_CATU5EK[HAXE_QO[&"cab6tem2Kek"][&"catu5ek"]][&"pal6"]))
	return haxeKuba

static func kf2HaxeSkakefaniKuba(haxe1ijesai: bool, _haxeQoK2fKek: Control = null, _haxeQoPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	return _kf2HaxeQun2Kuba(haxeSkexa[&"kef_geles"], haxeSkexa[&"tanek_sost2"], HAXE_CATU5EK[&"catu5ek_1"][&"pal6"], HAXE_QAQUN2[&"qaqun2_m2m2"])

static func kf2HaxeK2feS2banaKekKuba(haxe1ijesai: bool, sukfiiq: bool, _haxeQoK2fKek: Control = null) -> StyleBoxFlat:
	var haxeSkexa: Dictionary = HAXE_1IJE if haxe1ijesai else HAXE_HUNANI
	return _kf2HaxeQun2Kuba(haxeSkexa[&"tanek_3ohe" if sukfiiq else &"tanek_sost2"], haxeSkexa[&"kef_geles" if sukfiiq else &"tanek_sost2"], HAXE_CATU5EK[&"catu5ek_1"][&"pal6"], HAXE_QAQUN2[&"qaqun2_m2m2"], true)

static func kf2HaxeQoN2kKuba(haxe1ijesai: bool, _haxeQoK2fKek: Control = null) -> StyleBoxFlat:
	var haxeWeh2: Color = (HAXE_1IJE if haxe1ijesai else HAXE_HUNANI)[&"kef_geles"]
	return _kf2HaxeQun2Kuba(haxeWeh2, haxeWeh2, 0.0, float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 2.0)

static var haxeSkakefani: Dictionary = {}

static func kf2HaxeSkakefaniSaxeni(ca1ara: Dictionary) -> void:
	haxeSkakefani = ca1ara.duplicate()
	haxeTboCsara.clear()

static func kf2HaxeSkakefani(k61e: String) -> String:
	return haxeSkakefani.get(k61e, k61e) if haxeGawe == "en" else k61e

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

static var haxeTboKsaka: Array = []

static var haxeTboCsara: Dictionary = {}

static func kf2HaxeTbo(k61e: String) -> String:
	var haxeCatlaq: String = haxeGawe + k61e
	if haxeTboCsara.has(haxeCatlaq):
		return haxeTboCsara[haxeCatlaq]
	var haxeK61e: String = kf2HaxeSkakefani(k61e)
	if haxeTboKsaka.is_empty():
		haxeTboKsaka = HAXE_TBO.keys()
		haxeTboKsaka.sort_custom(func(haxeKek, haxeKekTol6): return haxeKek.length() > haxeKekTol6.length())
	var sunta: String = ""
	var ruva: int = 0
	while ruva < haxeK61e.length():
		var xekox2q: bool = false
		for ksaka in haxeTboKsaka:
			if haxeK61e.substr(ruva, ksaka.length()) == ksaka:
				sunta += HAXE_TBO[ksaka]
				ruva += ksaka.length()
				xekox2q = true
				break
		if not xekox2q:
			sunta += haxeK61e[ruva]
			ruva += 1
	if haxeTboCsara.size() >= 1024:
		haxeTboCsara.clear()
	haxeTboCsara[haxeCatlaq] = sunta
	return sunta

static var haxeNesakfaani: Shader = null

static func kf2HaxeT2l2Nesakfaani() -> Shader:
	if haxeNesakfaani != null:
		return haxeNesakfaani
	haxeNesakfaani = Shader.new()
	haxeNesakfaani.code = """
shader_type canvas_item;
uniform sampler2D haxeCafasLko : hint_screen_texture, repeat_disable, filter_linear_mipmap;
uniform vec2 haxeQoPal6 = vec2(100.0, 100.0);
uniform vec4 haxeQoKa5ikCsara = vec4(0.0);
uniform float haxeRupa = 1.0;
uniform float haxeKef = 1.0;
varying float haxeMahaPal6;
void vertex() {
	haxeMahaPal6 = length(CANVAS_MATRIX[0].xy) * 32.0;
}
void fragment() {
	float haxeMahaSak = log2(max(haxeMahaPal6, 1.0)) - 0.5;
	vec4 haxeWeh2 = vec4(0.0);
	float haxeMahaVakokala = 0.0;
	for (int haxeSozaN2k = -2; haxeSozaN2k <= 2; haxeSozaN2k++) {
		for (int haxeCtamaN2k = -2; haxeCtamaN2k <= 2; haxeCtamaN2k++) {
			vec2 haxeC2ta = vec2(float(haxeCtamaN2k), float(haxeSozaN2k)) * 0.75;
			float haxeC2taPal6 = exp(-0.5 * dot(haxeC2ta, haxeC2ta));
			haxeWeh2 += textureLod(haxeCafasLko, SCREEN_UV + haxeC2ta * haxeMahaPal6 * SCREEN_PIXEL_SIZE, haxeMahaSak) * haxeC2taPal6;
			haxeMahaVakokala += haxeC2taPal6;
		}
	}
	haxeWeh2 /= haxeMahaVakokala;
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
	COLOR = vec4(haxeCh2, haxeW2d2 * haxeKef);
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
	haxeMahaQoKuba.layout_direction = Control.LAYOUT_DIRECTION_LTR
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
	var haxeKuba: StyleBoxFlat = haxeQoK2fKek.get_theme_stylebox(kf2HaxeT2l2QoCaqiiqte(haxeQoK2fKek)) as StyleBoxFlat
	var haxeRaqa: Rect2 = Rect2(Vector2.ZERO, haxeQoK2fKek.size)
	if haxeKuba != null and haxeQoK2fKek.offset_transform_enabled:
		haxeRaqa = haxeRaqa.grow_individual(haxeKuba.expand_margin_left, haxeKuba.expand_margin_top, haxeKuba.expand_margin_right, haxeKuba.expand_margin_bottom)
	hunanu.position = haxeRaqa.position
	hunanu.size = haxeRaqa.size
	var haxeSkekii: ShaderMaterial = hunanu.material as ShaderMaterial
	if haxeSkekii == null:
		return
	haxeSkekii.set_shader_parameter(&"haxeQoPal6", haxeRaqa.size)
	haxeSkekii.set_shader_parameter(&"haxeQoKa5ikCsara", kf2HaxeKa5ikKubaQo(haxeKuba) if haxeKuba != null else Vector4.ZERO)
	haxeSkekii.set_shader_parameter(&"haxeKef", haxeQoK2fKek.modulate.a if haxeQoK2fKek.offset_transform_enabled else 1.0)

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
	haxeQoK2fKek.draw.connect(haxeQoCa1ara.kf2HaxeVefal)
	haxeQoCa1ara.kf2HaxeVefal.call_deferred()
	return haxeQoCa1ara

static func kf2HaxeSozanuMahaK2f(tazu: Control) -> void:
	for haxeQoKek in tazu.get_children():
		if haxeQoKek is HaxeT2l2MahaQoCa1araSak:
			tazu.draw.disconnect(haxeQoKek.kf2HaxeVefal)
			tazu.remove_child(haxeQoKek)
			haxeQoKek.queue_free()
	tazu.set_meta(&"haxeSozanuMaha", true)
	var haxeT2l2Hat: bool = haxeT2l2Saxe == HAXE_T2L2_TAHAQ and haxeT2l2S2yot2baSaxe == HAXE_T2L2_S2YOT2BA_T2L2
	var haxeQoCa1ara: Node2D = kf2HaxeT2l2MahaQoCa1ara(tazu, kf2HaxeT2l2MahaWelaLha(Color(0, 0, 0, 0) if haxeT2l2Hat else HAXE_HUNANI[&"t2l2_w2d2"], true), false)
	if haxeT2l2Hat:
		return
	var haxeXema: BackBufferCopy = BackBufferCopy.new()
	haxeXema.copy_mode = BackBufferCopy.COPY_MODE_VIEWPORT
	haxeQoCa1ara.add_child(haxeXema)
	haxeQoCa1ara.move_child(haxeXema, 0)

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
			if haxeQoK2fKek.has_meta(&"haxeSozanuMaha"):
				kf2HaxeSozanuMahaK2f(haxeQoK2fKek)
			elif cetle and not haxeKubaFal1iqai and haxeT2l2Kuba:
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
	haxeTom6nu.default_font_size = 16
	var haxeKubaQoPal6: Vector2 = Vector2(200, 160)
	var haxeCa12naPal6: Vector2 = Vector2(160, 48)
	for haxeKubaKsaka in [&"PanelContainer", &"Panel", &"PopupPanel", &"PopupMenu"]:
		haxeTom6nu.set_stylebox(&"panel", haxeKubaKsaka, kf2HaxeThalaKuba(haxe1ijesai, null, haxeKubaQoPal6))
	var haxeCa12naSefak: Dictionary = { &"normal": &"", &"hover": &"saxeni", &"pressed": &"c2x", &"focus": &"", &"disabled": &"" }
	for haxeSefak in haxeCa12naSefak:
		haxeTom6nu.set_stylebox(haxeSefak, &"Button", kf2HaxeCa12naKuba(haxe1ijesai, haxeCa12naSefak[haxeSefak], null, haxeCa12naPal6))
	for haxeWeh2Ksaka in [&"font_color", &"font_hover_color", &"font_pressed_color", &"font_focus_color"]:
		haxeTom6nu.set_color(haxeWeh2Ksaka, &"Button", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_stylebox(&"normal", &"LineEdit", kf2HaxeCat2baKuba(haxe1ijesai, &"", null, haxeCa12naPal6))
	haxeTom6nu.set_stylebox(&"focus", &"LineEdit", kf2HaxeCat2baKuba(haxe1ijesai, &"saxeni", null, haxeCa12naPal6))
	haxeTom6nu.set_color(&"font_color", &"LineEdit", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_color(&"font_placeholder_color", &"LineEdit", haxeSkexa[&"kef_sost2"])
	haxeTom6nu.set_color(&"font_color", &"Label", haxeSkexa[&"kef_geles"])
	haxeTom6nu.set_stylebox(&"hover", &"PopupMenu", kf2HaxeCa12naKuba(haxe1ijesai, &"saxeni", null, Vector2(160, 36)))
	haxeTom6nu.set_stylebox(&"slider", &"HSlider", kf2HaxeVem2QoKuba(haxe1ijesai, null, Vector2(160, 26)))
	haxeTom6nu.set_stylebox(&"grabber_area", &"HSlider", kf2HaxeVem2QoC2xKuba(haxe1ijesai, null, Vector2(160, 26)))
	haxeTom6nu.set_stylebox(&"grabber_area_highlight", &"HSlider", kf2HaxeVem2QoC2xKuba(haxe1ijesai, null, Vector2(160, 26)))
	var haxeVem2KekKubaQoPal6: float = kf2HaxeVem2QoKubaLha()
	var haxeVem2KekKubaQoKa5ik: float = haxeVem2KekKubaQoPal6 / 2.0
	var haxeVem2KekKubaQoKekKa5ik: float = (float(HAXE_QAQUN2[&"qaqun2_puf2"]) - float(HAXE_QAQUN2[&"qaqun2_m2m2"])) / 2.0
	var haxeVem2KekKubaQoCatu5ek: float = float(HAXE_QAQUN2[&"qaqun2_m2m2"]) / 2.0
	var haxeVem2KekKubaT2l2Sak: Image = Image.create(int(haxeVem2KekKubaQoPal6), int(haxeVem2KekKubaQoPal6), false, Image.FORMAT_RGBA8)
	for haxeSozaN2k in int(haxeVem2KekKubaQoPal6):
		for haxeCtamaN2k in int(haxeVem2KekKubaQoPal6):
			var haxeKako: float = Vector2(haxeCtamaN2k + 0.5, haxeSozaN2k + 0.5).distance_to(Vector2(haxeVem2KekKubaQoKa5ik, haxeVem2KekKubaQoKa5ik))
			if haxeKako > haxeVem2KekKubaQoKekKa5ik:
				haxeVem2KekKubaT2l2Sak.set_pixel(haxeCtamaN2k, haxeSozaN2k, Color(0, 0, 0, 0))
			elif haxeKako > haxeVem2KekKubaQoKekKa5ik - haxeVem2KekKubaQoCatu5ek:
				haxeVem2KekKubaT2l2Sak.set_pixel(haxeCtamaN2k, haxeSozaN2k, haxeSkexa[&"t2l2_geles"])
			else:
				haxeVem2KekKubaT2l2Sak.set_pixel(haxeCtamaN2k, haxeSozaN2k, haxeSkexa[&"kef_geles"])
	var haxeVem2KekKuba: ImageTexture = ImageTexture.create_from_image(haxeVem2KekKubaT2l2Sak)
	haxeTom6nu.set_icon(&"grabber", &"HSlider", haxeVem2KekKuba)
	haxeTom6nu.set_icon(&"grabber_highlight", &"HSlider", haxeVem2KekKuba)
	haxeTom6nu.set_stylebox(&"background", &"ProgressBar", kf2HaxeCab6tem2Kuba(haxe1ijesai, null, Vector2(160, 32)))
	haxeTom6nu.set_stylebox(&"fill", &"ProgressBar", kf2HaxeCab6tem2C2xKuba(haxe1ijesai, null, Vector2(160, 22)))
	return haxeTom6nu
