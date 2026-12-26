package com.example.haxes2bana

// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import android.app.Activity
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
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

private fun kf2HaxeT2l2SefakK2f(haxeSefak: RectF, haxeT2l2S2banaKek: Bitmap, haxeSefini: Float, haxeL6da: Float) {
	val haxePal6KekQo = maxOf(haxeSefini / haxeT2l2S2banaKek.width, haxeL6da / haxeT2l2S2banaKek.height)
	val haxeWela = haxeT2l2S2banaKek.width * haxePal6KekQo
	val haxeLha = haxeT2l2S2banaKek.height * haxePal6KekQo
	haxeSefak.set((haxeSefini - haxeWela) / 2f, (haxeL6da - haxeLha) / 2f, (haxeSefini + haxeWela) / 2f, (haxeL6da + haxeLha) / 2f)
}

private class HaxeT2l2KubaKekK2fe(private val haxeT2l2S2banaKek: Bitmap?, private val haxeWeh2Kek: Boolean) : Drawable() {
	private val haxeK2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
	private val haxeSefakKek = RectF()
	override fun draw(canvas: Canvas) {
		canvas.drawColor(Color.BLACK)
		if (haxeT2l2S2banaKek == null || bounds.isEmpty) return
		kf2HaxeT2l2SefakK2f(haxeSefakKek, haxeT2l2S2banaKek, bounds.width().toFloat(), bounds.height().toFloat())
		haxeSefakKek.offset(bounds.left.toFloat(), bounds.top.toFloat())
		canvas.drawBitmap(haxeT2l2S2banaKek, null, haxeSefakKek, haxeK2feWeh2)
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
	private val haxeKantoKekKuba = Path()
	private val haxeSefakKek = RectF()
	private val haxeRaqaKek = IntArray(2)
	private val haxeTafkaqKek = Matrix()
	private val haxeTafkaqQun2 = Matrix()
	private fun haxeQoKa5ikCsara(): FloatArray? {
		val haxeK2fe = if (haxeNeksaba is StateListDrawable) haxeNeksaba.current else haxeNeksaba
		return (haxeK2fe as? GradientDrawable)?.cornerRadii?.takeIf { it.size == 8 && it.any { haxeR -> haxeR > 0f } }
	}
	private fun haxeTafkaqK2f(canvas: Canvas) {
		if (android.os.Build.VERSION.SDK_INT >= 29) {
			haxeTafkaqKek.reset()
			haxeKubaHat.transformMatrixToGlobal(haxeTafkaqKek)
			if (haxeTafkaqKek.invert(haxeTafkaqQun2)) canvas.concat(haxeTafkaqQun2)
			return
		}
		haxeKubaHat.getLocationOnScreen(haxeRaqaKek)
		canvas.translate(-haxeRaqaKek[0].toFloat(), -haxeRaqaKek[1].toFloat())
	}
	override fun draw(canvas: Canvas) {
		val haxeT2l2S2banaKek = HaxeWeh2.kf2HaxeT2l2MahaS2banaKek()
		if (haxeT2l2S2banaKek != null) {
			val haxeK2feS2bana = canvas.save()
			haxeSefakKek.set(bounds)
			haxeKantoKekKuba.rewind()
			val haxeQoKa5ikCsara = haxeQoKa5ikCsara()
			if (haxeQoKa5ikCsara != null) haxeKantoKekKuba.addRoundRect(haxeSefakKek, haxeQoKa5ikCsara, Path.Direction.CW)
			else haxeKantoKekKuba.addRoundRect(haxeSefakKek, haxeQoKa5ik, haxeQoKa5ik, Path.Direction.CW)
			canvas.clipPath(haxeKantoKekKuba)
			haxeTafkaqK2f(canvas)
			val haxeQoSakHat = haxeKubaHat.rootView
			kf2HaxeT2l2SefakK2f(haxeSefakKek, haxeT2l2S2banaKek, haxeQoSakHat.width.toFloat(), haxeQoSakHat.height.toFloat())
			canvas.drawBitmap(haxeT2l2S2banaKek, null, haxeSefakKek, haxeK2feWeh2)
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

private val HAXE_QAQUN2_K61E = Regex("\\s+")
private val HAXE_KEF_K61E = Regex("[^\\s\u202E]+")

private fun kf2HaxeCepuK2f(k61e: String): List<String> = k61e.split(HAXE_QAQUN2_K61E).filter { it.isNotEmpty() }

abstract class HaxeQoK61eHat(protected val haxeCa1ara: List<String>) : ReplacementSpan() {
	private val haxeK2feWeh2 = Paint()
	private var haxeWelaHat: FloatArray? = null
	private var haxeWelaPal6 = 0f
	private var haxeWelaQaqun2 = 0f
	private var haxeWelaHaga: Typeface? = null
	protected fun haxeWela(paint: Paint): FloatArray {
		haxeWelaHat?.let { if (haxeWelaPal6 == paint.textSize && haxeWelaQaqun2 == paint.letterSpacing && haxeWelaHaga === paint.typeface) return it }
		haxeWelaPal6 = paint.textSize
		haxeWelaQaqun2 = paint.letterSpacing
		haxeWelaHaga = paint.typeface
		return FloatArray(haxeCa1ara.size) { paint.measureText(haxeCa1ara[it]) }.also { haxeWelaHat = it }
	}
	protected fun haxeK2feWeh2K2f(paint: Paint): Paint {
		haxeK2feWeh2.set(paint)
		haxeK2feWeh2.textAlign = Paint.Align.CENTER
		return haxeK2feWeh2
	}
	protected fun haxeKutsuqK2f(fm: Paint.FontMetricsInt?, haxeLha: Float) {
		if (fm == null) return
		val haxeKubaLha = kotlin.math.ceil(haxeLha).toInt().coerceAtLeast(1)
		fm.top = -(haxeKubaLha / 2)
		fm.ascent = fm.top
		fm.descent = fm.top + haxeKubaLha
		fm.bottom = fm.descent
		fm.leading = 0
	}
	protected fun haxeK61eK2f(canvas: Canvas, haxeK61e: String, haxeCx: Float, haxeCy: Float, haxeTafkaq: Float, haxePal6: Float, haxeRtl: Boolean, haxeWeh2: Paint) {
		canvas.save()
		canvas.translate(haxeCx, haxeCy)
		if (haxeTafkaq != 0f) canvas.rotate(haxeTafkaq)
		canvas.scale(if (haxeRtl) -haxePal6 else haxePal6, haxePal6)
		canvas.drawText(haxeK61e, 0f, -(haxeWeh2.ascent() + haxeWeh2.descent()) * 0.5f, haxeWeh2)
		canvas.restore()
	}
	protected abstract fun haxeSefini(paint: Paint, fm: Paint.FontMetricsInt?): Float
	override fun getSize(paint: Paint, text: CharSequence, saxe: Int, tlakak: Int, fm: Paint.FontMetricsInt?): Int {
		if (haxeCa1ara.isEmpty()) {
			if (fm != null) paint.getFontMetricsInt(fm)
			return 1
		}
		return kotlin.math.ceil(haxeSefini(paint, fm)).toInt().coerceAtLeast(1)
	}
}

class HaxeC2w2qQoK61eQoK61eHat(haxeK61e: String, private val haxeTafkaq: Int) : HaxeQoK61eHat(kf2HaxeCepuK2f(haxeK61e).let { if (HaxeWeh2.haxeRupaRtl) it.reversed() else it }) {
	private val haxeKutsuqPal6: Float = 1.75f
	override fun haxeSefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		haxeKutsuqK2f(fm, maxOf(haxeWela(paint).max(), paint.textSize * 1.2f))
		return haxeCa1ara.size * paint.textSize * haxeKutsuqPal6
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		val haxeKutsuq = paint.textSize * haxeKutsuqPal6
		val haxeWeh2 = haxeK2feWeh2K2f(paint)
		for (haxeN2k in haxeCa1ara.indices) {
			haxeK61eK2f(canvas, haxeCa1ara[haxeN2k], x + (haxeN2k + 0.5f) * haxeKutsuq, (soza + psaz) * 0.5f, -haxeTafkaq.toFloat(), 1f, HaxeWeh2.haxeRupaRtl, haxeWeh2)
		}
	}
}

class HaxeRupaRtlQoK61eHat(haxeKef: String) : HaxeQoK61eHat(listOf(haxeKef)) {
	override fun haxeSefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		if (fm != null) paint.getFontMetricsInt(fm)
		return haxeWela(paint)[0]
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		canvas.save()
		canvas.scale(-1f, 1f, x + haxeWela(paint)[0] * 0.5f, 0f)
		canvas.drawText(haxeCa1ara[0], x, y.toFloat(), paint)
		canvas.restore()
	}
}

class HaxeRupaC2w2qQoK61eHat(private val haxeKubaHat: android.widget.TextView, haxeK61e: String, private val haxeTafkaq: Int) : HaxeQoK61eHat(kf2HaxeCepuK2f(haxeK61e)) {
	private val haxeKutsuqPal6: Float = 1.75f
	private val haxeQaqun2Pal6Pal6: Float = 0.25f
	private var haxeKantoPal6 = 0
	private var haxeKantoKekWela = FloatArray(0)
	private var haxeKantoKekSaxeni = IntArray(1)
	private fun haxeKantoVakokala(): Int = minOf(maxOf(2, haxeKubaHat.maxLines), haxeCa1ara.size)
	private fun haxePuf2KantoPal6(paint: Paint): Int {
		val kutsuq = paint.textSize * haxeKutsuqPal6
		val vasiiflof = (haxeKubaHat.layoutParams?.height ?: ViewGroup.LayoutParams.WRAP_CONTENT) == ViewGroup.LayoutParams.WRAP_CONTENT
		val tazuBukii = (haxeKubaHat.height - haxeKubaHat.paddingTop - haxeKubaHat.paddingBottom).toFloat()
		val kantoPal6 = if (tazuBukii > 0f && !(vasiiflof && tazuBukii < kutsuq * 1.5f)) (tazuBukii / kutsuq).toInt() else 2
		return maxOf(kantoPal6, minOf(2, haxeCa1ara.size)).coerceIn(1, haxeKantoVakokala())
	}
	private fun haxeKantoKekK2f(paint: Paint): Float {
		val haxeWelaHat = haxeWela(paint)
		val haxeWelaLha = (if (haxeKubaHat.width > 0) haxeKubaHat.width else haxeKubaHat.maxWidth) - haxeKubaHat.paddingLeft - haxeKubaHat.paddingRight
		var haxePuf2KantoPal6 = haxePuf2KantoPal6(paint)
		var haxeSefini = haxeKantoKekSefak(paint, haxeWelaHat, haxePuf2KantoPal6)
		while (haxeWelaLha in 1 until haxeSefini.toInt() && haxePuf2KantoPal6 < haxeKantoVakokala()) haxeSefini = haxeKantoKekSefak(paint, haxeWelaHat, ++haxePuf2KantoPal6)
		return haxeSefini
	}
	private fun haxeKantoKekSefak(paint: Paint, haxeWelaHat: FloatArray, haxePuf2KantoPal6: Int): Float {
		val haxeKantoKekPal6 = (haxeCa1ara.size + haxePuf2KantoPal6 - 1) / haxePuf2KantoPal6
		haxeKantoPal6 = (haxeCa1ara.size + haxeKantoKekPal6 - 1) / haxeKantoKekPal6
		if (haxeKantoKekWela.size != haxeKantoKekPal6) {
			haxeKantoKekWela = FloatArray(haxeKantoKekPal6)
			haxeKantoKekSaxeni = IntArray(haxeKantoKekPal6 + 1)
		}
		var haxeN2k = 0
		for (haxeC in 0 until haxeKantoKekPal6) {
			val haxeKekTlakak = haxeKantoKekPal6 - haxeC
			val haxeTlakak = haxeN2k + (haxeCa1ara.size - haxeN2k + haxeKekTlakak - 1) / haxeKekTlakak
			var haxeKantoKekSefini = 0f
			while (haxeN2k < haxeTlakak) haxeKantoKekSefini = maxOf(haxeKantoKekSefini, haxeWelaHat[haxeN2k++])
			haxeKantoKekWela[haxeC] = haxeKantoKekSefini
			haxeKantoKekSaxeni[haxeC + 1] = haxeTlakak
		}
		return haxeKantoKekWela.sum() + paint.textSize * haxeQaqun2Pal6Pal6 * (haxeKantoKekPal6 - 1)
	}
	private fun haxeQoHunaniPal6(haxeLpPal6: Int, haxeKubaPal6: Int, haxeQaqun2: Int, haxeQoPal6: Float): Float {
		val haxePal6 = if (haxeLpPal6 > 0) haxeLpPal6.toFloat() else if (haxeKubaPal6 > 0) haxeKubaPal6.toFloat() else haxeQoPal6
		return minOf(haxeQoPal6, (haxePal6 - haxeQaqun2).coerceAtLeast(1f))
	}
	private fun haxeQoHunaniW(haxeQoPal6: Float): Float = haxeQoHunaniPal6(haxeKubaHat.layoutParams?.width ?: 0, haxeKubaHat.width, haxeKubaHat.paddingLeft + haxeKubaHat.paddingRight, haxeQoPal6)
	private fun haxeQoHunaniH(haxeQoPal6: Float): Float = haxeQoHunaniPal6(haxeKubaHat.layoutParams?.height ?: 0, haxeKubaHat.height, haxeKubaHat.paddingTop + haxeKubaHat.paddingBottom, haxeQoPal6)
	override fun haxeSefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		val haxeQoPal6HatW = haxeKantoKekK2f(paint)
		haxeKutsuqK2f(fm, haxeKantoPal6 * paint.textSize * haxeKutsuqPal6)
		return haxeQoHunaniW(haxeQoPal6HatW)
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		if (haxeCa1ara.isEmpty()) return
		val haxeWeh2 = haxeK2feWeh2K2f(paint)
		val haxeKutsuq = paint.textSize * haxeKutsuqPal6
		val haxeQoPal6HatW = haxeKantoKekK2f(paint).coerceAtLeast(1f)
		val haxeQoPal6HatH = haxeKutsuq * haxeKantoPal6
		val haxeQoK61eHatW = haxeQoHunaniW(haxeQoPal6HatW)
		val haxePal6KekQo = minOf(1f, haxeQoK61eHatW / haxeQoPal6HatW, haxeQoHunaniH(haxeQoPal6HatH) / haxeQoPal6HatH)
		val haxeSaxeniY = ((soza + psaz) - haxeQoPal6HatH * haxePal6KekQo) * 0.5f
		val haxeRtl = HaxeWeh2.haxeRupaRtl
		var haxeX = x + (haxeQoK61eHatW - haxeQoPal6HatW * haxePal6KekQo) * 0.5f
		for (haxeTona in haxeKantoKekWela.indices) {
			val haxeC = if (haxeRtl) haxeKantoKekWela.lastIndex - haxeTona else haxeTona
			val haxeKantoKekSefini = haxeKantoKekWela[haxeC] * haxePal6KekQo
			for (haxeN2k in haxeKantoKekSaxeni[haxeC] until haxeKantoKekSaxeni[haxeC + 1]) {
				val haxeR = haxeN2k - haxeKantoKekSaxeni[haxeC]
				val haxeK2feKekR = if (HaxeWeh2.haxeRupaPsaz) haxeKantoPal6 - 1 - haxeR else haxeR
				haxeK61eK2f(canvas, haxeCa1ara[haxeN2k], haxeX + haxeKantoKekSefini * 0.5f, haxeSaxeniY + (haxeK2feKekR + 0.5f) * haxeKutsuq * haxePal6KekQo, 0f, haxePal6KekQo, haxeRtl, haxeWeh2)
			}
			haxeX += haxeKantoKekSefini + paint.textSize * haxeQaqun2Pal6Pal6 * haxePal6KekQo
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
	const val HAXE_PAL6_NIITANU: Float = 12f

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
		"sukf2quthala" to floatArrayOf(0.5f, 0.5f, 3f, 3f),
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
		"sukf2quthala" to HaxeQo(ksakaLa3os = "sukf2quthala", weh2 = "tanek_3ohe", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "sukf2quthala", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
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
		val haxeRtl = kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)
		val vfok: (HaxeSoza) -> HaxeSoza = { soza ->
			if (!haxeRtl) {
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
	fun kf2HaxeQoSozanuKantoS2bana(kubani: Float): Int = (kf2HaxeQaqun2Skexa("qaqun2_puf2") * 7 * kubani).toInt()
	fun kf2HaxeQoSozanuQaqun2Puf2(kubani: Float): Int = ((kf2HaxeQaqun2Skexa("qaqun2_puf2") * 5 + kf2HaxeQaqun2Skexa("qaqun2_x2x2q")) * kubani).toInt()
	fun kf2HaxeQoSozanuWelaKek(): Float = kf2HaxeQaqun2Skexa("qaqun2_puf2") * 32f
	fun kf2HaxeQoSozanuQo(kanto: String): String = when (kanto) { "soza" -> "cakaxa"; "psaz" -> "ksaka"; else -> "sozanu" }

	fun kf2HaxeQoSozanuQoHunani(niitanu: ScrollView): LinearLayout = niitanu.getChildAt(0) as LinearLayout

	fun kf2HaxeQoSozanuSaxe(qaroxema: Context, kanto: String, kubani: Float, tapu: Boolean = false, haxeKnahe: Int = Gravity.NO_GRAVITY): ScrollView {
		val vasiiflof = ScrollView(qaroxema)
		vasiiflof.isFillViewport = false
		vasiiflof.background = kf2HaxeRupaThalaN2tase(vasiiflof, false, kubani)
		kf2HaxeQoQaqun2Kek(vasiiflof, HAXE_QO.getValue(kf2HaxeQoSozanuQo(kanto)), kf2HaxeKantoQoC2x(), kubani)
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
		val haxeRtl = haxeS2banaSaxe == HaxeC2w2qS2bana.rtl
		val ptaluKek = kf2HaxeRupaQoSozanuCa1araQo(if (haxeRtl && kanto == "ctama") "ptama" else if (haxeRtl && kanto == "ptama") "ctama" else kanto, kubani)
		if (kanto == "psaz") ptaluKek.bottomMargin += niitanuKek
		return ptaluKek
	}

	fun kf2HaxeRupaQoSozanuCa1araQo(kanto: String, kubani: Float): FrameLayout.LayoutParams {
		val tapu = kanto == "soza" || kanto == "psaz"
		val qaqunii = kf2HaxeQoSozanuQoQaqun2(kubani)
		val kantoQaqunii = if (tapu) qaqunii else kf2HaxeQoSozanuQaqun2Puf2(kubani)
		val ptaluKek = if (tapu) FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT)
			else FrameLayout.LayoutParams(kf2HaxeQoSozanuKantoS2bana(kubani), FrameLayout.LayoutParams.MATCH_PARENT)
		ptaluKek.gravity = when (kanto) { "soza" -> Gravity.TOP; "psaz" -> Gravity.BOTTOM; "ctama" -> Gravity.LEFT; else -> Gravity.RIGHT }
		ptaluKek.setMargins(qaqunii, kantoQaqunii, qaqunii, kantoQaqunii)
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
			val saxeKek = if (ciiwiiq == 0 || ciiwiiq == 2) -santa else santa
			if (ciiwiiq < 2) {
				if ((ptaluKek.gravity and Gravity.HORIZONTAL_GRAVITY_MASK) == Gravity.RIGHT) ptaluKek.rightMargin -= saxeKek else ptaluKek.leftMargin += saxeKek
			} else if ((ptaluKek.gravity and Gravity.VERTICAL_GRAVITY_MASK) == Gravity.BOTTOM) ptaluKek.bottomMargin -= saxeKek else ptaluKek.topMargin += saxeKek
			haxeQoKek.layoutParams = ptaluKek
		}
	}

	fun kf2HaxeQoSozanuTafal(): Boolean = kf2HaxeC2w2qCepu(haxeC2w2qSaxe)
	fun kf2HaxeQoSozanuQoS2banaKantoQoCiiwiiq(): Int = kf2HaxeKantoQoCiiwiiq(haxeC2w2qSaxe, haxeS2banaSaxe)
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

	fun kf2HaxeRupaKnaheutaz(soza: String): Int {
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
		haxeSefak.gravity = kf2HaxeRupaKnaheutaz(soza)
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

	fun kf2HaxeVacepu(k61e: String): List<String> = kf2HaxeCepuK2f(kf2HaxeTbo(k61e))

	fun kf2HaxeC2w2qCepu(c2w2q: HaxeC2w2q): Boolean = c2w2q != HaxeC2w2q.horizontal_tb && c2w2q != HaxeC2w2q.horizontal_bt

	fun kf2HaxeC2w2qRl(c2w2q: HaxeC2w2q): Boolean = c2w2q == HaxeC2w2q.vertical_rl || c2w2q == HaxeC2w2q.sideways_rl

	fun kf2HaxeNiitanuSoza(qaroxema: Context): String =
		if (qaroxema.resources.configuration.orientation == android.content.res.Configuration.ORIENTATION_LANDSCAPE) "left" else "bottom"

	fun kf2HaxeC2w2qS2banaK2f(c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): Boolean =
		if (kf2HaxeC2w2qCepu(c2w2q)) kf2HaxeC2w2qRl(c2w2q) else s2bana == HaxeC2w2qS2bana.rtl

	fun kf2HaxeC2w2qVacepuK2f(k61e: String, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): String {
		val haxeCa1ara = kf2HaxeVacepu(k61e)
		val haxeKekCa1ara = if (kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) haxeCa1ara.reversed() else haxeCa1ara
		return haxeKekCa1ara.joinToString(if (kf2HaxeC2w2qCepu(c2w2q)) "\n" else " ")
	}

	private fun kf2HaxeQoSozanuXehate(tazu: View): Boolean = tazu.tag == "haxeQoSozanu" || tazu.tag == "haxeQoSozanuQoCa1ara"

	fun kf2HaxeKantoK2fKanta(tazu: View, c2w2q: HaxeC2w2q) {
		val haxeKantoK2f = kf2HaxeKantoK2f(c2w2q)
		fun haxeQoQun2(haxeTazu: View) {
			if (c2w2q == HaxeC2w2q.horizontal_bt && kf2HaxeQoSozanuXehate(haxeTazu)) return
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
		if (haxeT2l2T2l2K2feKekSaxeni === haxeT2l2S2banaKek) return
		haxeT2l2T2l2K2feKekSaxeni = haxeT2l2S2banaKek
		haxeT2l2MahaKekSaxeni = null
	}

	private fun kf2HaxeT2l2T2l2K2fe(): Bitmap? = haxeT2l2T2l2K2feKekSaxeni

	private fun kf2HaxeMahaKekK2f(haxeSaxeni: IntArray, haxeTlakak: IntArray, haxeKantoPal6: Int, haxeKantoSefak: Int, haxePal6: Int, haxeSefak: Int, haxeQoKa5ik: Int) {
		val haxeKiife = haxeQoKa5ik * 2 + 1
		for (haxeKanto in 0 until haxeKantoPal6) {
			val haxeSaxeniN2k = haxeKanto * haxeKantoSefak
			var haxeA = 0
			var haxeR = 0
			var haxeG = 0
			var haxeB = 0
			fun haxeSakK2f(haxeN2k: Int, haxeCiiwiiq: Int) {
				val haxeCiita = haxeSaxeni[haxeSaxeniN2k + haxeN2k.coerceIn(0, haxePal6 - 1) * haxeSefak]
				haxeA += haxeCiiwiiq * (haxeCiita ushr 24)
				haxeR += haxeCiiwiiq * ((haxeCiita ushr 16) and 0xFF)
				haxeG += haxeCiiwiiq * ((haxeCiita ushr 8) and 0xFF)
				haxeB += haxeCiiwiiq * (haxeCiita and 0xFF)
			}
			for (haxeN2k in -haxeQoKa5ik..haxeQoKa5ik) haxeSakK2f(haxeN2k, 1)
			for (haxeN2k in 0 until haxePal6) {
				haxeTlakak[haxeSaxeniN2k + haxeN2k * haxeSefak] = ((haxeA / haxeKiife) shl 24) or ((haxeR / haxeKiife) shl 16) or ((haxeG / haxeKiife) shl 8) or (haxeB / haxeKiife)
				haxeSakK2f(haxeN2k + haxeQoKa5ik + 1, 1)
				haxeSakK2f(haxeN2k - haxeQoKa5ik, -1)
			}
		}
	}

	private fun kf2HaxeT2l2MahaT2l2K2fe(haxeT2l2K2fe: Bitmap): Bitmap {
		val haxeW = 128
		val haxeH = (haxeT2l2K2fe.height * haxeW / haxeT2l2K2fe.width).coerceAtLeast(2)
		val haxePal6KekQoKek = Bitmap.createScaledBitmap(haxeT2l2K2fe, haxeW, haxeH, true)
		val haxeTahaqK2fe = haxePal6KekQoKek.copy(Bitmap.Config.ARGB_8888, true)
		val haxeCiitaCsara = IntArray(haxeW * haxeH)
		haxeTahaqK2fe.getPixels(haxeCiitaCsara, 0, haxeW, 0, 0, haxeW, haxeH)
		val haxeKekTset = IntArray(haxeW * haxeH)
		val haxePal6K2f = android.content.res.Resources.getSystem().displayMetrics
		val haxeSefini = maxOf(haxePal6K2f.widthPixels.toFloat(), haxePal6K2f.heightPixels.toFloat() * haxeW / haxeH, 1f) / haxePal6K2f.density
		val haxeMahaPal6 = 32f * haxeW / haxeSefini
		val haxeQoKa5ik = ((kotlin.math.sqrt(4f * haxeMahaPal6 * haxeMahaPal6 + 1f) - 1f) / 2f + 0.5f).toInt().coerceAtLeast(1)
		repeat(3) {
			kf2HaxeMahaKekK2f(haxeCiitaCsara, haxeKekTset, haxeH, haxeW, haxeW, 1, haxeQoKa5ik)
			kf2HaxeMahaKekK2f(haxeKekTset, haxeCiitaCsara, haxeW, 1, haxeH, haxeW, haxeQoKa5ik)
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

	fun kf2HaxeT2l2Neq2q(tazu: View, haxeK2fe: Drawable) {
		tazu.background = haxeK2fe
		if (haxeT2l2Saxe != HaxeT2l2.tahaq || haxeT2l2S2yot2baSaxe != HaxeT2l2S2yot2ba.kek) return
		if (haxeT2l2T2l2KubaHat[tazu] != true) return
		var maxemaTazu = tazu.parent
		while (maxemaTazu is View) {
			val haxeKubaMaxema: View = maxemaTazu
			if (haxeT2l2T2l2KubaHat[haxeKubaMaxema] == true) return
			maxemaTazu = haxeKubaMaxema.parent
		}
		if (haxeK2fe is HaxeT2l2KubaKekK2fe || haxeK2fe is HaxeT2l2AraqKekK2fe) return
		haxeK2fe.setState(tazu.drawableState)
		val haxeSakpaascasai = Outline()
		haxeK2fe.getOutline(haxeSakpaascasai)
		val haxeQoKa5ik = if (haxeSakpaascasai.canClip()) haxeSakpaascasai.radius else 0f
		tazu.background = HaxeT2l2AraqKekK2fe(tazu, haxeK2fe, haxeQoKa5ik, true)
	}

	fun kf2HaxeT2l2AraqFal1iqai(tazu: View, haxeKubaFal1iqai: Boolean = false) {
		if (haxeT2l2Saxe != HaxeT2l2.tahaq || haxeT2l2S2yot2baSaxe != HaxeT2l2S2yot2ba.kek) return
		val haxeT2l2Kuba = haxeT2l2T2l2KubaHat[tazu] == true
		val haxeBg = tazu.background
		if (!haxeKubaFal1iqai && haxeT2l2Kuba && haxeBg != null) kf2HaxeT2l2Neq2q(tazu, haxeBg)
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

	fun kf2HaxeRupaCaxema(qaroxema: Context, bana: View, haxeCaqaxak2p2: View, haxeNiitanuSoza: String, puf2: Int): FrameLayout {
		val haxeCaxema = FrameLayout(qaroxema)
		haxeCaxema.fitsSystemWindows = true
		haxeCaxema.layoutDirection = View.LAYOUT_DIRECTION_LTR
		haxeCaxema.background = HaxeWeh2.kf2HaxeT2l2KubaKekK2fe()
		haxeCaxema.addView(bana, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
		val haxeNiitanuPtalu = haxeCaqaxak2p2.layoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT)
		haxeCaxema.addView(haxeCaqaxak2p2, haxeNiitanuPtalu)
		kf2HaxeT2l2AraqFal1iqai(bana)
		kf2HaxeT2l2AraqFal1iqai(haxeCaqaxak2p2)
		val haxeSiraqHat = mutableListOf<ScrollView>()
		fun kf2HaxeSiraqM2m2(haxeKubaHat: View) {
			if (haxeKubaHat is ScrollView && !kf2HaxeQoSozanuXehate(haxeKubaHat)) haxeSiraqHat.add(haxeKubaHat)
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
		fun haxeQoQun2() {
			if (haxeCaqaxak2p2.width <= 0 && haxeCaqaxak2p2.height <= 0) return
			val haxeQaqun2Pal6 = (if (haxeNiitanuSoza == "left" || haxeNiitanuSoza == "right") haxeCaqaxak2p2.width else haxeCaqaxak2p2.height) + puf2 * 2
			fun haxeQaqun2Kuba(haxeSoza: String): Int = if (haxeSiraqHat.isEmpty() && haxeNiitanuSoza == haxeSoza) haxeQaqun2Pal6 else 0
			val haxeCa1araQo = bana.layoutParams as FrameLayout.LayoutParams
			val haxeCtamaQaqun2Kuba = haxeQaqun2Kuba("left")
			val haxeQoSozaQaqun2Kuba = haxeQaqun2Kuba("top")
			val haxePtamaQaqun2Kuba = haxeQaqun2Kuba("right")
			val haxePsazQaqun2Kuba = haxeQaqun2Kuba("bottom")
			if (haxeCa1araQo.leftMargin != haxeCtamaQaqun2Kuba || haxeCa1araQo.topMargin != haxeQoSozaQaqun2Kuba || haxeCa1araQo.rightMargin != haxePtamaQaqun2Kuba || haxeCa1araQo.bottomMargin != haxePsazQaqun2Kuba) {
				haxeCa1araQo.setMargins(haxeCtamaQaqun2Kuba, haxeQoSozaQaqun2Kuba, haxePtamaQaqun2Kuba, haxePsazQaqun2Kuba)
				bana.layoutParams = haxeCa1araQo
			}
			val haxeLogicalSozaKek = haxeSozaKek(haxeNiitanuSoza)
			for (haxeSiraqKek in haxeSiraqHat) {
				val haxeQoKek = haxeSiraqKek.getChildAt(0) ?: continue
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
		if (kf2HaxeQoSozanuXehate(tsef)) return
		if (tsef is ScrollView) {
			tsef.post {
				val haxeQoKek = tsef.getChildAt(0)
				if (haxeQoKek != null) {
					haxeQoKek.minimumHeight = tsef.height
					if (haxeQoKek is LinearLayout) haxeQoKek.gravity = Gravity.BOTTOM
					tsef.post { tsef.scrollTo(0, (haxeQoKek.height + tsef.paddingTop + tsef.paddingBottom - tsef.height).coerceAtLeast(0)) }
				}
			}
		}
		if (tsef is ViewGroup) for (haxeI in 0 until tsef.childCount) kf2HaxeC2w2qPsazK2f(tsef.getChildAt(haxeI))
	}

	fun kf2HaxeC2w2qKantaK2f(tsef: View, c2w2q: HaxeC2w2q) {
		kf2HaxeKantoK2fKanta(tsef, c2w2q)
		if (kf2HaxeKantoK2f(c2w2q)) kf2HaxeC2w2qPsazK2f(tsef)
	}

	fun kf2HaxeC2w2qQoSakHatK2f(caxema: FrameLayout, tsef: View, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana) {
		haxeTafkaq = kf2HaxeTafkaq(c2w2q).toInt()
		caxema.layoutDirection = kf2HaxeKantoQoCiiwiiq(c2w2q, s2bana)
		caxema.tag = Pair(c2w2q, s2bana)
		val haxeQoTafkaq = haxeTafkaq.toFloat()
		caxema.post {
			val haxeSefini = (caxema.width - caxema.paddingLeft - caxema.paddingRight).toFloat()
			val haxeL6da = (caxema.height - caxema.paddingTop - caxema.paddingBottom).toFloat()
			if (haxeSefini <= 0f || haxeL6da <= 0f) return@post
			val haxeCa1araQo = tsef.layoutParams as? FrameLayout.LayoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
			val haxeTafal = haxeQoTafkaq != 0f
			haxeCa1araQo.width = if (haxeTafal) haxeL6da.toInt() else FrameLayout.LayoutParams.MATCH_PARENT
			haxeCa1araQo.height = if (haxeTafal) haxeSefini.toInt() else FrameLayout.LayoutParams.MATCH_PARENT
			haxeCa1araQo.gravity = Gravity.TOP or Gravity.LEFT
			haxeCa1araQo.leftMargin = 0
			haxeCa1araQo.topMargin = 0
			tsef.layoutParams = haxeCa1araQo
			tsef.pivotX = 0f
			tsef.pivotY = 0f
			tsef.rotation = haxeQoTafkaq
			tsef.translationX = if (haxeQoTafkaq == 90f) haxeSefini else 0f
			tsef.translationY = if (haxeTafal && haxeQoTafkaq != 90f) haxeL6da else 0f
		}
	}

	private class HaxeKa5ikSakKek(val tahaq: GradientDrawable, var skexa: String, var rupa: Boolean) {
		private var haxePal6: FloatArray? = null
		fun haxePal6K2f(pal6: FloatArray): Boolean {
			if (haxePal6.contentEquals(pal6)) return false
			haxePal6 = pal6
			tahaq.cornerRadii = pal6
			return true
		}
	}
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
		val haxeSefiniAla = haxeSefini.isFinite() && haxeSefini > 0f
		val haxeL6daAla = haxeL6da.isFinite() && haxeL6da > 0f
		val haxeQoHat = if (haxeSefiniAla && haxeL6daAla) minOf(haxeSefini, haxeL6da) else if (haxeSefiniAla) haxeSefini else if (haxeL6daAla) haxeL6da else 0f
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
		var kxawa = malaaxema.kxawaCsara.firstOrNull { it.tahaq === tahaq }
		if (kxawa == null) {
			kxawa = HaxeKa5ikSakKek(tahaq, ka5ik, rupa)
			malaaxema.kxawaCsara.add(kxawa)
		} else {
			kxawa.skexa = ka5ik
			kxawa.rupa = rupa
		}
		malaaxema.habatajii = kxawa
		kxawa.haxePal6K2f(kf2HaxeKa5ikCa1araK2f(ka5ik, tazu.width.toFloat(), tazu.height.toFloat(), tazu.resources.displayMetrics.density, rupa))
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
			var haxeSaxe = false
			for (kxawa in malaaxema.kxawaCsara) {
				val haxePal6 = kf2HaxeKa5ikCa1araK2f(kxawa.skexa, haxeSefini, haxeL6da, kubani, kxawa.rupa)
				if (kxawa === malaaxema.habatajii) {
					for (cacibe in 0..3) {
						haxePal6[cacibe * 2] = k2feKek[cacibe]
						haxePal6[cacibe * 2 + 1] = k2feKek[cacibe]
					}
				}
				if (kxawa.haxePal6K2f(haxePal6)) haxeSaxe = true
			}
			if (haxeSaxe) malaaxema.tazu.invalidate()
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

	private fun kf2HaxeSkexaWeh2(haxe1ijesai: Boolean, ksaka: String): Int = (if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI)[ksaka] ?: Color.TRANSPARENT

	private fun kf2HaxeCatu5ekK2f(tahaq: GradientDrawable, ksaka: String, haxe1ijesai: Boolean, kubani: Float, haxeWeh2: String? = null) {
		val catu5ek = HAXE_CATU5EK[ksaka] ?: return
		tahaq.setStroke((catu5ek.pal6 * kubani).toInt().coerceAtLeast(1), kf2HaxeSkexaWeh2(haxe1ijesai, haxeWeh2 ?: catu5ek.weh2))
	}

	private fun kf2HaxeSakK2fe(haxe1ijesai: Boolean, haxeWeh2: String, haxeKa5ik: Float): GradientDrawable {
		val tahaq = GradientDrawable()
		tahaq.cornerRadius = haxeKa5ik
		tahaq.setColor(kf2HaxeSkexaWeh2(haxe1ijesai, haxeWeh2))
		return tahaq
	}

	fun kf2HaxeQoK2fe(tazu: View, qo: HaxeQo, haxe1ijesai: Boolean, kubani: Float, rupa: Boolean = false): GradientDrawable {
		if (qo.t2l2) haxeT2l2T2l2KubaHat[tazu] = true
		val tahaq = GradientDrawable()
		tahaq.setColor(if (qo.ks2bu.isNotEmpty()) kf2HaxeKs2buWeh2(haxe1ijesai) else kf2HaxeSkexaWeh2(haxe1ijesai, qo.weh2))
		kf2HaxeKa5ikSiigawe(tazu, tahaq, qo.ka5ik, rupa)
		kf2HaxeCatu5ekK2f(tahaq, qo.catu5ek, haxe1ijesai, kubani)
		return tahaq
	}

	fun kf2HaxeVem2QoLha(): Float = kf2HaxeQaqun2Skexa("qaqun2_puf2") + kf2HaxeQaqun2Skexa("qaqun2_x2x2q") + kf2HaxeQaqun2Skexa("qaqun2_m2m2") / 2f

	fun kf2HaxeQoSkakefaniKekQoK2fe(tazu: View, qoK61e: String, haxe1ijesai: Boolean, kubani: Float, rupa: Boolean = false, haxeWeh2: String? = null, haxeWeh2Catu5ek: String? = null, haxeKa5ik: String? = null): GradientDrawable {
		val qo = HAXE_QO.getValue(qoK61e)
		val tahaq = kf2HaxeQoK2fe(tazu, qo, haxe1ijesai, kubani, rupa)
		if (haxeWeh2 != null) tahaq.setColor(kf2HaxeSkexaWeh2(haxe1ijesai, haxeWeh2))
		if (haxeWeh2Catu5ek != null) kf2HaxeCatu5ekK2f(tahaq, qo.catu5ek, haxe1ijesai, kubani, haxeWeh2Catu5ek)
		if (haxeKa5ik != null) kf2HaxeKa5ikSiigawe(tazu, tahaq, haxeKa5ik, rupa)
		return tahaq
	}

	fun kf2HaxeSkakefaniK2fe(haxe1ijesai: Boolean, kubani: Float): GradientDrawable {
		val tahaq = kf2HaxeSakK2fe(haxe1ijesai, "kef_geles", kf2HaxeQaqun2Skexa("qaqun2_m2m2") * kubani)
		kf2HaxeCatu5ekK2f(tahaq, "catu5ek_1", haxe1ijesai, kubani)
		return tahaq
	}

	fun kf2HaxeCan2kKantoKubaK2fe(haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeSakK2fe(haxe1ijesai, "kef_geles", HAXE_CAN2K_KA5IK * kubani)

	private fun kf2HaxeQaqun2K2f(tazu: View, qaqun2: Map<HaxeSoza, Float>) {
		tazu.setPadding(
			qaqun2.getValue(HaxeSoza.ctamasai).toInt(),
			qaqun2.getValue(HaxeSoza.soza).toInt(),
			qaqun2.getValue(HaxeSoza.ptamasai).toInt(),
			qaqun2.getValue(HaxeSoza.psaz).toInt(),
		)
	}

	fun kf2HaxeQoQaqun2Kek(tazu: View, qo: HaxeQo, kantoQo: HaxeKantoQo, kubani: Float) {
		val haxeLha = qo.pal6M2m2S2bana.removeSuffix("px").toFloatOrNull()
		if (haxeLha != null && tazu is android.widget.TextView) tazu.minHeight = (haxeLha * kubani).toInt()
		kf2HaxeQaqun2K2f(tazu, kf2HaxeQoQaqun2Hat(
			kantoQo,
			kf2HaxeQaqun2Skexa(qo.qaqun2SakSaxeni) * kubani,
			kf2HaxeQaqun2Skexa(qo.qaqun2SakTlakak) * kubani,
			kf2HaxeQaqun2Skexa(qo.qaqun2S2banaSaxeni) * kubani,
			kf2HaxeQaqun2Skexa(qo.qaqun2S2banaTlakak) * kubani,
		))
	}

	fun kf2HaxeFlakKefKekQaqun2Kek(tazu: View, kantoQo: HaxeKantoQo, kubani: Float) {
		val haxeQaqun2 = 12f * kubani
		kf2HaxeQaqun2K2f(tazu, kf2HaxeQaqun2(kantoQo, haxeQaqun2, haxeQaqun2))
	}

	private var haxeKefHagaSaxeni: Typeface? = null

	fun kf2HaxeKefHaga(qaroxema: Context): Typeface {
		haxeKefHagaSaxeni?.let { return it }
		for (k6h6 in arrayOf("fonts/gawekiif-ligatures.ttf", "fonts/gawekiif.ttf", "fonts/gawekiif-fallback-a.ttf", "fonts/gawekiif-fallback-b.ttf")) {
			try {
				return Typeface.createFromAsset(qaroxema.assets, k6h6).also { haxeKefHagaSaxeni = it }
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
		var haxeK61e = kf2HaxeSkakefani(k61e)
		for (ksaka in HAXE_TBO_KSAKA) {
			haxeK61e = haxeK61e.replace(ksaka, HAXE_TBO.getValue(ksaka))
		}
		return haxeK61e
	}

	private inline fun <reified HaxeHat : HaxeQoK61eHat> kf2HaxeQoK61eHatK2f(k61e: CharSequence?, hat: (String) -> HaxeHat): CharSequence? {
		if (k61e.isNullOrEmpty() || k61e is Spanned && k61e.getSpans(0, k61e.length, HaxeHat::class.java).isNotEmpty()) return null
		val haxeKekK61e = k61e.toString()
		val haxeSak2K61e = SpannableStringBuilder(haxeKekK61e)
		haxeSak2K61e.setSpan(hat(haxeKekK61e), 0, haxeSak2K61e.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
		return haxeSak2K61e
	}

	fun kf2HaxeC2w2qQoK61eK2f(tazu: View) {
		if (haxeTafkaq != 90 && haxeTafkaq != 270) {
			if (haxeRupaRtl) kf2HaxeRupaRtlQoK61eK2f(tazu)
			return
		}
		if (tazu !is android.widget.TextView || tazu.tag == "haxeKekQo") return
		kf2HaxeQoK61eHatK2f(tazu.text) { HaxeC2w2qQoK61eQoK61eHat(it, haxeTafkaq) }?.let { tazu.text = it }
		if (tazu is android.widget.EditText) kf2HaxeQoK61eHatK2f(tazu.hint) { HaxeC2w2qQoK61eQoK61eHat(it, haxeTafkaq) }?.let { tazu.hint = it }
	}

	fun kf2HaxeRupaC2w2qQoK61eK2f(tazu: View) {
		if (tazu !is android.widget.TextView || tazu.tag == "haxeKekQo") return
		kf2HaxeQoK61eHatK2f(tazu.text) { HaxeRupaC2w2qQoK61eHat(tazu, it, haxeTafkaq) }?.let { tazu.text = it }
		if (tazu.text.isNotEmpty()) tazu.gravity = Gravity.CENTER
	}

	fun kf2HaxeRupaRtlQoK61eK2f(tazu: View) {
		if (tazu !is android.widget.TextView || tazu.tag == "haxeKekQo") return
		val haxeK61e = tazu.text
		if (haxeK61e.isNullOrEmpty() || haxeK61e is Spanned && haxeK61e.getSpans(0, haxeK61e.length, HaxeRupaRtlQoK61eHat::class.java).isNotEmpty()) return
		val haxeSak2K61e = SpannableStringBuilder("\u202E" + haxeK61e)
		for (haxeKef in HAXE_KEF_K61E.findAll(haxeSak2K61e)) haxeSak2K61e.setSpan(HaxeRupaRtlQoK61eHat(haxeKef.value), haxeKef.range.first, haxeKef.range.last + 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
		tazu.textDirection = View.TEXT_DIRECTION_RTL
		tazu.text = haxeSak2K61e
	}

	fun kf2HaxeKefK2f(tazu: View, rupa: Boolean = false, kanto: Boolean = false) {
		val haga = kf2HaxeKefHaga(tazu.context)
		fun haxeKekK2f(kek: View, haxeKekQo: Boolean = false) {
			val haxeQoSozanuQoCa1ara = haxeKekQo || kek.tag == "haxeQoSozanuQoCa1ara"
			if (kek is android.widget.TextView) {
				kek.typeface = haga
				kek.fontFeatureSettings = "liga=1, ccmp=1"
				kek.text = kf2HaxeTbo(kek.text.toString())
				if (kek is android.widget.EditText) kek.hint?.let { kek.hint = kf2HaxeTbo(it.toString()) }
				if (kek is android.widget.Button) kek.isAllCaps = false
				if (rupa) {
					if (kanto) kf2HaxeRupaC2w2qQoK61eK2f(kek) else if (haxeRupaRtl) kf2HaxeRupaRtlQoK61eK2f(kek)
				} else if (!haxeQoSozanuQoCa1ara) kf2HaxeC2w2qQoK61eK2f(kek)
			}
			if (kek is ViewGroup) for (haxeN2k in 0 until kek.childCount) haxeKekK2f(kek.getChildAt(haxeN2k), haxeQoSozanuQoCa1ara)
		}
		haxeKekK2f(tazu)
	}

	private fun kf2HaxeThaweniK2fe(haxeC2x: () -> Drawable, haxeSaxeni: () -> Drawable, haxeHunani: () -> Drawable): StateListDrawable {
		val neksaba = StateListDrawable()
		neksaba.addState(intArrayOf(android.R.attr.state_pressed), haxeC2x())
		neksaba.addState(intArrayOf(android.R.attr.state_selected), haxeC2x())
		neksaba.addState(intArrayOf(android.R.attr.state_focused, android.R.attr.state_hovered), haxeSaxeni())
		neksaba.addState(intArrayOf(), haxeHunani())
		return neksaba
	}

	fun kf2HaxeQoWeh2Kuba(tazu: View, qo: HaxeQo, haxe1ijesai: Boolean, kubani: Float, rupa: Boolean = false): StateListDrawable {
		val saxeni = if (qo.weh2Saxeni.isNotEmpty()) qo.copy(weh2 = qo.weh2Saxeni) else qo
		val c2x = qo.copy(weh2 = if (qo.weh2C2x.isNotEmpty()) qo.weh2C2x else qo.weh2, ka5ik = if (qo.ka5ikC2x.isNotEmpty()) qo.ka5ikC2x else qo.ka5ik)
		return kf2HaxeThaweniK2fe({ kf2HaxeQoK2fe(tazu, c2x, haxe1ijesai, kubani, rupa) }, { kf2HaxeQoK2fe(tazu, saxeni, haxe1ijesai, kubani, rupa) }, { kf2HaxeQoK2fe(tazu, qo, haxe1ijesai, kubani, rupa) })
	}

	fun kf2HaxeThala(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thala"), haxe1ijesai, kubani)
	fun kf2HaxeSukf2quthala(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("sukf2quthala"), haxe1ijesai, kubani)
	fun kf2HaxeCa12na(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("ca12na"), haxe1ijesai, kubani)
	fun kf2HaxeCat2ba(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cat2ba"), haxe1ijesai, kubani)
	fun kf2HaxeKsaka(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("ksaka"), haxe1ijesai, kubani)
	fun kf2HaxeFlak(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("flak"), haxe1ijesai, kubani)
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
	fun kf2HaxeFlakKefKekK2fe(tazu: View, haxe1ijesai: Boolean, kubani: Float, haxeSaxeni: Boolean): GradientDrawable {
		val tahaq = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("flak"), haxe1ijesai, kubani)
		tahaq.setColor(Color.TRANSPARENT)
		tahaq.setStroke(maxOf(1, (2f * kubani).toInt()), kf2HaxeSkexaWeh2(haxe1ijesai, if (haxeSaxeni) "tanek_3ohe" else "tanek_sost2"))
		return tahaq
	}

	fun kf2HaxeFlakKefKekWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable =
		kf2HaxeThaweniK2fe({ kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, true) }, { kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, true) }, { kf2HaxeFlakKefKekK2fe(tazu, haxe1ijesai, kubani, false) })
	fun kf2HaxeVem2QoVem2KekK2fe(haxe1ijesai: Boolean, kubani: Float): GradientDrawable {
		val haxeM2m2 = kf2HaxeQaqun2Skexa("qaqun2_m2m2")
		val haxePal6 = ((kf2HaxeQaqun2Skexa("qaqun2_puf2") - haxeM2m2) * kubani).toInt()
		val tahaq = kf2HaxeSakK2fe(haxe1ijesai, "kef_geles", 0f)
		tahaq.shape = GradientDrawable.OVAL
		tahaq.setStroke((haxeM2m2 / 2 * kubani).toInt().coerceAtLeast(1), kf2HaxeSkexaWeh2(haxe1ijesai, "t2l2_geles"))
		tahaq.setSize(haxePal6, haxePal6)
		return tahaq
	}

	fun kf2HaxeK2feS2banaKekK2fe(tazu: View, haxe1ijesai: Boolean, sukfiiq: Boolean, kubani: Float): GradientDrawable {
		val haxeM2m2 = kf2HaxeQaqun2Skexa("qaqun2_m2m2")
		val tahaq = kf2HaxeSakK2fe(haxe1ijesai, if (sukfiiq) "tanek_3ohe" else "tanek_sost2", haxeM2m2 * kubani)
		tahaq.setStroke((haxeM2m2 / 4 * kubani).toInt().coerceAtLeast(1), kf2HaxeSkexaWeh2(haxe1ijesai, if (sukfiiq) "kef_geles" else "tanek_sost2"))
		return tahaq
	}

	fun kf2HaxeQoN2kK2fe(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeSakK2fe(haxe1ijesai, "kef_geles", kf2HaxeQaqun2Skexa("qaqun2_m2m2") / 2 * kubani)
}
