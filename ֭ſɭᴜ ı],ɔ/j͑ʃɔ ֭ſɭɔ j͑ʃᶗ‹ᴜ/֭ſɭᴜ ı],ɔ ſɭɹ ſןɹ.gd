# ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
class_name Weh2
extends RefCounted

class T2l2Ch2niCsaraSak extends Node2D:
	var vefal: Callable
	func kf2Vefal() -> void:
		if vefal.is_valid():
			vefal.call()

class Ariiba extends Container:
	const M2M2: float = 304.0
	var qaqun2: float = 0.0
	var kantoK2f: bool = false:
		set(saxe):
			kantoK2f = saxe
			queue_sort()
	var _lhaHat: float = 0.0
	var _kantaCsara: Array[int] = []
	var _kantaHate: Vector2 = Vector2.ZERO

	func _get_minimum_size() -> Vector2:
		var sefini: float = 0.0
		for kek in get_children():
			if kek is Control and kek.visible:
				sefini = maxf(sefini, kek.get_combined_minimum_size().x)
		return Vector2(sefini, _lhaHat)

	func _notification(saxe: int) -> void:
		if saxe != NOTIFICATION_SORT_CHILDREN:
			return
		var csara: Array = get_children().filter(func(kek: Node) -> bool: return kek is Control and kek.visible)
		var kantaPal6: int = clampi(int((size.x + qaqun2) / (M2M2 + qaqun2)), 1, maxi(1, csara.size()))
		var wela: float = (size.x - qaqun2 * (kantaPal6 - 1)) / kantaPal6
		var ceme: bool = _kantaCsara.size() == csara.size() and _kantaHate == Vector2(size.x, kantaPal6)
		var lhaCsara: Array[float] = []
		lhaCsara.resize(kantaPal6)
		lhaCsara.fill(0.0)
		if not ceme:
			_kantaCsara.clear()
		_kantaHate = Vector2(size.x, kantaPal6)
		var raqaCsara: Array[float] = []
		for kek in csara:
			if not ceme:
				_kantaCsara.append(lhaCsara.find(lhaCsara.min()))
			var kanta: int = _kantaCsara[raqaCsara.size()]
			kek.size.x = wela
			raqaCsara.append(lhaCsara[kanta])
			lhaCsara[kanta] += kek.get_combined_minimum_size().y + qaqun2
		var hat: float = maxf(0.0, lhaCsara.max() - qaqun2)
		for n2k in csara.size():
			var lha: float = csara[n2k].get_combined_minimum_size().y
			var sefak: float = _kantaCsara[n2k] * (wela + qaqun2)
			fit_child_in_rect(csara[n2k], Rect2(size.x - sefak - wela if is_layout_rtl() else sefak, hat - raqaCsara[n2k] - lha if kantoK2f else raqaCsara[n2k], wela, lha))
		if not is_equal_approx(hat, _lhaHat):
			_lhaHat = hat
			update_minimum_size()

class SiraqKanto extends RefCounted:
	static var csara: Array[WeakRef] = []
	var kanto: int = Vector2.AXIS_Y
	var siraq: ScrollContainer
	var qaqun2: Vector2 = Vector2.ZERO
	var kekCsara: Dictionary = {}
	var saxe: bool = false

	static func kf2S2tosaxHat() -> void:
		csara = csara.filter(func(kef: WeakRef) -> bool: return kef.get_ref() != null)
		for kef in csara:
			kef.get_ref().kf2S2tosaxKek({})

	static func kf2K2fHat() -> void:
		for kef in csara:
			var kek: SiraqKanto = kef.get_ref()
			if kek != null:
				kek.kf2K2f()

	func kf2Saxeni() -> void:
		kanto = Vector2.AXIS_Y if siraq.horizontal_scroll_mode == ScrollContainer.SCROLL_MODE_DISABLED else Vector2.AXIS_X
		for kek in [siraq.get_h_scroll_bar(), siraq.get_v_scroll_bar()]:
			kek.value_changed.connect(func(_raqa: float) -> void: kf2K2f())
		siraq.resized.connect(kf2Saxe)
		(siraq.get_child(0) as Control).resized.connect(kf2Saxe)
		csara.append(weakref(self))
		kf2Saxe()

	func kf2Saxe() -> void:
		if saxe:
			return
		saxe = true
		kf2K2f.call_deferred()

	func kf2S2tosaxKek(tlakakCsara: Dictionary) -> void:
		var kekHat: Dictionary = kekCsara
		kekCsara = tlakakCsara
		for catlaq in kekHat:
			var tazu: Control = instance_from_id(catlaq) as Control if is_instance_id_valid(catlaq) else null
			if tazu != null and not tlakakCsara.has(catlaq):
				tazu.offset_transform_enabled = false
				tazu.modulate.a = 1.0
				_kf2KubaK2f(tazu, 0.0, 0.0, -1.0)

	func kf2K2f() -> void:
		saxe = false
		if not is_instance_valid(siraq) or siraq.get_child_count() == 0 or not siraq.is_visible_in_tree():
			return
		var tlakakCsara: Dictionary = {}
		var kanta: Control = siraq.get_child(0) as Control
		if kanta.size[kanto] > siraq.size[kanto] + 0.5:
			var kantaRaqa: float = kanta.position[kanto]
			_kf2KekHat(kanta, kantaRaqa, qaqun2.x + _kf2SozanuQaqun2(-kantaRaqa, false), siraq.size[kanto] - qaqun2.y - _kf2SozanuQaqun2(kantaRaqa + kanta.size[kanto] - siraq.size[kanto], true), tlakakCsara)
		kf2S2tosaxKek(tlakakCsara)

	func _kf2SozanuQaqun2(raqa: float, psaz: bool) -> float:
		var sozanu: PanelContainer = siraq.get_parent() as PanelContainer
		if sozanu == null or raqa <= 0.0:
			return 0.0
		var soza: Side = (SIDE_BOTTOM if psaz else SIDE_TOP) if kanto == Vector2.AXIS_Y else (SIDE_RIGHT if psaz else SIDE_LEFT)
		var qaqun2Kek: float = sozanu.get_theme_stylebox(&"panel").get_margin(soza)
		return _kf2IitbeQaqun2(sozanu, qaqun2Kek, raqa, psaz) - qaqun2Kek

	func _kf2IitbeQaqun2(tazu: Control, qaqun2Kek: float, raqa: float, psaz: bool) -> float:
		var iitbe: Vector4 = Vector4.ZERO
		for xiila in Weh2.iitbeVepabok.get(tazu.get_instance_id(), { &"kxawaCsara": [] })[&"kxawaCsara"]:
			iitbe = xiila.get(&"iitbe", iitbe)
		var hat: float = (maxf(iitbe.z, iitbe.w) if psaz else maxf(iitbe.x, iitbe.y)) if kanto == Vector2.AXIS_Y else (maxf(iitbe.y, iitbe.z) if psaz else maxf(iitbe.x, iitbe.w))
		if qaqun2Kek <= 0.0 or hat <= qaqun2Kek:
			return qaqun2Kek
		return clampf(hat - sqrt(hat * hat - (hat - qaqun2Kek) * (hat - qaqun2Kek)), qaqun2Kek, qaqun2Kek + maxf(0.0, raqa) * 0.5)

	func _kf2KekHat(tazu: Control, raqa: float, saxeni: float, nekant2: float, tlakakCsara: Dictionary) -> void:
		for kek in tazu.get_children():
			if kek is Control and kek.visible:
				_kf2Kek(kek, raqa + kek.position[kanto], saxeni, nekant2, tlakakCsara)

	func _kf2Kek(tazu: Control, raqa: float, saxeni: float, nekant2: float, tlakakCsara: Dictionary) -> void:
		var lha: float = tazu.size[kanto]
		var kekSaxeni: float = maxf(saxeni - raqa, 0.0)
		var kekNekant2: float = minf(nekant2 - raqa, lha)
		var kekLha: float = kekNekant2 - kekSaxeni
		if lha <= 0.0 or kekLha >= lha - 0.5 or raqa > siraq.size[kanto] or raqa + lha < 0.0:
			return
		var puf2: float = float(Weh2.QAQUN2[&"qaqun2_puf2"])
		var xez: bool = tazu is Label or tazu is BaseButton or tazu is LineEdit or tazu is Range or tazu is ScrollContainer
		var kuba: bool = Weh2.iitbeVepabok.has(tazu.get_instance_id()) and not tazu is Range
		if not kuba and not xez and (tazu is Container or lha > puf2 * 4):
			_kf2KekHat(tazu, raqa, saxeni, nekant2, tlakakCsara)
			return
		tlakakCsara[tazu.get_instance_id()] = true
		tazu.offset_transform_enabled = true
		if kekLha <= 0.0:
			tazu.modulate.a = 0.0
			tazu.queue_redraw()
			return
		var m2m2: float = lha
		if kuba:
			m2m2 = minf(lha, puf2 * 2)
			if xez:
				m2m2 = clampf(lha - tazu.get_theme_stylebox(&"normal").get_minimum_size()[kanto], m2m2, lha)
		var pal6: float = clampf(kekLha / m2m2, 0.0, 1.0)
		var kantoLha: float = maxf(kekLha, m2m2)
		var sost2: float = (kekSaxeni + kekNekant2) * 0.5
		var kantoSoza: float = (lha - kantoLha) * 0.5 if xez or not kuba else clampf(sost2 - kantoLha * 0.5, 0.0, lha - kantoLha)
		tazu.offset_transform_scale = Vector2.ONE * pal6
		var raqaKek: Vector2 = Vector2.ZERO
		raqaKek[kanto] = sost2 - lha * 0.5 - (kantoSoza + kantoLha * 0.5 - lha * 0.5) * pal6
		tazu.offset_transform_position = raqaKek
		tazu.modulate.a = pal6
		if not kuba:
			return
		var puf2Kek: float = minf(lha, puf2 * 4)
		var iitbePal6: float = clampf((puf2Kek - kantoLha) / (puf2Kek - m2m2) if puf2Kek > m2m2 else (1.0 - pal6) * 2.0, 0.0, 1.0)
		_kf2KubaK2f(tazu, kantoSoza, lha - kantoSoza - kantoLha, iitbePal6 * iitbePal6)
		if not xez:
			var sost2Kek: float = float(Weh2.QAQUN2[&"qaqun2_sost2"])
			var qaqun2Hat: float = kekLha / 4
			var sozaKek: float = raqa + kekSaxeni + minf(_kf2IitbeQaqun2(tazu, sost2Kek, kekSaxeni, false), qaqun2Hat) if kekSaxeni > 0.0 else saxeni
			var psazKek: float = raqa + kekNekant2 - minf(_kf2IitbeQaqun2(tazu, sost2Kek, lha - kekNekant2, true), qaqun2Hat) if kekNekant2 < lha else nekant2
			_kf2KekHat(tazu, raqa, sozaKek, psazKek, tlakakCsara)

	func _kf2KubaK2f(tazu: Control, saxeni: float, nekant2: float, pal6: float) -> void:
		var hate: Dictionary = Weh2.iitbeVepabok.get(tazu.get_instance_id(), {})
		if hate.is_empty() or tazu is Range:
			return
		var kantoLha: float = tazu.size[kanto] - saxeni - nekant2
		var sost2: Vector4 = Vector4.ONE * minf(tazu.size[1 - kanto], kantoLha) * 0.5
		for xiila in hate[&"kxawaCsara"]:
			var kuba: StyleBoxFlat = xiila[&"kuba"].get_ref()
			if kuba == null or not xiila.has(&"iitbe"):
				continue
			var iitbe: Vector4 = xiila[&"iitbe"]
			if pal6 >= 0.0:
				var iitbeHat: float = maxf(iitbe.x + iitbe.w, iitbe.y + iitbe.z) if kanto == Vector2.AXIS_Y else maxf(iitbe.x + iitbe.y, iitbe.z + iitbe.w)
				iitbe = (iitbe * minf(1.0, kantoLha / maxf(1.0, iitbeHat))).lerp(sost2, pal6)
			kuba.set_block_signals(true)
			kuba.set_expand_margin(SIDE_TOP if kanto == Vector2.AXIS_Y else SIDE_LEFT, -saxeni)
			kuba.set_expand_margin(SIDE_BOTTOM if kanto == Vector2.AXIS_Y else SIDE_RIGHT, -nekant2)
			Weh2.kf2IitbeK2f(kuba, iitbe)
			kuba.set_block_signals(false)
		tazu.queue_redraw()

static var s2saboni: float = 0.0
static var c2w2qSaxe: StringName = &"horizontal-tb"
static var s2banaSaxe: StringName = &"ltr"
static var gawe: String = "aih"
static var iitbeHateSaxeni: bool = false
static var iitbeVepabok: Dictionary = {}
static var t2l2Saxe: int = 0
static var t2l2S2yot2baSaxe: int = 0
const T2L2_QUN2: int = 0
const T2L2_TAHAQ: int = 1
const T2L2_TAHAQT2L2SAI: int = 2
const T2L2_CSARA: Array[String] = ["qun2", "tahaq", "tahaqt2l2sai"]
const T2L2_S2YOT2BA_T2L2: int = 0
const T2L2_S2YOT2BA_KEK: int = 1
const CH2NI_S2YOT2BA: float = 1.125
const CAN2K_W2D2: float = 0.4375
const CAN2K_WAK: float = 7
const CAN2K_L6DA: float = 2
const CAN2K_PET: float = 2
const CAN2K_IITBE: float = 1
const CA12NA_PAL6: float = 56.0
const KEF_PAL6: Dictionary = { &"ksaka": 48, &"kp6te": 40, &"ksakap2sa": 30, &"ksakat2xa": 21, &"kef": 16, &"niitanu": 12 }
const K2F_S2YOT2BA: Dictionary = { &"ca12na": 0.96875, &"flak": 0.9375, &"saxe": 0.875, &"vem2": 1.25 }
const K2F_FKABE: Array[float] = [0.25,0.1,0.25,1]

