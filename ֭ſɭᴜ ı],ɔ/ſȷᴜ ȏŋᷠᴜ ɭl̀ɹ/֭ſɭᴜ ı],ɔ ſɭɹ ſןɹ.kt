package com.example.haxes2bana

// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import android.app.Activity
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Outline
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PixelFormat
import android.graphics.RectF
import android.graphics.drawable.ColorDrawable
import android.graphics.drawable.Drawable
import android.graphics.Typeface
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.style.ReplacementSpan
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.StateListDrawable
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.view.WindowInsets

enum class HaxeC2w2q(val k2fe: String) {
	horizontal_tb("horizontal-tb"),
	horizontal_bt("horizontal-bt"),
	vertical_rl("vertical-rl"),
	vertical_lr("vertical-lr"),
	sideways_rl("sideways-rl"),
	sideways_lr("sideways-lr"),
}

enum class HaxeC2w2qS2bana { ltr, rtl }
enum class HaxeT2l2 { qun2, tahaq }
enum class HaxeT2l2S2yot2ba { t2l2, kek }
enum class HaxeKanto { tapu, cepu }
enum class HaxeKantoKek { sak, s2bana }
enum class HaxeSoza { soza, psaz, ctamasai, ptamasai }

data class HaxeCatu5ek(val pal6: Float, val weh2: String)

private class HaxeT2l2KubaKekK2fe(private val haxeT2l2S2banaKek: Bitmap?, private val haxeWeh2Kek: Boolean) : Drawable() {
	private val haxeK2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
	override fun draw(canvas: Canvas) {
		canvas.drawColor(Color.BLACK)
		val haxeT2l2S2banaKek = haxeT2l2S2banaKek ?: return
		val haxeW = bounds.width().toFloat()
		val haxeH = bounds.height().toFloat()
		if (haxeW <= 0f || haxeH <= 0f) return
		val haxePal6KekQo = maxOf(haxeW / haxeT2l2S2banaKek.width, haxeH / haxeT2l2S2banaKek.height)
		val haxeDW = haxeT2l2S2banaKek.width * haxePal6KekQo
		val haxeDH = haxeT2l2S2banaKek.height * haxePal6KekQo
		val haxeCtama = bounds.left + (haxeW - haxeDW) / 2f
		val haxeQoSoza = bounds.top + (haxeH - haxeDH) / 2f
		canvas.drawBitmap(haxeT2l2S2banaKek, null, RectF(haxeCtama, haxeQoSoza, haxeCtama + haxeDW, haxeQoSoza + haxeDH), haxeK2feWeh2)
		if (haxeWeh2Kek) canvas.drawColor(HaxeWeh2.kf2HaxeKs2buWeh2(false))
	}
	override fun setAlpha(alpha: Int) { haxeK2feWeh2.alpha = alpha }
	override fun setColorFilter(colorFilter: android.graphics.ColorFilter?) { haxeK2feWeh2.colorFilter = colorFilter }
	@Deprecated("Deprecated in Java")
	override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
}

private class HaxeT2l2AraqKekK2fe(
	private val haxeKubaHat: View,
	private val haxeNeksaba: Drawable,
	private val haxeQoKa5ik: Float,
	private val haxeWeh2Kek: Boolean,
) : Drawable() {
	private val haxeK2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
	private fun haxeQoKa5ikCsara(): FloatArray? {
		var haxeK2fe: Drawable? = haxeNeksaba
		if (haxeK2fe is StateListDrawable) haxeK2fe = haxeK2fe.current
		if (haxeK2fe is GradientDrawable) {
			val haxeQoKa5ikCsara = haxeK2fe.cornerRadii
			if (haxeQoKa5ikCsara != null && haxeQoKa5ikCsara.size == 8 && haxeQoKa5ikCsara.any { it > 0f }) return haxeQoKa5ikCsara
		}
		return null
	}
	override fun draw(canvas: Canvas) {
		val haxeT2l2S2banaKek = HaxeWeh2.kf2HaxeT2l2MahaS2banaKek()
		if (haxeT2l2S2banaKek != null) {
			val haxeRaqaKek = IntArray(2)
			haxeKubaHat.getLocationOnScreen(haxeRaqaKek)
			val haxeQoSakHat = haxeKubaHat.rootView
			val haxeW = haxeQoSakHat.width.coerceAtLeast(1)
			val haxeH = haxeQoSakHat.height.coerceAtLeast(1)
			val haxePal6KekQo = maxOf(haxeW / haxeT2l2S2banaKek.width.toFloat(), haxeH / haxeT2l2S2banaKek.height.toFloat())
			val haxeDW = haxeT2l2S2banaKek.width * haxePal6KekQo
			val haxeDH = haxeT2l2S2banaKek.height * haxePal6KekQo
			val haxeCtama = (haxeW - haxeDW) / 2f - haxeRaqaKek[0]
			val haxeQoSoza = (haxeH - haxeDH) / 2f - haxeRaqaKek[1]
			val haxeK2feS2bana = canvas.save()
			val haxeQoKa5ikCsara = haxeQoKa5ikCsara()
			if (haxeQoKa5ikCsara != null && haxeQoKa5ikCsara.size == 8 && haxeQoKa5ikCsara.any { it > 0f }) {
				val haxeKantoKekKuba = Path()
				haxeKantoKekKuba.addRoundRect(RectF(bounds), haxeQoKa5ikCsara, Path.Direction.CW)
				canvas.clipPath(haxeKantoKekKuba)
			} else if (haxeQoKa5ik > 0f) {
				val haxeKantoKekKuba = Path()
				haxeKantoKekKuba.addRoundRect(RectF(bounds), haxeQoKa5ik, haxeQoKa5ik, Path.Direction.CW)
				canvas.clipPath(haxeKantoKekKuba)
			}
			canvas.drawBitmap(haxeT2l2S2banaKek, null, RectF(haxeCtama, haxeQoSoza, haxeCtama + haxeDW, haxeQoSoza + haxeDH), haxeK2feWeh2)
			if (haxeWeh2Kek) canvas.drawColor(HaxeWeh2.kf2HaxeKs2buWeh2(false))
			canvas.restoreToCount(haxeK2feS2bana)
		}
		haxeNeksaba.setBounds(bounds)
		haxeNeksaba.draw(canvas)
	}
	override fun setState(thaweni: IntArray): Boolean {
		val haxeS2banaK2feKek = haxeNeksaba.setState(thaweni)
		if (haxeS2banaK2feKek) invalidateSelf()
		return haxeS2banaK2feKek
	}
	override fun isStateful(): Boolean = haxeNeksaba.isStateful
	override fun jumpToCurrentState() { haxeNeksaba.jumpToCurrentState() }
	override fun setAlpha(alpha: Int) { haxeNeksaba.alpha = alpha; haxeK2feWeh2.alpha = alpha; invalidateSelf() }
	override fun setColorFilter(colorFilter: android.graphics.ColorFilter?) { haxeNeksaba.colorFilter = colorFilter; haxeK2feWeh2.colorFilter = colorFilter; invalidateSelf() }
	@Deprecated("Deprecated in Java")
	override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
	override fun setBounds(ctama: Int, soza: Int, ptama: Int, psaz: Int) { super.setBounds(ctama, soza, ptama, psaz); haxeNeksaba.bounds = bounds }
	override fun getOutline(outline: Outline) { haxeNeksaba.getOutline(outline) }
}

data class HaxeC2w2qFal1iqai(
	val c2w2q: HaxeC2w2q,
	val sakKanto: HaxeKanto,
	val s2banaKanto: HaxeKanto,
	val soza: HaxeSoza,
	val psaz: HaxeSoza,
	val saxeni: HaxeSoza,
	val kimexo: HaxeSoza,
	val tafkaq: Int,
)

data class HaxeKantoQo(
	val c2w2q: HaxeC2w2q,
	val s2bana: HaxeC2w2qS2bana,
	val sakKanto: HaxeKanto,
	val s2banaKanto: HaxeKanto,
	val sakSaxeni: HaxeSoza,
	val sakTlakak: HaxeSoza,
	val s2banaSaxeni: HaxeSoza,
	val s2banaTlakak: HaxeSoza,
	val tafkaq: Int,
)

data class Haxe1el2saiKantoQo(
	val sakSaxeni: Int,
	val sakTlakak: Int,
	val s2banaSaxeni: Int,
	val s2banaTlakak: Int,
)

data class HaxeQo(
	val ksakaLa3os: String = "",
	val weh2: String = "",
	val weh2Saxeni: String = "",
	val weh2C2x: String = "",
	val kefWeh2: String = "",
	val kefSost2Weh2: String = "",
	val catu5ek: String = "",
	val ka5ik: String = "",
	val ka5ikC2x: String = "",
	val qaqun2SakSaxeni: String = "",
	val qaqun2SakTlakak: String = "",
	val qaqun2S2banaSaxeni: String = "",
	val qaqun2S2banaTlakak: String = "",
	val qaqun2: String = "",
	val pal6Sak: String = "",
	val pal6S2bana: String = "",
	val pal6M2m2Sak: String = "",
	val pal6M2m2S2bana: String = "",
	val maha: String = "",
	val ks2bu: String = "",
	val kanto: String = "",
	val sefak: String = "",
	val t2l2: Boolean = false,
)

private fun kf2HaxeCepuK2f(k61e: String): List<String> =
	k61e.replace("\r", " ").replace("\n", " ").replace("\t", " ").trim().split(Regex("\\s+")).filter { it.isNotEmpty() }

class HaxeC2w2qQoK61eQoK61eHat(private val haxeK61e: String, private val haxeTafkaq: Int) : ReplacementSpan() {
	private val haxeCa1ara: List<String> = kf2HaxeCepuK2f(haxeK61e).let { if (HaxeWeh2.haxeRupaRtl) it.reversed() else it }
	private val haxeKutsuqPal6: Float = 1.75f
	override fun getSize(paint: Paint, text: CharSequence, saxe: Int, tlakak: Int, fm: Paint.FontMetricsInt?): Int {
		if (haxeCa1ara.isEmpty()) {
			if (fm != null) paint.getFontMetricsInt(fm)
			return 1
		}
		val haxePuf2K61eKekQo = haxeCa1ara.maxOf { paint.measureText(it) }
		val haxeK61eKekKuba = kotlin.math.ceil(maxOf(haxePuf2K61eKekQo, paint.textSize * 1.2f)).toInt().coerceAtLeast(1)
		if (fm != null) {
			val haxeQoSoza = -(haxeK61eKekKuba / 2)
			val haxePsaz = haxeK61eKekKuba + haxeQoSoza
			fm.top = haxeQoSoza
			fm.ascent = haxeQoSoza
			fm.descent = haxePsaz
			fm.bottom = haxePsaz
			fm.leading = 0
		}
		return kotlin.math.ceil(haxeCa1ara.size * paint.textSize * haxeKutsuqPal6).toInt().coerceAtLeast(1)
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		if (haxeCa1ara.isEmpty()) return
		val haxeKutsuq = paint.textSize * haxeKutsuqPal6
		val haxeK2feWeh2 = Paint(paint)
		haxeK2feWeh2.textAlign = Paint.Align.CENTER
		val haxeCy = (soza + psaz) * 0.5f
		val haxeK2feWeh2Sostii = -(haxeK2feWeh2.ascent() + haxeK2feWeh2.descent()) * 0.5f
		for (haxeN2k in haxeCa1ara.indices) {
			val haxeCx = x + (haxeN2k + 0.5f) * haxeKutsuq
			canvas.save()
			canvas.translate(haxeCx, haxeCy)
			canvas.rotate(-haxeTafkaq.toFloat())
			if (HaxeWeh2.haxeRupaRtl) canvas.scale(-1f, 1f)
			canvas.drawText(haxeCa1ara[haxeN2k], 0f, haxeK2feWeh2Sostii, haxeK2feWeh2)
			canvas.restore()
		}
	}
}

class HaxeRupaRtlQoK61eHat(private val haxeKubaHat: android.widget.TextView, haxeK61e: String) : ReplacementSpan() {
	private val haxeCa1ara: List<String> = kf2HaxeCepuK2f(haxeK61e).reversed()
	private val haxeQaqun2Pal6Pal6: Float = 0.25f
	private fun haxeKubaWela(): Float {
		val haxeLpW = haxeKubaHat.layoutParams?.width ?: 0
		val haxeKubaHatW = when { haxeKubaHat.width > 0 -> haxeKubaHat.width; haxeLpW > 0 -> haxeLpW; else -> 0 }
		return if (haxeKubaHatW > 0) (haxeKubaHatW - haxeKubaHat.paddingLeft - haxeKubaHat.paddingRight).coerceAtLeast(1).toFloat() else 0f
	}
	override fun getSize(paint: Paint, text: CharSequence, saxe: Int, tlakak: Int, fm: Paint.FontMetricsInt?): Int {
		if (haxeCa1ara.isEmpty()) {
			if (fm != null) paint.getFontMetricsInt(fm)
			return 1
		}
		val haxeQaqun2Pal6 = paint.textSize * haxeQaqun2Pal6Pal6
		var haxeQoPal6HatW = haxeQaqun2Pal6 * (haxeCa1ara.size - 1)
		for (haxeK61eKekQo in haxeCa1ara) haxeQoPal6HatW += paint.measureText(haxeK61eKekQo)
		if (fm != null) {
			val haxeKubaH = kotlin.math.ceil(paint.textSize * 1.25f).toInt().coerceAtLeast(1)
			val haxeQoSoza = -(haxeKubaH / 2)
			val haxePsaz = haxeQoSoza + haxeKubaH
			fm.top = haxeQoSoza
			fm.ascent = haxeQoSoza
			fm.descent = haxePsaz
			fm.bottom = haxePsaz
			fm.leading = 0
		}
		val haxePal6Sefini = haxeKubaWela()
		val haxeW = if (haxePal6Sefini > 0f) minOf(kotlin.math.ceil(haxeQoPal6HatW).toInt(), haxePal6Sefini.toInt()) else kotlin.math.ceil(haxeQoPal6HatW).toInt()
		return haxeW.coerceAtLeast(1)
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		if (haxeCa1ara.isEmpty()) return
		val haxeK2feWeh2 = Paint(paint)
		haxeK2feWeh2.textAlign = Paint.Align.CENTER
		val haxeQaqun2Pal6 = haxeK2feWeh2.textSize * haxeQaqun2Pal6Pal6
		val haxeWelaHat = FloatArray(haxeCa1ara.size) { haxeK2feWeh2.measureText(haxeCa1ara[it]) }
		var haxeQoPal6HatW = haxeQaqun2Pal6 * (haxeCa1ara.size - 1)
		for (haxeW in haxeWelaHat) haxeQoPal6HatW += haxeW
		val haxeK61eKekH = haxeK2feWeh2.textSize * 1.25f
		val haxePal6Sefini = haxeKubaWela()
		val haxeKubaH = (haxeKubaHat.height - haxeKubaHat.paddingTop - haxeKubaHat.paddingBottom).coerceAtLeast(1).toFloat()
		val haxeKekPal6HatW = if (haxePal6Sefini > 0f) minOf(haxePal6Sefini, maxOf(haxeQoPal6HatW, 1f)) else haxeQoPal6HatW
		val haxeKekPal6HatH = minOf(haxeKubaH, maxOf(haxeK61eKekH, 1f))
		val haxePal6KekQo = minOf(1f, haxeKekPal6HatW / maxOf(haxeQoPal6HatW, 1f), haxeKekPal6HatH / maxOf(haxeK61eKekH, 1f))
		val haxeCy = (soza + psaz) * 0.5f
		val haxeK2feWeh2Sostii = -(haxeK2feWeh2.ascent() + haxeK2feWeh2.descent()) * 0.5f
		var haxeCx = x + (haxeKekPal6HatW - haxeQoPal6HatW * haxePal6KekQo) * 0.5f
		for (haxeI in haxeCa1ara.indices) {
			val haxeK61eKekQoW = haxeWelaHat[haxeI] * haxePal6KekQo
			canvas.save()
			canvas.translate(haxeCx + haxeK61eKekQoW * 0.5f, haxeCy)
			canvas.scale(-haxePal6KekQo, haxePal6KekQo)
			canvas.drawText(haxeCa1ara[haxeI], 0f, haxeK2feWeh2Sostii, haxeK2feWeh2)
			canvas.restore()
			haxeCx += haxeK61eKekQoW + haxeQaqun2Pal6 * haxePal6KekQo
		}
	}
}

