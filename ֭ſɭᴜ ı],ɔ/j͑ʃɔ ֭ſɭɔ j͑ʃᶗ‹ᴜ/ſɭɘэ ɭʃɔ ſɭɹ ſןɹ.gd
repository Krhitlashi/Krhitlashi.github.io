# ⟪ ſɭɘэ ɭʃɔ ſɭɹ ſןɹ 📃 ⟫
# ſɭɹ ſᶘɔ ʌ ſɭɘэ ɭʃɔ ſɭɹ ſןɹ ⟅
extends Control

var haxe1iq: Control
var haxeTafkaq: float = 0.0
var haxeCepu: bool = false

func _haxe1iqKef() -> String:
	if haxe1iq == null or not is_instance_valid(haxe1iq):
		return ""
	if haxe1iq is LineEdit:
		return haxe1iq.text if not haxe1iq.text.is_empty() else haxe1iq.placeholder_text
	if haxe1iq is TextEdit:
		return haxe1iq.text if not haxe1iq.text.is_empty() else haxe1iq.placeholder_text
	var haxeK2f = haxe1iq.get("text")
	return str(haxeK2f) if haxeK2f != null else ""

func _haxeHunani() -> Color:
	if haxe1iq == null or not is_instance_valid(haxe1iq):
		return Color.WHITE
	var haxeHunani: Color = haxe1iq.get_meta(&"haxeC2w2qHagaWeh2", Color.WHITE)
	if (haxe1iq is LineEdit and haxe1iq.text.is_empty()) or (haxe1iq is TextEdit and haxe1iq.text.is_empty()):
		haxeHunani = haxe1iq.get_meta(&"haxeC2w2qHagaQoK61eKekWeh2", haxeHunani)
	return haxeHunani

func _haxeKefCa1ara(haxeKef: String) -> Array[String]:
	var haxeCa1ara: Array[String] = []
	var haxeVaxisa: String = haxeKef.replace("\n", " ").replace("\r", " ").replace("\t", " ").strip_edges()
	if haxeVaxisa.is_empty():
		return haxeCa1ara
	for haxeKefKek in haxeVaxisa.split(" ", false):
		if not haxeKefKek.is_empty():
			haxeCa1ara.append(haxeKefKek)
	return haxeCa1ara

func _haxeHaga() -> Font:
	if haxe1iq == null or not is_instance_valid(haxe1iq):
		return ThemeDB.fallback_font
	var haxeK2f: Font = haxe1iq.get_theme_font(&"font")
	return haxeK2f if haxeK2f != null else ThemeDB.fallback_font

func _haxeHagaPal6() -> int:
	if haxe1iq == null or not is_instance_valid(haxe1iq):
		return 16
	if haxe1iq.has_meta(&"haxeC2w2qHagaQoPal6"):
		var haxePal6Kef: int = int(haxe1iq.get_meta(&"haxeC2w2qHagaQoPal6"))
		if haxePal6Kef > 0:
			return haxePal6Kef
	var haxeK2f: int = haxe1iq.get_theme_font_size(&"font_size")
	return haxeK2f if haxeK2f > 0 else 16

func _haxeKefSefiniVakokala(haxeKefCa1ara: Array[String], haxeHaga: Font, haxeHagaPal6: int) -> float:
	var haxeVakokala: float = 0.0
	for haxeKef in haxeKefCa1ara:
		haxeVakokala = maxf(haxeVakokala, haxeHaga.get_string_size(haxeKef, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6).x)
	return haxeVakokala

func _process(_cal: float) -> void:
	queue_redraw()
	if haxe1iq == null or not is_instance_valid(haxe1iq):
		return
	var haxeKefCa1ara: Array[String] = _haxeKefCa1ara(_haxe1iqKef())
	if haxeKefCa1ara.is_empty() or haxeCepu or haxeTafkaq == 0.0 or haxeTafkaq == 180.0:
		return
	if not haxe1iq.has_meta(&"haxeC2w2qQoHatM2m2Y"):
		haxe1iq.set_meta(&"haxeC2w2qQoHatM2m2Y", haxe1iq.custom_minimum_size.y)
	var haxeKefVakokala: float = _haxeKefSefiniVakokala(haxeKefCa1ara, _haxeHaga(), _haxeHagaPal6())
	var haxeQam2Y: float = maxf(float(haxe1iq.get_meta(&"haxeC2w2qQoHatM2m2Y")), haxeKefVakokala)
	if absf(haxe1iq.custom_minimum_size.y - haxeQam2Y) > 0.5:
		var haxePal6Kek: Vector2 = haxe1iq.custom_minimum_size
		haxePal6Kek.y = haxeQam2Y
		haxe1iq.custom_minimum_size = haxePal6Kek

