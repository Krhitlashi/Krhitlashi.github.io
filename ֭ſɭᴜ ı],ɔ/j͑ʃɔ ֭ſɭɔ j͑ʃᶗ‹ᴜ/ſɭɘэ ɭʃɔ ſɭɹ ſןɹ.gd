# ⟪ ſɭɘэ ɭʃɔ ſɭɹ ſןɹ 📃 ⟫
# ſɭɹ ſᶘɔ ʌ ſɭɘэ ɭʃɔ ſɭɹ ſןɹ ⟅
extends Control

const HAXE_SAK: float = 1.75
const HAXE_X2X2Q: float = 0.25

var haxe1iq: Control
var haxeTafkaq: float = 0.0
var haxeCepu: bool = false
var haxeHaga: Font
var haxeHagaPal6: int = 16
var haxeKefCa1ara: PackedStringArray = []
var haxeSefiniCa1ara: PackedFloat32Array = []
var haxePtama: float = 1.0
var haxeKantoCa1ara: Array[Array] = []
var haxeKantoSefiniCa1ara: PackedFloat32Array = []
var haxeL2haPal6: Vector2 = Vector2.ZERO

func _ready() -> void:
	if haxe1iq == null:
		return
	haxe1iq.draw.connect(_haxeVefal)
	_haxeVefal()

func _haxeVefal() -> void:
	haxeHaga = haxe1iq.get_theme_font(&"font")
	if haxeHaga == null:
		haxeHaga = ThemeDB.fallback_font
	haxeHagaPal6 = int(haxe1iq.get_meta(&"haxeC2w2qHagaQoPal6", 0))
	if haxeHagaPal6 <= 0:
		haxeHagaPal6 = haxe1iq.get_theme_font_size(&"font_size")
	haxeKefCa1ara = _haxe1iqKef().replace("\n", " ").replace("\r", " ").replace("\t", " ").split(" ", false)
	haxeSefiniCa1ara.clear()
	for haxeKef in haxeKefCa1ara:
		haxeSefiniCa1ara.append(haxeHaga.get_string_size(haxeKef, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6).x)
	queue_redraw()
	if not haxeKefCa1ara.is_empty() and not haxeCepu and (haxeTafkaq == 90.0 or haxeTafkaq == 270.0):
		_haxeM2m2K2f.call_deferred()

func _haxeM2m2K2f() -> void:
	if not haxe1iq.has_meta(&"haxeC2w2qQoHatM2m2Y"):
		haxe1iq.set_meta(&"haxeC2w2qQoHatM2m2Y", haxe1iq.custom_minimum_size.y)
	var haxeLha: float = maxf(float(haxe1iq.get_meta(&"haxeC2w2qQoHatM2m2Y")), _haxeVakokala(haxeSefiniCa1ara) + haxe1iq.get_theme_stylebox(&"normal").get_minimum_size().y)
	if absf(haxe1iq.custom_minimum_size.y - haxeLha) > 0.5:
		haxe1iq.custom_minimum_size.y = haxeLha

func _haxeKekSai() -> bool:
	return (haxe1iq is LineEdit or haxe1iq is TextEdit) and haxe1iq.text.is_empty()

func _haxe1iqKef() -> String:
	if _haxeKekSai():
		return haxe1iq.placeholder_text
	var haxeKef: Variant = haxe1iq.get(&"text")
	return str(haxeKef) if haxeKef != null else ""

func _haxeHunani() -> Color:
	var haxeHunani: Color = haxe1iq.get_meta(&"haxeC2w2qHagaQoK61eKekWeh2" if _haxeKekSai() else &"haxeC2w2qHagaWeh2", Color.WHITE)
	if haxeHunani.a <= 0.0:
		haxeHunani.a = 1.0
	return haxeHunani

func _haxeSefak() -> int:
	var haxeSefak: Variant = haxe1iq.get(&"horizontal_alignment" if haxe1iq is Label else &"alignment")
	return int(haxeSefak) if haxeSefak != null else HORIZONTAL_ALIGNMENT_LEFT

func _haxeVakokala(haxeCa1ara: PackedFloat32Array) -> float:
	var haxeVakokala: float = 0.0
	for haxePal6 in haxeCa1ara:
		haxeVakokala = maxf(haxeVakokala, haxePal6)
	return haxeVakokala

func _haxeSaxeni(haxeRaqa: float, haxeL2ha: float) -> float:
	match _haxeSefak():
		HORIZONTAL_ALIGNMENT_LEFT:
			return 0.0
		HORIZONTAL_ALIGNMENT_RIGHT:
			return maxf(0.0, haxeRaqa - haxeL2ha)
	return maxf(0.0, (haxeRaqa - haxeL2ha) * 0.5)