class HaxeRupaC2w2qQoK61eHat(private val haxeKubaHat: android.widget.TextView, haxeK61e: String, private val haxeTafkaq: Int) : ReplacementSpan() {
	private val haxeCa1ara: List<String> = kf2HaxeCepuK2f(haxeK61e)
	private val haxeKutsuqPal6: Float = 1.75f
	private fun haxePuf2KantoPal6(paint: Paint): Int {
		val haxeCa1araPal6 = haxeCa1ara.size
		if (haxeCa1araPal6 <= 0) return 0
		val kutsuq = paint.textSize * haxeKutsuqPal6
		val ptaluBukii = haxeKubaHat.layoutParams?.height ?: android.view.ViewGroup.LayoutParams.WRAP_CONTENT
		val vasiiflof = ptaluBukii == android.view.ViewGroup.LayoutParams.WRAP_CONTENT
		val tazuBukii = (haxeKubaHat.height - haxeKubaHat.paddingTop - haxeKubaHat.paddingBottom).toFloat()
		val kantoPal6 = if (tazuBukii > 0f && !(vasiiflof && tazuBukii < kutsuq * 1.5f)) (tazuBukii / kutsuq).toInt() else 2
		return maxOf(kantoPal6, minOf(2, haxeCa1araPal6)).coerceIn(1, haxeCa1araPal6)
	}
	override fun getSize(paint: Paint, text: CharSequence, saxe: Int, tlakak: Int, fm: Paint.FontMetricsInt?): Int {
		if (haxeCa1ara.isEmpty()) {
			if (fm != null) paint.getFontMetricsInt(fm)
			return 1
		}
		val haxePuf2KantoPal6 = haxePuf2KantoPal6(paint)
		val haxeKantoKekPal6 = ((haxeCa1ara.size + haxePuf2KantoPal6 - 1) / haxePuf2KantoPal6).coerceIn(1, haxeCa1ara.size)
		val haxeKantoPal6 = (haxeCa1ara.size + haxeKantoKekPal6 - 1) / haxeKantoKekPal6
		val haxeQoQaqun2 = paint.textSize * 0.25f
		val haxeWelaHat = FloatArray(haxeCa1ara.size) { paint.measureText(haxeCa1ara[it]) }
		var haxeQoPal6HatW = haxeQoQaqun2 * (haxeKantoKekPal6 - 1)
		var haxeN2kKek = 0
		for (haxeC in 0 until haxeKantoKekPal6) {
			if (haxeN2kKek >= haxeCa1ara.size) break
			val haxeKekTlakak = haxeCa1ara.size - haxeN2kKek
			val haxePal6Kek = (haxeKekTlakak + (haxeKantoKekPal6 - haxeC) - 1) / (haxeKantoKekPal6 - haxeC)
			var haxeKantoKekSefini = 0f
			for (haxeR in 0 until haxePal6Kek) {
				if (haxeN2kKek >= haxeCa1ara.size) break
				if (haxeWelaHat[haxeN2kKek] > haxeKantoKekSefini) haxeKantoKekSefini = haxeWelaHat[haxeN2kKek]
				haxeN2kKek++
			}
			haxeQoPal6HatW += haxeKantoKekSefini
		}
		if (fm != null) {
			val haxeQoK61ePal6 = kotlin.math.ceil(haxeKantoPal6 * paint.textSize * haxeKutsuqPal6).toInt().coerceAtLeast(1)
			val haxeQoSoza = -(haxeQoK61ePal6 / 2)
			val haxePsaz = haxeQoSoza + haxeQoK61ePal6
			fm.top = haxeQoSoza
			fm.ascent = haxeQoSoza
			fm.descent = haxePsaz
			fm.bottom = haxePsaz
			fm.leading = 0
		}
		val haxeLpW = haxeKubaHat.layoutParams?.width ?: 0
		val haxeKubaW = when { haxeLpW > 0 -> haxeLpW.toFloat(); haxeKubaHat.width > 0 -> haxeKubaHat.width.toFloat(); else -> haxeQoPal6HatW }
		val haxeQoHunaniW = (haxeKubaW - haxeKubaHat.paddingLeft - haxeKubaHat.paddingRight).coerceAtLeast(1f)
		return minOf(kotlin.math.ceil(haxeQoPal6HatW), kotlin.math.ceil(haxeQoHunaniW)).toInt().coerceAtLeast(1)
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		if (haxeCa1ara.isEmpty()) return
		val haxeK2feWeh2 = Paint(paint)
		haxeK2feWeh2.textAlign = Paint.Align.CENTER
		val haxeKutsuq = haxeK2feWeh2.textSize * haxeKutsuqPal6
		val haxeQoQaqun2 = haxeK2feWeh2.textSize * 0.25f
		val haxeWelaHat = FloatArray(haxeCa1ara.size) { haxeK2feWeh2.measureText(haxeCa1ara[it]) }
		val haxeKubaHatW = (haxeKubaHat.width - haxeKubaHat.paddingLeft - haxeKubaHat.paddingRight).coerceAtLeast(1).toFloat()
		val haxeKubaHatH = (haxeKubaHat.height - haxeKubaHat.paddingTop - haxeKubaHat.paddingBottom).coerceAtLeast(1).toFloat()
		val haxeKekPal6HatW = haxeKubaHatW
		val haxeKekPal6HatH = haxeKubaHatH
		val haxePuf2KantoPal6 = haxePuf2KantoPal6(haxeK2feWeh2)
		val haxeKantoKekPal6 = ((haxeCa1ara.size + haxePuf2KantoPal6 - 1) / haxePuf2KantoPal6).coerceIn(1, haxeCa1ara.size)
		val haxeKantoPal6 = (haxeCa1ara.size + haxeKantoKekPal6 - 1) / haxeKantoKekPal6
		val haxeKantoKekWela = FloatArray(haxeKantoKekPal6)
		val haxeKantoKekKiife = IntArray(haxeKantoKekPal6)
		var haxeN2kKek = 0
		for (haxeC in 0 until haxeKantoKekPal6) {
			if (haxeN2kKek >= haxeCa1ara.size) break
			val haxeKekTlakak = haxeCa1ara.size - haxeN2kKek
			val haxePal6Kek = (haxeKekTlakak + (haxeKantoKekPal6 - haxeC) - 1) / (haxeKantoKekPal6 - haxeC)
			var haxeKantoKekSefini = 0f
			for (haxeR in 0 until haxePal6Kek) {
				if (haxeN2kKek >= haxeCa1ara.size) break
				if (haxeWelaHat[haxeN2kKek] > haxeKantoKekSefini) haxeKantoKekSefini = haxeWelaHat[haxeN2kKek]
				haxeN2kKek++
			}
			haxeKantoKekWela[haxeC] = haxeKantoKekSefini
			haxeKantoKekKiife[haxeC] = haxePal6Kek
		}
		var haxeQoPal6HatW = haxeQoQaqun2 * (haxeKantoKekPal6 - 1)
		for (haxeW in haxeKantoKekWela) haxeQoPal6HatW += haxeW
		val haxeQoPal6HatH = haxeKutsuq * haxeKantoPal6
		val haxeLpW = haxeKubaHat.layoutParams?.width ?: 0
		val haxeKubaW = when { haxeLpW > 0 -> haxeLpW.toFloat(); haxeKubaHat.width > 0 -> haxeKubaHat.width.toFloat(); else -> haxeQoPal6HatW }
		val haxeQoK61eHatW = minOf(haxeQoPal6HatW, (haxeKubaW - haxeKubaHat.paddingLeft - haxeKubaHat.paddingRight).coerceAtLeast(1f))
		val haxeLpH = haxeKubaHat.layoutParams?.height ?: 0
		val haxeKubaH = when { haxeLpH > 0 -> haxeLpH.toFloat(); haxeKubaHat.height > 0 -> haxeKubaHat.height.toFloat(); else -> haxeQoPal6HatH }
		val haxeQoK61eHatH = minOf(haxeQoPal6HatH, (haxeKubaH - haxeKubaHat.paddingTop - haxeKubaHat.paddingBottom).coerceAtLeast(1f))
		val haxePal6KekQo = minOf(1f, haxeQoK61eHatW / maxOf(haxeQoPal6HatW, 1f), haxeQoK61eHatH / maxOf(haxeQoPal6HatH, 1f))
		val haxeCx = x + haxeQoK61eHatW * 0.5f
		val haxeCy = (soza + psaz).toFloat() * 0.5f
		val haxeK2feWeh2Sostii = -(haxeK2feWeh2.ascent() + haxeK2feWeh2.descent()) * 0.5f
		val haxeSaxeniX = haxeCx - haxeQoPal6HatW * haxePal6KekQo * 0.5f
		val haxeSaxeniY = haxeCy - haxeQoPal6HatH * haxePal6KekQo * 0.5f
		val haxePsazK2feKek = HaxeWeh2.haxeRupaPsaz
		val haxeRtlK2feKek = HaxeWeh2.haxeRupaRtl
		var haxeX = haxeSaxeniX
		var haxeN2k = 0
		for (haxeTona in 0 until haxeKantoKekPal6) {
			val haxeC = if (haxeRtlK2feKek) haxeKantoKekPal6 - 1 - haxeTona else haxeTona
			val haxeKantoKekRaqa = haxeX + haxeKantoKekWela[haxeC] * haxePal6KekQo * 0.5f
			for (haxeR in 0 until haxeKantoKekKiife[haxeC]) {
				if (haxeN2k >= haxeCa1ara.size) break
				val haxeK2feKekR = if (haxePsazK2feKek) haxeKantoPal6 - 1 - haxeR else haxeR
				val haxeK61eKekQoCy = haxeSaxeniY + (haxeK2feKekR + 0.5f) * haxeKutsuq * haxePal6KekQo
				canvas.save()
				canvas.translate(haxeKantoKekRaqa, haxeK61eKekQoCy)
				canvas.scale(haxePal6KekQo, haxePal6KekQo)
				if (haxeRtlK2feKek) canvas.scale(-1f, 1f)
				canvas.drawText(haxeCa1ara[haxeN2k], 0f, haxeK2feWeh2Sostii, haxeK2feWeh2)
				canvas.restore()
				haxeN2k++
			}
			haxeX += (haxeKantoKekWela[haxeC] + haxeQoQaqun2) * haxePal6KekQo
		}
	}
}

object HaxeWeh2 {
	@Volatile var haxeTafkaq: Int = 0
	@Volatile var haxeC2w2qSaxe: HaxeC2w2q = HaxeC2w2q.horizontal_tb
	@Volatile var haxeGawe: String = "aih"
	@Volatile var haxeS2banaSaxe: HaxeC2w2qS2bana = HaxeC2w2qS2bana.ltr
	@Volatile var haxeT2l2Saxe: HaxeT2l2 = HaxeT2l2.qun2
	@Volatile var haxeT2l2S2yot2baSaxe: HaxeT2l2S2yot2ba = HaxeT2l2S2yot2ba.t2l2
	private var haxeT2l2T2l2K2feKekSaxeni: Bitmap? = null
	private var haxeT2l2MahaKekSaxeni: Bitmap? = null
	val haxeRupaRtl: Boolean get() = kf2HaxeC2w2qS2banaK2f(haxeC2w2qSaxe, haxeS2banaSaxe)
	@Volatile var haxeRupaPsaz: Boolean = false
	private val haxeKantoK2fHat = java.util.WeakHashMap<View, Boolean>()
	const val HAXE_MAHA_S2YOT2BA: Float = 1.125f
	const val HAXE_CAN2K_ALFA: Float = 0.4375f
	const val HAXE_CAN2K_WAK: Float = 7f
	const val HAXE_CAN2K_L6DA: Float = 2f
	const val HAXE_CAN2K_PET: Float = 2f
	const val HAXE_CAN2K_KA5IK: Float = 1f