func _draw() -> void:
	if haxe1iq == null or not is_instance_valid(haxe1iq):
		return
	var haxeKefCa1ara: Array[String] = _haxeKefCa1ara(_haxe1iqKef())
	if haxeKefCa1ara.is_empty():
		return
	var haxeHaga: Font = _haxeHaga()
	var haxeHagaPal6: int = _haxeHagaPal6()
	var haxeHunani: Color = _haxeHunani()
	if haxeHunani.a <= 0.0:
		haxeHunani.a = 1.0
	var haxeSozaKek: float = haxeHaga.get_ascent(haxeHagaPal6)
	var haxePsazKek: float = haxeHaga.get_descent(haxeHagaPal6)
	var haxeSak: float = float(haxeHagaPal6) * 1.75
	if haxeCepu:
		var haxeKefX2x2qV: float = float(haxeHagaPal6) * 0.25
		var haxeSefiniCa1araV: Array[float] = []
		for haxeKefSefini in haxeKefCa1ara:
			haxeSefiniCa1araV.append(haxeHaga.get_string_size(haxeKefSefini, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6).x)
		var haxeKekV: bool = size.x < 48.0 or size.y < 48.0
		var haxePuf2V: float = 2.0 if haxeKekV else 8.0
		if haxe1iq.has_meta(&"haxeC2w2qQaqun2V"):
			haxePuf2V = maxf(0.0, float(haxe1iq.get_meta(&"haxeC2w2qQaqun2V")))
		var haxeKekSefini: float = maxf(size.x - haxePuf2V * 2.0, 1.0)
		var haxeKekL6da: float = maxf(size.y - haxePuf2V * 2.0, 1.0)
		var haxeKiwaSakVek2feV: int = mini(haxeKefCa1ara.size(), int(floor(haxeKekL6da / haxeSak)))
		var haxeSakVek2feVakokalaV: int = maxi(haxeKiwaSakVek2feV, mini(2, haxeKefCa1ara.size()))
		var haxeKantoVek2feV: int = clampi(int(ceil(float(haxeKefCa1ara.size()) / float(haxeSakVek2feVakokalaV))), 1, haxeKefCa1ara.size())
		var haxeSakVek2feV: int = int(ceil(float(haxeKefCa1ara.size()) / float(haxeKantoVek2feV)))
		var haxeKantoSefiniCa1araV: Array[float] = []
		var haxeKantoVek2feCa1araV: Array[int] = []
		var haxeVecax2lV: int = 0
		for haxeC in haxeKantoVek2feV:
			if haxeVecax2lV >= haxeKefCa1ara.size():
				break
			var haxeTabeV: int = haxeKefCa1ara.size() - haxeVecax2lV
			var haxeKantoTabeV: int = haxeKantoVek2feV - haxeC
			var haxeVek2feV: int = int(ceil(float(haxeTabeV) / float(haxeKantoTabeV)))
			var haxeKantoSefiniV: float = 0.0
			for haxeR in haxeVek2feV:
				if haxeVecax2lV >= haxeKefCa1ara.size():
					break
				haxeKantoSefiniV = maxf(haxeKantoSefiniV, haxeSefiniCa1araV[haxeVecax2lV])
				haxeVecax2lV += 1
			haxeKantoSefiniCa1araV.append(haxeKantoSefiniV)
			haxeKantoVek2feCa1araV.append(haxeVek2feV)
		var haxeL2haSefiniV: float = haxeKefX2x2qV * float(haxeKantoVek2feV - 1)
		for haxeKantoSefiniV in haxeKantoSefiniCa1araV:
			haxeL2haSefiniV += haxeKantoSefiniV
		var haxeL2haL6daV: float = haxeSak * float(haxeSakVek2feV)
		var haxePal6V: float = minf(1.0, minf(haxeKekSefini / maxf(haxeL2haSefiniV, 1.0), haxeKekL6da / maxf(haxeL2haL6daV, 1.0)))
		var haxeSaxeXV: float = (size.x - haxeL2haSefiniV * haxePal6V) * 0.5
		var haxeSaxeYV: float = (size.y - haxeL2haL6daV * haxePal6V) * 0.5
		var haxeS2banaPtamaV: bool = HaxeWeh2.haxeS2banaSaxe == &"rtl"
		var haxePsazV: bool = HaxeWeh2.haxeC2w2qSaxe == &"sideways-rl" or HaxeWeh2.haxeC2w2qSaxe == &"sideways-lr" or HaxeWeh2.haxeC2w2qSaxe == &"horizontal-bt"
		var haxeXV: float = (haxeSaxeXV + haxeL2haSefiniV * haxePal6V) if haxeS2banaPtamaV else haxeSaxeXV
		var haxeVecax2lTahaq: int = 0
		for haxeC in haxeKantoVek2feV:
			var haxeKantoSefiniPal6V: float = haxeKantoSefiniCa1araV[haxeC] * haxePal6V
			var haxeKantoSost2XV: float = (haxeXV - haxeKantoSefiniPal6V * 0.5) if haxeS2banaPtamaV else (haxeXV + haxeKantoSefiniPal6V * 0.5)
			for haxeR in haxeKantoVek2feCa1araV[haxeC]:
				if haxeVecax2lTahaq >= haxeKefCa1ara.size():
					break
				var haxeSakV: int = (haxeSakVek2feV - 1 - haxeR) if haxePsazV else haxeR
				var haxeKefSost2YV: float = haxeSaxeYV + (float(haxeSakV) + 0.5) * haxeSak * haxePal6V
				draw_set_transform(Vector2(haxeKantoSost2XV, haxeKefSost2YV), 0.0, Vector2(-haxePal6V if haxeS2banaPtamaV else haxePal6V, haxePal6V))
				draw_string(haxeHaga, Vector2(-haxeSefiniCa1araV[haxeVecax2lTahaq] * 0.5, (haxeSozaKek - haxePsazKek) * 0.5), haxeKefCa1ara[haxeVecax2lTahaq], HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6, haxeHunani)
				haxeVecax2lTahaq += 1
			if haxeS2banaPtamaV:
				haxeXV -= (haxeKantoSefiniCa1araV[haxeC] + haxeKefX2x2qV) * haxePal6V
			else:
				haxeXV += (haxeKantoSefiniCa1araV[haxeC] + haxeKefX2x2qV) * haxePal6V
		draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
		return
	if haxeTafkaq == 0.0 and HaxeWeh2.haxeS2banaSaxe == &"rtl":
		haxeKefCa1ara.reverse()
		var haxeQaqun2: float = float(haxeHagaPal6) * 0.25
		var haxeSefiniCa1ara: Array[float] = []
		var haxeL2haSefini: float = haxeQaqun2 * float(haxeKefCa1ara.size() - 1)
		for haxeKef in haxeKefCa1ara:
			var haxeSefini: float = haxeHaga.get_string_size(haxeKef, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6).x
			haxeSefiniCa1ara.append(haxeSefini)
			haxeL2haSefini += haxeSefini
		var haxeSakL6da: float = float(haxeHagaPal6) * 1.75
		var haxePuf2: float = 8.0 if (haxe1iq is LineEdit or haxe1iq is TextEdit) else 0.0
		var haxeRaqaSefini: float = maxf(size.x - haxePuf2 * 2.0, 1.0)
		var haxeRaqaL6da: float = maxf(size.y, 1.0)
		var haxePal6: float = minf(1.0, minf(haxeRaqaSefini / maxf(haxeL2haSefini, 1.0), haxeRaqaL6da / maxf(haxeSakL6da, 1.0)))
		var haxeSefak: int = HORIZONTAL_ALIGNMENT_LEFT
		if haxe1iq is Label:
			haxeSefak = haxe1iq.horizontal_alignment
		elif haxe1iq is LineEdit:
			haxeSefak = haxe1iq.alignment
		elif haxe1iq is TextEdit:
			haxeSefak = haxe1iq.alignment
		elif haxe1iq is Button:
			haxeSefak = haxe1iq.alignment
		var haxeTahaqSefini: float = haxeL2haSefini * haxePal6
		var haxeSaxeX: float = haxePuf2 + (haxeRaqaSefini - haxeTahaqSefini) * 0.5
		if haxeSefak == HORIZONTAL_ALIGNMENT_LEFT:
			haxeSaxeX = haxePuf2
		elif haxeSefak == HORIZONTAL_ALIGNMENT_RIGHT:
			haxeSaxeX = haxePuf2 + haxeRaqaSefini - haxeTahaqSefini
		var haxeSost2Y: float = size.y * 0.5
		var haxeX: float = haxeSaxeX
		for haxeVecax2l in haxeKefCa1ara.size():
			var haxeKefSefini: float = haxeSefiniCa1ara[haxeVecax2l] * haxePal6
			var haxeSost2X: float = haxeX + haxeKefSefini * 0.5
			draw_set_transform(Vector2(haxeSost2X, haxeSost2Y), 0.0, Vector2(-haxePal6, haxePal6))
			draw_string(haxeHaga, Vector2(-haxeSefiniCa1ara[haxeVecax2l] * 0.5, (haxeSozaKek - haxePsazKek) * 0.5), haxeKefCa1ara[haxeVecax2l], HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6, haxeHunani)
			haxeX += haxeKefSefini + haxeQaqun2 * haxePal6
		draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
		return
	if (haxeTafkaq == 90.0 or haxeTafkaq == 270.0) and HaxeWeh2.haxeS2banaSaxe == &"rtl":
		haxeKefCa1ara.reverse()
	var haxePuf2: float = 8.0 if (haxe1iq is LineEdit or haxe1iq is TextEdit) else 0.0
	var haxeRaqaX: float = maxf(size.x - haxePuf2 * 2.0, 1.0)
	var haxeL2ha: float = haxeSak * float(haxeKefCa1ara.size())
	var haxeKefVakokala: float = _haxeKefSefiniVakokala(haxeKefCa1ara, haxeHaga, haxeHagaPal6)
	var haxePal6: float = minf(1.0, haxeRaqaX / maxf(haxeL2ha, 1.0))
	haxePal6 = minf(haxePal6, size.y / maxf(haxeKefVakokala, 1.0))
	var haxeSefak: int = HORIZONTAL_ALIGNMENT_LEFT
	if haxe1iq is Label:
		haxeSefak = haxe1iq.horizontal_alignment
	elif haxe1iq is LineEdit:
		haxeSefak = haxe1iq.alignment
	elif haxe1iq is TextEdit:
		haxeSefak = haxe1iq.alignment
	elif haxe1iq is Button:
		haxeSefak = haxe1iq.alignment
	var haxeSaxeX: float = haxePuf2
	if haxeSefak == HORIZONTAL_ALIGNMENT_CENTER:
		haxeSaxeX = (size.x - haxeL2ha) * 0.5
	elif haxeSefak == HORIZONTAL_ALIGNMENT_RIGHT:
		haxeSaxeX = size.x - haxePuf2 - haxeL2ha
	haxeSaxeX = maxf(haxeSaxeX, haxePuf2)
	var haxeSost2Y: float = size.y * 0.5
	for haxeVecax2l in haxeKefCa1ara.size():
		var haxeKef: String = haxeKefCa1ara[haxeVecax2l]
		var haxeKefSefini: float = haxeHaga.get_string_size(haxeKef, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6).x
		var haxeSost2X: float = haxeSaxeX + (float(haxeVecax2l) + 0.5) * haxeSak
		draw_set_transform(Vector2(haxeSost2X, haxeSost2Y), -deg_to_rad(haxeTafkaq), Vector2(-haxePal6 if HaxeWeh2.haxeS2banaSaxe == &"rtl" else haxePal6, haxePal6))
		draw_string(haxeHaga, Vector2(-haxeKefSefini * 0.5, (haxeSozaKek - haxePsazKek) * 0.5), haxeKef, HORIZONTAL_ALIGNMENT_LEFT, -1, haxeHagaPal6, haxeHunani)
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
