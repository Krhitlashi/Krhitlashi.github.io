# ⟪ ſɭɘэ ɭʃɔ ſɭɹ ſןɹ 📃 ⟫
# ſɭɹ ſᶘɔ ʌ ſɭɘэ ɭʃɔ ſɭɹ ſןɹ ⟅
extends Control

const SAK: float = 1.75
const X2X2Q: float = 0.25

var tsiq: Control
var s2saboni: float = 0.0
var cepu: bool = false
var haga: Font
var hagaPal6: int = 16
var kefCsara: PackedStringArray = []
var sefiniCsara: PackedFloat32Array = []
var ptama: float = 1.0
var kantoCsara: Array[Array] = []
var kantoSefiniCsara: PackedFloat32Array = []
var l2haPal6: Vector2 = Vector2.ZERO

func _ready() -> void:
	if tsiq == null:
		return
	tsiq.draw.connect(_vefal)
	_vefal()

func _vefal() -> void:
	haga = tsiq.get_theme_font(&"font")
	if haga == null:
		haga = ThemeDB.fallback_font
	hagaPal6 = int(tsiq.get_meta(&"c2w2qHagaPal6", 0))
	if hagaPal6 <= 0:
		hagaPal6 = tsiq.get_theme_font_size(&"font_size")
	kefCsara = _tsiqKef().replace("\n", " ").replace("\r", " ").replace("\t", " ").split(" ", false)
	sefiniCsara.clear()
	for kef in kefCsara:
		sefiniCsara.append(haga.get_string_size(kef, HORIZONTAL_ALIGNMENT_LEFT, -1, hagaPal6).x)
	queue_redraw()
	if not kefCsara.is_empty() and not cepu and (s2saboni == 90.0 or s2saboni == 270.0):
		_m2m2K2f.call_deferred()

func _m2m2K2f() -> void:
	if not tsiq.has_meta(&"c2w2qHatM2m2Y"):
		tsiq.set_meta(&"c2w2qHatM2m2Y", tsiq.custom_minimum_size.y)
	var lha: float = maxf(float(tsiq.get_meta(&"c2w2qHatM2m2Y")), _vakokala(sefiniCsara) + tsiq.get_theme_stylebox(&"normal").get_minimum_size().y)
	if absf(tsiq.custom_minimum_size.y - lha) > 0.5:
		tsiq.custom_minimum_size.y = lha

func _kekSai() -> bool:
	return (tsiq is LineEdit or tsiq is TextEdit) and tsiq.text.is_empty()

func _tsiqKef() -> String:
	if _kekSai():
		return tsiq.placeholder_text
	var kef: Variant = tsiq.get(&"text")
	return str(kef) if kef != null else ""

func _hunani() -> Color:
	if tsiq.has_meta(&"kefC2x") and ((tsiq as BaseButton).button_pressed or Weh2.kf2T2l2Caqiiqte(tsiq) == &"pressed"):
		return tsiq.get_meta(&"kefC2x")
	var hunani: Color = tsiq.get_meta(&"c2w2qHagaK61eKekWeh2" if _kekSai() else &"c2w2qHagaWeh2", Color.WHITE)
	if hunani.a <= 0.0:
		hunani.a = 1.0
	return hunani

func _sefak() -> int:
	var sefak: Variant = tsiq.get(&"horizontal_alignment" if tsiq is Label else &"alignment")
	return int(sefak) if sefak != null else HORIZONTAL_ALIGNMENT_LEFT

func _vakokala(csara: PackedFloat32Array) -> float:
	var vakokala: float = 0.0
	for pal6 in csara:
		vakokala = maxf(vakokala, pal6)
	return vakokala

func _saxeni(raqa: float, l2ha: float) -> float:
	match _sefak():
		HORIZONTAL_ALIGNMENT_LEFT:
			return 0.0
		HORIZONTAL_ALIGNMENT_RIGHT:
			return maxf(0.0, raqa - l2ha)
	return maxf(0.0, (raqa - l2ha) * 0.5)

func _tahaq(n2k: int, sost2: Vector2, pal6: float, hunani: Color) -> void:
	draw_set_transform(sost2, -deg_to_rad(s2saboni), Vector2(pal6 * ptama, pal6))
	var lha: float = (haga.get_ascent(hagaPal6) - haga.get_descent(hagaPal6)) * 0.5
	var saxeni: Vector2 = Vector2(sefiniCsara[n2k] * -0.5, lha)
	var catu5ek: Color = Weh2.kf2K61eCatu5ek(tsiq)
	if catu5ek.a > 0.0:
		draw_string_outline(haga, saxeni, kefCsara[n2k], HORIZONTAL_ALIGNMENT_LEFT, -1, hagaPal6, Weh2.K61E_CATU5EK_PAL6, catu5ek)
	draw_string(haga, saxeni, kefCsara[n2k], HORIZONTAL_ALIGNMENT_LEFT, -1, hagaPal6, hunani)

func _draw() -> void:
	if kefCsara.is_empty():
		return
	ptama = -1.0 if Weh2.s2banaSaxe == &"rtl" else 1.0
	if cepu:
		_cepuTahaq()
	elif s2saboni == 0.0:
		_tapuTahaq()
	else:
		_c2w2qTahaq()
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