const HUNANI: Dictionary = {
	&"t2l2_geles": Color(0, 0, 0, 1),
	&"t2l2_w2d2": Color(0, 0, 0, 0.627451),
	&"kp6te_sweweh2": Color(1, 1, 1, 1),
	&"kp6te_sost2": Color(0.784314, 0.784314, 0.784314, 1),
	&"tanek_c2c2he": Color(1, 1, 1, 0.062745),
	&"tanek_sost2": Color(1, 1, 1, 0.12549),
	&"tanek_3ohe": Color(1, 1, 1, 0.188235),
	&"netanek": Color(0, 0, 0, 0.062745),
}

const TSIJE: Dictionary = {
	&"t2l2_geles": Color(1, 1, 1, 1),
	&"t2l2_w2d2": Color(1, 1, 1, 0.627451),
	&"kp6te_sweweh2": Color(0, 0, 0, 1),
	&"kp6te_sost2": Color(0.282353, 0.282353, 0.282353, 1),
	&"tanek_c2c2he": Color(0, 0, 0, 0.031373),
	&"tanek_sost2": Color(0, 0, 0, 0.062745),
	&"tanek_3ohe": Color(0, 0, 0, 0.12549),
	&"netanek": Color(1, 1, 1, 0.12549),
}

const IITBE: Dictionary = {
	&"iitbe": [ 0.5, 0.25, 3, 1 ],
	&"iitbe_c2q": [ 0.5, 0.5, 6, 6 ],
	&"sukf2qu_thala": [ 0.5, 0.5, 3, 3 ],
	&"iitbe_flak": [ 0.5, 0.375, 3.5, 1.5 ],
}

const QAQUN2: Dictionary = {
	&"qaqun2_puf2": 16,
	&"qaqun2_sost2": 12,
	&"qaqun2_x2x2q": 8,
	&"qaqun2_m2m2": 4,
}

const PSE12: Dictionary = {
	&"pse12_sost2": 0.2336092320164805,
	&"pse12_puf2": 0.467218464032961,
	&"pse12_m2m2": 0.11680461600824026,
}

const CATU5EK: Dictionary = {
	&"catu5ek_xaqa": { &"pal6": 1, &"weh2": &"tanek_sost2" },
	&"catu5ek_p2sa": { &"pal6": 1, &"weh2": &"tanek_3ohe" },
	&"catu5ek_netanek": { &"pal6": 1, &"weh2": &"netanek" },
	&"catu5ek_w2d2": { &"pal6": 1, &"weh2": &"t2l2_w2d2" },
}

const C2W2Q: Dictionary = {
	&"horizontal-tb": {
		&"c2w2q": &"horizontal-tb",
		&"sakKanto": &"tapu",
		&"s2banaKanto": &"cepu",
		&"soza": &"ctamasai",
		&"psaz": &"ptamasai",
		&"saxeni": &"soza",
		&"tlakak": &"psaz",
		&"s2saboni": 0,
	},
	&"horizontal-bt": {
		&"c2w2q": &"horizontal-bt",
		&"sakKanto": &"tapu",
		&"s2banaKanto": &"cepu",
		&"soza": &"psaz",
		&"psaz": &"soza",
		&"saxeni": &"ctamasai",
		&"tlakak": &"ptamasai",
		&"s2saboni": 0,
	},
	&"vertical-rl": {
		&"c2w2q": &"vertical-rl",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"soza",
		&"psaz": &"psaz",
		&"saxeni": &"ptamasai",
		&"tlakak": &"ctamasai",
		&"s2saboni": 90,
	},
	&"vertical-lr": {
		&"c2w2q": &"vertical-lr",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"soza",
		&"psaz": &"psaz",
		&"saxeni": &"ctamasai",
		&"tlakak": &"ptamasai",
		&"s2saboni": 90,
	},
	&"sideways-rl": {
		&"c2w2q": &"sideways-rl",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"soza",
		&"psaz": &"psaz",
		&"saxeni": &"ptamasai",
		&"tlakak": &"ctamasai",
		&"s2saboni": 90,
	},
	&"sideways-lr": {
		&"c2w2q": &"sideways-lr",
		&"sakKanto": &"cepu",
		&"s2banaKanto": &"tapu",
		&"soza": &"psaz",
		&"psaz": &"soza",
		&"saxeni": &"ctamasai",
		&"tlakak": &"ptamasai",
		&"s2saboni": 270,
	},
}

const TSEL2SAI_SKEXA: Dictionary = {
	&"soza": &"tsel2sai_soza",
	&"psaz": &"tsel2sai_psaz",
	&"ctamasai": &"tsel2sai_ctamasai",
	&"ptamasai": &"tsel2sai_ptamasai",
}