func _haxeTahaq(haxeN2k: int, haxeSost2: Vector2, haxePal6: float, haxeHunani: Color) -> void:
	draw_set_transform(haxeSost2, -deg_to_rad(haxeTafkaq), Vector2(haxePal6 * haxePtama, haxePal6))
	var haxeLha: float = (haxeHaga.get_ascent(haxeHagaPal6) - haxeHaga.get_descent(haxeHagaPal6)) * 0.5
	draw_string(haxeHaga, Vector2(haxeSefiniCa1ara[haxeN2k] * -0.5, haxeLha), haxeKefCa1ara[haxeN2k], HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6, haxeHunani)

func _draw() -> void:
	if haxeKefCa1ara.is_empty():
		return
	haxePtama = -1.0 if HaxeWeh2.haxeS2banaSaxe == &"rtl" else 1.0
	if haxeCepu:
		_haxeCepuTahaq()
	elif haxeTafkaq == 0.0 or haxe1iq.has_meta(&"haxeRupaSozanuC2w2q"):
		_haxeTapuTahaq()
	else:
		_haxeC2w2qTahaq()
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

func _haxeTapuTahaq() -> void:
	var haxeHunani: Color = _haxeHunani()
	var haxeRupaTapu: bool = haxeTafkaq == 0.0
	var haxePuf2: float = haxe1iq.get_theme_stylebox(&"normal").get_margin(SIDE_LEFT) if haxeRupaTapu and not haxe1iq is Label else 0.0
	var haxeRaqa: Vector2 = size if haxeRupaTapu else Vector2(size.y, size.x)
	var haxeRaqaSefini: float = maxf(haxeRaqa.x - haxePuf2 * 2.0, 1.0)
	var haxeQaqun2: float = float(haxeHagaPal6) * HAXE_X2X2Q
	haxeKantoCa1ara = [[]]
	haxeKantoSefiniCa1ara = [0.0]
	for haxeN2k in haxeKefCa1ara.size():
		var haxeKanto: int = haxeKantoCa1ara.size() - 1
		var haxeL2ha: float = haxeSefiniCa1ara[haxeN2k] + (0.0 if haxeKantoCa1ara[haxeKanto].is_empty() else haxeKantoSefiniCa1ara[haxeKanto] + haxeQaqun2)
		if not haxe1iq is LineEdit and not haxeKantoCa1ara[haxeKanto].is_empty() and haxeL2ha > haxeRaqaSefini + 0.5:
			haxeKantoCa1ara.append([])
			haxeKantoSefiniCa1ara.append(0.0)
			haxeKanto += 1
			haxeL2ha = haxeSefiniCa1ara[haxeN2k]
		haxeKantoCa1ara[haxeKanto].append(haxeN2k)
		haxeKantoSefiniCa1ara[haxeKanto] = haxeL2ha
	var haxeSak: float = haxeHaga.get_height(haxeHagaPal6)
	var haxeLha: float = haxeSak * float(haxeKantoCa1ara.size())
	var haxePal6: float = minf(1.0, minf(haxeRaqaSefini / maxf(_haxeVakokala(haxeKantoSefiniCa1ara), 1.0), maxf(haxeRaqa.y, 1.0) / maxf(haxeLha, 1.0)))
	for haxeKanto in haxeKantoCa1ara.size():
		var haxeL2ha: float = haxeKantoSefiniCa1ara[haxeKanto] * haxePal6
		var haxeRaqaKek: float = haxePuf2 + (_haxeSaxeni(haxeRaqaSefini, haxeL2ha) if haxeRupaTapu else (haxeRaqaSefini - haxeL2ha) * 0.5)
		var haxeKekCa1ara: Array = haxeKantoCa1ara[haxeKanto]
		if haxeRupaTapu and haxePtama < 0.0:
			haxeKekCa1ara.reverse()
		for haxeN2k in haxeKekCa1ara:
			var haxeSefini: float = haxeSefiniCa1ara[haxeN2k] * haxePal6
			var haxeSost2: Vector2 = Vector2(haxeRaqaKek + haxeSefini * 0.5, haxeRaqa.y * 0.5 + ((float(haxeKanto) + 0.5) * haxeSak - haxeLha * 0.5) * haxePal6)
			_haxeTahaq(haxeN2k, haxeSost2 if haxeRupaTapu else Vector2(haxeSost2.y, haxeSost2.x), haxePal6, haxeHunani)
			haxeRaqaKek += haxeSefini + haxeQaqun2 * haxePal6

func _haxeC2w2qTahaq() -> void:
	var haxeHunani: Color = _haxeHunani()
	var haxeSak: float = float(haxeHagaPal6) * HAXE_SAK
	var haxePuf2: float = 8.0 if haxe1iq is LineEdit or haxe1iq is TextEdit else 0.0
	var haxeRaqaSefini: float = maxf(size.x - haxePuf2 * 2.0, 1.0)
	var haxeL2ha: float = haxeSak * float(haxeKefCa1ara.size())
	var haxePal6: float = minf(1.0, minf(haxeRaqaSefini / haxeL2ha, size.y / maxf(_haxeVakokala(haxeSefiniCa1ara), 1.0)))
	var haxeSaxeni: float = haxePuf2 + _haxeSaxeni(haxeRaqaSefini, haxeL2ha * haxePal6)
	for haxeRuva in haxeKefCa1ara.size():
		var haxeN2k: int = haxeKefCa1ara.size() - 1 - haxeRuva if haxePtama < 0.0 else haxeRuva
		_haxeTahaq(haxeN2k, Vector2(haxeSaxeni + (float(haxeRuva) + 0.5) * haxeSak * haxePal6, size.y * 0.5), haxePal6, haxeHunani)