	val HAXE_HUNANI: Map<String, Int> = mapOf(
		"t2l2_geles" to 0xFF000000.toInt(),
		"t2l2_w2d2" to 0xA0000000.toInt(),
		"kef_geles" to 0xFFFFFFFF.toInt(),
		"kef_sost2" to 0xFFC8C8C8.toInt(),
		"tanek_c2c2he" to 0x10FFFFFF.toInt(),
		"tanek_sost2" to 0x20FFFFFF.toInt(),
		"tanek_3ohe" to 0x30FFFFFF.toInt(),
		"tanek_hunani" to 0x20000000.toInt(),
	)

	val HAXE_1IJE: Map<String, Int> = mapOf(
		"t2l2_geles" to 0xFFFFFFFF.toInt(),
		"t2l2_w2d2" to 0xA0FFFFFF.toInt(),
		"kef_geles" to 0xFF000000.toInt(),
		"kef_sost2" to 0xFF484848.toInt(),
		"tanek_c2c2he" to 0x08000000.toInt(),
		"tanek_sost2" to 0x18000000.toInt(),
		"tanek_3ohe" to 0x28000000.toInt(),
		"tanek_hunani" to 0x18FFFFFF.toInt(),
	)

	val HAXE_KA5IK: Map<String, FloatArray> = mapOf(
		"ka5ik" to floatArrayOf(0.5f, 0.25f, 3f, 1f),
		"c2q" to floatArrayOf(0.5f, 0.5f, 6f, 6f),
	)

	val HAXE_QAQUN2: Map<String, Float> = mapOf(
		"qaqun2_puf2" to 16f,
		"qaqun2_sost2" to 12f,
		"qaqun2_x2x2q" to 8f,
		"qaqun2_m2m2" to 4f,
	)

	val HAXE_CATU5EK: Map<String, HaxeCatu5ek> = mapOf(
		"catu5ek_1" to HaxeCatu5ek(1f, "tanek_sost2"),
		"catu5ek_2" to HaxeCatu5ek(1f, "tanek_3ohe"),
		"catu5ek_hunani" to HaxeCatu5ek(1f, "tanek_hunani"),
	)

	val HAXE_C2W2Q: Map<HaxeC2w2q, HaxeC2w2qFal1iqai> = mapOf(
		HaxeC2w2q.horizontal_tb to HaxeC2w2qFal1iqai(HaxeC2w2q.horizontal_tb, HaxeKanto.tapu, HaxeKanto.cepu, HaxeSoza.ctamasai, HaxeSoza.ptamasai, HaxeSoza.soza, HaxeSoza.psaz, 0),
		HaxeC2w2q.horizontal_bt to HaxeC2w2qFal1iqai(HaxeC2w2q.horizontal_bt, HaxeKanto.tapu, HaxeKanto.cepu, HaxeSoza.psaz, HaxeSoza.soza, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 0),
		HaxeC2w2q.vertical_rl to HaxeC2w2qFal1iqai(HaxeC2w2q.vertical_rl, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ptamasai, HaxeSoza.ctamasai, 90),
		HaxeC2w2q.vertical_lr to HaxeC2w2qFal1iqai(HaxeC2w2q.vertical_lr, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 90),
		HaxeC2w2q.sideways_rl to HaxeC2w2qFal1iqai(HaxeC2w2q.sideways_rl, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ptamasai, HaxeSoza.ctamasai, 90),
		HaxeC2w2q.sideways_lr to HaxeC2w2qFal1iqai(HaxeC2w2q.sideways_lr, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.psaz, HaxeSoza.soza, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 270),
	)