const HAC0ZANI: Dictionary = {
	&"thala": {
		&"ksakaLa3os": &"thala",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
	&"sukf2qu_thala": {
		&"ksakaLa3os": &"sukf2qu_thala",
		&"weh2": &"tanek_3ohe",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"sukf2qu_thala",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
	&"ca12na": {
		&"ksakaLa3os": &"ca12na",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"tanek_3ohe",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"iitbe_c2q",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"56px",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"ca12naNetanek": {
		&"ksakaLa3os": &"ca12naNetanek",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"kp6te_sweweh2",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"t2l2_geles",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"catu5ek_netanek",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"iitbe_c2q",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"56px",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"cat2ba": {
		&"ksakaLa3os": &"cat2ba",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"tanek_3ohe",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"kp6te_sost2",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_puf2",
		&"qaqun2SakTlakak": &"qaqun2_puf2",
		&"qaqun2S2banaSaxeni": &"qaqun2_puf2",
		&"qaqun2S2banaTlakak": &"qaqun2_puf2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"ksaka": {
		&"ksakaLa3os": &"ksaka",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_c2q",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_puf2",
		&"qaqun2SakTlakak": &"qaqun2_puf2",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"ksakaKek": {
		&"ksakaLa3os": &"ksakaKek",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"tanek_3ohe",
		&"weh2C2x": &"tanek_3ohe",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"iitbe_c2q",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"32px",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"ksakaN2tase": {
		&"ksakaLa3os": &"ksakaN2tase",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_c2q",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_puf2",
		&"qaqun2SakTlakak": &"qaqun2_puf2",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"ch2ni",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"sak": {
		&"ksakaLa3os": &"sak",
		&"weh2": &"kp6te_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_w2d2",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_c2q",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"",
		&"qaqun2SakTlakak": &"",
		&"qaqun2S2banaSaxeni": &"",
		&"qaqun2S2banaTlakak": &"",
		&"qaqun2": &"",
		&"pal6Sak": &"32px",
		&"pal6S2bana": &"4px",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"",
		&"sefak": &"",
		&"t2l2": false,
	},
	&"flak": {
		&"ksakaLa3os": &"flak",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_flak",
		&"iitbeC2x": &"iitbe_c2q",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
	&"sozanu": {
		&"ksakaLa3os": &"sozanu",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"ch2ni",
		&"ch2niWeh2": &"",
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
	&"cakaxa": {
		&"ksakaLa3os": &"cakaxa",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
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
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_c2q",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"sukf2qani": {
		&"ksakaLa3os": &"sukf2qani",
		&"weh2": &"tanek_sost2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_x2x2q",
		&"qaqun2SakTlakak": &"qaqun2_x2x2q",
		&"qaqun2S2banaSaxeni": &"qaqun2_x2x2q",
		&"qaqun2S2banaTlakak": &"qaqun2_x2x2q",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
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
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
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
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_c2q",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"center",
		&"t2l2": true,
	},
	&"cab6tem2Kek": {
		&"ksakaLa3os": &"cab6tem2Kek",
		&"weh2": &"kp6te_sweweh2",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_w2d2",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe_c2q",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_m2m2",
		&"qaqun2SakTlakak": &"qaqun2_m2m2",
		&"qaqun2S2banaSaxeni": &"qaqun2_m2m2",
		&"qaqun2S2banaTlakak": &"qaqun2_m2m2",
		&"qaqun2": &"",
		&"pal6Sak": &"",
		&"pal6S2bana": &"12px",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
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
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"",
		&"ch2niWeh2": &"",
		&"kanto": &"row",
		&"sefak": &"flex-start",
		&"t2l2": true,
	},
	&"thalaN2tase": {
		&"ksakaLa3os": &"thalaN2tase",
		&"weh2": &"tanek_c2c2he",
		&"weh2Saxeni": &"",
		&"weh2C2x": &"",
		&"kefWeh2": &"kp6te_sweweh2",
		&"kefWeh2C2x": &"",
		&"kefSost2Weh2": &"",
		&"catu5ek": &"catu5ek_xaqa",
		&"catu5ekC2x": &"",
		&"iitbe": &"iitbe",
		&"iitbeC2x": &"",
		&"qaqun2SakSaxeni": &"qaqun2_sost2",
		&"qaqun2SakTlakak": &"qaqun2_sost2",
		&"qaqun2S2banaSaxeni": &"qaqun2_sost2",
		&"qaqun2S2banaTlakak": &"qaqun2_sost2",
		&"qaqun2": &"qaqun2_x2x2q",
		&"pal6Sak": &"",
		&"pal6S2bana": &"",
		&"pal6M2m2Sak": &"",
		&"pal6M2m2S2bana": &"",
		&"ch2ni": &"ch2ni",
		&"ch2niWeh2": &"",
		&"kanto": &"column",
		&"sefak": &"stretch",
		&"t2l2": true,
	},
}

static func kf2C2w2qSiihaba(c2w2q: StringName) -> Dictionary:
	return C2W2Q[c2w2q]

const SOZA_K2F: Dictionary = { &"ctamasai": &"ptamasai", &"ptamasai": &"ctamasai", &"soza": &"psaz", &"psaz": &"soza" }

static func kf2KantoSiihaba(c2w2q: StringName, s2bana: StringName = &"ltr") -> Dictionary:
	var siihaba: Dictionary = kf2C2w2qSiihaba(c2w2q)
	var k2f: bool = kf2C2w2qS2banaK2f(c2w2q, s2bana)
	return {
		&"c2w2q": c2w2q,
		&"s2bana": s2bana,
		&"sakKanto": siihaba[&"sakKanto"],
		&"s2banaKanto": siihaba[&"s2banaKanto"],
		&"sakSaxeni": SOZA_K2F[siihaba[&"soza"]] if k2f else siihaba[&"soza"],
		&"sakTlakak": SOZA_K2F[siihaba[&"psaz"]] if k2f else siihaba[&"psaz"],
		&"s2banaSaxeni": siihaba[&"saxeni"],
		&"s2banaTlakak": siihaba[&"tlakak"],
		&"s2saboni": siihaba[&"s2saboni"],
	}

static func kf2KantoSiihabaKek(kantoSiihaba: Dictionary, kanto: StringName, saxeni: bool) -> StringName:
	if kanto == &"sak":
		return kantoSiihaba[&"sakSaxeni"] if saxeni else kantoSiihaba[&"sakTlakak"]
	return kantoSiihaba[&"s2banaSaxeni"] if saxeni else kantoSiihaba[&"s2banaTlakak"]

static func kf2Pal6(kantoSiihaba: Dictionary, sakPal6: float, s2banaPal6: float) -> Vector2:
	if kantoSiihaba[&"sakKanto"] == &"tapu":
		return Vector2(sakPal6, s2banaPal6)
	return Vector2(s2banaPal6, sakPal6)

static func kf2Hac0zaniSoza(kantoSiihaba: Dictionary, sakSaxeni: float, sakTlakak: float, s2banaSaxeni: float, s2banaTlakak: float) -> Dictionary:
	var hac0zaniQaqun2Hat: Dictionary = { &"soza": 0.0, &"psaz": 0.0, &"ctamasai": 0.0, &"ptamasai": 0.0 }
	hac0zaniQaqun2Hat[kantoSiihaba[&"sakSaxeni"]] = sakSaxeni
	hac0zaniQaqun2Hat[kantoSiihaba[&"sakTlakak"]] = sakTlakak
	hac0zaniQaqun2Hat[kantoSiihaba[&"s2banaSaxeni"]] = s2banaSaxeni
	hac0zaniQaqun2Hat[kantoSiihaba[&"s2banaTlakak"]] = s2banaTlakak
	return hac0zaniQaqun2Hat

static func kf2Hac0zaniQaqun2Hat(kantoSiihaba: Dictionary, sakSaxeni: float, sakTlakak: float, s2banaSaxeni: float, s2banaTlakak: float) -> Vector4:
	var hac0zaniQaqun2Hat: Dictionary = kf2Hac0zaniSoza(kantoSiihaba, sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak)
	return Vector4(hac0zaniQaqun2Hat[&"soza"], hac0zaniQaqun2Hat[&"ptamasai"], hac0zaniQaqun2Hat[&"psaz"], hac0zaniQaqun2Hat[&"ctamasai"])

static func kf2Qaqun2(kantoSiihaba: Dictionary, sakQaqun2: float, s2banaQaqun2: float) -> Vector4:
	return kf2Hac0zaniQaqun2Hat(kantoSiihaba, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2)

static func _kf2SefakKanto(kantoSiihaba: Dictionary, kanto: StringName, sefak: StringName, sefakKek: Vector2) -> Vector2:
	if sefak == &"sost2":
		return sefakKek
	var kantoKek: StringName = kantoSiihaba[&"sakKanto"] if kanto == &"sak" else kantoSiihaba[&"s2banaKanto"]
	var saxeni: StringName = kantoSiihaba[&"sakSaxeni"] if kanto == &"sak" else kantoSiihaba[&"s2banaSaxeni"]
	var tlakak: StringName = kantoSiihaba[&"sakTlakak"] if kanto == &"sak" else kantoSiihaba[&"s2banaTlakak"]
	var soza: StringName = saxeni if sefak == &"saxeni" else tlakak
	var pal6: float = -1.0 if soza == &"ctamasai" else (1.0 if soza == &"ptamasai" else 0.0)
	if kantoKek == &"tapu":
		return Vector2(pal6, sefakKek.y)
	return Vector2(sefakKek.x, pal6)

static func kf2Sefak(kantoSiihaba: Dictionary, sakSefak: StringName, s2banaSefak: StringName) -> Vector2:
	var sefak: Vector2 = Vector2.ZERO
	sefak = _kf2SefakKanto(kantoSiihaba, &"sak", sakSefak, sefak)
	return _kf2SefakKanto(kantoSiihaba, &"s2bana", s2banaSefak, sefak)

static func kf2Tsel2saiSoza() -> Dictionary:
	var kan: Rect2i = DisplayServer.get_display_safe_area()
	var k6h6: Vector2i = DisplayServer.window_get_position()
	var pal6: Vector2i = DisplayServer.window_get_size()
	return {
		&"soza": maxf(0.0, float(kan.position.y - k6h6.y)),
		&"psaz": maxf(0.0, float((k6h6.y + pal6.y) - kan.end.y)),
		&"ctamasai": maxf(0.0, float(kan.position.x - k6h6.x)),
		&"ptamasai": maxf(0.0, float((k6h6.x + pal6.x) - kan.end.x)),
	}

static func kf2Tsel2saiKantoSiihaba(kantoSiihaba: Dictionary, tsel2sai: Dictionary) -> Dictionary:
	return {
		&"sakSaxeni": tsel2sai[kantoSiihaba[&"sakSaxeni"]],
		&"sakTlakak": tsel2sai[kantoSiihaba[&"sakTlakak"]],
		&"s2banaSaxeni": tsel2sai[kantoSiihaba[&"s2banaSaxeni"]],
		&"s2banaTlakak": tsel2sai[kantoSiihaba[&"s2banaTlakak"]],
	}

static func kf2Tsel2saiSozaKantoSiihaba(kantoSiihaba: Dictionary) -> Dictionary:
	return kf2Tsel2saiKantoSiihaba(kantoSiihaba, kf2Tsel2saiSoza())

static func kf2KantoK2f(c2w2q: StringName) -> bool:
	return c2w2q == &"vertical-lr" or c2w2q == &"horizontal-bt"

static func kf2KantoK2fKanta(kanta: Node, c2w2q: StringName) -> void:
	var kantoK2f: bool = kf2KantoK2f(c2w2q)
	if bool(kanta.get_meta(&"kantoK2f", false)) == kantoK2f:
		return
	kanta.set_meta(&"kantoK2f", kantoK2f)
	if kanta is VBoxContainer and kanta.alignment != BoxContainer.ALIGNMENT_CENTER:
		kanta.alignment = BoxContainer.ALIGNMENT_END if kantoK2f else BoxContainer.ALIGNMENT_BEGIN
	var sefini: int = (kanta as GridContainer).columns if kanta is GridContainer else 1
	for kek in kanta.get_children():
		kanta.move_child(kek, kek.get_index() % sefini)

static func kf2KantoK2fKuba(malaaxema: Node, c2w2q: StringName) -> void:
	if malaaxema is Ariiba:
		malaaxema.kantoK2f = kf2KantoK2f(c2w2q)
	if malaaxema is VBoxContainer or malaaxema is GridContainer:
		kf2KantoK2fKanta(malaaxema, c2w2q)
	for hac0zaniKek in malaaxema.get_children():
		kf2KantoK2fKuba(hac0zaniKek, c2w2q)

static func kf2C2w2qSiraqPsazK2f(malaaxema: Node) -> void:
	if malaaxema is ScrollContainer:
		(malaaxema as ScrollContainer).set_deferred(&"scroll_vertical", 1 << 20)
	for hac0zaniKek in malaaxema.get_children():
		kf2C2w2qSiraqPsazK2f(hac0zaniKek)

static func kf2K2fKek(tazu: Control, c2w2q: StringName, s2bana: StringName = &"ltr") -> void:
	s2bana = &"rtl" if kf2C2w2qS2banaK2f(c2w2q, s2bana) else &"ltr"
	tazu.layout_direction = Control.LAYOUT_DIRECTION_RTL if s2bana == &"rtl" else Control.LAYOUT_DIRECTION_LTR
	tazu.rotation_degrees = float(kf2C2w2qSiihaba(c2w2q)[&"s2saboni"])

static func kf2C2w2qKantoSiihabaK2f(ptalu: Control, tsef: Control, c2w2q: StringName, s2bana: StringName = &"ltr") -> void:
	s2bana = &"rtl" if kf2C2w2qS2banaK2f(c2w2q, s2bana) else &"ltr"
	ptalu.layout_direction = Control.LAYOUT_DIRECTION_RTL if s2bana == &"rtl" else Control.LAYOUT_DIRECTION_LTR
	var hac0zaniS2saboni: float = float(kf2C2w2qSiihaba(c2w2q)[&"s2saboni"])
	s2saboni = hac0zaniS2saboni
	c2w2qSaxe = c2w2q
	s2banaSaxe = s2bana
	kf2KantoK2fKuba(ptalu, c2w2q)
	if kf2KantoK2f(c2w2q):
		kf2C2w2qSiraqPsazK2f(ptalu)
	if tsef.size.x <= 0.0 or tsef.size.y <= 0.0:
		return
	if hac0zaniS2saboni == 0.0:
		ptalu.size = tsef.size
		ptalu.position = Vector2.ZERO
		ptalu.pivot_offset = Vector2.ZERO
		ptalu.rotation_degrees = 0.0
		return
	ptalu.size = Vector2(tsef.size.y, tsef.size.x)
	ptalu.pivot_offset = ptalu.size * 0.5
	ptalu.position = (tsef.size - ptalu.size) * 0.5
	ptalu.rotation_degrees = hac0zaniS2saboni

static func kf2Vacepu(k61e: String) -> PackedStringArray:
	var k61eKek: String = kf2Tbo(k61e).replace("\r", " ").replace("\n", " ").replace("	", " ").strip_edges()
	if k61eKek == "":
		return PackedStringArray()
	return k61eKek.split(" ", false)

static func kf2C2w2qCepu(c2w2q: StringName) -> bool:
	return c2w2q != &"horizontal-tb" and c2w2q != &"horizontal-bt"

static func kf2C2w2qPsaz(c2w2q: StringName) -> bool:
	return c2w2q in [&"sideways-rl", &"sideways-lr", &"horizontal-bt"]

static func kf2C2w2qRl(c2w2q: StringName) -> bool:
	return c2w2q == &"vertical-rl" or c2w2q == &"sideways-rl"

static func kf2C2w2qS2banaK2f(c2w2q: StringName, s2bana: StringName) -> bool:
	return kf2C2w2qRl(c2w2q) if kf2C2w2qCepu(c2w2q) else s2bana == &"rtl"

static func kf2S2saboniCepu() -> bool:
	return s2saboni == 90.0 or s2saboni == 270.0

static func kf2C2w2qVacepuK2f(k61e: String, c2w2q: StringName, s2bana: StringName) -> String:
	var csara: PackedStringArray = kf2Vacepu(k61e)
	if kf2C2w2qS2banaK2f(c2w2q, s2bana):
		csara.reverse()
	return ("\n" if kf2C2w2qCepu(c2w2q) else " ").join(csara)

static func kf2C2w2qLaqazK2f(k2fKek: PanelContainer, c2w2q: StringName, s2bana: StringName) -> void:
	for kek in k2fKek.get_children():
		if kek.has_meta(&"t2l2Ch2niKek"):
			continue
		k2fKek.remove_child(kek)
		kek.queue_free()
	k2fKek.custom_minimum_size = Vector2(208 if not kf2C2w2qCepu(c2w2q) else 320, 0)
	var kef: Label = kf2Kef("ſɭw ʃᴜ j͑ʃᴜꞇ ʌ ſɭɔ˞ᴜ ſɭᴜ", &"ksakat2xa")
	var ca12na: Button = kf2Ca12na("ſ͔ɭɔ j͐ʃɔɔ˞ ʌ ſɟᴜ ſᶘɹ }ʃᴜ")
	kef.autowrap_mode = TextServer.AUTOWRAP_OFF
	ca12na.autowrap_mode = TextServer.AUTOWRAP_OFF
	var kanta: BoxContainer = kf2Kanta(VBoxContainer.new(), [kef, kf2Cat2ba("j͑ʃɹ ʃᴜ }ʃᴜ"), ca12na])
	k2fKek.add_child(kanta)
	var kubaP6zuk: Node = k2fKek.get_parent()
	if kubaP6zuk is Control:
		(kubaP6zuk as Control).custom_minimum_size = k2fKek.get_combined_minimum_size()
	kf2KantoK2fKanta(kanta, c2w2q)
	kf2C2w2qK61eKubaK2f(k2fKek, s2saboni)

const K61E_CATU5EK_PAL6: int = 6

static func kf2K61eCatu5ek(tazu: Node) -> Color:
	if t2l2Saxe == T2L2_QUN2:
		return Color.TRANSPARENT
	while tazu is Control:
		if tazu is PanelContainer or tazu is Panel or tazu is Button or tazu is LineEdit or tazu is TextEdit:
			return Color.TRANSPARENT
		tazu = tazu.get_parent()
	return HUNANI[&"t2l2_w2d2"]

const K61E_WEH2_CSARA: Array[StringName] = [&"font_color", &"font_shadow_color", &"font_outline_color", &"font_placeholder_color", &"font_hover_color", &"font_pressed_color", &"font_focus_color", &"font_hover_pressed_color", &"font_disabled_color"]

static func kf2C2w2qK61eCiik(tazu: Control, s2saboni: float, cepu: bool = false) -> void:
	if tazu.has_meta(&"c2w2qK61eCiik"):
		return
	tazu.set_meta(&"c2w2qK61eCiik", true)
	tazu.set_meta(&"c2w2qHagaWeh2", tazu.get_theme_color(&"font_color"))
	tazu.set_meta(&"c2w2qHagaK61eKekWeh2", tazu.get_theme_color(&"font_placeholder_color"))
	tazu.set_meta(&"c2w2qHagaPal6", tazu.get_theme_font_size(&"font_size"))
	if cepu:
		tazu.add_theme_font_size_override(&"font_size", 1)
	for weh2Ksaka in K61E_WEH2_CSARA:
		tazu.add_theme_color_override(weh2Ksaka, Color.TRANSPARENT)
	var sozanuKek: Control = Control.new()
	sozanuKek.set_script(preload("res://ſɭɘэ ɭʃɔ ſɭɹ ſןɹ.gd"))
	sozanuKek.mouse_filter = Control.MOUSE_FILTER_IGNORE
	sozanuKek.set_meta(&"c2w2qK61eSozanuKek", true)
	sozanuKek.set(&"tsiq", tazu)
	sozanuKek.set(&"s2saboni", s2saboni)
	sozanuKek.set(&"cepu", cepu)
	tazu.add_child(sozanuKek)
	sozanuKek.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)

static func _kf2K61eCiikKuba(malaaxema: Node, s2saboni: float, cepu: bool) -> void:
	if malaaxema.has_meta(&"c2w2qK61eSozanuKek"):
		return
	if malaaxema is Label or malaaxema is Button or malaaxema is LineEdit or malaaxema is TextEdit:
		kf2C2w2qK61eCiik(malaaxema, s2saboni, cepu)
	for hac0zaniKek in malaaxema.get_children():
		_kf2K61eCiikKuba(hac0zaniKek, s2saboni, cepu)

static func kf2C2w2qK61eKubaK2f(malaaxema: Node, s2saboniKek: float = -1.0) -> void:
	var hac0zaniS2saboni: float = s2saboni if s2saboniKek < 0.0 else s2saboniKek
	if hac0zaniS2saboni == 90.0 or hac0zaniS2saboni == 270.0 or s2banaSaxe == &"rtl":
		_kf2K61eCiikKuba(malaaxema, hac0zaniS2saboni, false)

static func kf2C2w2qK61eKubaCepuK2f(malaaxema: Node) -> void:
	_kf2K61eCiikKuba(malaaxema, 0.0, true)

static func kf2Ch2niWeh2(tsijesai: bool) -> Color:
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	var psaz: Color = skexa[&"t2l2_w2d2"]
	return psaz.blend(skexa[&"tanek_c2c2he"])

static func kf2Hac0zaniWeh2(hac0zani: Dictionary, tsijesai: bool) -> Color:
	if hac0zani[&"ch2niWeh2"] != &"":
		return kf2Ch2niWeh2(tsijesai)
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	return skexa[hac0zani[&"weh2"]]

static func kf2IitbePal6(iitbe: StringName, hac0zaniPal6: Vector2, rupa: bool = false) -> Vector2:
	var pal6: Array = IITBE[iitbe]
	var puf2: float = float(QAQUN2[&"qaqun2_puf2"])
	var sefiniAla: bool = hac0zaniPal6.x > 0.0 and hac0zaniPal6.x < INF
	var l6daAla: bool = hac0zaniPal6.y > 0.0 and hac0zaniPal6.y < INF
	var hac0zaniHat: float = minf(hac0zaniPal6.x, hac0zaniPal6.y) if sefiniAla and l6daAla else (hac0zaniPal6.x if sefiniAla else (hac0zaniPal6.y if l6daAla else 0.0))
	var wela: float = minf(hac0zaniHat * float(pal6[0]), puf2 * float(pal6[2]))
	var lha: float = minf(hac0zaniHat * float(pal6[1]), puf2 * float(pal6[3]))
	if not rupa and kf2S2saboniCepu():
		return Vector2(lha, wela)
	return Vector2(wela, lha)

static func kf2RupaIitbePal6(iitbe: StringName, hac0zaniPal6: Vector2) -> Vector2:
	return kf2IitbePal6(iitbe, hac0zaniPal6, true)

static func kf2IitbeHat(iitbe: StringName, hac0zaniPal6: Vector2, rupa: bool = false) -> Vector4:
	var pal6: Vector2 = kf2IitbePal6(iitbe, hac0zaniPal6, rupa)
	return Vector4(pal6.x, pal6.y, pal6.x, pal6.y)

static func kf2IitbeKuba(kuba: StyleBoxFlat) -> Vector4:
	return Vector4(kuba.corner_radius_top_left, kuba.corner_radius_top_right, kuba.corner_radius_bottom_right, kuba.corner_radius_bottom_left)

static func kf2IitbeK2f(kuba: StyleBoxFlat, iitbe: Vector4) -> bool:
	var pal6: Vector4 = iitbe.round()
	if kf2IitbeKuba(kuba) == pal6:
		return false
	kuba.corner_radius_top_left = int(pal6.x)
	kuba.corner_radius_top_right = int(pal6.y)
	kuba.corner_radius_bottom_right = int(pal6.z)
	kuba.corner_radius_bottom_left = int(pal6.w)
	return true

static func kf2GodotT2l2Kek(malaaxema: Node) -> int:
	var hac0zaniT2l2Kek: int = 0
	var kubaP6zuk: Node = malaaxema.get_parent()
	while kubaP6zuk != null:
		hac0zaniT2l2Kek += 1
		kubaP6zuk = kubaP6zuk.get_parent()
	return hac0zaniT2l2Kek

static func kf2IitbeSaxeniK2fe() -> void:
	if Weh2.iitbeHateSaxeni:
		return
	var tsef: SceneTree = Engine.get_main_loop() as SceneTree
	if tsef == null:
		return
	Weh2.iitbeHateSaxeni = true
	tsef.process_frame.connect(func() -> void:
		Weh2.iitbeHateSaxeni = false
		Weh2.kf2IitbeQun2()
	, CONNECT_ONE_SHOT)

static func kf2IitbeSiigawe(tazu: Control, kuba: StyleBoxFlat, iitbe: StringName, rupa: bool) -> void:
	if tazu == null or not is_instance_valid(tazu):
		return
	var n2kSiihaba: int = tazu.get_instance_id()
	if not iitbeVepabok.has(n2kSiihaba):
		iitbeVepabok[n2kSiihaba] = { &"tazu": weakref(tazu), &"kxawaCsara": [] }
		tazu.resized.connect(kf2IitbeSaxeniK2fe)
	iitbeVepabok[n2kSiihaba][&"kxawaCsara"].append({ &"kuba": weakref(kuba), &"skexa": iitbe, &"rupa": rupa })
	kf2IitbeSaxeniK2fe()

static func kf2IitbeQaqun2Pal6(tazu: Control) -> Control:
	var qaqun2Pal6: Control = tazu
	var s2saboniKek: Control = null
	var kubaP6zuk: Node = tazu.get_parent()
	while kubaP6zuk is Control:
		var k2fKek: Control = kubaP6zuk as Control
		qaqun2Pal6 = k2fKek
		if absf(k2fKek.rotation) > 0.0001:
			s2saboniKek = k2fKek
		kubaP6zuk = k2fKek.get_parent()
	return s2saboniKek if s2saboniKek != null else qaqun2Pal6

static func kf2IitbeQun2() -> void:
	SiraqKanto.kf2S2tosaxHat()
	var hateHat: Array[Dictionary] = []
	var hateK2fKek: Dictionary = {}
	for catlaq in iitbeVepabok.keys():
		var hate: Dictionary = iitbeVepabok[catlaq]
		var k2fKek: Control = hate[&"tazu"].get_ref() as Control
		if k2fKek == null:
			iitbeVepabok.erase(catlaq)
			continue
		hate[&"kxawaCsara"] = hate[&"kxawaCsara"].filter(func(xiila: Dictionary) -> bool: return xiila[&"kuba"].get_ref() != null)
		var natakatomasai: Array = hate[&"kxawaCsara"]
		var hac0zaniPal6: Vector2 = k2fKek.size
		if natakatomasai.is_empty() or not k2fKek.is_inside_tree() or hac0zaniPal6.x <= 0.0 or hac0zaniPal6.y <= 0.0:
			continue
		var xiila: Dictionary = natakatomasai[0]
		var kuba: StyleBoxFlat = xiila[&"kuba"].get_ref()
		var caxo: Transform2D = kf2IitbeQaqun2Pal6(k2fKek).get_global_transform().affine_inverse() * k2fKek.get_global_transform()
		var raqa: Rect2 = Rect2(caxo.origin, hac0zaniPal6)
		var sak: Dictionary = {
			&"control": k2fKek,
			&"kxawaCsara": natakatomasai,
			&"raqa": raqa,
			&"bana": raqa.grow_individual(-kuba.content_margin_left, -kuba.content_margin_top, -kuba.content_margin_right, -kuba.content_margin_bottom),
			&"ciina": kf2GodotT2l2Kek(k2fKek),
			&"visible": k2fKek.is_visible_in_tree() and k2fKek.modulate.a > 0.0,
			&"k2feKek": kf2IitbeHat(xiila[&"skexa"], hac0zaniPal6, xiila[&"rupa"]),
			&"tsiizo": [],
		}
		hateHat.append(sak)
		hateK2fKek[k2fKek] = sak
	hateHat.sort_custom(func(saxeni: Dictionary, tlakak: Dictionary) -> bool: return saxeni[&"ciina"] > tlakak[&"ciina"])
	for sak in hateHat:
		if not sak[&"visible"] or sak[&"k2feKek"] == Vector4.ZERO:
			continue
		var kubaP6zuk: Node = sak[&"control"].get_parent()
		while kubaP6zuk != null:
			if hateK2fKek.has(kubaP6zuk):
				hateK2fKek[kubaP6zuk][&"tsiizo"].append(sak)
			kubaP6zuk = kubaP6zuk.get_parent()
	for sak in hateHat:
		if sak[&"visible"] and not sak[&"tsiizo"].is_empty():
			sak[&"k2feKek"] = _kf2IitbeTsiizoK2f(sak)
		var k2fKek: Control = sak[&"control"]
		var natakatomasai: Array = sak[&"kxawaCsara"]
		var kekSiihaba: bool = false
		for n2k in natakatomasai.size():
			var xiila: Dictionary = natakatomasai[n2k]
			var iitbe: Vector4 = sak[&"k2feKek"] if n2k == 0 else kf2IitbeHat(xiila[&"skexa"], k2fKek.size, xiila[&"rupa"])
			xiila[&"iitbe"] = iitbe
			kekSiihaba = kf2IitbeK2f(xiila[&"kuba"].get_ref(), iitbe) or kekSiihaba
		if kekSiihaba:
			k2fKek.queue_redraw()
	SiraqKanto.kf2K2fHat()

static func _kf2IitbeTsiizoK2f(sak: Dictionary) -> Vector4:
	const XEKUXA: float = 2.0
	var raqa: Rect2 = sak[&"raqa"]
	var bana: Rect2 = sak[&"bana"]
	var iitbe: Vector4 = sak[&"k2feKek"]
	var tlakak: Vector4 = Vector4(-1.0, -1.0, -1.0, -1.0)
	for alaKek in sak[&"tsiizo"]:
		var kek: Rect2 = alaKek[&"raqa"]
		var iitbeKek: Vector4 = alaKek[&"k2feKek"]
		for n2k in 4:
			var ctama: bool = n2k == 0 or n2k == 3
			var hac0zaniSoza: bool = n2k < 2
			var banaTapu: float = kek.position.x - bana.position.x if ctama else bana.end.x - kek.end.x
			var banaCepu: float = kek.position.y - bana.position.y if hac0zaniSoza else bana.end.y - kek.end.y
			if absf(banaTapu) > XEKUXA or absf(banaCepu) > XEKUXA:
				continue
			var tapu: float = kek.position.x - raqa.position.x if ctama else raqa.end.x - kek.end.x
			var cepu: float = kek.position.y - raqa.position.y if hac0zaniSoza else raqa.end.y - kek.end.y
			tlakak[n2k] = maxf(tlakak[n2k], iitbeKek[n2k] + minf(tapu, cepu))
	for n2k in 4:
		if tlakak[n2k] >= 0.0:
			iitbe[n2k] = minf(iitbe[n2k], tlakak[n2k])
	return iitbe


static func kf2KantoSozanuQaqun2() -> float: return float(QAQUN2[&"qaqun2_puf2"])
static func kf2KantoSozanuWelaKek() -> float: return float(QAQUN2[&"qaqun2_puf2"]) * 32.0

const KANTO_CSARA: Array[StringName] = [&"soza", &"ptama", &"psaz", &"ctama"]

static func kf2KantoSozanuCafas(pete: Callable) -> Control:
	var cafas: Control = Control.new()
	cafas.layout_direction = Control.LAYOUT_DIRECTION_LTR
	cafas.visible = false
	cafas.gui_input.connect(func(qucal: InputEvent) -> void:
		if qucal is InputEventMouseButton and qucal.pressed:
			pete.call()
	)
	return cafas

static func kf2SozanuKek(csara: Array) -> PanelContainer:
	var kantoSozanu: PanelContainer = PanelContainer.new()
	var kuba: StyleBoxFlat = kf2ThalaN2taseKuba(false, kantoSozanu)
	_kf2Qaqun2K2f(kuba, _kf2Hac0zaniQaqun2(HAC0ZANI[&"sozanu"], kf2KantoSiihaba(c2w2qSaxe, s2banaSaxe)))
	kantoSozanu.add_theme_stylebox_override(&"panel", kuba)
	kantoSozanu.layout_direction = Control.LAYOUT_DIRECTION_LTR
	kf2SozanuCh2niK2f(kantoSozanu)
	var kanta: BoxContainer = kf2Kanta(VBoxContainer.new(), csara)
	kanta.name = "kanta"
	kanta.size_flags_vertical = Control.SIZE_EXPAND_FILL
	kanta.alignment = BoxContainer.ALIGNMENT_END if kf2KantoK2f(c2w2qSaxe) else BoxContainer.ALIGNMENT_BEGIN
	var siraq: ScrollContainer = kf2Siraq(kanta)
	siraq.name = "siraq"
	siraq.layout_direction = Control.LAYOUT_DIRECTION_RTL if s2banaSaxe == &"rtl" else Control.LAYOUT_DIRECTION_LTR
	kantoSozanu.add_child(siraq)
	kf2SiraqKantoK2f(siraq)
	return kantoSozanu

static func kf2KantoSozanuSaxe(kanto: StringName, rupa: bool, csara: Array) -> PanelContainer:
	var kantoSozanu: PanelContainer = kf2SozanuKek(csara)
	kantoSozanu.visible = false
	var kanta: Control = kantoSozanu.get_node("siraq/kanta") as Control
	var sefakK2f: Callable = func() -> void: kf2KantoSozanuSefakK2f(kantoSozanu, kanto, rupa)
	kanta.minimum_size_changed.connect(sefakK2f, CONNECT_DEFERRED)
	kantoSozanu.tree_entered.connect(func() -> void: kantoSozanu.get_parent().resized.connect(sefakK2f))
	kantoSozanu.visibility_changed.connect(sefakK2f)
	return kantoSozanu

static func kf2Er2ha(k61e: String, pete: Callable, csara: Array) -> BoxContainer:
	var kobe: Button = kf2Ca12na("ɔ", pete, &"ksakaKek")
	kobe.autowrap_mode = TextServer.AUTOWRAP_OFF
	kobe.custom_minimum_size.x = kobe.custom_minimum_size.y
	var kef: Label = kf2Kef(k61e)
	kef.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var ksaka: PanelContainer = kf2KubaKek(&"ksakaN2tase", kf2Kanta(HBoxContainer.new(), [kobe, kef]))
	kf2SozanuCh2niK2f(ksaka)
	var sozanu: PanelContainer = kf2SozanuKek(csara)
	sozanu.size_flags_vertical = Control.SIZE_EXPAND_FILL
	var er2ha: BoxContainer = kf2Kanta(VBoxContainer.new(), [sozanu, ksaka] if kf2KantoK2f(c2w2qSaxe) else [ksaka, sozanu])
	var puf2: float = kf2KantoSozanuQaqun2()
	_kf2RaqaK2f(er2ha, Vector2.ZERO, Vector2.ONE, Rect2(puf2, puf2, puf2 * -2.0, puf2 * -2.0))
	er2ha.layout_direction = Control.LAYOUT_DIRECTION_LTR
	er2ha.visible = false
	return er2ha

static func kf2Ariiba(csara: Array) -> Ariiba:
	var ariiba: Ariiba = Ariiba.new()
	ariiba.qaqun2 = float(QAQUN2[&"qaqun2_sost2"])
	ariiba.kantoK2f = kf2KantoK2f(c2w2qSaxe)
	ariiba.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	for kek in csara:
		ariiba.add_child(kek)
	return ariiba
static func kf2KantoSozanuSefakK2f(kantoSozanu: PanelContainer, kanto: StringName, rupa: bool) -> void:
	if not is_instance_valid(kantoSozanu) or not kantoSozanu.is_visible_in_tree():
		return
	var raqa: Vector2 = (kantoSozanu.get_parent() as Control).size
	var caxema: Vector2 = kantoSozanu.get_viewport_rect().size
	var kantoKek: StringName = kanto
	if kanto == &"sukf2qani" and minf(caxema.x, caxema.y) <= kf2KantoSozanuWelaKek():
		kantoKek = &"psaz" if caxema.x <= caxema.y else &"ctama"
	elif not rupa and s2banaSaxe == &"rtl" and kanto in [&"ctama", &"ptama"]:
		kantoKek = &"ptama" if kanto == &"ctama" else &"ctama"
	var n2k: int = KANTO_CSARA.find(kantoKek)
	if n2k >= 0:
		kantoKek = KANTO_CSARA[posmod(n2k - int(s2saboni / 90.0), 4)]
	kf2SefiniK2f(kantoSozanu, kantoKek in [&"soza", &"psaz"])
	var qaqunii: float = kf2KantoSozanuQaqun2()
	var kanta: Control = kantoSozanu.get_node("siraq/kanta") as Control
	var pal6: Vector2 = (kanta.get_combined_minimum_size() + kantoSozanu.get_theme_stylebox(&"panel").get_minimum_size()).min((raqa - Vector2.ONE * qaqunii * 2.0).max(Vector2.ZERO))
	if n2k < 0:
		_kf2RaqaK2f(kantoSozanu, Vector2.ONE * 0.5, Vector2.ONE * 0.5, Rect2(pal6 * -0.5, pal6))
	else:
		_kf2KantoRaqaK2f(kantoSozanu, kantoKek, qaqunii, pal6)

static func kf2KefSefini(kek: Control) -> float:
	if not (kek is Label or kek is Button):
		return kek.custom_minimum_size.x
	var pal6: int = kek.get_theme_font_size(&"font_size")
	var sefini: float = float(kek.text.split(" ", false).size() * pal6) * 1.75 if kf2S2saboniCepu() else kek.get_theme_font(&"font").get_string_size(kek.text, HORIZONTAL_ALIGNMENT_LEFT, -1, pal6).x + 1.0
	return sefini + kek.get_theme_stylebox(&"normal").get_minimum_size().x

static func kf2SefiniK2f(malaaxema: Node, tapu: bool) -> void:
	if malaaxema is Label or malaaxema is Button:
		malaaxema.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART if tapu else TextServer.AUTOWRAP_OFF
		malaaxema.clip_text = not tapu
		malaaxema.custom_minimum_size.x = 0.0 if tapu else kf2KefSefini(malaaxema)
	for hac0zaniKek in malaaxema.get_children():
		kf2SefiniK2f(hac0zaniKek, tapu)
	if tapu and malaaxema.has_meta(&"kantaTapu"):
		kf2KantaTapuK2f(malaaxema)

static func _kf2RaqaK2f(tazu: Control, saxeni: Vector2, tlakak: Vector2, raqa: Rect2) -> void:
	tazu.anchor_left = saxeni.x
	tazu.anchor_top = saxeni.y
	tazu.anchor_right = tlakak.x
	tazu.anchor_bottom = tlakak.y
	tazu.offset_left = raqa.position.x
	tazu.offset_top = raqa.position.y
	tazu.offset_right = raqa.end.x
	tazu.offset_bottom = raqa.end.y
	tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH if saxeni.x != tlakak.x or saxeni.x == 0.5 else (Control.GROW_DIRECTION_END if saxeni.x == 0.0 else Control.GROW_DIRECTION_BEGIN)
	tazu.grow_vertical = Control.GROW_DIRECTION_BOTH if saxeni.y != tlakak.y or saxeni.y == 0.5 else (Control.GROW_DIRECTION_END if saxeni.y == 0.0 else Control.GROW_DIRECTION_BEGIN)

static func _kf2KantoRaqaK2f(tazu: Control, kanto: StringName, qaqunii: float, pal6: Vector2) -> void:
	match kanto:
		&"soza":
			_kf2RaqaK2f(tazu, Vector2.ZERO, Vector2.RIGHT, Rect2(qaqunii, qaqunii, -qaqunii * 2.0, pal6.y))
		&"psaz":
			_kf2RaqaK2f(tazu, Vector2.DOWN, Vector2.ONE, Rect2(qaqunii, -qaqunii - pal6.y, -qaqunii * 2.0, pal6.y))
		&"ctama":
			_kf2RaqaK2f(tazu, Vector2.ZERO, Vector2.DOWN, Rect2(qaqunii, qaqunii, pal6.x, -qaqunii * 2.0))
		_:
			_kf2RaqaK2f(tazu, Vector2.RIGHT, Vector2.ONE, Rect2(-qaqunii - pal6.x, qaqunii, pal6.x, -qaqunii * 2.0))

static func kf2SiraqKantoK2f(siraq: ScrollContainer, qaqun2: Vector2 = Vector2.ZERO) -> void:
	var kanto: SiraqKanto = SiraqKanto.new()
	kanto.siraq = siraq
	kanto.qaqun2 = qaqun2
	siraq.set_meta(&"siraqKanto", kanto)
	kanto.kf2Saxeni()

static func kf2Siraq(kek: Control, tapu: bool = false) -> ScrollContainer:
	var siraq: ScrollContainer = ScrollContainer.new()
	siraq.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_SHOW_NEVER if tapu else ScrollContainer.SCROLL_MODE_DISABLED
	siraq.vertical_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED if tapu else ScrollContainer.SCROLL_MODE_SHOW_NEVER
	siraq.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	siraq.size_flags_vertical = Control.SIZE_EXPAND_FILL
	kek.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	siraq.add_child(kek)
	return siraq

static func kf2SiraqTapu(csara: Array) -> ScrollContainer:
	var kanta: BoxContainer = kf2Kanta(HBoxContainer.new(), csara)
	var siraq: ScrollContainer = kf2Siraq(kanta, true)
	siraq.ready.connect(func() -> void:
		kf2SefiniK2f(kanta, false)
		if siraq.is_layout_rtl():
			siraq.set_deferred(&"scroll_horizontal", 1 << 20)
	)
	kf2SiraqKantoK2f(siraq)
	return siraq

static func kf2Kanta(kanta: BoxContainer, csara: Array = []) -> BoxContainer:
	kanta.add_theme_constant_override(&"separation", int(float(QAQUN2[&"qaqun2_x2x2q"])))
	kanta.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	for kek in csara:
		kanta.add_child(kek)
	return kanta

static func kf2KubaKek(ksaka: StringName, kek: Control = null) -> PanelContainer:
	var kuba: PanelContainer = PanelContainer.new()
	kuba.add_theme_stylebox_override(&"panel", kf2Hac0zaniKuba(HAC0ZANI[ksaka], false, &"", kuba))
	if kek != null:
		kuba.add_child(kek)
	return kuba

static func kf2Thala(csara: Array = []) -> PanelContainer:
	return kf2KubaKek(&"thala", kf2Kanta(VBoxContainer.new(), csara))

static func kf2ThalaHate(csara: Array) -> BoxContainer:
	for kek in csara:
		kek.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	return kf2Kanta(HBoxContainer.new(), csara)

static func kf2KantaTapu(csara: Array) -> BoxContainer:
	var kanta: BoxContainer = kf2Kanta(HBoxContainer.new(), csara)
	kanta.alignment = BoxContainer.ALIGNMENT_CENTER
	kanta.set_meta(&"kantaTapu", true)
	kanta.resized.connect(kf2KantaTapuK2f.bind(kanta))
	return kanta

static func kf2KantaTapuK2f(kanta: BoxContainer) -> void:
	var sefiniCsara: Array[float] = []
	var sefini: float = float(QAQUN2[&"qaqun2_x2x2q"]) * (kanta.get_child_count() - 1)
	for kek in kanta.get_children():
		var kekSefini: float = kf2KefSefini(kek)
		sefiniCsara.append(kekSefini)
		sefini += kekSefini
	for n2k in sefiniCsara.size():
		var kek: Control = kanta.get_child(n2k)
		if not (kek is Label or kek is Button):
			continue
		kek.custom_minimum_size.x = sefiniCsara[n2k] if sefini <= kanta.size.x + 1.0 else 0.0
		kek.size_flags_horizontal = Control.SIZE_SHRINK_CENTER if sefini <= kanta.size.x + 1.0 else Control.SIZE_EXPAND_FILL

static func kf2Kef(k61e: String, ksaka: StringName = &"kef") -> Label:
	var kef: Label = Label.new()
	kef.text = kf2Tbo(k61e)
	kef.add_theme_font_size_override(&"font_size", KEF_PAL6[ksaka])
	kef.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	kef.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	kef.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	kef.mouse_filter = Control.MOUSE_FILTER_IGNORE
	kef.tree_entered.connect(func() -> void:
		if not kef.has_meta(&"c2w2qK61eCiik"):
			kef.add_theme_color_override(&"font_outline_color", kf2K61eCatu5ek(kef)))
	return kef

static func _kf2K2fIitbe(vem2: float) -> float:
	var saxeni: float = 0.0
	var nekant2: float = 1.0
	for n2k in 12:
		var sost2: float = (saxeni + nekant2) * 0.5
		if bezier_interpolate(0.0, K2F_FKABE[0], K2F_FKABE[2], 1.0, sost2) < vem2:
			saxeni = sost2
		else:
			nekant2 = sost2
	return bezier_interpolate(0.0, K2F_FKABE[1], K2F_FKABE[3], 1.0, saxeni)

static func kf2K2f(tazu: Control, pse12: StringName, k2fCsara: Array, tlakak: Callable = Callable(), ksaka: StringName = &"k2f") -> void:
	if tazu.has_meta(ksaka):
		tazu.get_meta(ksaka).kill()
		tazu.remove_meta(ksaka)
	if not tazu.is_inside_tree() or DisplayServer.accessibility_should_reduce_animation() == 1:
		for kek in k2fCsara:
			if kek is Callable:
				kek.call(1.0)
			else:
				tazu.set_indexed(kek[0], kek[1])
		if tlakak.is_valid():
			tlakak.call()
		return
	var k2f: Tween = tazu.create_tween().set_parallel(true)
	for kek in k2fCsara:
		if kek is Callable:
			k2f.tween_method(func(vem2: float) -> void: kek.call(_kf2K2fIitbe(vem2)), 0.0, 1.0, PSE12[pse12])
		else:
			k2f.tween_property(tazu, kek[0], kek[1], PSE12[pse12]).set_custom_interpolator(_kf2K2fIitbe)
	if tlakak.is_valid():
		k2f.finished.connect(tlakak)
	tazu.set_meta(ksaka, k2f)

static func kf2C2xPal6K2f(tazu: Control, c2x: bool, ksaka: StringName = &"ca12na") -> void:
	if not tazu.get_meta(&"c2x", false):
		if not c2x or tazu.offset_transform_enabled:
			return
		tazu.offset_transform_position = Vector2.ZERO
		tazu.offset_transform_scale = Vector2.ONE
		tazu.offset_transform_enabled = true
		tazu.set_meta(&"c2x", true)
	kf2K2f(tazu, &"pse12_m2m2", [["offset_transform_scale", Vector2.ONE * (float(K2F_S2YOT2BA[ksaka]) if c2x else 1.0)]], func() -> void:
		if not c2x:
			tazu.set_meta(&"c2x", false)
			tazu.offset_transform_enabled = false
			SiraqKanto.kf2K2fHat()
	)

static func kf2Weh2K2f(tazu: Control, saxe: StyleBoxFlat, kuba: StyleBoxFlat, pse12: StringName) -> void:
	if saxe == null or kuba == null or saxe == kuba:
		return
	if not kuba.has_meta(&"weh2"):
		kuba.set_meta(&"weh2", [kuba.bg_color, kuba.border_color])
	var saxeniWeh2: Array = [saxe.bg_color, saxe.border_color]
	var tlakakWeh2: Array = kuba.get_meta(&"weh2")
	var weh2K2f: Callable = func(vem2: float) -> void:
		kuba.set_block_signals(true)
		kuba.bg_color = saxeniWeh2[0].lerp(tlakakWeh2[0], vem2)
		kuba.border_color = saxeniWeh2[1].lerp(tlakakWeh2[1], vem2)
		kuba.set_block_signals(false)
		tazu.queue_redraw()
	weh2K2f.call(0.0)
	kf2K2f(tazu, pse12, [weh2K2f], Callable(), &"weh2K2f")

static func kf2KubaK2f(tazu: Control, kuba: StyleBoxFlat, pse12: StringName) -> void:
	var saxe: StyleBoxFlat = tazu.get_theme_stylebox(&"panel") as StyleBoxFlat if tazu.has_theme_stylebox_override(&"panel") else null
	tazu.add_theme_stylebox_override(&"panel", kuba)
	kf2Weh2K2f(tazu, saxe, kuba, pse12)

static func _kf2Ca12naWeh2K2f(ca12na: Button) -> void:
	var kuba: StyleBoxFlat = ca12na.get_theme_stylebox(kf2T2l2Caqiiqte(ca12na)) as StyleBoxFlat
	var saxe: StyleBoxFlat = ca12na.get_meta(&"kuba")
	ca12na.set_meta(&"kuba", kuba)
	for kek in ca12na.get_children():
		if kek.has_meta(&"c2w2qK61eSozanuKek"):
			kek.queue_redraw()
	kf2Weh2K2f(ca12na, saxe, kuba, &"pse12_m2m2")

static func kf2SukfiiqK2f(ca12na: Button, sukfiiq: bool) -> void:
	ca12na.set_pressed_no_signal(sukfiiq)
	_kf2Ca12naWeh2K2f(ca12na)

static func kf2ThaweniK2f(tazu: Control, saxeni: bool) -> void:
	if tazu.get_meta(&"saxeni", tazu.visible) == saxeni:
		return
	tazu.set_meta(&"saxeni", saxeni)
	var hunani: float = 0.00390625
	if saxeni and not tazu.visible:
		tazu.modulate.a = hunani
		tazu.visible = true
		if tazu.is_inside_tree():
			for n2k in 3:
				await tazu.get_tree().process_frame
		if not tazu.get_meta(&"saxeni"):
			return
		tazu.offset_transform_scale = Vector2.ONE * hunani
	tazu.offset_transform_enabled = true
	var pal6: float = 1.0 if saxeni else hunani
	kf2K2f(tazu, &"pse12_sost2", [["offset_transform_scale", Vector2.ONE * pal6], ["modulate:a", pal6]], func() -> void:
		tazu.visible = saxeni
		tazu.offset_transform_enabled = false
		kf2IitbeSaxeniK2fe()
	)

static func kf2SaxeK2f(tazu: Control) -> void:
	tazu.offset_transform_scale = Vector2.ONE * float(K2F_S2YOT2BA[&"saxe"])
	tazu.modulate.a = float(K2F_S2YOT2BA[&"saxe"])
	tazu.offset_transform_enabled = true
	kf2K2f(tazu, &"pse12_sost2", [["offset_transform_scale", Vector2.ONE], ["modulate:a", 1.0]], func() -> void:
		tazu.offset_transform_enabled = false
		kf2IitbeSaxeniK2fe()
	)

static func kf2FlakHate(kek: Control) -> Control:
	var flakHate: Control = Control.new()
	var kantoK2f: bool = kf2KantoK2f(c2w2qSaxe)
	flakHate.clip_contents = true
	flakHate.visible = false
	flakHate.add_child(kek)
	kek.set_anchors_preset(Control.PRESET_BOTTOM_WIDE if kantoK2f else Control.PRESET_TOP_WIDE)
	kek.grow_vertical = Control.GROW_DIRECTION_BEGIN if kantoK2f else Control.GROW_DIRECTION_END
	kek.offset_top = float(QAQUN2[&"qaqun2_x2x2q"]) * (-1.0 if kantoK2f else 1.0)
	kek.offset_bottom = kek.offset_top
	kek.minimum_size_changed.connect(func() -> void:
		if flakHate.get_meta(&"saxeni", false):
			kf2FlakHateK2f(flakHate, true)
	, CONNECT_DEFERRED)
	return flakHate

static func kf2FlakHateK2f(flakHate: Control, saxeni: bool) -> void:
	flakHate.set_meta(&"saxeni", saxeni)
	if saxeni and not flakHate.visible:
		flakHate.modulate.a = 0.0
		flakHate.visible = true
		for n2k in 2:
			await flakHate.get_tree().process_frame
		if not flakHate.get_meta(&"saxeni"):
			return
	var l6da: float = (flakHate.get_child(0) as Control).get_combined_minimum_size().y + float(QAQUN2[&"qaqun2_x2x2q"]) if saxeni else 0.0
	kf2K2f(flakHate, &"pse12_sost2", [["custom_minimum_size:y", l6da], ["modulate:a", float(saxeni)]], func() -> void: flakHate.visible = saxeni)

static func kf2PeteK2f(tazu: Control, pete: Callable, c2xK2f: Callable = Callable()) -> void:
	tazu.gui_input.connect(func(qucal: InputEvent) -> void:
		if not (qucal is InputEventScreenTouch or qucal is InputEventMouseButton and qucal.button_index == MOUSE_BUTTON_LEFT and qucal.device != -1):
			return
		if c2xK2f.is_valid():
			c2xK2f.call(qucal.pressed)
		var raqa: Vector2 = tazu.get_global_transform_with_canvas() * qucal.position
		if qucal.pressed:
			tazu.set_meta(&"raqa", raqa)
		elif raqa.distance_to(tazu.get_meta(&"raqa", Vector2.INF)) < float(QAQUN2[&"qaqun2_puf2"]) * 1.5:
			pete.call()
	)

static func kf2Flak(k61e: String, csara: Array) -> PanelContainer:
	var kef: PanelContainer = PanelContainer.new()
	kef.custom_minimum_size = Vector2(0, float(QAQUN2[&"qaqun2_puf2"]) * 3.0)
	kef.add_child(kf2Kef(k61e))
	var hate: Control = kf2FlakHate(kf2Thala(csara))
	var kanta: BoxContainer = kf2Kanta(VBoxContainer.new(), [kef, hate])
	kanta.add_theme_constant_override(&"separation", 0)
	var flak: PanelContainer = kf2KubaKek(&"flak", kanta)
	var thaweni: Dictionary = { &"saxeni": false, &"vasaxe": false, &"c2x": false }
	var k2f: Callable = func(ksaka: StringName, saxe: bool) -> void:
		if thaweni[ksaka] == saxe:
			return
		thaweni[ksaka] = saxe
		var c2x: bool = thaweni[&"c2x"]
		kf2KubaK2f(kef, kf2FlakKefKekKuba(false, kef, kef.size, true in thaweni.values(), c2x), &"pse12_m2m2")
		if ksaka != &"vasaxe":
			kf2KubaK2f(flak, kf2Hac0zaniKuba(HAC0ZANI[&"flak"], false, &"c2x" if c2x and not thaweni[&"saxeni"] else &"", flak, flak.size), &"pse12_m2m2")
	kef.add_theme_stylebox_override(&"panel", kf2FlakKefKekKuba(false, kef))
	kf2PeteK2f(kef, func() -> void:
		k2f.call(&"saxeni", not thaweni[&"saxeni"])
		kf2FlakHateK2f(hate, thaweni[&"saxeni"])
	, func(c2x: bool) -> void:
		kf2C2xPal6K2f(kef, c2x, &"flak")
		k2f.call(&"c2x", c2x)
	)
	flak.mouse_entered.connect(k2f.bind(&"vasaxe", true))
	flak.mouse_exited.connect(k2f.bind(&"vasaxe", false))
	return flak

static func kf2Vem2K2f(vem2: HSlider) -> HSlider:
	var kek: TextureRect = TextureRect.new()
	kek.mouse_filter = Control.MOUSE_FILTER_IGNORE
	kek.visible = false
	vem2.add_child(kek)
	var raqaK2f: Callable = func(_pal6: float) -> void:
		var raqa: float = 1.0 - vem2.ratio if vem2.is_layout_rtl() else vem2.ratio
		kek.position = (vem2.size - kek.size) * Vector2(raqa, 0.5)
	vem2.value_changed.connect(raqaK2f)
	vem2.drag_started.connect(func() -> void:
		kek.texture = vem2.get_theme_icon(&"grabber")
		kek.size = kek.texture.get_size()
		kek.pivot_offset = kek.size * 0.5
		raqaK2f.call(0.0)
		kek.visible = true
		kf2K2f(kek, &"pse12_sost2", [["scale", Vector2.ONE * float(K2F_S2YOT2BA[&"vem2"])]])
	)
	vem2.drag_ended.connect(func(_nekant2: bool) -> void:
		kf2K2f(kek, &"pse12_sost2", [["scale", Vector2.ONE]], func() -> void: kek.visible = false)
	)
	return vem2

static func kf2Ca12naK2f(ca12na: Button, ksaka: StringName = &"ca12na", rupa: bool = false, sukfiiq: bool = false) -> Button:
	for sefak in [[&"normal", &""], [&"hover", &"saxe"], [&"pressed", &"c2x"]]:
		ca12na.add_theme_stylebox_override(sefak[0], kf2Hac0zaniKuba(HAC0ZANI[ksaka], false, &"c2x" if sukfiiq else sefak[1], ca12na, Vector2.ZERO, rupa))
	var kefC2x: StringName = HAC0ZANI[ksaka][&"kefWeh2C2x"]
	if kefC2x != &"":
		ca12na.set_meta(&"kefC2x", HUNANI[kefC2x])
		for weh2Ksaka in [&"font_pressed_color", &"font_hover_pressed_color"] + ([&"font_color", &"font_hover_color", &"font_focus_color"] if sukfiiq else []):
			ca12na.add_theme_color_override(weh2Ksaka, HUNANI[kefC2x])
	if not ca12na.has_meta(&"kuba"):
		for c2x in [true, false]:
			(ca12na.button_down if c2x else ca12na.button_up).connect(kf2C2xPal6K2f.bind(ca12na, c2x))
		for sak in [ca12na.button_down, ca12na.button_up, ca12na.mouse_entered, ca12na.mouse_exited]:
			sak.connect(_kf2Ca12naWeh2K2f.bind(ca12na), CONNECT_DEFERRED)
	ca12na.set_meta(&"kuba", ca12na.get_theme_stylebox(kf2T2l2Caqiiqte(ca12na)))
	return ca12na

static func kf2Ca12na(k61e: String, pete: Callable = Callable(), ksaka: StringName = &"ca12na", rupa: bool = false) -> Button:
	var ca12na: Button = Button.new()
	ca12na.text = kf2Tbo(k61e)
	ca12na.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	ca12na.custom_minimum_size = Vector2(0, CA12NA_PAL6)
	if pete.is_valid():
		ca12na.pressed.connect(pete)
	return kf2Ca12naK2f(ca12na, ksaka, rupa)

static func kf2Sukfiiq(k61e: String, sukfiiq: bool, pete: Callable = Callable(), ksaka: StringName = &"ca12na") -> Button:
	var ca12na: Button = kf2Ca12na(k61e, pete, ksaka)
	ca12na.toggle_mode = true
	kf2SukfiiqK2f(ca12na, sukfiiq)
	return ca12na

static func kf2Cat2ba(k61e: String) -> LineEdit:
	var cat2ba: LineEdit = LineEdit.new()
	cat2ba.placeholder_text = kf2Tbo(k61e)
	cat2ba.alignment = HORIZONTAL_ALIGNMENT_CENTER
	cat2ba.custom_minimum_size = Vector2(0, CA12NA_PAL6)
	cat2ba.add_theme_stylebox_override(&"normal", kf2Cat2baKuba(false, &"", cat2ba))
	cat2ba.add_theme_stylebox_override(&"focus", kf2Cat2baKuba(false, &"saxeni", cat2ba))
	return cat2ba

static func kf2RupaSefak(tazu: Control, sefak: StringName, wak: float, l6da: float, tlakakKek: float = 0.0, psazKek: float = 0.0, puf2: float = -1.0) -> void:
	if puf2 < 0.0:
		puf2 = float(QAQUN2[&"qaqun2_puf2"])
	var kekCsara: PackedStringArray = String(sefak).split("-")
	var rtl: bool = s2banaSaxe == &"rtl"
	var nek2: float = 0.0 if kekCsara.has("top") else tlakakKek
	var ctamaSai: bool = kekCsara.has("right" if rtl else "left")
	var ptamaSai: bool = kekCsara.has("left" if rtl else "right")
	var saxeni: Vector2 = Vector2(0.5, 0.5)
	var raqa: Vector2 = Vector2(wak, l6da) * -0.5
	if ctamaSai:
		saxeni.x = 0.0
		raqa.x = puf2 + (nek2 if rtl else 0.0)
	elif ptamaSai:
		saxeni.x = 1.0
		raqa.x = -puf2 - wak - (0.0 if rtl else nek2)
	if kekCsara.has("top"):
		saxeni.y = 0.0
		raqa.y = puf2
	elif kekCsara.has("bottom"):
		saxeni.y = 1.0
		raqa.y = -puf2 - l6da - psazKek
	_kf2RaqaK2f(tazu, saxeni, saxeni, Rect2(raqa, Vector2(wak, l6da)))
	tazu.grow_horizontal = Control.GROW_DIRECTION_BOTH
	tazu.grow_vertical = Control.GROW_DIRECTION_BOTH

static func _kf2Hac0zaniQaqun2(hac0zani: Dictionary, kantoSiihaba: Dictionary) -> Vector4:
	return kf2Hac0zaniQaqun2Hat(
		kantoSiihaba,
		float(QAQUN2.get(hac0zani[&"qaqun2SakSaxeni"], 0.0)),
		float(QAQUN2.get(hac0zani[&"qaqun2SakTlakak"], 0.0)),
		float(QAQUN2.get(hac0zani[&"qaqun2S2banaSaxeni"], 0.0)),
		float(QAQUN2.get(hac0zani[&"qaqun2S2banaTlakak"], 0.0)),
	)

static func _kf2Qaqun2K2f(kuba: StyleBoxFlat, qaqun2: Vector4) -> void:
	kuba.content_margin_top = qaqun2.x
	kuba.content_margin_right = qaqun2.y
	kuba.content_margin_bottom = qaqun2.z
	kuba.content_margin_left = qaqun2.w

static func kf2Hac0zaniKuba(hac0zani: Dictionary, tsijesai: bool, kefSefak: StringName = &"", k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO, rupa: bool = false) -> StyleBoxFlat:
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	var hac0zaniKuba: StyleBoxFlat = StyleBoxFlat.new()
	hac0zaniKuba.set_meta(&"t2l2Tanek", hac0zani[&"t2l2"] == true)
	var weh2Ksaka: StringName = &""
	if kefSefak == &"saxeni" or kefSefak == &"saxe":
		weh2Ksaka = hac0zani[&"weh2Saxeni"]
	elif kefSefak == &"c2x":
		weh2Ksaka = hac0zani[&"weh2C2x"]
	hac0zaniKuba.bg_color = skexa[weh2Ksaka] if weh2Ksaka != &"" else kf2Hac0zaniWeh2(hac0zani, tsijesai)
	var catu5ek: Dictionary = CATU5EK[hac0zani[&"catu5ekC2x"] if kefSefak == &"c2x" and hac0zani[&"catu5ekC2x"] != &"" else hac0zani[&"catu5ek"]]
	hac0zaniKuba.border_color = skexa[catu5ek[&"weh2"]]
	hac0zaniKuba.set_border_width_all(int(catu5ek[&"pal6"]))
	var iitbeKsaka: StringName = hac0zani[&"iitbeC2x"] if kefSefak == &"c2x" and hac0zani[&"iitbeC2x"] != &"" else hac0zani[&"iitbe"]
	kf2IitbeK2f(hac0zaniKuba, kf2IitbeHat(iitbeKsaka, hac0zaniPal6, rupa))
	kf2IitbeSiigawe(k2fKek, hac0zaniKuba, iitbeKsaka, rupa)
	_kf2Qaqun2K2f(hac0zaniKuba, _kf2Hac0zaniQaqun2(hac0zani, kf2KantoSiihaba(&"horizontal-tb") if rupa else kf2KantoSiihaba(c2w2qSaxe, s2banaSaxe)))
	return hac0zaniKuba

static func _kf2Qun2Kuba(weh2: Color, catu5ekWeh2: Color, catu5ekPal6: float, iitbePal6: float, t2l2: bool = false) -> StyleBoxFlat:
	var kuba: StyleBoxFlat = StyleBoxFlat.new()
	kuba.set_meta(&"t2l2Tanek", t2l2)
	kuba.bg_color = weh2
	kuba.border_color = catu5ekWeh2
	kuba.set_border_width_all(roundi(catu5ekPal6))
	kuba.set_corner_radius_all(roundi(iitbePal6))
	return kuba

static func kf2ThalaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"thala"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Sukf2quThalaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"sukf2qu_thala"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Ca12naKuba(tsijesai: bool, kefSefak: StringName = &"", k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"ca12na"], tsijesai, kefSefak, k2fKek, hac0zaniPal6)
static func kf2Ca12naNetanekKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"ca12naNetanek"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Cat2baKuba(tsijesai: bool, kefSefak: StringName = &"", k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"cat2ba"], tsijesai, kefSefak, k2fKek, hac0zaniPal6)
static func kf2KsakaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"ksaka"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2FlakKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"flak"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Sukf2qaniKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"sukf2qani"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Weh2Kuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"weh2"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Cab6tem2Kuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"cab6tem2"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2Cab6tem2KekKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"cab6tem2Kek"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2CakaxaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"cakaxa"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2SozanuKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"sozanu"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2C2w2qkubaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"c2w2qkuba"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2SakKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"sak"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2ThalaN2taseKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"thalaN2tase"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2KsakaN2taseKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"ksakaN2tase"], tsijesai, &"", k2fKek, hac0zaniPal6)
static func kf2RupaThalaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"thala"], tsijesai, &"", k2fKek, hac0zaniPal6, true)
static func kf2RupaCa12naKuba(tsijesai: bool, kefSefak: StringName = &"", k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"ca12na"], tsijesai, kefSefak, k2fKek, hac0zaniPal6, true)
static func kf2RupaKsakaKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"ksaka"], tsijesai, &"", k2fKek, hac0zaniPal6, true)
static func kf2RupaThalaN2taseKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(HAC0ZANI[&"thalaN2tase"], tsijesai, &"", k2fKek, hac0zaniPal6, true)