func _haxeCepuKanto(haxeSakVakokala: int) -> void:
	var haxeKefSak: int = haxeKefCa1ara.size()
	var haxeKantoSak: int = ceili(float(haxeKefSak) / float(haxeSakVakokala))
	var haxeN2kKek: int = 0
	haxeKantoCa1ara = []
	haxeKantoSefiniCa1ara = []
	haxeL2haPal6 = Vector2(float(haxeHagaPal6) * HAXE_X2X2Q * float(haxeKantoSak - 1), 0.0)
	for haxeKanto in haxeKantoSak:
		var haxeKekCa1ara: Array = range(haxeN2kKek, haxeN2kKek + ceili(float(haxeKefSak - haxeN2kKek) / float(haxeKantoSak - haxeKanto)))
		var haxeKantoSefini: float = 0.0
		for haxeN2k in haxeKekCa1ara:
			haxeKantoSefini = maxf(haxeKantoSefini, haxeSefiniCa1ara[haxeN2k])
		haxeN2kKek += haxeKekCa1ara.size()
		haxeKantoCa1ara.append(haxeKekCa1ara)
		haxeKantoSefiniCa1ara.append(haxeKantoSefini)
		haxeL2haPal6 = Vector2(haxeL2haPal6.x + haxeKantoSefini, maxf(haxeL2haPal6.y, float(haxeHagaPal6) * HAXE_SAK * float(haxeKekCa1ara.size())))

func _haxeCepuTahaq() -> void:
	var haxeHunani: Color = _haxeHunani()
	var haxeSak: float = float(haxeHagaPal6) * HAXE_SAK
	var haxeQaqun2: float = float(haxeHagaPal6) * HAXE_X2X2Q
	var haxePuf2: float = maxf(0.0, float(haxe1iq.get_meta(&"haxeC2w2qQaqun2V", 2.0 if minf(size.x, size.y) < 48.0 else 8.0)))
	var haxeRaqa: Vector2 = (size - Vector2.ONE * haxePuf2 * 2.0).max(Vector2.ONE)
	var haxeKefSak: int = haxeKefCa1ara.size()
	var haxeSakVakokala: int = maxi(mini(haxeKefSak, int(haxeRaqa.y / haxeSak)), mini(2, haxeKefSak))
	_haxeCepuKanto(haxeSakVakokala)
	if haxe1iq is Button and haxe1iq.autowrap_mode != TextServer.AUTOWRAP_OFF:
		while haxeL2haPal6.x > haxeRaqa.x and haxeSakVakokala < haxeKefSak:
			haxeSakVakokala += 1
			_haxeCepuKanto(haxeSakVakokala)
		if haxe1iq.custom_minimum_size.y < haxeL2haPal6.y + haxePuf2 * 2.0:
			haxe1iq.set_deferred(&"custom_minimum_size", Vector2(haxe1iq.custom_minimum_size.x, haxeL2haPal6.y + haxePuf2 * 2.0))
	var haxeL2ha: Vector2 = haxeL2haPal6
	var haxePal6: float = minf(1.0, minf(haxeRaqa.x / maxf(haxeL2ha.x, 1.0), haxeRaqa.y / maxf(haxeL2ha.y, 1.0)))
	var haxeSakTlakak: int = haxeKantoCa1ara[0].size() - 1
	var haxePsaz: bool = HaxeWeh2.haxeC2w2qSaxe in [&"sideways-rl", &"sideways-lr", &"horizontal-bt"]
	var haxeRaqaKek: float = haxeL2ha.x * -0.5
	for haxeKanto in haxeKantoCa1ara.size():
		for haxeRuva in haxeKantoCa1ara[haxeKanto].size():
			var haxeLha: float = float(haxeSakTlakak - haxeRuva if haxePsaz else haxeRuva) + 0.5
			var haxeSost2: Vector2 = Vector2((haxeRaqaKek + haxeKantoSefiniCa1ara[haxeKanto] * 0.5) * haxePtama, haxeLha * haxeSak - haxeL2ha.y * 0.5)
			_haxeTahaq(haxeKantoCa1ara[haxeKanto][haxeRuva], size * 0.5 + haxeSost2 * haxePal6, haxePal6, haxeHunani)
		haxeRaqaKek += haxeKantoSefiniCa1ara[haxeKanto] + haxeQaqun2