	val HAXE_QO: Map<String, HaxeQo> = mapOf(
		"thala" to HaxeQo(ksakaLa3os = "thala", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
		"ca12na" to HaxeQo(ksakaLa3os = "ca12na", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", ka5ikC2x = "c2q", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", pal6M2m2S2bana = "56px", kanto = "row", sefak = "center", t2l2 = true),
		"cat2ba" to HaxeQo(ksakaLa3os = "cat2ba", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kef_geles", kefSost2Weh2 = "kef_sost2", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_puf2", qaqun2SakTlakak = "qaqun2_puf2", qaqun2S2banaSaxeni = "qaqun2_puf2", qaqun2S2banaTlakak = "qaqun2_puf2", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"ksaka" to HaxeQo(ksakaLa3os = "ksaka", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "c2q", qaqun2SakSaxeni = "qaqun2_puf2", qaqun2SakTlakak = "qaqun2_puf2", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", maha = "maha", kanto = "row", sefak = "center", t2l2 = true),
		"ksakaKek" to HaxeQo(ksakaLa3os = "ksakaKek", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", ka5ikC2x = "c2q", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", pal6Sak = "32px", kanto = "row", sefak = "center", t2l2 = true),
		"sak" to HaxeQo(ksakaLa3os = "sak", weh2 = "kef_sost2", catu5ek = "catu5ek_1", ka5ik = "c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", pal6Sak = "32px", kanto = "row", sefak = "center"),
		"flak" to HaxeQo(ksakaLa3os = "flak", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
		"sozanu" to HaxeQo(ksakaLa3os = "sozanu", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", maha = "maha", kanto = "column", sefak = "stretch", t2l2 = true),
		"cakaxa" to HaxeQo(ksakaLa3os = "cakaxa", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", maha = "maha", kanto = "row", sefak = "center", t2l2 = true),
		"vem2" to HaxeQo(ksakaLa3os = "vem2", weh2 = "tanek_sost2", catu5ek = "catu5ek_1", ka5ik = "c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", kanto = "row", sefak = "center", t2l2 = true),
		"sukf2qani" to HaxeQo(ksakaLa3os = "sukf2qani", weh2 = "tanek_sost2", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"weh2" to HaxeQo(ksakaLa3os = "weh2", weh2 = "tanek_sost2", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", kanto = "row", sefak = "center", t2l2 = true),
		"cab6tem2" to HaxeQo(ksakaLa3os = "cab6tem2", weh2 = "tanek_sost2", catu5ek = "catu5ek_1", ka5ik = "c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", kanto = "row", sefak = "center", t2l2 = true),
		"cab6tem2Kek" to HaxeQo(ksakaLa3os = "cab6tem2Kek", weh2 = "kef_geles", catu5ek = "catu5ek_hunani", ka5ik = "c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", pal6S2bana = "12px", kanto = "row", sefak = "center"),
		"c2w2qkuba" to HaxeQo(ksakaLa3os = "c2w2qkuba", weh2 = "tanek_c2c2he", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "flex-start", t2l2 = true),
		"thalaN2tase" to HaxeQo(ksakaLa3os = "thalaN2tase", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", maha = "maha", kanto = "column", sefak = "stretch", t2l2 = true),
	)

	val HAXE_1EL2SAI_SKEXA: Map<HaxeSoza, String> = mapOf(
		HaxeSoza.soza to "1el2sai_soza",
		HaxeSoza.psaz to "1el2sai_psaz",
		HaxeSoza.ctamasai to "1el2sai_ctamasai",
		HaxeSoza.ptamasai to "1el2sai_ptamasai",
	)

	fun kf2HaxeC2w2qFal1iqai(c2w2q: HaxeC2w2q): HaxeC2w2qFal1iqai = HAXE_C2W2Q.getValue(c2w2q)

	fun kf2HaxeKantoQo(c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana = HaxeC2w2qS2bana.ltr): HaxeKantoQo {
		val fal1iqai = kf2HaxeC2w2qFal1iqai(c2w2q)
		val vfok: (HaxeSoza) -> HaxeSoza = { soza ->
			if (s2bana != HaxeC2w2qS2bana.rtl) {
				soza
			} else when (soza) {
				HaxeSoza.ctamasai -> HaxeSoza.ptamasai
				HaxeSoza.ptamasai -> HaxeSoza.ctamasai
				HaxeSoza.soza -> HaxeSoza.psaz
				HaxeSoza.psaz -> HaxeSoza.soza
			}
		}
		return HaxeKantoQo(
			c2w2q,
			s2bana,
			fal1iqai.sakKanto,
			fal1iqai.s2banaKanto,
			vfok(fal1iqai.soza),
			vfok(fal1iqai.psaz),
			fal1iqai.saxeni,
			fal1iqai.kimexo,
			fal1iqai.tafkaq,
		)
	}

	fun kf2HaxeKantoQoKek(kantoQo: HaxeKantoQo, kanto: HaxeKantoKek, saxeni: Boolean): HaxeSoza {
		if (kanto == HaxeKantoKek.sak) return if (saxeni) kantoQo.sakSaxeni else kantoQo.sakTlakak
		return if (saxeni) kantoQo.s2banaSaxeni else kantoQo.s2banaTlakak
	}

	fun kf2HaxePal6(kantoQo: HaxeKantoQo, sakPal6: Float, s2banaPal6: Float): Pair<Float, Float> {
		return if (kantoQo.sakKanto == HaxeKanto.tapu) Pair(sakPal6, s2banaPal6) else Pair(s2banaPal6, sakPal6)
	}

	fun kf2HaxeQoQaqun2Hat(kantoQo: HaxeKantoQo, sakSaxeni: Float, sakTlakak: Float, s2banaSaxeni: Float, s2banaTlakak: Float): Map<HaxeSoza, Float> {
		val qaqun2 = mutableMapOf<HaxeSoza, Float>(HaxeSoza.soza to 0f, HaxeSoza.psaz to 0f, HaxeSoza.ctamasai to 0f, HaxeSoza.ptamasai to 0f)
		qaqun2[kantoQo.sakSaxeni] = sakSaxeni
		qaqun2[kantoQo.sakTlakak] = sakTlakak
		qaqun2[kantoQo.s2banaSaxeni] = s2banaSaxeni
		qaqun2[kantoQo.s2banaTlakak] = s2banaTlakak
		return qaqun2
	}

	fun kf2HaxeQaqun2(kantoQo: HaxeKantoQo, sakQaqun2: Float, s2banaQaqun2: Float): Map<HaxeSoza, Float> {
		return kf2HaxeQoQaqun2Hat(kantoQo, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2)
	}

	fun kf2HaxeQaqun2Skexa(ksaka: String): Float = HAXE_QAQUN2[ksaka] ?: 0f

	fun kf2HaxeKantoQoC2x(): HaxeKantoQo = kf2HaxeKantoQo(haxeC2w2qSaxe, haxeS2banaSaxe)
	fun kf2HaxeQoSozanuQoQaqun2(kubani: Float): Int = (kf2HaxeQaqun2Skexa("qaqun2_puf2") * kubani).toInt()
	fun kf2HaxeQoSozanuKantoS2bana(kubani: Float): Int = (kf2HaxeQaqun2Skexa("qaqun2_puf2") * 3 * kubani).toInt()
	fun kf2HaxeQoSozanuQaqun2Puf2(kubani: Float): Int = ((kf2HaxeQaqun2Skexa("qaqun2_puf2") * 5 + kf2HaxeQaqun2Skexa("qaqun2_x2x2q")) * kubani).toInt()
	fun kf2HaxeQoSozanuWelaKek(): Float = kf2HaxeQaqun2Skexa("qaqun2_puf2") * 32f
	fun kf2HaxeQoSozanuQo(kanto: String): String = when (kanto) { "soza" -> "cakaxa"; "psaz" -> "ksaka"; else -> "sozanu" }

	fun kf2HaxeQoSozanuQoHunani(niitanu: ScrollView): LinearLayout = niitanu.getChildAt(0) as LinearLayout

	fun kf2HaxeQoSozanuSaxe(qaroxema: Context, kanto: String, kubani: Float, tapu: Boolean = false, haxeKnahe: Int = Gravity.NO_GRAVITY): ScrollView {
		val katakano = kf2HaxeQoSozanuQo(kanto)
		val vasiiflof = ScrollView(qaroxema)
		vasiiflof.isFillViewport = false
		vasiiflof.background = when (katakano) { "cakaxa" -> kf2HaxeCakaxa(vasiiflof, false, kubani); "ksaka" -> kf2HaxeKsaka(vasiiflof, false, kubani); else -> kf2HaxeSozanu(vasiiflof, false, kubani) }
		kf2HaxeQoQaqun2Kek(vasiiflof, HAXE_QO.getValue(katakano), kf2HaxeKantoQoC2x(), kubani)
		val niitanu = LinearLayout(qaroxema)
		niitanu.orientation = if (tapu) LinearLayout.HORIZONTAL else LinearLayout.VERTICAL
		if (haxeKnahe != Gravity.NO_GRAVITY) niitanu.gravity = haxeKnahe
		vasiiflof.addView(niitanu, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT))
		val haxeQoSozanuXehate = if ((kanto == "ctama" || kanto == "ptama") && kf2HaxeC2w2qCepu(haxeC2w2qSaxe)) "haxeQoSozanuQoCa1ara" else "haxeQoSozanu"
		vasiiflof.tag = haxeQoSozanuXehate
		niitanu.tag = haxeQoSozanuXehate
		vasiiflof.visibility = View.GONE
		return vasiiflof
	}

	fun kf2HaxeQoSozanuCa1araQo(kanto: String, kubani: Float, niitanuKek: Int = 0): FrameLayout.LayoutParams {
		val qaqunii = kf2HaxeQoSozanuQoQaqun2(kubani)
		val nariisa = kf2HaxeQoSozanuKantoS2bana(kubani)
		val kantoQaqunii = kf2HaxeQoSozanuQaqun2Puf2(kubani)
		val ptaluKek: FrameLayout.LayoutParams
		when (kanto) {
			"soza" -> { ptaluKek = FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT); ptaluKek.gravity = Gravity.TOP; ptaluKek.setMargins(qaqunii, qaqunii, qaqunii, 0) }
			"psaz" -> { ptaluKek = FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT); ptaluKek.gravity = Gravity.BOTTOM; ptaluKek.setMargins(qaqunii, 0, qaqunii, qaqunii + niitanuKek) }
			"ctama" -> { ptaluKek = FrameLayout.LayoutParams(nariisa, FrameLayout.LayoutParams.MATCH_PARENT); ptaluKek.gravity = Gravity.START; if (haxeS2banaSaxe == HaxeC2w2qS2bana.rtl) ptaluKek.setMargins(0, kantoQaqunii, qaqunii, kantoQaqunii) else ptaluKek.setMargins(qaqunii, kantoQaqunii, 0, kantoQaqunii) }
			else -> { ptaluKek = FrameLayout.LayoutParams(nariisa, FrameLayout.LayoutParams.MATCH_PARENT); ptaluKek.gravity = Gravity.END; if (haxeS2banaSaxe == HaxeC2w2qS2bana.rtl) ptaluKek.setMargins(qaqunii, kantoQaqunii, 0, kantoQaqunii) else ptaluKek.setMargins(0, kantoQaqunii, qaqunii, kantoQaqunii) }
		}
		return ptaluKek
	}

	fun kf2HaxeQoSozanuNiitanuQaqun2(niitanuTazu: View, haxeQoSozanuCsara: List<View>, kubani: Float) {
		val niitanuKuba = android.graphics.Rect()
		niitanuTazu.getGlobalVisibleRect(niitanuKuba)
		val qaquniiPx = kf2HaxeQoSozanuQoQaqun2(kubani)
		for (haxeQoKek in haxeQoSozanuCsara) {
			val ptaluKek = haxeQoKek.layoutParams as? FrameLayout.LayoutParams ?: continue
			val raqa = android.graphics.Rect()
			haxeQoKek.getGlobalVisibleRect(raqa)
			val haxeSefiniKek = minOf(raqa.right, niitanuKuba.right) - maxOf(raqa.left, niitanuKuba.left)
			val haxeL6daKek = minOf(raqa.bottom, niitanuKuba.bottom) - maxOf(raqa.top, niitanuKuba.top)
			if (haxeSefiniKek <= 0 || haxeL6daKek <= 0) continue
			val maxemaKuba = android.graphics.Rect(0, 0, niitanuTazu.resources.displayMetrics.widthPixels, niitanuTazu.resources.displayMetrics.heightPixels)
			val maxemaTazu = haxeQoKek.parent as? View
			if (maxemaTazu != null) maxemaTazu.getGlobalVisibleRect(maxemaKuba)
			val ctama = raqa.right - niitanuKuba.left + qaquniiPx
			val ptama = niitanuKuba.right - raqa.left + qaquniiPx
			val soza = raqa.bottom - niitanuKuba.top + qaquniiPx
			val psaz = niitanuKuba.bottom - raqa.top + qaquniiPx
			val ctamaSefak = raqa.left - maxemaKuba.left - ctama >= qaquniiPx
			val ptamaSefak = maxemaKuba.right - raqa.right - ptama >= qaquniiPx
			val sozaSefak = raqa.top - maxemaKuba.top - soza >= qaquniiPx
			val psazSefak = maxemaKuba.bottom - raqa.bottom - psaz >= qaquniiPx
			var ciiwiiq = -1
			var santa = Int.MAX_VALUE
			if (ctamaSefak && ctama < santa) { ciiwiiq = 0; santa = ctama }
			if (ptamaSefak && ptama < santa) { ciiwiiq = 1; santa = ptama }
			if (sozaSefak && soza < santa) { ciiwiiq = 2; santa = soza }
			if (psazSefak && psaz < santa) { ciiwiiq = 3; santa = psaz }
			if (ciiwiiq < 0) continue
			if (ciiwiiq == 0) { if ((ptaluKek.gravity and Gravity.HORIZONTAL_GRAVITY_MASK) == (Gravity.END and Gravity.HORIZONTAL_GRAVITY_MASK)) ptaluKek.rightMargin += santa else ptaluKek.leftMargin -= santa }
			else if (ciiwiiq == 1) { if ((ptaluKek.gravity and Gravity.HORIZONTAL_GRAVITY_MASK) == (Gravity.END and Gravity.HORIZONTAL_GRAVITY_MASK)) ptaluKek.rightMargin -= santa else ptaluKek.leftMargin += santa }
			else if (ciiwiiq == 2) { if ((ptaluKek.gravity and Gravity.VERTICAL_GRAVITY_MASK) == (Gravity.BOTTOM and Gravity.VERTICAL_GRAVITY_MASK)) ptaluKek.bottomMargin += santa else ptaluKek.topMargin -= santa }
			else { if ((ptaluKek.gravity and Gravity.VERTICAL_GRAVITY_MASK) == (Gravity.BOTTOM and Gravity.VERTICAL_GRAVITY_MASK)) ptaluKek.bottomMargin -= santa else ptaluKek.topMargin += santa }
			haxeQoKek.layoutParams = ptaluKek
		}
	}

	fun kf2HaxeQoSozanuTafal(): Boolean = haxeC2w2qSaxe != HaxeC2w2q.horizontal_tb && haxeC2w2qSaxe != HaxeC2w2q.horizontal_bt
	fun kf2HaxeQoSozanuQoS2banaKantoQoCiiwiiq(): Int {
		val c2w2q = haxeC2w2qSaxe
		if (c2w2q == HaxeC2w2q.vertical_rl || c2w2q == HaxeC2w2q.sideways_rl) return View.LAYOUT_DIRECTION_RTL
		if (c2w2q == HaxeC2w2q.vertical_lr || c2w2q == HaxeC2w2q.sideways_lr) return View.LAYOUT_DIRECTION_LTR
		return kf2HaxeKantoQoCiiwiiq(haxeC2w2qSaxe, haxeS2banaSaxe)
	}
	fun kf2HaxeQoSozanuS2banaKuba(niitanu: View, niitanuTazu: View?, kubani: Float) {
		val haxeCafasKek = niitanu.resources.displayMetrics
		val haxeSefiniCafas = haxeCafasKek.widthPixels / kubani
		val haxeL6daCafas = haxeCafasKek.heightPixels / kubani
		val miimii = kf2HaxeQoSozanuWelaKek()
		val miimiiCepu = haxeSefiniCafas <= miimii && haxeSefiniCafas <= haxeL6daCafas
		val miimiiTapu = haxeL6daCafas <= miimii && haxeSefiniCafas > haxeL6daCafas
		val qaqunii = kf2HaxeQoSozanuQoQaqun2(kubani)
		val caxema = niitanu.parent as? FrameLayout
		val caxemaSefini = caxema?.width ?: haxeCafasKek.widthPixels
		val caxemaBukii = caxema?.height ?: haxeCafasKek.heightPixels
		val ptaluKek = FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT)
		niitanu.translationX = 0f
		niitanu.translationY = 0f
		if (miimiiCepu) {
			ptaluKek.width = FrameLayout.LayoutParams.MATCH_PARENT
			ptaluKek.height = FrameLayout.LayoutParams.WRAP_CONTENT
			ptaluKek.gravity = Gravity.BOTTOM or Gravity.START
			ptaluKek.setMargins(qaqunii, qaqunii, qaqunii, (niitanuTazu?.height ?: 0) + qaqunii * 2)
		} else if (miimiiTapu) {
			ptaluKek.width = FrameLayout.LayoutParams.WRAP_CONTENT
			ptaluKek.height = (caxemaBukii - qaqunii * 2).coerceAtLeast(1)
			ptaluKek.gravity = Gravity.TOP or Gravity.START
			ptaluKek.setMargins(qaqunii, qaqunii, qaqunii, qaqunii)
		} else {
			ptaluKek.gravity = Gravity.CENTER
			ptaluKek.setMargins(qaqunii, qaqunii, qaqunii, qaqunii)
		}
		if (niitanu is ScrollView) {
			niitanu.isFillViewport = false
			val haxeQoKek = niitanu.getChildAt(0)
			if (haxeQoKek != null) {
				val haxeQoKekCa1araQo = haxeQoKek.layoutParams
				if (haxeQoKekCa1araQo != null && haxeQoKekCa1araQo.height != FrameLayout.LayoutParams.WRAP_CONTENT) {
					haxeQoKekCa1araQo.height = FrameLayout.LayoutParams.WRAP_CONTENT
					haxeQoKek.layoutParams = haxeQoKekCa1araQo
				}
			}
		}
		niitanu.layoutParams = ptaluKek
	}

	fun kf2Haxe1el2saiKantoQo(kantoQo: HaxeKantoQo, haxe1el2sai: Map<HaxeSoza, Int>): Haxe1el2saiKantoQo {
		return Haxe1el2saiKantoQo(
			haxe1el2sai.getValue(kantoQo.sakSaxeni),
			haxe1el2sai.getValue(kantoQo.sakTlakak),
			haxe1el2sai.getValue(kantoQo.s2banaSaxeni),
			haxe1el2sai.getValue(kantoQo.s2banaTlakak),
		)
	}

	fun kf2Haxe1el2saiSoza(haxe1el2sai: WindowInsets, kantoQo: HaxeKantoQo): Haxe1el2saiKantoQo {
		val pal6 = haxe1el2sai.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
		val haxe1el2sai = mapOf(
			HaxeSoza.soza to pal6.top,
			HaxeSoza.psaz to pal6.bottom,
			HaxeSoza.ctamasai to pal6.left,
			HaxeSoza.ptamasai to pal6.right,
		)
		return kf2Haxe1el2saiKantoQo(kantoQo, haxe1el2sai)
	}

	fun kf2HaxeTafkaq(c2w2q: HaxeC2w2q): Float = kf2HaxeC2w2qFal1iqai(c2w2q).tafkaq.toFloat()

	fun kf2HaxePhysKnaheutaz(soza: String): Int {
		val haxeSoza = if (haxeRupaRtl) soza.replace("left", "__l").replace("right", "left").replace("__l", "right").replace("start", "__s").replace("end", "start").replace("__s", "end") else soza
		val haxeKekCsara = haxeSoza.split("-")
		var haxeTapuGravity: Int = 0
		var haxeCepuGravity: Int = 0
		for (haxeSozaQoKek in haxeKekCsara) {
			if (haxeSozaQoKek == "left") haxeTapuGravity = Gravity.LEFT
			else if (haxeSozaQoKek == "right") haxeTapuGravity = Gravity.RIGHT
			else if (haxeSozaQoKek == "top") haxeCepuGravity = Gravity.TOP
			else if (haxeSozaQoKek == "bottom") haxeCepuGravity = Gravity.BOTTOM
		}
		if ("center" in haxeKekCsara) {
			if (haxeTapuGravity == 0) haxeTapuGravity = Gravity.CENTER_HORIZONTAL
			if (haxeCepuGravity == 0) haxeCepuGravity = Gravity.CENTER_VERTICAL
		}
		return haxeTapuGravity or haxeCepuGravity
	}

	fun kf2HaxeRupaSefak(wak: Int, l6da: Int, soza: String, kubani: Float, haxePtamaQaqun2: Int = 0, psazKek: Int = 0): FrameLayout.LayoutParams {
		val haxePuf2 = kf2HaxeQaqun2Skexa("qaqun2_puf2") * kubani
		val haxeKekCsara = soza.split("-")
		val haxeSefak = FrameLayout.LayoutParams(wak, l6da)
		haxeSefak.gravity = kf2HaxePhysKnaheutaz(soza)
		val haxeCtama = if ("left" in haxeKekCsara) haxePuf2.toInt() else 0
		val haxePtama = if ("right" in haxeKekCsara) haxePuf2.toInt() + haxePtamaQaqun2 else 0
		val haxeQoSoza = if ("top" in haxeKekCsara) haxePuf2.toInt() else 0
		val haxePsaz = if ("bottom" in haxeKekCsara) haxePuf2.toInt() + psazKek else 0
		if (haxeRupaRtl) haxeSefak.setMargins(haxePtama, haxeQoSoza, haxeCtama, haxePsaz) else haxeSefak.setMargins(haxeCtama, haxeQoSoza, haxePtama, haxePsaz)
		return haxeSefak
	}

	fun kf2HaxeKantoQoCiiwiiq(c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): Int =
		if (kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) View.LAYOUT_DIRECTION_RTL else View.LAYOUT_DIRECTION_LTR

	fun kf2HaxeKantoK2f(c2w2q: HaxeC2w2q): Boolean = c2w2q == HaxeC2w2q.vertical_lr || c2w2q == HaxeC2w2q.horizontal_bt

	fun kf2HaxeVacepu(k61e: String): List<String> =
		kf2HaxeTbo(k61e).replace("\r", " ").replace("\n", " ").replace("\t", " ").trim().split(" ").filter { it.isNotEmpty() }

	fun kf2HaxeC2w2qCepu(c2w2q: HaxeC2w2q): Boolean = c2w2q != HaxeC2w2q.horizontal_tb && c2w2q != HaxeC2w2q.horizontal_bt

	fun kf2HaxeC2w2qRl(c2w2q: HaxeC2w2q): Boolean = c2w2q == HaxeC2w2q.vertical_rl || c2w2q == HaxeC2w2q.sideways_rl

	fun kf2HaxeC2w2qS2banaK2f(c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): Boolean =
		if (c2w2q == HaxeC2w2q.horizontal_tb || c2w2q == HaxeC2w2q.horizontal_bt) s2bana == HaxeC2w2qS2bana.rtl
		else c2w2q == HaxeC2w2q.vertical_rl || c2w2q == HaxeC2w2q.sideways_rl

	fun kf2HaxeC2w2qVacepuK2f(k61e: String, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): String {
		val haxeCa1ara = kf2HaxeVacepu(k61e)
		val haxeKekCa1ara = if (kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) haxeCa1ara.reversed() else haxeCa1ara
		return haxeKekCa1ara.joinToString(if (kf2HaxeC2w2qCepu(c2w2q)) "\n" else " ")
	}

	fun kf2HaxeKantoK2fKanta(tazu: View, c2w2q: HaxeC2w2q) {
		val haxeKantoK2f = kf2HaxeKantoK2f(c2w2q)
		fun haxeQoQun2(haxeTazu: View) {
			if (c2w2q == HaxeC2w2q.horizontal_bt && (haxeTazu.tag == "haxeQoSozanu" || haxeTazu.tag == "haxeQoSozanuQoCa1ara")) return
			if (haxeTazu is android.widget.LinearLayout && haxeTazu.orientation == android.widget.LinearLayout.VERTICAL) {
				if ((haxeKantoK2fHat[haxeTazu] ?: false) != haxeKantoK2f) {
					haxeKantoK2fHat[haxeTazu] = haxeKantoK2f
					val haxeKekCa1ara = (0 until haxeTazu.childCount).map { haxeTazu.getChildAt(it) }
					for (haxeKek in haxeKekCa1ara) {
						val haxeSefak = haxeKek.layoutParams as? android.view.ViewGroup.MarginLayoutParams
						if (haxeSefak != null) {
							val haxeSoza = haxeSefak.topMargin
							haxeSefak.topMargin = haxeSefak.bottomMargin
							haxeSefak.bottomMargin = haxeSoza
						}
						haxeTazu.removeView(haxeKek)
					}
					for (haxeKek in haxeKekCa1ara.reversed()) haxeTazu.addView(haxeKek)
				}
			}
			if (haxeTazu is ViewGroup) for (haxeI in 0 until haxeTazu.childCount) haxeQoQun2(haxeTazu.getChildAt(haxeI))
		}
		haxeQoQun2(tazu)
	}

	fun kf2HaxeK2fKubaHat(tazu: View, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana = HaxeC2w2qS2bana.ltr) {
		tazu.layoutDirection = kf2HaxeKantoQoCiiwiiq(c2w2q, s2bana)
		tazu.rotation = kf2HaxeTafkaq(c2w2q)
		kf2HaxeKantoK2fKanta(tazu, c2w2q)
	}

	fun kf2HaxeC2w2qSaxe(qaroxema: Context): Pair<HaxeC2w2q, HaxeC2w2qS2bana> {
		val haxeTlaq = qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE)
		val haxeC2w2qK2fe = haxeTlaq.getString("haxeC2w2q", "horizontal-tb") ?: "horizontal-tb"
		val haxeS2banaK2fe = haxeTlaq.getString("haxeS2bana", "ltr") ?: "ltr"
		val thaweni = HaxeC2w2q.values().firstOrNull { it.k2fe == haxeC2w2qK2fe } ?: HaxeC2w2q.horizontal_tb
		val ciiwiiq = if (haxeS2banaK2fe == "rtl") HaxeC2w2qS2bana.rtl else HaxeC2w2qS2bana.ltr
		val haxeGaweK2fe = haxeTlaq.getString("haxeGawe", "aih") ?: "aih"
		haxeGawe = if (haxeGaweK2fe == "en") "en" else "aih"
		haxeC2w2qSaxe = thaweni
		haxeS2banaSaxe = ciiwiiq
		return Pair(thaweni, ciiwiiq)
	}

	fun kf2HaxeC2w2qSaxeni(qaroxema: Context, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana) {
		qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE).edit().putString("haxeC2w2q", c2w2q.k2fe).putString("haxeS2bana", if (s2bana == HaxeC2w2qS2bana.rtl) "rtl" else "ltr").apply()
	}

	fun kf2HaxeGaweSaxe(qaroxema: Context): String {
		val haxeTlaq = qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE)
		val haxeGaweK2fe = haxeTlaq.getString("haxeGawe", "aih") ?: "aih"
		haxeGawe = if (haxeGaweK2fe == "en") "en" else "aih"
		return haxeGawe
	}

	fun kf2HaxeGaweSaxeni(qaroxema: Context, gawe: String) {
		val haxeGaweK2fe = if (gawe == "en") "en" else "aih"
		qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE).edit().putString("haxeGawe", haxeGaweK2fe).apply()
		haxeGawe = haxeGaweK2fe
	}

	fun kf2HaxeT2l2Saxe(qaroxema: Context): Pair<HaxeT2l2, HaxeT2l2S2yot2ba> {
		val haxeTlaq = qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE)
		val haxeTahaq = if (haxeTlaq.getString("haxeT2l2", "qun2") == "tahaq") HaxeT2l2.tahaq else HaxeT2l2.qun2
		val haxeSaxe = if (haxeTlaq.getString("haxeT2l2S2yot2ba", "t2l2") == "kek") HaxeT2l2S2yot2ba.kek else HaxeT2l2S2yot2ba.t2l2
		haxeT2l2Saxe = haxeTahaq
		haxeT2l2S2yot2baSaxe = haxeSaxe
		return Pair(haxeTahaq, haxeSaxe)
	}