static func kf2RupaHac0zaniKuba(hac0zani: Dictionary, tsijesai: bool, kefSefak: StringName = &"", k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	return kf2Hac0zaniKuba(hac0zani, tsijesai, kefSefak, k2fKek, hac0zaniPal6, true)

static func kf2FlakKefKekKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO, saxeni: bool = false, c2x: bool = false) -> StyleBoxFlat:
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	var iitbeKsaka: StringName = &"iitbe_c2q" if c2x else &"iitbe"
	var kuba: StyleBoxFlat = _kf2Qun2Kuba(Color.TRANSPARENT, skexa[&"tanek_3ohe"] if saxeni else skexa[&"tanek_sost2"], 2, 0.0)
	kf2IitbeK2f(kuba, kf2IitbeHat(iitbeKsaka, hac0zaniPal6))
	kf2IitbeSiigawe(k2fKek, kuba, iitbeKsaka, false)
	kuba.set_content_margin_all(12)
	return kuba

static func kf2Vem2KubaLha() -> float:
	return float(QAQUN2[&"qaqun2_puf2"]) + float(QAQUN2[&"qaqun2_x2x2q"]) + float(QAQUN2[&"qaqun2_m2m2"]) / 2.0

static func kf2Vem2Kuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var kuba: StyleBoxFlat = kf2Hac0zaniKuba(HAC0ZANI[&"vem2"], tsijesai, &"", k2fKek, hac0zaniPal6)
	kuba.content_margin_top = kf2Vem2KubaLha() / 2.0
	kuba.content_margin_bottom = kf2Vem2KubaLha() / 2.0
	return kuba