func _tapuTahaq() -> void:
	var hunani: Color = _hunani()
	var puf2: float = tsiq.get_theme_stylebox(&"normal").get_margin(SIDE_LEFT) if not tsiq is Label else 0.0
	var raqaSefini: float = maxf(size.x - puf2 * 2.0, 1.0)
	var qaqun2: float = float(hagaPal6) * X2X2Q
	kantoCsara = [[]]
	kantoSefiniCsara = [0.0]
	for n2k in kefCsara.size():
		var kanto: int = kantoCsara.size() - 1
		var l2ha: float = sefiniCsara[n2k] + (0.0 if kantoCsara[kanto].is_empty() else kantoSefiniCsara[kanto] + qaqun2)
		if not tsiq is LineEdit and not kantoCsara[kanto].is_empty() and l2ha > raqaSefini + 0.5:
			kantoCsara.append([])
			kantoSefiniCsara.append(0.0)
			kanto += 1
			l2ha = sefiniCsara[n2k]
		kantoCsara[kanto].append(n2k)
		kantoSefiniCsara[kanto] = l2ha
	var sak: float = haga.get_height(hagaPal6)
	var lha: float = sak * float(kantoCsara.size())
	var pal6: float = minf(1.0, minf(raqaSefini / maxf(_vakokala(kantoSefiniCsara), 1.0), maxf(size.y, 1.0) / maxf(lha, 1.0)))
	for kanto in kantoCsara.size():
		var l2ha: float = kantoSefiniCsara[kanto] * pal6
		var raqaKek: float = puf2 + _saxeni(raqaSefini, l2ha)
		var kekCsara: Array = kantoCsara[kanto]
		if ptama < 0.0:
			kekCsara.reverse()
		for n2k in kekCsara:
			var sefini: float = sefiniCsara[n2k] * pal6
			var sost2: Vector2 = Vector2(raqaKek + sefini * 0.5, size.y * 0.5 + ((float(kanto) + 0.5) * sak - lha * 0.5) * pal6)
			_tahaq(n2k, sost2, pal6, hunani)
			raqaKek += sefini + qaqun2 * pal6

func _c2w2qTahaq() -> void:
	var hunani: Color = _hunani()
	var sak: float = float(hagaPal6) * SAK
	var puf2: float = 8.0 if tsiq is LineEdit or tsiq is TextEdit else 0.0
	var raqaSefini: float = maxf(size.x - puf2 * 2.0, 1.0)
	var l2ha: float = sak * float(kefCsara.size())
	var pal6: float = minf(1.0, minf(raqaSefini / l2ha, size.y / maxf(_vakokala(sefiniCsara), 1.0)))
	var saxeni: float = puf2 + _saxeni(raqaSefini, l2ha * pal6)
	for ruva in kefCsara.size():
		var n2k: int = kefCsara.size() - 1 - ruva if ptama < 0.0 else ruva
		_tahaq(n2k, Vector2(saxeni + (float(ruva) + 0.5) * sak * pal6, size.y * 0.5), pal6, hunani)

func _cepuKanto(sakVakokala: int) -> void:
	var kefSak: int = kefCsara.size()
	var kantoSak: int = ceili(float(kefSak) / float(sakVakokala))
	var n2kKek: int = 0
	kantoCsara = []
	kantoSefiniCsara = []
	l2haPal6 = Vector2(float(hagaPal6) * X2X2Q * float(kantoSak - 1), 0.0)
	for kanto in kantoSak:
		var kekCsara: Array = range(n2kKek, n2kKek + ceili(float(kefSak - n2kKek) / float(kantoSak - kanto)))
		var kantoSefini: float = 0.0
		for n2k in kekCsara:
			kantoSefini = maxf(kantoSefini, sefiniCsara[n2k])
		n2kKek += kekCsara.size()
		kantoCsara.append(kekCsara)
		kantoSefiniCsara.append(kantoSefini)
		l2haPal6 = Vector2(l2haPal6.x + kantoSefini, maxf(l2haPal6.y, float(hagaPal6) * SAK * float(kekCsara.size())))

func _cepuTahaq() -> void:
	var hunani: Color = _hunani()
	var sak: float = float(hagaPal6) * SAK
	var qaqun2: float = float(hagaPal6) * X2X2Q
	var puf2: float = maxf(0.0, float(tsiq.get_meta(&"c2w2qQaqun2V", 2.0 if minf(size.x, size.y) < 48.0 else 8.0)))
	var raqa: Vector2 = (size - Vector2.ONE * puf2 * 2.0).max(Vector2.ONE)
	var kefSak: int = kefCsara.size()
	var sakVakokala: int = maxi(mini(kefSak, int(raqa.y / sak)), mini(2, kefSak))
	_cepuKanto(sakVakokala)
	if tsiq is Button and tsiq.autowrap_mode != TextServer.AUTOWRAP_OFF:
		while l2haPal6.x > raqa.x and sakVakokala < kefSak:
			sakVakokala += 1
			_cepuKanto(sakVakokala)
		if tsiq.custom_minimum_size.y < l2haPal6.y + puf2 * 2.0:
			tsiq.set_deferred(&"custom_minimum_size", Vector2(tsiq.custom_minimum_size.x, l2haPal6.y + puf2 * 2.0))
	var l2ha: Vector2 = l2haPal6
	var pal6: float = minf(1.0, minf(raqa.x / maxf(l2ha.x, 1.0), raqa.y / maxf(l2ha.y, 1.0)))
	var sakTlakak: int = kantoCsara[0].size() - 1
	var psaz: bool = Weh2.kf2C2w2qPsaz(Weh2.c2w2qSaxe)
	var raqaKek: float = l2ha.x * -0.5
	for kanto in kantoCsara.size():
		for ruva in kantoCsara[kanto].size():
			var lha: float = float(sakTlakak - ruva if psaz else ruva) + 0.5
			var sost2: Vector2 = Vector2((raqaKek + kantoSefiniCsara[kanto] * 0.5) * ptama, lha * sak - l2ha.y * 0.5)
			_tahaq(kantoCsara[kanto][ruva], size * 0.5 + sost2 * pal6, pal6, hunani)
		raqaKek += kantoSefiniCsara[kanto] + qaqun2