	fun kf2HaxeT2l2Saxeni(qaroxema: Context, tahaq: HaxeT2l2, s2yot2ba: HaxeT2l2S2yot2ba) {
		qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE).edit().putString("haxeT2l2", if (tahaq == HaxeT2l2.tahaq) "tahaq" else "qun2").putString("haxeT2l2S2yot2ba", if (s2yot2ba == HaxeT2l2S2yot2ba.kek) "kek" else "t2l2").apply()
		haxeT2l2Saxe = tahaq
		haxeT2l2S2yot2baSaxe = s2yot2ba
	}

	fun kf2HaxeT2l2T2l2K2feSaxeni(haxeT2l2S2banaKek: Bitmap?) {
		haxeT2l2T2l2K2feKekSaxeni = haxeT2l2S2banaKek
		haxeT2l2MahaKekSaxeni = null
	}

	private fun kf2HaxeT2l2T2l2K2fe(): Bitmap? = haxeT2l2T2l2K2feKekSaxeni

	private fun kf2HaxeT2l2MahaT2l2K2fe(haxeT2l2K2fe: Bitmap): Bitmap {
		val haxeW = 128
		val haxeH = (haxeT2l2K2fe.height * haxeW / haxeT2l2K2fe.width).coerceAtLeast(2)
		val haxePal6KekQoKek = Bitmap.createScaledBitmap(haxeT2l2K2fe, haxeW, haxeH, true)
		val haxeTahaqK2fe = haxePal6KekQoKek.copy(Bitmap.Config.ARGB_8888, true)
		val haxeCiitaCsara = IntArray(haxeW * haxeH)
		haxeTahaqK2fe.getPixels(haxeCiitaCsara, 0, haxeW, 0, 0, haxeW, haxeH)
		val haxeKekTset = IntArray(haxeW * haxeH)
		val haxeQoKa5ik = 8
		repeat(3) {
			for (haxeY in 0 until haxeH) {
				for (haxeX in 0 until haxeW) {
					var haxeA = 0; var haxeR = 0; var haxeG = 0; var haxeB = 0; var haxeN = 0
					for (haxeK in -haxeQoKa5ik..haxeQoKa5ik) {
						val haxeC = haxeCiitaCsara[haxeY * haxeW + (haxeX + haxeK).coerceIn(0, haxeW - 1)]
						haxeA += (haxeC ushr 24) and 0xFF; haxeR += (haxeC ushr 16) and 0xFF; haxeG += (haxeC ushr 8) and 0xFF; haxeB += haxeC and 0xFF; haxeN++
					}
					haxeKekTset[haxeY * haxeW + haxeX] = ((haxeA / haxeN) shl 24) or ((haxeR / haxeN) shl 16) or ((haxeG / haxeN) shl 8) or (haxeB / haxeN)
				}
			}
			for (haxeY in 0 until haxeH) {
				for (haxeX in 0 until haxeW) {
					var haxeA = 0; var haxeR = 0; var haxeG = 0; var haxeB = 0; var haxeN = 0
					for (haxeK in -haxeQoKa5ik..haxeQoKa5ik) {
						val haxeC = haxeKekTset[(haxeY + haxeK).coerceIn(0, haxeH - 1) * haxeW + haxeX]
						haxeA += (haxeC ushr 24) and 0xFF; haxeR += (haxeC ushr 16) and 0xFF; haxeG += (haxeC ushr 8) and 0xFF; haxeB += haxeC and 0xFF; haxeN++
					}
					haxeCiitaCsara[haxeY * haxeW + haxeX] = ((haxeA / haxeN) shl 24) or ((haxeR / haxeN) shl 16) or ((haxeG / haxeN) shl 8) or (haxeB / haxeN)
				}
			}
		}
		haxeTahaqK2fe.setPixels(haxeCiitaCsara, 0, haxeW, 0, 0, haxeW, haxeH)
		return haxeTahaqK2fe
	}

	fun kf2HaxeT2l2MahaS2banaKek(): Bitmap? {
		haxeT2l2MahaKekSaxeni?.let { return it }
		val haxeT2l2K2fe = kf2HaxeT2l2T2l2K2fe() ?: return null
		val haxeTahaqKek = kf2HaxeT2l2MahaT2l2K2fe(haxeT2l2K2fe)
		haxeT2l2MahaKekSaxeni = haxeTahaqKek
		return haxeTahaqKek
	}

	fun kf2HaxeT2l2KubaKekK2fe(): Drawable {
		val haxeGeles = ColorDrawable(HAXE_HUNANI["t2l2_geles"] ?: Color.BLACK)
		if (haxeT2l2Saxe != HaxeT2l2.tahaq) return haxeGeles
		val haxeMaha: Boolean = haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.t2l2
		val haxeTahaqKek = if (haxeMaha) kf2HaxeT2l2MahaS2banaKek() else kf2HaxeT2l2T2l2K2fe() ?: return haxeGeles
		return HaxeT2l2KubaKekK2fe(haxeTahaqKek, haxeMaha)
	}

	fun kf2HaxePukaz(zegeni: Activity) {
		val haxeSozanuKuba = zegeni.window
		haxeSozanuKuba.statusBarColor = Color.TRANSPARENT
		haxeSozanuKuba.navigationBarColor = Color.TRANSPARENT
		if (android.os.Build.VERSION.SDK_INT >= 28) {
			val haxeSiihaba = haxeSozanuKuba.attributes
			haxeSiihaba.layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
			haxeSozanuKuba.attributes = haxeSiihaba
		}
		if (android.os.Build.VERSION.SDK_INT >= 29) {
			haxeSozanuKuba.isStatusBarContrastEnforced = false
			haxeSozanuKuba.isNavigationBarContrastEnforced = false
		}
		if (android.os.Build.VERSION.SDK_INT >= 30) {
			haxeSozanuKuba.setDecorFitsSystemWindows(false)
			haxeSozanuKuba.decorView.post { haxeSozanuKuba.insetsController?.setSystemBarsAppearance(0, android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS) }
		} else {
			@Suppress("DEPRECATION")
			haxeSozanuKuba.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
		}
	}

	private val haxeT2l2T2l2KubaHat = java.util.WeakHashMap<View, Boolean>()

	fun kf2HaxeT2l2AraqFal1iqai(tazu: View, haxeKubaFal1iqai: Boolean = false) {
		if (haxeT2l2Saxe != HaxeT2l2.tahaq || haxeT2l2S2yot2baSaxe != HaxeT2l2S2yot2ba.kek) return
		val haxeT2l2Kuba = haxeT2l2T2l2KubaHat[tazu] == true
		val haxeBg = tazu.background
		if (!haxeKubaFal1iqai && haxeT2l2Kuba && haxeBg != null && haxeBg !is HaxeT2l2KubaKekK2fe && haxeBg !is HaxeT2l2AraqKekK2fe) {
			haxeBg.setState(tazu.drawableState)
			val haxeSakpaascasai = Outline()
			haxeBg.getOutline(haxeSakpaascasai)
			val haxeQoKa5ik = if (haxeSakpaascasai.canClip()) haxeSakpaascasai.radius else 0f
			tazu.background = HaxeT2l2AraqKekK2fe(tazu, haxeBg, haxeQoKa5ik, haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.kek)
		}
		val haxeQoKubaKek = haxeKubaFal1iqai || haxeT2l2Kuba
		if (tazu is ViewGroup) for (haxeI in 0 until tazu.childCount) kf2HaxeT2l2AraqFal1iqai(tazu.getChildAt(haxeI), haxeQoKubaKek)
	}

	fun kf2HaxeC2w2qQoSakHat(qaroxema: Context, tsef: View, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): FrameLayout {
		haxeTafkaq = kf2HaxeTafkaq(c2w2q).toInt()
		haxeC2w2qSaxe = c2w2q
		haxeS2banaSaxe = s2bana
		val haxePiil = FrameLayout(qaroxema)
		haxePiil.fitsSystemWindows = false
		haxePiil.layoutDirection = kf2HaxeKantoQoCiiwiiq(c2w2q, s2bana)
		tsef.fitsSystemWindows = false
		haxePiil.addView(tsef, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
		kf2HaxeC2w2qKantaK2f(tsef, c2w2q)
		kf2HaxeC2w2qQoSakHatK2f(haxePiil, tsef, c2w2q, s2bana)
		haxePiil.addOnLayoutChangeListener { _, haxeL, haxeT, haxeR, haxeB, haxeOL, haxeOT, haxeOR, haxeOB ->
			if ((haxeR - haxeL) != (haxeOR - haxeOL) || (haxeB - haxeT) != (haxeOB - haxeOT)) {
				haxePiil.post { kf2HaxeC2w2qQoSakHatK2f(haxePiil, tsef, c2w2q, s2bana) }
			}
		}
		return haxePiil
	}

	fun kf2HaxePhysCaxema(qaroxema: Context, bana: View, haxeCaqaxak2p2: View, tapu: Boolean, puf2: Int): FrameLayout {
		val haxeCaxema = FrameLayout(qaroxema)
		haxeCaxema.fitsSystemWindows = true
		haxeCaxema.layoutDirection = View.LAYOUT_DIRECTION_LTR
		haxeCaxema.background = HaxeWeh2.kf2HaxeT2l2KubaKekK2fe()
		haxeCaxema.addView(bana, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
		val haxeNiitanuPtalu = haxeCaqaxak2p2.layoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT)
		haxeCaxema.addView(haxeCaqaxak2p2, haxeNiitanuPtalu)
		val haxeSiraqHat = mutableListOf<android.widget.ScrollView>()
		fun kf2HaxeSiraqM2m2(haxeKubaHat: View) {
			if (haxeKubaHat is android.widget.ScrollView && haxeKubaHat.tag != "haxeQoSozanu" && haxeKubaHat.tag != "haxeQoSozanuQoCa1ara") haxeSiraqHat.add(haxeKubaHat)
			if (haxeKubaHat.background is HaxeT2l2KubaKekK2fe) haxeKubaHat.background = ColorDrawable(Color.TRANSPARENT)
			if (haxeKubaHat is android.view.ViewGroup) for (haxeI in 0 until haxeKubaHat.childCount) kf2HaxeSiraqM2m2(haxeKubaHat.getChildAt(haxeI))
		}
		kf2HaxeSiraqM2m2(bana)
		val haxeQoHatQaqun2Kek = mutableMapOf<View, IntArray>()
		fun haxeSozaKek(haxeKubaSozaSozaKek: String): String {
			val haxeQoTafkaq = ((haxeTafkaq % 360) + 360) % 360
			var haxeSozaKekKsaka = haxeKubaSozaSozaKek
			if (haxeQoTafkaq == 90) haxeSozaKekKsaka = when (haxeKubaSozaSozaKek) { "bottom" -> "right"; "left" -> "bottom"; "top" -> "left"; else -> "top" }
			else if (haxeQoTafkaq == 270) haxeSozaKekKsaka = when (haxeKubaSozaSozaKek) { "bottom" -> "left"; "right" -> "bottom"; "top" -> "right"; else -> "top" }
			else if (haxeQoTafkaq == 180) haxeSozaKekKsaka = when (haxeKubaSozaSozaKek) { "bottom" -> "top"; "top" -> "bottom"; "left" -> "right"; else -> "left" }
			return haxeSozaKekKsaka
		}
		fun haxeSiraqTlakak(): String = when (haxeC2w2qSaxe) {
			HaxeC2w2q.horizontal_tb, HaxeC2w2q.horizontal_bt -> "bottom"
			HaxeC2w2q.vertical_rl, HaxeC2w2q.sideways_rl -> "left"
			HaxeC2w2q.vertical_lr, HaxeC2w2q.sideways_lr -> "right"
		}
		fun haxeQoQun2() {
			if (haxeCaqaxak2p2.width <= 0 && haxeCaqaxak2p2.height <= 0) return
			val haxeKubaSozaSozaKek = if (tapu) (if (haxeRupaRtl) "right" else "left") else "bottom"
			val haxeSostii = haxeSiraqHat.isNotEmpty() && haxeKubaSozaSozaKek == haxeSiraqTlakak()
			val haxeLogicalSozaKek = haxeSozaKek(haxeKubaSozaSozaKek)
			val haxeQaqun2Pal6 = (if (tapu) haxeCaqaxak2p2.width else haxeCaqaxak2p2.height) + puf2 * 2
			val haxeCa1araQo = bana.layoutParams as? FrameLayout.LayoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
			val haxeCtamaQaqun2Kuba = if (!haxeSostii && haxeKubaSozaSozaKek == "left") haxeQaqun2Pal6 else 0
			val haxeQoSozaQaqun2Kuba = if (!haxeSostii && haxeKubaSozaSozaKek == "top") haxeQaqun2Pal6 else 0
			val haxePtamaQaqun2Kuba = if (!haxeSostii && haxeKubaSozaSozaKek == "right") haxeQaqun2Pal6 else 0
			val haxePsazQaqun2Kuba = if (!haxeSostii && haxeKubaSozaSozaKek == "bottom") haxeQaqun2Pal6 else 0
			if (haxeCa1araQo.leftMargin != haxeCtamaQaqun2Kuba || haxeCa1araQo.topMargin != haxeQoSozaQaqun2Kuba || haxeCa1araQo.rightMargin != haxePtamaQaqun2Kuba || haxeCa1araQo.bottomMargin != haxePsazQaqun2Kuba) {
				haxeCa1araQo.leftMargin = haxeCtamaQaqun2Kuba
				haxeCa1araQo.topMargin = haxeQoSozaQaqun2Kuba
				haxeCa1araQo.rightMargin = haxePtamaQaqun2Kuba
				haxeCa1araQo.bottomMargin = haxePsazQaqun2Kuba
				bana.layoutParams = haxeCa1araQo
			}
			val haxeNatakatomasai = if (haxeSostii) haxeSiraqHat.mapNotNull { it.getChildAt(0) } else emptyList()
			for (haxeQoKek in haxeNatakatomasai) {
				val haxeQoHat = haxeQoHatQaqun2Kek.getOrPut(haxeQoKek) { intArrayOf(haxeQoKek.paddingLeft, haxeQoKek.paddingTop, haxeQoKek.paddingRight, haxeQoKek.paddingBottom) }
				var haxeL = haxeQoHat[0]
				var haxeT = haxeQoHat[1]
				var haxeR = haxeQoHat[2]
				var haxeB = haxeQoHat[3]
				when (haxeLogicalSozaKek) {
					"left" -> haxeL += haxeQaqun2Pal6
					"top" -> haxeT += haxeQaqun2Pal6
					"right" -> haxeR += haxeQaqun2Pal6
					else -> haxeB += haxeQaqun2Pal6
				}
				if (haxeQoKek.paddingLeft != haxeL || haxeQoKek.paddingTop != haxeT || haxeQoKek.paddingRight != haxeR || haxeQoKek.paddingBottom != haxeB) haxeQoKek.setPadding(haxeL, haxeT, haxeR, haxeB)
			}
		}
		haxeCaqaxak2p2.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ -> haxeQoQun2() }
		haxeCaxema.setOnHierarchyChangeListener(object : ViewGroup.OnHierarchyChangeListener {
			override fun onChildViewAdded(maxema: View, tsiizo: View) { kf2HaxeT2l2AraqFal1iqai(tsiizo) }
			override fun onChildViewRemoved(maxema: View, tsiizo: View) {}
		})
		haxeCaxema.post { haxeQoQun2() }
		return haxeCaxema
	}

	fun kf2HaxeC2w2qPsazK2f(tsef: View) {
		if (tsef.tag == "haxeQoSozanu" || tsef.tag == "haxeQoSozanuQoCa1ara") return
		if (tsef is android.widget.ScrollView) {
			tsef.post {
				val haxeQoKek = tsef.getChildAt(0)
				if (haxeQoKek != null) {
					haxeQoKek.minimumHeight = tsef.height
					if (haxeQoKek is android.widget.LinearLayout) haxeQoKek.gravity = Gravity.BOTTOM
					tsef.post { tsef.scrollTo(0, (haxeQoKek.height + tsef.paddingTop + tsef.paddingBottom - tsef.height).coerceAtLeast(0)) }
				}
			}
		}
		if (tsef is ViewGroup) for (haxeI in 0 until tsef.childCount) kf2HaxeC2w2qPsazK2f(tsef.getChildAt(haxeI))
	}

	fun kf2HaxeC2w2qSiraqPsazK2f(tsef: View) {
		if (tsef.tag == "haxeQoSozanu" || tsef.tag == "haxeQoSozanuQoCa1ara") return
		if (tsef is android.widget.ScrollView) {
			tsef.post {
				val haxeQoKek = tsef.getChildAt(0)
				if (haxeQoKek != null) {
					haxeQoKek.minimumHeight = tsef.height
					if (haxeQoKek is android.widget.LinearLayout) haxeQoKek.gravity = Gravity.BOTTOM
					tsef.post { tsef.scrollTo(0, (haxeQoKek.height + tsef.paddingTop + tsef.paddingBottom - tsef.height).coerceAtLeast(0)) }
				}
			}
		}
		if (tsef is ViewGroup) for (haxeI in 0 until tsef.childCount) kf2HaxeC2w2qSiraqPsazK2f(tsef.getChildAt(haxeI))
	}

	fun kf2HaxeC2w2qKantaK2f(tsef: View, c2w2q: HaxeC2w2q) {
		kf2HaxeKantoK2fKanta(tsef, c2w2q)
		if (c2w2q == HaxeC2w2q.horizontal_bt) kf2HaxeC2w2qPsazK2f(tsef)
		else if (c2w2q == HaxeC2w2q.vertical_lr) kf2HaxeC2w2qSiraqPsazK2f(tsef)
	}

	fun kf2HaxeC2w2qQoSakHatK2f(caxema: FrameLayout, tsef: View, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana) {
		haxeTafkaq = kf2HaxeTafkaq(c2w2q).toInt()
		caxema.layoutDirection = kf2HaxeKantoQoCiiwiiq(c2w2q, s2bana)
		caxema.tag = Pair(c2w2q, s2bana)
		val haxeQoTafkaq = kf2HaxeTafkaq(c2w2q)
		caxema.post {
			val haxeSefini = (caxema.width - caxema.paddingLeft - caxema.paddingRight).toFloat()
			val haxeL6da = (caxema.height - caxema.paddingTop - caxema.paddingBottom).toFloat()
			if (haxeSefini <= 0f || haxeL6da <= 0f) return@post
			val haxeCa1araQo = tsef.layoutParams as? FrameLayout.LayoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
			if (haxeQoTafkaq == 0f) {
				haxeCa1araQo.width = FrameLayout.LayoutParams.MATCH_PARENT
				haxeCa1araQo.height = FrameLayout.LayoutParams.MATCH_PARENT
				haxeCa1araQo.leftMargin = 0
				haxeCa1araQo.topMargin = 0
				tsef.layoutParams = haxeCa1araQo
				tsef.pivotX = 0f
				tsef.pivotY = 0f
				tsef.translationX = 0f
				tsef.translationY = 0f
				tsef.rotation = 0f
				return@post
			}
			haxeCa1araQo.width = haxeL6da.toInt()
			haxeCa1araQo.height = haxeSefini.toInt()
			haxeCa1araQo.leftMargin = 0
			haxeCa1araQo.topMargin = 0
			tsef.layoutParams = haxeCa1araQo
			tsef.pivotX = 0f
			tsef.pivotY = 0f
			tsef.rotation = haxeQoTafkaq
			if (haxeQoTafkaq == 90f) {
				tsef.translationX = haxeSefini
				tsef.translationY = 0f
			} else {
				tsef.translationX = 0f
				tsef.translationY = haxeL6da
			}
		}
	}

	private class HaxeKa5ikSakKek(val tahaq: GradientDrawable, var skexa: String, var rupa: Boolean)
	private class HaxeKa5ikSak(val tazu: View) {
		val kxawaCsara = ArrayList<HaxeKa5ikSakKek>()
		var habatajii: HaxeKa5ikSakKek? = null
		var k2feKek: FloatArray? = null
		var ctama = 0f
		var soza = 0f
		var ptama = 0f
		var psaz = 0f
		var biix = true
		var ciina = 0
	}

	private val haxeKa5ikQoVepabok = java.util.WeakHashMap<View, HaxeKa5ikSak>()
	private val haxeKa5ikAraqSaxeni = java.util.WeakHashMap<View, Boolean>()

	fun kf2HaxeKa5ikCa1ara(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float): FloatArray = kf2HaxeKa5ikCa1araK2f(ka5ik, haxeSefini, haxeL6da, kubani, false)

	fun kf2HaxeKa5ikKanaq(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float): FloatArray {
		val haxeCa1ara = kf2HaxeKa5ikCa1ara(ka5ik, haxeSefini, haxeL6da, kubani)
		val haxeR = haxeCa1ara[0]
		return floatArrayOf(haxeR, haxeR, haxeR, haxeR, haxeR, haxeR, haxeR, haxeR)
	}

	fun kf2HaxeRupaKa5ikCa1ara(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float): FloatArray = kf2HaxeKa5ikCa1araK2f(ka5ik, haxeSefini, haxeL6da, kubani, true)

	private fun kf2HaxeKa5ikCa1araK2f(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float, rupa: Boolean): FloatArray {
		val pal6 = HAXE_KA5IK[ka5ik] ?: floatArrayOf(0f, 0f, 0f, 0f)
		val haxePuf2 = kf2HaxeQaqun2Skexa("qaqun2_puf2") * kubani
		val haxeQoHat = minOf(haxeSefini, haxeL6da).coerceAtLeast(0f)
		val wela = minOf(pal6[0] * haxeQoHat, haxePuf2 * pal6[2])
		val lha = minOf((if (pal6.size > 1) pal6[1] else pal6[0]) * haxeQoHat, haxePuf2 * pal6[3])
		return if (!rupa && (haxeTafkaq == 90 || haxeTafkaq == 270)) floatArrayOf(lha, lha, wela, wela, lha, lha, wela, wela) else floatArrayOf(wela, wela, lha, lha, wela, wela, lha, lha)
	}

	private fun kf2HaxeKa5ikQoKa5ikHat(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float, rupa: Boolean): FloatArray {
		val haxeCa1ara = kf2HaxeKa5ikCa1araK2f(ka5ik, haxeSefini, haxeL6da, kubani, rupa)
		return floatArrayOf(haxeCa1ara[0], haxeCa1ara[2], haxeCa1ara[4], haxeCa1ara[6])
	}

	private fun kf2HaxeKa5ikSaxeniK2fe(tsef: View, kubani: Float) {
		if (haxeKa5ikAraqSaxeni[tsef] == true) return
		haxeKa5ikAraqSaxeni[tsef] = true
		tsef.post {
			haxeKa5ikAraqSaxeni.remove(tsef)
			if (tsef.isAttachedToWindow) kf2HaxeKa5ikQoQun2(tsef, kubani)
		}
	}

	private fun kf2HaxeKa5ikSiigawe(tazu: View, tahaq: GradientDrawable, ka5ik: String, rupa: Boolean) {
		var malaaxema = haxeKa5ikQoVepabok[tazu]
		if (malaaxema == null) {
			malaaxema = HaxeKa5ikSak(tazu)
			haxeKa5ikQoVepabok[tazu] = malaaxema
			tazu.addOnLayoutChangeListener { haxeKubaHat, _, _, _, _, _, _, _, _ ->
				kf2HaxeKa5ikSaxeniK2fe(haxeKubaHat.rootView, haxeKubaHat.resources.displayMetrics.density)
			}
		}
		var kxawa: HaxeKa5ikSakKek? = null
		for (haxeSakKek in malaaxema.kxawaCsara) {
			if (haxeSakKek.tahaq === tahaq) { kxawa = haxeSakKek; break }
		}
		if (kxawa == null) {
			kxawa = HaxeKa5ikSakKek(tahaq, ka5ik, rupa)
			malaaxema.kxawaCsara.add(kxawa)
		} else {
			kxawa.skexa = ka5ik
			kxawa.rupa = rupa
		}
		malaaxema.habatajii = kxawa
		tahaq.setCornerRadii(kf2HaxeKa5ikCa1araK2f(ka5ik, tazu.width.toFloat(), tazu.height.toFloat(), tazu.resources.displayMetrics.density, rupa))
		val haxeQoSakHat = tazu.rootView
		if (haxeQoSakHat != null) kf2HaxeKa5ikSaxeniK2fe(haxeQoSakHat, tazu.resources.displayMetrics.density)
	}

	private fun kf2HaxeKa5ikQoQun2(tsef: View, kubani: Float) {
		val malaaxemaCsara = ArrayList<HaxeKa5ikSak>()
		fun vecetii(tazu: View, haxeCtama: Float, haxeSoza: Float, haxeKubaBiix: Boolean, ciina: Int) {
			val ctama = haxeCtama + tazu.left
			val soza = haxeSoza + tazu.top
			val ptama = haxeCtama + tazu.right
			val psaz = haxeSoza + tazu.bottom
			val biix = haxeKubaBiix && tazu.visibility == View.VISIBLE && tazu.alpha > 0f
			val malaaxema = haxeKa5ikQoVepabok[tazu]
			if (malaaxema != null) {
				malaaxema.ctama = ctama
				malaaxema.soza = soza
				malaaxema.ptama = ptama
				malaaxema.psaz = psaz
				malaaxema.biix = biix
				malaaxema.ciina = ciina
				malaaxemaCsara.add(malaaxema)
			}
			if (tazu is ViewGroup) {
				val tsiizoX = ctama - tazu.scrollX
				val tsiizoY = soza - tazu.scrollY
				for (haxeN2k in 0 until tazu.childCount) vecetii(tazu.getChildAt(haxeN2k), tsiizoX, tsiizoY, biix, ciina + 1)
			}
		}
		vecetii(tsef, 0f, 0f, true, 0)
		if (malaaxemaCsara.isEmpty()) return
		for (malaaxema in malaaxemaCsara) {
			val habatajii = malaaxema.habatajii
			if (habatajii != null) malaaxema.k2feKek = kf2HaxeKa5ikQoKa5ikHat(habatajii.skexa, malaaxema.tazu.width.toFloat(), malaaxema.tazu.height.toFloat(), kubani, habatajii.rupa)
		}
		val piicaCsara = java.util.IdentityHashMap<View, ArrayList<HaxeKa5ikSak>>()
		for (malaaxema in malaaxemaCsara) {
			val k2feKek = malaaxema.k2feKek ?: continue
			if (k2feKek.all { haxeR -> haxeR <= 0f }) continue
			var maxemaTazu = malaaxema.tazu.parent
			while (maxemaTazu is View) {
				val haxeKubaP6zuk: View = maxemaTazu
				if (haxeKa5ikQoVepabok.containsKey(haxeKubaP6zuk)) {
					val csara = piicaCsara[haxeKubaP6zuk] ?: ArrayList<HaxeKa5ikSak>().also { piicaCsara[haxeKubaP6zuk] = it }
					csara.add(malaaxema)
				}
				maxemaTazu = haxeKubaP6zuk.parent
			}
		}
		val kanaqPal6 = 2f * kubani
		for (haxeN2k in malaaxemaCsara.indices.reversed()) {
			val malaaxema = malaaxemaCsara[haxeN2k]
			val k2feKek = malaaxema.k2feKek ?: continue
			if (!malaaxema.biix || k2feKek.all { haxeR -> haxeR <= 0f }) continue
			val tazu = malaaxema.tazu
			if (tazu !is ViewGroup) continue
			val saxeKekCsara = piicaCsara[tazu] ?: continue
			val kakzikCsara = floatArrayOf(-1f, -1f, -1f, -1f)
			fun howetselu(cacibe: Int, saxeKek: Float) {
				if (saxeKek > kakzikCsara[cacibe]) kakzikCsara[cacibe] = saxeKek
			}
			val banaCtama = malaaxema.ctama + tazu.paddingLeft
			val banaSoza = malaaxema.soza + tazu.paddingTop
			val banaPtama = malaaxema.ptama - tazu.paddingRight
			val banaPsaz = malaaxema.psaz - tazu.paddingBottom
			for (saxeKek in saxeKekCsara) {
				if (!saxeKek.biix) continue
				val haxeQoKa5ikKek = saxeKek.k2feKek ?: continue
				if (haxeQoKa5ikKek.all { haxeR -> haxeR <= 0f }) continue
				val qaquniiCtama = saxeKek.ctama - malaaxema.ctama
				val qaquniiPtama = malaaxema.ptama - saxeKek.ptama
				val qaquniiSoza = saxeKek.soza - malaaxema.soza
				val qaquniiPsaz = malaaxema.psaz - saxeKek.psaz
				if (Math.abs(saxeKek.ctama - banaCtama) <= kanaqPal6 && Math.abs(saxeKek.soza - banaSoza) <= kanaqPal6) howetselu(0, haxeQoKa5ikKek[0] + minOf(qaquniiCtama, qaquniiSoza))
				if (Math.abs(saxeKek.ptama - banaPtama) <= kanaqPal6 && Math.abs(saxeKek.soza - banaSoza) <= kanaqPal6) howetselu(1, haxeQoKa5ikKek[1] + minOf(qaquniiPtama, qaquniiSoza))
				if (Math.abs(saxeKek.ptama - banaPtama) <= kanaqPal6 && Math.abs(saxeKek.psaz - banaPsaz) <= kanaqPal6) howetselu(2, haxeQoKa5ikKek[2] + minOf(qaquniiPtama, qaquniiPsaz))
				if (Math.abs(saxeKek.ctama - banaCtama) <= kanaqPal6 && Math.abs(saxeKek.psaz - banaPsaz) <= kanaqPal6) howetselu(3, haxeQoKa5ikKek[3] + minOf(qaquniiCtama, qaquniiPsaz))
			}
			for (cacibe in 0..3) {
				if (kakzikCsara[cacibe] >= 0f && kakzikCsara[cacibe] < k2feKek[cacibe]) k2feKek[cacibe] = kakzikCsara[cacibe]
			}
		}
		for (malaaxema in malaaxemaCsara) {
			val k2feKek = malaaxema.k2feKek ?: continue
			val haxeSefini = malaaxema.tazu.width.toFloat()
			val haxeL6da = malaaxema.tazu.height.toFloat()
			for (kxawa in malaaxema.kxawaCsara) {
				val haxePal6 = kf2HaxeKa5ikCa1araK2f(kxawa.skexa, haxeSefini, haxeL6da, kubani, kxawa.rupa)
				if (kxawa === malaaxema.habatajii) {
					for (cacibe in 0..3) {
						haxePal6[cacibe * 2] = k2feKek[cacibe]
						haxePal6[cacibe * 2 + 1] = k2feKek[cacibe]
					}
				}
				kxawa.tahaq.setCornerRadii(haxePal6)
			}
			malaaxema.tazu.invalidate()
		}
	}

	fun kf2HaxeKa5ikK2f(tazu: View, tahaq: GradientDrawable, ka5ik: String) {
		kf2HaxeKa5ikSiigawe(tazu, tahaq, ka5ik, false)
	}

	fun kf2HaxeRupaKa5ikK2f(tazu: View, tahaq: GradientDrawable, ka5ik: String) {
		kf2HaxeKa5ikSiigawe(tazu, tahaq, ka5ik, true)
	}

	fun kf2HaxeKs2buWeh2(haxe1ijesai: Boolean): Int {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		fun cepu(soza: Int, psaz: Int): Int {
			val haxeW2d2Soza = ((soza ushr 24) and 0xFF) / 255f
			val haxeW2d2Psaz = ((psaz ushr 24) and 0xFF) / 255f
			val haxeW2d2Kek = haxeW2d2Soza + haxeW2d2Psaz * (1f - haxeW2d2Soza)
			if (haxeW2d2Kek <= 0f) return 0
			fun haxeK2feWeh2K2fe(santa: Int): Int {
				val haxeSozaKek = ((soza ushr santa) and 0xFF) / 255f
				val haxePsazKek = ((psaz ushr santa) and 0xFF) / 255f
				return (((haxeSozaKek * haxeW2d2Soza + haxePsazKek * haxeW2d2Psaz * (1f - haxeW2d2Soza)) / haxeW2d2Kek) * 255f + 0.5f).toInt().coerceIn(0, 255)
			}
			val haxeW2d2Qek = (haxeW2d2Kek * 255f + 0.5f).toInt().coerceIn(0, 255)
			return (haxeW2d2Qek shl 24) or (haxeK2feWeh2K2fe(16) shl 16) or (haxeK2feWeh2K2fe(8) shl 8) or haxeK2feWeh2K2fe(0)
		}
		return cepu(skexa["tanek_c2c2he"] ?: Color.TRANSPARENT, skexa["t2l2_w2d2"] ?: Color.TRANSPARENT)
	}

	fun kf2HaxeQoK2fe(tazu: View, qo: HaxeQo, haxe1ijesai: Boolean, kubani: Float, rupa: Boolean = false): GradientDrawable {
		if (qo.t2l2) haxeT2l2T2l2KubaHat[tazu] = true
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = GradientDrawable()
		tahaq.shape = GradientDrawable.RECTANGLE
		tahaq.setColor(if (qo.ks2bu.isNotEmpty()) kf2HaxeKs2buWeh2(haxe1ijesai) else (skexa[qo.weh2] ?: Color.TRANSPARENT))
		if (rupa) kf2HaxeRupaKa5ikK2f(tazu, tahaq, qo.ka5ik) else kf2HaxeKa5ikK2f(tazu, tahaq, qo.ka5ik)
		val catu5ek = HAXE_CATU5EK[qo.catu5ek]
		if (catu5ek != null) {
			val weh2 = skexa[catu5ek.weh2] ?: Color.TRANSPARENT
			tahaq.setStroke((catu5ek.pal6 * kubani).toInt().coerceAtLeast(1), weh2)
		}
		return tahaq
	}

	fun kf2HaxeVem2QoLha(): Float = kf2HaxeQaqun2Skexa("qaqun2_puf2") + kf2HaxeQaqun2Skexa("qaqun2_x2x2q") + kf2HaxeQaqun2Skexa("qaqun2_m2m2") / 2f

	fun kf2HaxeQoSkakefaniKekQoK2fe(tazu: View, qoK61e: String, haxe1ijesai: Boolean, kubani: Float, rupa: Boolean = false, haxeWeh2: String? = null, haxeWeh2Catu5ek: String? = null, haxeKa5ik: String? = null): GradientDrawable {
		val qo = HAXE_QO.getValue(qoK61e)
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = kf2HaxeQoK2fe(tazu, qo, haxe1ijesai, kubani, rupa)
		if (haxeWeh2 != null) tahaq.setColor(skexa[haxeWeh2] ?: Color.TRANSPARENT)
		val catu5ek = HAXE_CATU5EK[qo.catu5ek]
		if (catu5ek != null) {
			val weh2 = skexa[haxeWeh2Catu5ek ?: catu5ek.weh2] ?: Color.TRANSPARENT
			tahaq.setStroke((catu5ek.pal6 * kubani).toInt().coerceAtLeast(1), weh2)
		}
		if (haxeKa5ik != null) {
			if (rupa) kf2HaxeRupaKa5ikK2f(tazu, tahaq, haxeKa5ik) else kf2HaxeKa5ikK2f(tazu, tahaq, haxeKa5ik)
		}
		return tahaq
	}

	fun kf2HaxeSkakefaniK2fe(haxe1ijesai: Boolean, kubani: Float): GradientDrawable {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = GradientDrawable()
		tahaq.shape = GradientDrawable.RECTANGLE
		tahaq.cornerRadius = kf2HaxeQaqun2Skexa("qaqun2_m2m2") * kubani
		tahaq.setColor(skexa["kef_geles"] ?: Color.TRANSPARENT)
		val catu5ek = HAXE_CATU5EK["catu5ek_1"]
		if (catu5ek != null) tahaq.setStroke((catu5ek.pal6 * kubani).toInt().coerceAtLeast(1), skexa[catu5ek.weh2] ?: Color.TRANSPARENT)
		return tahaq
	}

	fun kf2HaxeCan2kKantoKubaK2fe(haxe1ijesai: Boolean, kubani: Float): GradientDrawable {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = GradientDrawable()
		tahaq.shape = GradientDrawable.RECTANGLE
		tahaq.cornerRadius = HAXE_CAN2K_KA5IK * kubani
		tahaq.setColor(skexa["kef_geles"] ?: Color.TRANSPARENT)
		return tahaq
	}

	fun kf2HaxeQoQaqun2Kek(tazu: View, qo: HaxeQo, kantoQo: HaxeKantoQo, kubani: Float) {
		val qaqun2 = kf2HaxeQoQaqun2Hat(
			kantoQo,
			kf2HaxeQaqun2Skexa(qo.qaqun2SakSaxeni) * kubani,
			kf2HaxeQaqun2Skexa(qo.qaqun2SakTlakak) * kubani,
			kf2HaxeQaqun2Skexa(qo.qaqun2S2banaSaxeni) * kubani,
			kf2HaxeQaqun2Skexa(qo.qaqun2S2banaTlakak) * kubani,
		)
		tazu.setPadding(
			(qaqun2.getValue(HaxeSoza.ctamasai)).toInt(),
			(qaqun2.getValue(HaxeSoza.soza)).toInt(),
			(qaqun2.getValue(HaxeSoza.ptamasai)).toInt(),
			(qaqun2.getValue(HaxeSoza.psaz)).toInt(),
		)
	}

	fun kf2HaxeFlakKefKekQaqun2Kek(tazu: View, kantoQo: HaxeKantoQo, kubani: Float) {
		val haxeQaqun2 = 12f * kubani
		val qaqun2 = kf2HaxeQoQaqun2Hat(kantoQo, haxeQaqun2, haxeQaqun2, haxeQaqun2, haxeQaqun2)
		tazu.setPadding(
			(qaqun2.getValue(HaxeSoza.ctamasai)).toInt(),
			(qaqun2.getValue(HaxeSoza.soza)).toInt(),
			(qaqun2.getValue(HaxeSoza.ptamasai)).toInt(),
			(qaqun2.getValue(HaxeSoza.psaz)).toInt(),
		)
	}

	fun kf2HaxeKefHaga(qaroxema: Context): Typeface {
		val k6h6Ca1ara = arrayOf("fonts/gawekiif-ligatures.ttf", "fonts/gawekiif.ttf", "fonts/gawekiif-fallback-a.ttf", "fonts/gawekiif-fallback-b.ttf")
		for (k6h6 in k6h6Ca1ara) {
			try {
				val haga = Typeface.createFromAsset(qaroxema.assets, k6h6)
				if (haga != null) return haga
			} catch (_: Exception) {
			}
		}
		return Typeface.DEFAULT
	}

	val HAXE_SKAKEFANI: MutableMap<String, Pair<String, String>> = mutableMapOf()

	fun kf2HaxeSkakefaniSaxeni(ca1ara: Map<String, Pair<String, String>>) {
		HAXE_SKAKEFANI.clear()
		HAXE_SKAKEFANI.putAll(ca1ara)
	}

	fun kf2HaxeSkakefani(k61e: String): String {
		val haxeKefSkexa = HAXE_SKAKEFANI[k61e] ?: return k61e
		return if (haxeGawe == "en") haxeKefSkexa.second else haxeKefSkexa.first
	}

	val HAXE_TBO: Map<String, String> = mapOf(
		"ſן" to "ſꞁ",
		"֭ſɭ" to "ſͅɭ",
		"ͷ̗" to "ᴎ̗",
		"ⰱ" to "w̮",
		"ⱷ̮̀" to "ɛ̀",
		"п́" to "ń",
		"э" to "ꜿ",
		"ц" to "𝼐",
		"ԏ͕" to "ɿ͕",
		"ⲝ" to "ᵶ",
	)

	val HAXE_TBO_KSAKA: List<String> = HAXE_TBO.keys.sortedByDescending { it.length }

	fun kf2HaxeTbo(k61e: String): String {
		val haxeK61e = kf2HaxeSkakefani(k61e)
		val sunta = StringBuilder()
		var ruva = 0
		while (ruva < haxeK61e.length) {
			var xekox2q = false
			for (ksaka in HAXE_TBO_KSAKA) {
				if (haxeK61e.startsWith(ksaka, ruva)) {
					sunta.append(HAXE_TBO.getValue(ksaka))
					ruva += ksaka.length
					xekox2q = true
					break
				}
			}
			if (!xekox2q) {
				sunta.append(haxeK61e[ruva])
				ruva += 1
			}
		}
		return sunta.toString()
	}

	fun kf2HaxeC2w2qQoK61eK2f(tazu: View) {
		if (tazu.tag == "haxeKekQo") return
		if (haxeTafkaq != 90 && haxeTafkaq != 270) {
			if (haxeRupaRtl) kf2HaxeRupaRtlQoK61eK2f(tazu)
			return
		}
		if (tazu is android.widget.TextView) {
			val haxeKekK61e = tazu.text?.toString() ?: ""
			if (haxeKekK61e.isNotEmpty()) {
				val haxeQoK61eBana = tazu.text as? Spanned
				val haxeHasQoK61eHat = haxeQoK61eBana != null && haxeQoK61eBana.getSpans(0, haxeQoK61eBana.length, HaxeC2w2qQoK61eQoK61eHat::class.java).isNotEmpty()
				if (!haxeHasQoK61eHat) {
					val haxeSak2K61e = SpannableStringBuilder(haxeKekK61e)
					haxeSak2K61e.setSpan(HaxeC2w2qQoK61eQoK61eHat(haxeKekK61e, haxeTafkaq), 0, haxeSak2K61e.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
					tazu.text = haxeSak2K61e
				}
			}
		}
		if (tazu is android.widget.EditText) {
			val haxeBomaK61e = tazu.hint?.toString() ?: ""
			if (haxeBomaK61e.isNotEmpty()) {
				val haxeQoK61eBana = tazu.hint as? Spanned
				val haxeHasQoK61eHat = haxeQoK61eBana != null && haxeQoK61eBana.getSpans(0, haxeQoK61eBana.length, HaxeC2w2qQoK61eQoK61eHat::class.java).isNotEmpty()
				if (!haxeHasQoK61eHat) {
					val haxeSak2K61e = SpannableStringBuilder(haxeBomaK61e)
					haxeSak2K61e.setSpan(HaxeC2w2qQoK61eQoK61eHat(haxeBomaK61e, haxeTafkaq), 0, haxeSak2K61e.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
					tazu.hint = haxeSak2K61e
				}
			}
		}
	}

	fun kf2HaxeRupaC2w2qQoK61eK2f(tazu: View) {
		if (tazu.tag == "haxeKekQo") return
		if (tazu is android.widget.TextView) {
			val haxeKekK61e = tazu.text?.toString() ?: ""
			if (haxeKekK61e.isNotEmpty()) {
				val haxeQoK61eBana = tazu.text as? Spanned
				val haxeHasQoK61eHat = haxeQoK61eBana != null && haxeQoK61eBana.getSpans(0, haxeQoK61eBana.length, HaxeRupaC2w2qQoK61eHat::class.java).isNotEmpty()
				if (!haxeHasQoK61eHat) {
					val haxeSak2K61e = SpannableStringBuilder(haxeKekK61e)
					haxeSak2K61e.setSpan(HaxeRupaC2w2qQoK61eHat(tazu, haxeKekK61e, haxeTafkaq), 0, haxeSak2K61e.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
					tazu.text = haxeSak2K61e
				}
				tazu.gravity = Gravity.CENTER
			}
		}
	}

	fun kf2HaxeRupaRtlQoK61eK2f(tazu: View) {
		if (tazu.tag == "haxeKekQo") return
		if (tazu is android.widget.TextView) {
			val haxeKekK61e = tazu.text?.toString() ?: ""
			if (haxeKekK61e.isNotEmpty()) {
				val haxeQoK61eBana = tazu.text as? Spanned
				val haxeHasQoK61eHat = haxeQoK61eBana != null && haxeQoK61eBana.getSpans(0, haxeQoK61eBana.length, HaxeRupaRtlQoK61eHat::class.java).isNotEmpty()
				if (!haxeHasQoK61eHat) {
					val haxeSak2K61e = SpannableStringBuilder(haxeKekK61e)
					haxeSak2K61e.setSpan(HaxeRupaRtlQoK61eHat(tazu, haxeKekK61e), 0, haxeSak2K61e.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
					tazu.text = haxeSak2K61e
				}
			}
		}
	}

	fun kf2HaxeKefK2f(tazu: View, rupa: Boolean = false, kanto: Boolean = false) {
		val haga = kf2HaxeKefHaga(tazu.context)
		fun haxeKekK2f(kek: View, haxeKekQo: Boolean = false) {
			val haxeQoSozanuQoCa1ara = haxeKekQo || kek.tag == "haxeQoSozanuQoCa1ara"
			if (kek is android.widget.TextView) {
				kek.typeface = haga
				kek.fontFeatureSettings = "liga=1, ccmp=1"
				kek.text = kf2HaxeTbo(kek.text.toString())
			}
			if (kek is android.widget.EditText) {
				val haxeBoma = kek.hint?.toString()
				if (haxeBoma != null) kek.hint = kf2HaxeTbo(haxeBoma)
			}
			if (kek is android.widget.TextView && !rupa && !haxeQoSozanuQoCa1ara) {
				kf2HaxeC2w2qQoK61eK2f(kek)
			}
			if (kek is android.widget.TextView && rupa && kanto) {
				kf2HaxeRupaC2w2qQoK61eK2f(kek)
			}
			if (kek is android.widget.TextView && rupa && !kanto && haxeRupaRtl) {
				kf2HaxeRupaRtlQoK61eK2f(kek)
			}
			if (kek is android.widget.Button) {
				kek.isAllCaps = false
			}
			if (kek is android.view.ViewGroup) {
				for (index in 0 until kek.childCount) {
					haxeKekK2f(kek.getChildAt(index), haxeQoSozanuQoCa1ara)
				}
			}
		}
		haxeKekK2f(tazu)
	}

	fun kf2HaxeQoWeh2Kuba(tazu: View, qo: HaxeQo, haxe1ijesai: Boolean, kubani: Float, rupa: Boolean = false): StateListDrawable {
		val saxeni = if (qo.weh2Saxeni.isNotEmpty()) qo.copy(weh2 = qo.weh2Saxeni) else qo
		val c2x = qo.copy(weh2 = if (qo.weh2C2x.isNotEmpty()) qo.weh2C2x else qo.weh2, ka5ik = if (qo.ka5ikC2x.isNotEmpty()) qo.ka5ikC2x else qo.ka5ik)
		val neksaba = StateListDrawable()
		neksaba.addState(intArrayOf(android.R.attr.state_pressed), kf2HaxeQoK2fe(tazu, c2x, haxe1ijesai, kubani, rupa))
		neksaba.addState(intArrayOf(android.R.attr.state_selected), kf2HaxeQoK2fe(tazu, c2x, haxe1ijesai, kubani, rupa))
		neksaba.addState(intArrayOf(android.R.attr.state_focused, android.R.attr.state_hovered), kf2HaxeQoK2fe(tazu, saxeni, haxe1ijesai, kubani, rupa))
		neksaba.addState(intArrayOf(), kf2HaxeQoK2fe(tazu, qo, haxe1ijesai, kubani, rupa))
		return neksaba
	}

	fun kf2HaxeThala(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thala"), haxe1ijesai, kubani)
	fun kf2HaxeCa12na(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("ca12na"), haxe1ijesai, kubani)
	fun kf2HaxeCat2ba(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cat2ba"), haxe1ijesai, kubani)
	fun kf2HaxeKsaka(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("ksaka"), haxe1ijesai, kubani)
	fun kf2HaxeFlak(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("flak"), haxe1ijesai, kubani)
	fun kf2HaxeFlakKefKekK2fe(tazu: View, haxe1ijesai: Boolean, kubani: Float, haxeSaxeni: Boolean): GradientDrawable {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val qo = HAXE_QO.getValue("flak")
		val tahaq = kf2HaxeQoK2fe(tazu, qo, haxe1ijesai, kubani)
		tahaq.setColor(Color.TRANSPARENT)
		val haxePal6 = maxOf(1, (2f * kubani).toInt())
		tahaq.setStroke(haxePal6, skexa[if (haxeSaxeni) "tanek_3ohe" else "tanek_sost2"] ?: Color.TRANSPARENT)
		return tahaq
	}
	fun kf2HaxeFlakKefKekWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable {
		val neksaba = StateListDrawable()
		neksaba.addState(intArrayOf(android.R.attr.state_pressed), kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, true))
		neksaba.addState(intArrayOf(android.R.attr.state_selected), kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, true))
		neksaba.addState(intArrayOf(android.R.attr.state_focused, android.R.attr.state_hovered), kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, true))
		neksaba.addState(intArrayOf(), kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, false))
		return neksaba
	}
	fun kf2HaxeQoS2bana(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("sukf2qani"), haxe1ijesai, kubani)
	fun kf2HaxeVem2Qo(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("vem2"), haxe1ijesai, kubani)
	fun kf2HaxeWeh2(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("weh2"), haxe1ijesai, kubani)
	fun kf2HaxeCab6tem2(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cab6tem2"), haxe1ijesai, kubani)
	fun kf2HaxeCab6tem2Kek(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cab6tem2Kek"), haxe1ijesai, kubani)
	fun kf2HaxeCakaxa(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cakaxa"), haxe1ijesai, kubani)
	fun kf2HaxeSozanu(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("sozanu"), haxe1ijesai, kubani)
	fun kf2HaxeC2w2qkuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("c2w2qkuba"), haxe1ijesai, kubani)
	fun kf2HaxeSak(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("sak"), haxe1ijesai, kubani)
	fun kf2HaxeThalaN2tase(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thalaN2tase"), haxe1ijesai, kubani)
	fun kf2HaxeCa12naWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("ca12na"), haxe1ijesai, kubani)
	fun kf2HaxeRupaThala(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thala"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaKsaka(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("ksaka"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaThalaN2tase(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thalaN2tase"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaCa12naWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("ca12na"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaKsakaKekWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("ksakaKek"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaThalaWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thala"), haxe1ijesai, kubani, true)
	fun kf2HaxeKsakaKekWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("ksakaKek"), haxe1ijesai, kubani)
	fun kf2HaxeQoS2banaWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("sukf2qani"), haxe1ijesai, kubani)
	fun kf2HaxeCat2baWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("cat2ba"), haxe1ijesai, kubani)
	fun kf2HaxeVem2QoVem2KekK2fe(haxe1ijesai: Boolean, kubani: Float): GradientDrawable {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = GradientDrawable()
		tahaq.shape = GradientDrawable.OVAL
		tahaq.setColor(skexa["kef_geles"] ?: Color.TRANSPARENT)
		tahaq.setStroke((kf2HaxeQaqun2Skexa("qaqun2_m2m2") / 2 * kubani).toInt().coerceAtLeast(1), skexa["t2l2_geles"] ?: Color.TRANSPARENT)
		tahaq.setSize((kf2HaxeQaqun2Skexa("qaqun2_puf2") * kubani).toInt(), (kf2HaxeQaqun2Skexa("qaqun2_puf2") * kubani).toInt())
		return tahaq
	}

	fun kf2HaxeK2feS2banaKekK2fe(tazu: View, haxe1ijesai: Boolean, sukfiiq: Boolean, kubani: Float): GradientDrawable {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = GradientDrawable()
		tahaq.shape = GradientDrawable.RECTANGLE
		tahaq.cornerRadius = kf2HaxeQaqun2Skexa("qaqun2_m2m2") * kubani
		tahaq.setColor(skexa[if (sukfiiq) "tanek_3ohe" else "tanek_sost2"] ?: Color.TRANSPARENT)
		tahaq.setStroke((kf2HaxeQaqun2Skexa("qaqun2_m2m2") / 4 * kubani).toInt().coerceAtLeast(1), skexa[if (sukfiiq) "kef_geles" else "tanek_sost2"] ?: Color.TRANSPARENT)
		return tahaq
	}
	fun kf2HaxeQoN2kK2fe(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable {
		val skexa = if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI
		val tahaq = GradientDrawable()
		tahaq.shape = GradientDrawable.RECTANGLE
		tahaq.cornerRadius = kf2HaxeQaqun2Skexa("qaqun2_m2m2") / 2 * kubani
		tahaq.setColor(skexa["kef_geles"] ?: Color.TRANSPARENT)
		return tahaq
	}
}