static func kf2Vem2C2xKuba(tsijesai: bool, _k2fKek: Control = null, _hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var weh2: Color = (TSIJE if tsijesai else HUNANI)[&"kp6te_sweweh2"]
	var vem2Iitbe: float = float(QAQUN2[&"qaqun2_m2m2"]) + float(CATU5EK[HAC0ZANI[&"vem2"][&"catu5ek"]][&"pal6"])
	var iitbePal6: float = maxf(0.0, kf2Vem2KubaLha() - vem2Iitbe * 2.0) / 2.0
	var vem2Rtl: bool = kf2C2w2qS2banaK2f(c2w2qSaxe, s2banaSaxe)
	var kuba: StyleBoxFlat = _kf2Qun2Kuba(weh2, weh2, 0.0, iitbePal6)
	kuba.set_expand_margin_all(-vem2Iitbe)
	kuba.set_expand_margin(SIDE_LEFT if vem2Rtl else SIDE_RIGHT, iitbePal6)
	return kuba

static func kf2Cab6tem2C2xKuba(tsijesai: bool, k2fKek: Control = null, hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var kuba: StyleBoxFlat = kf2Cab6tem2KekKuba(tsijesai, k2fKek, hac0zaniPal6)
	kuba.set_expand_margin_all(-float(QAQUN2[&"qaqun2_m2m2"]) - float(CATU5EK[HAC0ZANI[&"cab6tem2Kek"][&"catu5ek"]][&"pal6"]))
	return kuba

static func kf2SkakefaniKuba(tsijesai: bool, _k2fKek: Control = null, _hac0zaniPal6: Vector2 = Vector2.ZERO) -> StyleBoxFlat:
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	return _kf2Qun2Kuba(skexa[&"kp6te_sweweh2"], skexa[&"tanek_sost2"], CATU5EK[&"catu5ek_xaqa"][&"pal6"], QAQUN2[&"qaqun2_m2m2"])

static func kf2K2feS2banaKekKuba(tsijesai: bool, sukfiiq: bool, _k2fKek: Control = null) -> StyleBoxFlat:
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	return _kf2Qun2Kuba(skexa[&"tanek_3ohe" if sukfiiq else &"tanek_sost2"], skexa[&"kp6te_sweweh2" if sukfiiq else &"tanek_sost2"], CATU5EK[&"catu5ek_xaqa"][&"pal6"], QAQUN2[&"qaqun2_m2m2"], true)

static func kf2N2kKuba(tsijesai: bool, _k2fKek: Control = null) -> StyleBoxFlat:
	var weh2: Color = (TSIJE if tsijesai else HUNANI)[&"kp6te_sweweh2"]
	return _kf2Qun2Kuba(weh2, weh2, 0.0, float(QAQUN2[&"qaqun2_m2m2"]) / 2.0)

static var skakefani: Dictionary = {}

static func kf2SkakefaniSaxeni(csara: Dictionary) -> void:
	skakefani = csara.duplicate()
	tboCsara.clear()

static func kf2Skakefani(k61e: String) -> String:
	return skakefani.get(k61e, k61e) if gawe == "en" else k61e

static func kf2Vefal() -> void:
	var csaraKek: ConfigFile = ConfigFile.new()
	if csaraKek.load("user://haxe.cfg") != OK:
		return
	var c2w2qK2fe: String = str(csaraKek.get_value("haxe", "c2w2q", "horizontal-tb"))
	if not C2W2Q.has(StringName(c2w2qK2fe)):
		c2w2qK2fe = "horizontal-tb"
	c2w2qSaxe = StringName(c2w2qK2fe)
	var s2banaK2fe: StringName = &"rtl" if str(csaraKek.get_value("haxe", "s2bana", "ltr")) == "rtl" else &"ltr"
	s2banaSaxe = &"rtl" if kf2C2w2qS2banaK2f(c2w2qSaxe, s2banaK2fe) else &"ltr"
	t2l2Saxe = maxi(T2L2_QUN2, T2L2_CSARA.find(str(csaraKek.get_value("haxe", "t2l2", "qun2"))))
	t2l2S2yot2baSaxe = T2L2_S2YOT2BA_KEK if str(csaraKek.get_value("haxe", "t2l2S2yot2ba", "t2l2")) == "kek" else T2L2_S2YOT2BA_T2L2
	gawe = "en" if str(csaraKek.get_value("haxe", "gawe", "aih")) == "en" else "aih"

static func kf2Ve3aq() -> void:
	var csaraKek: ConfigFile = ConfigFile.new()
	csaraKek.set_value("haxe", "c2w2q", str(c2w2qSaxe))
	csaraKek.set_value("haxe", "s2bana", str(s2banaSaxe))
	csaraKek.set_value("haxe", "t2l2", T2L2_CSARA[t2l2Saxe])
	csaraKek.set_value("haxe", "t2l2S2yot2ba", "kek" if t2l2S2yot2baSaxe == T2L2_S2YOT2BA_KEK else "t2l2")
	csaraKek.set_value("haxe", "gawe", gawe)
	csaraKek.save("user://haxe.cfg")

static func kf2GaweSaxeni(gaweKek: String) -> void:
	gawe = "en" if gaweKek == "en" else "aih"
	kf2Ve3aq()

const TBO: Dictionary = {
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

static var tboKsaka: Array = []

static var tboCsara: Dictionary = {}

static func kf2Tbo(k61e: String) -> String:
	var catlaq: String = gawe + k61e
	if tboCsara.has(catlaq):
		return tboCsara[catlaq]
	var k61eKek: String = kf2Skakefani(k61e)
	if tboKsaka.is_empty():
		tboKsaka = TBO.keys()
		tboKsaka.sort_custom(func(kek, kekTol6): return kek.length() > kekTol6.length())
	var sunta: String = ""
	var ruva: int = 0
	while ruva < k61eKek.length():
		var xekox2q: bool = false
		for ksaka in tboKsaka:
			if k61eKek.substr(ruva, ksaka.length()) == ksaka:
				sunta += TBO[ksaka]
				ruva += ksaka.length()
				xekox2q = true
				break
		if not xekox2q:
			sunta += k61eKek[ruva]
			ruva += 1
	if tboCsara.size() >= 1024:
		tboCsara.clear()
	tboCsara[catlaq] = sunta
	return sunta

static var nesakfaani: Shader = null

static func kf2T2l2Nesakfaani() -> Shader:
	if nesakfaani != null:
		return nesakfaani
	nesakfaani = Shader.new()
	nesakfaani.code = """
shader_type canvas_item;
uniform sampler2D cafasLko : hint_screen_texture, repeat_disable, filter_linear_mipmap;
uniform vec2 hac0zaniPal6 = vec2(100.0, 100.0);
uniform vec4 hac0zaniIitbeCsara = vec4(0.0);
uniform float rupa = 1.0;
uniform float kef = 1.0;
varying float ch2niPal6;
void vertex() {
	ch2niPal6 = length(CANVAS_MATRIX[0].xy) * 32.0;
}
void fragment() {
	float ch2niSak = log2(max(ch2niPal6, 1.0)) - 0.5;
	vec4 weh2 = vec4(0.0);
	float ch2niVakokala = 0.0;
	for (int sozaN2k = -2; sozaN2k <= 2; sozaN2k++) {
		for (int ctamaN2k = -2; ctamaN2k <= 2; ctamaN2k++) {
			vec2 c2ta = vec2(float(ctamaN2k), float(sozaN2k)) * 0.75;
			float c2taPal6 = exp(-0.5 * dot(c2ta, c2ta));
			weh2 += textureLod(cafasLko, SCREEN_UV + c2ta * ch2niPal6 * SCREEN_PIXEL_SIZE, ch2niSak) * c2taPal6;
			ch2niVakokala += c2taPal6;
		}
	}
	weh2 /= ch2niVakokala;
	vec3 ch2 = mix(weh2.rgb, COLOR.rgb, COLOR.a);
	float w2d2 = 1.0;
	if (rupa > 0.5) {
		vec2 sost2 = hac0zaniPal6 * 0.5;
		vec2 raqa = UV * hac0zaniPal6;
		float iitbe = raqa.x < sost2.x ? (raqa.y < sost2.y ? hac0zaniIitbeCsara.x : hac0zaniIitbeCsara.w) : (raqa.y < sost2.y ? hac0zaniIitbeCsara.y : hac0zaniIitbeCsara.z);
		vec2 kakoHat = abs(raqa - sost2) - (sost2 - vec2(iitbe, iitbe));
		float kako = length(max(kakoHat, vec2(0.0))) + min(max(kakoHat.x, kakoHat.y), 0.0) - iitbe;
		w2d2 = 1.0 - smoothstep(-1.0, 1.0, kako);
	}
	COLOR = vec4(ch2, w2d2 * kef);
}
"""
	return nesakfaani

static func kf2T2l2Ch2niKekWeh2() -> Color:
	if t2l2Saxe != T2L2_QUN2 and t2l2S2yot2baSaxe == T2L2_S2YOT2BA_KEK:
		return kf2Ch2niWeh2(false)
	return HUNANI[&"tanek_c2c2he"]

static func kf2T2l2Ch2niWelaLha(weh2: Color, rupa: bool = true) -> ColorRect:
	var ch2niKuba: ColorRect = ColorRect.new()
	ch2niKuba.color = weh2
	ch2niKuba.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ch2niKuba.layout_direction = Control.LAYOUT_DIRECTION_LTR
	var skekii: ShaderMaterial = ShaderMaterial.new()
	skekii.shader = kf2T2l2Nesakfaani()
	skekii.set_shader_parameter(&"rupa", 1.0 if rupa else 0.0)
	skekii.set_shader_parameter(&"hac0zaniIitbeCsara", Vector4.ZERO)
	ch2niKuba.material = skekii
	return ch2niKuba

static func kf2T2l2Caqiiqte(tazu: Control) -> StringName:
	if tazu is BaseButton:
		var saxe: int = (tazu as BaseButton).get_draw_mode()
		if saxe == BaseButton.DRAW_PRESSED or saxe == BaseButton.DRAW_HOVER_PRESSED:
			return &"pressed"
		if saxe == BaseButton.DRAW_HOVER:
			return &"hover"
		if saxe == BaseButton.DRAW_DISABLED:
			return &"disabled"
		return &"normal"
	if tazu is LineEdit:
		return &"normal"
	if tazu is HSlider:
		return &"slider"
	if tazu is ProgressBar:
		return &"background"
	return &"panel"

static func kf2T2l2K2fKekTanek(tazu: Control) -> bool:
	if not (tazu is Panel or tazu is PanelContainer or tazu is BaseButton or tazu is LineEdit or tazu is HSlider or tazu is ProgressBar):
		return false
	var kuba: StyleBox = tazu.get_theme_stylebox(kf2T2l2Caqiiqte(tazu))
	return kuba != null and kuba.get_meta(&"t2l2Tanek", false) == true

static func kf2T2l2T2l2KubaVefal(k2fKek: Control, hunanu: ColorRect) -> void:
	if not is_instance_valid(k2fKek) or not is_instance_valid(hunanu):
		return
	var kuba: StyleBoxFlat = k2fKek.get_theme_stylebox(kf2T2l2Caqiiqte(k2fKek)) as StyleBoxFlat
	var raqa: Rect2 = Rect2(Vector2.ZERO, k2fKek.size)
	if kuba != null and k2fKek.offset_transform_enabled:
		raqa = raqa.grow_individual(kuba.expand_margin_left, kuba.expand_margin_top, kuba.expand_margin_right, kuba.expand_margin_bottom)
	hunanu.position = raqa.position
	hunanu.size = raqa.size
	var skekii: ShaderMaterial = hunanu.material as ShaderMaterial
	if skekii == null:
		return
	skekii.set_shader_parameter(&"hac0zaniPal6", raqa.size)
	skekii.set_shader_parameter(&"hac0zaniIitbeCsara", kf2IitbeKuba(kuba) if kuba != null else Vector4.ZERO)
	skekii.set_shader_parameter(&"kef", k2fKek.modulate.a if k2fKek.offset_transform_enabled else 1.0)

static func kf2T2l2Ch2niCsara(k2fKek: Control, hunanu: ColorRect, qun2S2bana: bool = true) -> Node2D:
	var hac0zaniCsara: T2l2Ch2niCsaraSak = T2l2Ch2niCsaraSak.new()
	hac0zaniCsara.name = &"t2l2Ch2niKek" if qun2S2bana else &"t2l2Ch2niCsara"
	if qun2S2bana:
		hac0zaniCsara.set_meta(&"t2l2Ch2niKek", true)
	hac0zaniCsara.show_behind_parent = true
	k2fKek.add_child(hac0zaniCsara)
	k2fKek.move_child(hac0zaniCsara, 0)
	hac0zaniCsara.add_child(hunanu)
	hunanu.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hac0zaniCsara.vefal = func() -> void:
		kf2T2l2T2l2KubaVefal(k2fKek, hunanu)
	k2fKek.draw.connect(hac0zaniCsara.kf2Vefal)
	hac0zaniCsara.kf2Vefal.call_deferred()
	return hac0zaniCsara

static func kf2SozanuCh2niK2f(tazu: Control) -> void:
	for hac0zaniKek in tazu.get_children():
		if hac0zaniKek is T2l2Ch2niCsaraSak:
			tazu.draw.disconnect(hac0zaniKek.kf2Vefal)
			tazu.remove_child(hac0zaniKek)
			hac0zaniKek.queue_free()
	tazu.set_meta(&"sozanuCh2ni", true)
	var t2l2Hat: bool = t2l2Saxe != T2L2_QUN2 and t2l2S2yot2baSaxe == T2L2_S2YOT2BA_T2L2
	var hac0zaniCsara: Node2D = kf2T2l2Ch2niCsara(tazu, kf2T2l2Ch2niWelaLha(Color(0, 0, 0, 0) if t2l2Hat else HUNANI[&"t2l2_w2d2"], true), false)
	if t2l2Hat:
		return
	var xema: BackBufferCopy = BackBufferCopy.new()
	xema.copy_mode = BackBufferCopy.COPY_MODE_VIEWPORT
	hac0zaniCsara.add_child(xema)
	hac0zaniCsara.move_child(xema, 0)

static func kf2KubaniK2f(tsef: Window) -> void:
	var kubani: float = DisplayServer.screen_get_dpi() / 160.0 if OS.has_feature("mobile") else DisplayServer.screen_get_scale()
	var pal6: Vector2 = Vector2(tsef.size) / Vector2(tsef.content_scale_size)
	tsef.content_scale_factor = kubani / minf(pal6.x, pal6.y)

static func _kf2TahaqT2l2saiHat() -> Variant:
	if not OS.has_feature("android") or not Engine.has_singleton(&"AndroidRuntime"):
		return null
	var qaroxema: Variant = Engine.get_singleton(&"AndroidRuntime").getApplicationContext()
	var tahaqKuba: Variant = JavaClassWrapper.wrap("android.app.WallpaperManager").getInstance(qaroxema)
	var vatahaq: Variant = tahaqKuba.getWallpaperInfo()
	return tahaqKuba.getDrawable() if vatahaq == null else vatahaq.loadThumbnail(qaroxema.getPackageManager())

static func kf2TahaqT2l2sai() -> Texture2D:
	var tahaqCsara: PackedByteArray = []
	var k2fe: Variant = _kf2TahaqT2l2saiHat()
	if k2fe != null:
		if JavaClassWrapper.get_exception() != null or not k2fe.has_java_method(&"getBitmap"):
			return null
		var sefak: Variant = JavaClassWrapper.wrap("java.io.ByteArrayOutputStream").ByteArrayOutputStream()
		k2fe.getBitmap().compress(JavaClassWrapper.wrap("android.graphics.Bitmap$CompressFormat").valueOf("JPEG"), 0x60, sefak)
		tahaqCsara = sefak.toByteArray()
	elif OS.has_feature("windows"):
		tahaqCsara = FileAccess.get_file_as_bytes(OS.get_environment("APPDATA").path_join("Microsoft/Windows/Themes/TranscodedWallpaper"))
	if tahaqCsara.is_empty():
		return null
	var tahaq: Image = Image.new()
	var thaweni: Error = tahaq.load_png_from_buffer(tahaqCsara) if tahaqCsara[0] == 0x89 else tahaq.load_jpg_from_buffer(tahaqCsara)
	if thaweni != OK:
		return null
	var kanto: Vector2i = tahaq.get_size() / 0x40
	return ImageTexture.create_from_image(tahaq.get_region(Rect2i(kanto, tahaq.get_size() - kanto * 2)))

static func kf2T2l2KubaK2f(t2l2Kuba: Control, tahaq: int, thaweni: int, t2l2T2l2SakKek: Texture2D = null) -> void:
	for hac0zaniKek in t2l2Kuba.get_children():
		t2l2Kuba.remove_child(hac0zaniKek)
		hac0zaniKek.queue_free()
	t2l2Kuba.mouse_filter = Control.MOUSE_FILTER_IGNORE
	t2l2Kuba.set_meta(&"t2l2KubaKek", true)
	if tahaq == T2L2_QUN2:
		var xabciis: ColorRect = ColorRect.new()
		xabciis.color = HUNANI[&"t2l2_geles"]
		xabciis.mouse_filter = Control.MOUSE_FILTER_IGNORE
		t2l2Kuba.add_child(xabciis)
		xabciis.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
		return
	var welaLha: TextureRect = TextureRect.new()
	welaLha.mouse_filter = Control.MOUSE_FILTER_IGNORE
	welaLha.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	welaLha.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	var tahaqT2l2sai: Texture2D = kf2TahaqT2l2sai() if tahaq == T2L2_TAHAQT2L2SAI else null
	welaLha.texture = tahaqT2l2sai if tahaqT2l2sai != null else t2l2T2l2SakKek
	t2l2Kuba.add_child(welaLha)
	welaLha.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	if thaweni == T2L2_S2YOT2BA_T2L2:
		var xemaNeksaba: BackBufferCopy = BackBufferCopy.new()
		xemaNeksaba.copy_mode = BackBufferCopy.COPY_MODE_VIEWPORT
		t2l2Kuba.add_child(xemaNeksaba)
		var ch2ni: ColorRect = kf2T2l2Ch2niWelaLha(kf2Ch2niWeh2(false), false)
		t2l2Kuba.add_child(ch2ni)
		ch2ni.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var xema: BackBufferCopy = BackBufferCopy.new()
	xema.copy_mode = BackBufferCopy.COPY_MODE_VIEWPORT
	t2l2Kuba.add_child(xema)

static func kf2T2l2Ch2niSiihabaK2f(tsef: Node, cetle: bool, kubaSiihaba: bool = false) -> void:
	if tsef.has_meta(&"t2l2Ch2niKek") or (tsef is ColorRect and tsef.name == &"t2l2Ch2ni"):
		return
	var kekT2l2Kuba: bool = kubaSiihaba
	if tsef is Control:
		var k2fKek: Control = tsef
		for hac0zaniKek in k2fKek.get_children():
			if hac0zaniKek.has_meta(&"t2l2Ch2niKek"):
				k2fKek.remove_child(hac0zaniKek)
				hac0zaniKek.queue_free()
		if k2fKek.get_meta(&"t2l2KubaKek", false) != true:
			var t2l2Kuba: bool = kf2T2l2K2fKekTanek(k2fKek)
			if k2fKek.has_meta(&"sozanuCh2ni"):
				kf2SozanuCh2niK2f(k2fKek)
			elif cetle and not kubaSiihaba and t2l2Kuba:
				var ch2niWeh2: Color = kf2Ch2niWeh2(false) if t2l2S2yot2baSaxe == T2L2_S2YOT2BA_KEK else Color(0, 0, 0, 0)
				var ch2niHateKek: ColorRect = kf2T2l2Ch2niWelaLha(ch2niWeh2, true)
				ch2niHateKek.name = &"t2l2Ch2ni"
				kf2T2l2Ch2niCsara(k2fKek, ch2niHateKek, true)
			if t2l2Kuba:
				kekT2l2Kuba = true
	for tsiizoKek in tsef.get_children():
		kf2T2l2Ch2niSiihabaK2f(tsiizoKek, cetle, kekT2l2Kuba)

static func kf2Tom6nu(tsijesai: bool) -> Theme:
	var skexa: Dictionary = TSIJE if tsijesai else HUNANI
	var tom6nu: Theme = Theme.new()
	var kefHaga: Font = null
	for k6h6 in ["res://fonts/gawekiif-ligatures.ttf", "res://fonts/gawekiif.ttf", "res://fonts/gawekiif-fallback-a.ttf", "res://fonts/gawekiif-fallback-b.ttf"]:
		if ResourceLoader.exists(k6h6):
			kefHaga = load(k6h6)
			break
	if kefHaga != null:
		tom6nu.default_font = kefHaga
	tom6nu.default_font_size = 16
	var kubaHac0zaniPal6: Vector2 = Vector2(200, 160)
	var ca12naPal6: Vector2 = Vector2(160, 48)
	for kubaKsaka in [&"PanelContainer", &"Panel", &"PopupPanel", &"PopupMenu"]:
		tom6nu.set_stylebox(&"panel", kubaKsaka, kf2ThalaKuba(tsijesai, null, kubaHac0zaniPal6))
	var ca12naSefak: Dictionary = { &"normal": &"", &"hover": &"saxeni", &"pressed": &"c2x", &"focus": &"", &"disabled": &"" }
	for sefak in ca12naSefak:
		tom6nu.set_stylebox(sefak, &"Button", kf2Ca12naKuba(tsijesai, ca12naSefak[sefak], null, ca12naPal6))
	for weh2Ksaka in [&"font_color", &"font_hover_color", &"font_pressed_color", &"font_focus_color"]:
		tom6nu.set_color(weh2Ksaka, &"Button", skexa[&"kp6te_sweweh2"])
	if t2l2Saxe != T2L2_QUN2:
		tom6nu.set_constant(&"outline_size", &"Label", K61E_CATU5EK_PAL6)
		tom6nu.set_color(&"font_outline_color", &"Label", skexa[&"t2l2_w2d2"])
	tom6nu.set_stylebox(&"normal", &"LineEdit", kf2Cat2baKuba(tsijesai, &"", null, ca12naPal6))
	tom6nu.set_stylebox(&"focus", &"LineEdit", kf2Cat2baKuba(tsijesai, &"saxeni", null, ca12naPal6))
	tom6nu.set_color(&"font_color", &"LineEdit", skexa[&"kp6te_sweweh2"])
	tom6nu.set_color(&"font_placeholder_color", &"LineEdit", skexa[&"kp6te_sost2"])
	tom6nu.set_color(&"font_color", &"Label", skexa[&"kp6te_sweweh2"])
	tom6nu.set_stylebox(&"hover", &"PopupMenu", kf2Ca12naKuba(tsijesai, &"saxeni", null, Vector2(160, 36)))
	tom6nu.set_stylebox(&"slider", &"HSlider", kf2Vem2Kuba(tsijesai, null, Vector2(160, 26)))
	tom6nu.set_stylebox(&"grabber_area", &"HSlider", kf2Vem2C2xKuba(tsijesai, null, Vector2(160, 26)))
	tom6nu.set_stylebox(&"grabber_area_highlight", &"HSlider", kf2Vem2C2xKuba(tsijesai, null, Vector2(160, 26)))
	var vem2KekKubaPal6: float = kf2Vem2KubaLha()
	var vem2KekKubaIitbe: float = vem2KekKubaPal6 / 2.0
	var vem2KekKubaKekIitbe: float = (float(QAQUN2[&"qaqun2_puf2"]) - float(QAQUN2[&"qaqun2_m2m2"])) / 2.0
	var vem2KekKubaCatu5ek: float = float(QAQUN2[&"qaqun2_m2m2"]) / 2.0
	var vem2KekKubaT2l2Sak: Image = Image.create(int(vem2KekKubaPal6), int(vem2KekKubaPal6), false, Image.FORMAT_RGBA8)
	for sozaN2k in int(vem2KekKubaPal6):
		for ctamaN2k in int(vem2KekKubaPal6):
			var kako: float = Vector2(ctamaN2k + 0.5, sozaN2k + 0.5).distance_to(Vector2(vem2KekKubaIitbe, vem2KekKubaIitbe))
			if kako > vem2KekKubaKekIitbe:
				vem2KekKubaT2l2Sak.set_pixel(ctamaN2k, sozaN2k, Color(0, 0, 0, 0))
			elif kako > vem2KekKubaKekIitbe - vem2KekKubaCatu5ek:
				vem2KekKubaT2l2Sak.set_pixel(ctamaN2k, sozaN2k, skexa[&"t2l2_geles"])
			else:
				vem2KekKubaT2l2Sak.set_pixel(ctamaN2k, sozaN2k, skexa[&"kp6te_sweweh2"])
	var vem2KekKuba: ImageTexture = ImageTexture.create_from_image(vem2KekKubaT2l2Sak)
	tom6nu.set_icon(&"grabber", &"HSlider", vem2KekKuba)
	tom6nu.set_icon(&"grabber_highlight", &"HSlider", vem2KekKuba)
	tom6nu.set_stylebox(&"background", &"ProgressBar", kf2Cab6tem2Kuba(tsijesai, null, Vector2(160, 32)))
	tom6nu.set_stylebox(&"fill", &"ProgressBar", kf2Cab6tem2C2xKuba(tsijesai, null, Vector2(160, 22)))
	return tom6nu
