package com.example.haxes2bana

// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import android.animation.ValueAnimator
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
import android.graphics.RenderEffect
import android.graphics.RenderNode
import android.graphics.Shader
import android.graphics.drawable.ColorDrawable
import android.graphics.drawable.Drawable
import android.graphics.Typeface
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.style.ReplacementSpan
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.StateListDrawable
import android.graphics.drawable.TransitionDrawable
import android.transition.ChangeBounds
import android.transition.Fade
import android.transition.TransitionManager
import android.transition.TransitionSet
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.ViewPropertyAnimator
import android.view.animation.PathInterpolator
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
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

private class HaxeCaxemaKuba(qaroxema: Context) : FrameLayout(qaroxema) {
	val haxeTahaq: RenderNode? = if (android.os.Build.VERSION.SDK_INT >= 31) RenderNode("haxeCaxema") else null
	override fun drawChild(canvas: Canvas, tsiizo: View, haxePse12: Long): Boolean {
		val haxeTahaqKek = haxeTahaq
		if (haxeTahaqKek == null || android.os.Build.VERSION.SDK_INT < 31 || !canvas.isHardwareAccelerated || tsiizo !== getChildAt(0)) return super.drawChild(canvas, tsiizo, haxePse12)
		haxeTahaqKek.setPosition(0, 0, width, height)
		val haxeTahaqCakak2f = haxeTahaqKek.beginRecording()
		background?.draw(haxeTahaqCakak2f)
		val haxeThaweni = super.drawChild(haxeTahaqCakak2f, tsiizo, haxePse12)
		haxeTahaqKek.endRecording()
		canvas.drawRenderNode(haxeTahaqKek)
		return haxeThaweni
	}
}

private class HaxeT2l2AraqKekK2fe(
	private val haxeKubaHat: View,
	private val haxeNeksaba: Drawable,
	private val haxeQoKa5ik: Float,
	private val haxeWeh2Kek: Boolean,
	private val haxeSozanu: Boolean = false,
) : Drawable() {
	private val haxeK2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
	private val haxeKantoKekKuba = Path()
	private val haxeSefakKek = RectF()
	private val haxeRaqaKek = IntArray(2)
	private val haxeTafkaqKek = Matrix()
	private val haxeTafkaqQun2 = Matrix()
	private fun haxeQoKa5ikCsara(): FloatArray? {
		val haxeK2fe = if (haxeNeksaba is StateListDrawable) haxeNeksaba.current else haxeNeksaba
		return (haxeK2fe as? GradientDrawable)?.cornerRadii?.takeIf { it.size == 8 && it.any { haxeKa5ikPal6 -> haxeKa5ikPal6 > 0f } }
	}
	private fun haxeTafkaqK2f(canvas: Canvas) {
		if (android.os.Build.VERSION.SDK_INT >= 29) {
			haxeTafkaqKek.reset()
			haxeKubaHat.transformMatrixToGlobal(haxeTafkaqKek)
			haxeKubaHat.animationMatrix?.let { haxeTafkaqKek.preConcat(it) }
			if (haxeTafkaqKek.invert(haxeTafkaqQun2)) canvas.concat(haxeTafkaqQun2)
			return
		}
		haxeKubaHat.getLocationOnScreen(haxeRaqaKek)
		canvas.translate(-haxeRaqaKek[0].toFloat(), -haxeRaqaKek[1].toFloat())
	}
	private var haxeSozanuTahaq: RenderNode? = null
	private fun haxeSozanuK2f(canvas: Canvas) {
		val haxeMaxema = haxeKubaHat.parent as? View
		val haxeCaxema = generateSequence(haxeKubaHat.parent) { it.parent }.firstOrNull { it is HaxeCaxemaKuba } as? HaxeCaxemaKuba
		val haxeTahaqKek = haxeCaxema?.haxeTahaq
		if (android.os.Build.VERSION.SDK_INT < 29 || haxeMaxema == null || haxeCaxema == null) {
			canvas.drawColor(HaxeWeh2.kf2HaxeSkexaWeh2(false, "t2l2_geles"))
			return
		}
		haxeTafkaqQun2.reset()
		haxeCaxema.transformMatrixToGlobal(haxeTafkaqQun2)
		haxeTafkaqQun2.invert(haxeTafkaqKek)
		haxeTafkaqQun2.reset()
		haxeMaxema.transformMatrixToGlobal(haxeTafkaqQun2)
		haxeTafkaqKek.preConcat(haxeTafkaqQun2)
		haxeTafkaqKek.preTranslate(haxeKubaHat.left.toFloat(), haxeKubaHat.top.toFloat())
		if (!haxeTafkaqKek.invert(haxeTafkaqQun2)) return
		val haxeT2l2Hat = HaxeWeh2.haxeT2l2Saxe == HaxeT2l2.tahaq && HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.t2l2
		if (haxeT2l2Hat || android.os.Build.VERSION.SDK_INT < 31 || !canvas.isHardwareAccelerated || haxeTahaqKek == null || !haxeTahaqKek.hasDisplayList()) {
			canvas.save()
			canvas.concat(haxeTafkaqQun2)
			haxeCaxema.background?.draw(canvas)
			canvas.restore()
			return
		}
		haxeSefakKek.set(bounds)
		haxeTafkaqKek.mapRect(haxeSefakKek)
		val haxeRaqa = android.graphics.Rect()
		haxeSefakKek.roundOut(haxeRaqa)
		val haxeMaha = haxeSozanuTahaq ?: RenderNode("haxeSozanu").also {
			val haxeMahaPal6 = (32f * haxeKubaHat.resources.displayMetrics.density - 0.5f) * kotlin.math.sqrt(3f)
			it.setRenderEffect(RenderEffect.createBlurEffect(haxeMahaPal6, haxeMahaPal6, Shader.TileMode.CLAMP))
			haxeSozanuTahaq = it
		}
		haxeMaha.setPosition(haxeRaqa)
		val haxeMahaCakak2f = haxeMaha.beginRecording()
		haxeMahaCakak2f.translate(-haxeRaqa.left.toFloat(), -haxeRaqa.top.toFloat())
		haxeMahaCakak2f.drawRenderNode(haxeTahaqKek)
		haxeMaha.endRecording()
		canvas.save()
		canvas.concat(haxeTafkaqQun2)
		canvas.drawRenderNode(haxeMaha)
		canvas.restore()
		canvas.drawColor(HaxeWeh2.kf2HaxeSkexaWeh2(false, "t2l2_w2d2"))
	}
	override fun draw(canvas: Canvas) {
		val haxeT2l2S2banaKek = if (haxeSozanu) null else HaxeWeh2.kf2HaxeT2l2MahaS2banaKek()
		if (haxeSozanu || haxeT2l2S2banaKek != null) {
			val haxeK2feS2bana = canvas.save()
			haxeSefakKek.set(bounds)
			haxeKantoKekKuba.rewind()
			val haxeQoKa5ikCsara = haxeQoKa5ikCsara()
			if (haxeQoKa5ikCsara != null) haxeKantoKekKuba.addRoundRect(haxeSefakKek, haxeQoKa5ikCsara, Path.Direction.CW)
			else haxeKantoKekKuba.addRoundRect(haxeSefakKek, haxeQoKa5ik, haxeQoKa5ik, Path.Direction.CW)
			canvas.clipPath(haxeKantoKekKuba)
			if (haxeT2l2S2banaKek == null) haxeSozanuK2f(canvas)
			else {
				haxeTafkaqK2f(canvas)
				val haxeQoSakHat = haxeKubaHat.rootView
				kf2HaxeT2l2SefakK2f(haxeSefakKek, haxeT2l2S2banaKek, haxeQoSakHat.width.toFloat(), haxeQoSakHat.height.toFloat())
				canvas.drawBitmap(haxeT2l2S2banaKek, null, haxeSefakKek, haxeK2feWeh2)
			}
			if (haxeWeh2Kek && !haxeSozanu) canvas.drawColor(HaxeWeh2.kf2HaxeKs2buWeh2(false))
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
	protected fun haxeK61eK2f(canvas: Canvas, haxeK61e: String, haxeRaqaX: Float, haxeRaqaY: Float, haxeTafkaq: Float, haxePal6: Float, haxeRtl: Boolean, haxeWeh2: Paint) {
		canvas.save()
		canvas.translate(haxeRaqaX, haxeRaqaY)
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

class HaxeRupaC2w2qQoK61eHat(private val haxeKubaHat: TextView, haxeK61e: String, private val haxeTafkaq: Int) : HaxeQoK61eHat(kf2HaxeCepuK2f(haxeK61e)) {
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
		for (haxeKantoN2k in 0 until haxeKantoKekPal6) {
			val haxeKekTlakak = haxeKantoKekPal6 - haxeKantoN2k
			val haxeTlakak = haxeN2k + (haxeCa1ara.size - haxeN2k + haxeKekTlakak - 1) / haxeKekTlakak
			var haxeKantoKekSefini = 0f
			while (haxeN2k < haxeTlakak) haxeKantoKekSefini = maxOf(haxeKantoKekSefini, haxeWelaHat[haxeN2k++])
			haxeKantoKekWela[haxeKantoN2k] = haxeKantoKekSefini
			haxeKantoKekSaxeni[haxeKantoN2k + 1] = haxeTlakak
		}
		return haxeKantoKekWela.sum() + paint.textSize * haxeQaqun2Pal6Pal6 * (haxeKantoKekPal6 - 1)
	}
	private fun haxeQoHunaniPal6(haxeSefakPal6: Int, haxeKubaPal6: Int, haxeQaqun2: Int, haxeQoPal6: Float): Float {
		val haxePal6 = if (haxeSefakPal6 > 0) haxeSefakPal6.toFloat() else if (haxeKubaPal6 > 0) haxeKubaPal6.toFloat() else haxeQoPal6
		return minOf(haxeQoPal6, (haxePal6 - haxeQaqun2).coerceAtLeast(1f))
	}
	private fun haxeQoHunaniSefini(haxeQoPal6: Float): Float = haxeQoHunaniPal6(haxeKubaHat.layoutParams?.width ?: 0, haxeKubaHat.width, haxeKubaHat.paddingLeft + haxeKubaHat.paddingRight, haxeQoPal6)
	private fun haxeQoHunaniLha(haxeQoPal6: Float): Float = haxeQoHunaniPal6(haxeKubaHat.layoutParams?.height ?: 0, haxeKubaHat.height, haxeKubaHat.paddingTop + haxeKubaHat.paddingBottom, haxeQoPal6)
	override fun haxeSefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		val haxeQoPal6HatSefini = haxeKantoKekK2f(paint)
		haxeKutsuqK2f(fm, haxeKantoPal6 * paint.textSize * haxeKutsuqPal6)
		return haxeQoHunaniSefini(haxeQoPal6HatSefini)
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		if (haxeCa1ara.isEmpty()) return
		val haxeWeh2 = haxeK2feWeh2K2f(paint)
		val haxeKutsuq = paint.textSize * haxeKutsuqPal6
		val haxeQoPal6HatSefini = haxeKantoKekK2f(paint).coerceAtLeast(1f)
		val haxeQoPal6HatLha = haxeKutsuq * haxeKantoPal6
		val haxeQoK61eHatSefini = haxeQoHunaniSefini(haxeQoPal6HatSefini)
		val haxePal6KekQo = minOf(1f, haxeQoK61eHatSefini / haxeQoPal6HatSefini, haxeQoHunaniLha(haxeQoPal6HatLha) / haxeQoPal6HatLha)
		val haxeSaxeniSoza = ((soza + psaz) - haxeQoPal6HatLha * haxePal6KekQo) * 0.5f
		val haxeRtl = HaxeWeh2.haxeRupaRtl
		var haxeSaxeniCtama = x + (haxeQoK61eHatSefini - haxeQoPal6HatSefini * haxePal6KekQo) * 0.5f
		for (haxeTona in haxeKantoKekWela.indices) {
			val haxeKantoN2k = if (haxeRtl) haxeKantoKekWela.lastIndex - haxeTona else haxeTona
			val haxeKantoKekSefini = haxeKantoKekWela[haxeKantoN2k] * haxePal6KekQo
			for (haxeN2k in haxeKantoKekSaxeni[haxeKantoN2k] until haxeKantoKekSaxeni[haxeKantoN2k + 1]) {
				val haxeKekN2k = haxeN2k - haxeKantoKekSaxeni[haxeKantoN2k]
				val haxeK2feKekN2k = if (HaxeWeh2.haxeRupaPsaz) haxeKantoPal6 - 1 - haxeKekN2k else haxeKekN2k
				haxeK61eK2f(canvas, haxeCa1ara[haxeN2k], haxeSaxeniCtama + haxeKantoKekSefini * 0.5f, haxeSaxeniSoza + (haxeK2feKekN2k + 0.5f) * haxeKutsuq * haxePal6KekQo, 0f, haxePal6KekQo, haxeRtl, haxeWeh2)
			}
			haxeSaxeniCtama += haxeKantoKekSefini + paint.textSize * haxeQaqun2Pal6Pal6 * haxePal6KekQo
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
	const val HAXE_CAN2K_W2D2: Float = 0.4375f
	const val HAXE_CAN2K_WAK: Float = 7f
	const val HAXE_CAN2K_L6DA: Float = 2f
	const val HAXE_CAN2K_PET: Float = 2f
	const val HAXE_CAN2K_KA5IK: Float = 1f

	val HAXE_KEF_PAL6: Map<String, Float> = mapOf("ksaka" to 48f, "kp6te" to 40f, "ksakap2sa" to 30f, "ksakat2xa" to 21f, "kef" to 16f, "niitanu" to 12f)
	val HAXE_PSE12: Map<String, Long> = mapOf("pse12_sost2" to 234L, "pse12_puf2" to 467L, "pse12_m2m2" to 117L)
	private val HAXE_K2F_KA5IK = PathInterpolator(0.25f, 0.1f, 0.25f, 1f)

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
		"tanek_sost2" to 0x10000000.toInt(),
		"tanek_3ohe" to 0x20000000.toInt(),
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
		"ksaka" to HaxeQo(ksakaLa3os = "ksaka", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "c2q", qaqun2SakSaxeni = "qaqun2_puf2", qaqun2SakTlakak = "qaqun2_puf2", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"ksakaKek" to HaxeQo(ksakaLa3os = "ksakaKek", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", ka5ikC2x = "c2q", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", pal6Sak = "32px", kanto = "row", sefak = "center", t2l2 = true),
		"sak" to HaxeQo(ksakaLa3os = "sak", weh2 = "kef_sost2", catu5ek = "catu5ek_1", ka5ik = "c2q", pal6Sak = "32px", pal6S2bana = "4px"),
		"flak" to HaxeQo(ksakaLa3os = "flak", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
		"sozanu" to HaxeQo(ksakaLa3os = "sozanu", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", maha = "maha", kanto = "column", sefak = "stretch", t2l2 = true),
		"cakaxa" to HaxeQo(ksakaLa3os = "cakaxa", weh2 = "tanek_c2c2he", kefWeh2 = "kef_geles", catu5ek = "catu5ek_1", ka5ik = "ka5ik", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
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
	fun kf2HaxeQoSozanuWelaKek(): Float = kf2HaxeQaqun2Skexa("qaqun2_puf2") * 32f
	fun kf2HaxeQoSozanuQo(kanto: String): String = when (kanto) { "soza" -> "cakaxa"; "psaz" -> "ksaka"; else -> "sozanu" }

	fun kf2HaxeQoSozanuQoHunani(niitanu: ScrollView): LinearLayout = niitanu.getChildAt(0) as LinearLayout

	fun kf2HaxeQoSozanuSaxe(qaroxema: Context, kanto: String, kubani: Float): ScrollView {
		val vasiiflof = ScrollView(qaroxema)
		vasiiflof.background = kf2HaxeThalaN2tase(vasiiflof, false, kubani)
		kf2HaxeQoQaqun2Kek(vasiiflof, HAXE_QO.getValue(kf2HaxeQoSozanuQo(kanto)), kf2HaxeKantoQoC2x(), kubani)
		val niitanu = LinearLayout(qaroxema)
		niitanu.orientation = LinearLayout.VERTICAL
		if (kf2HaxeKantoK2f(haxeC2w2qSaxe)) niitanu.gravity = Gravity.BOTTOM
		vasiiflof.isFillViewport = true
		vasiiflof.addView(niitanu, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT))
		vasiiflof.visibility = View.GONE
		kf2HaxeSiraqKantoK2f(vasiiflof)
		return vasiiflof
	}

	fun kf2HaxeQoSozanuCa1araQo(kanto: String, kubani: Float): FrameLayout.LayoutParams = kf2HaxeRupaQoSozanuCa1araQo(if (!haxeRupaRtl) kanto else when (kanto) { "ctama" -> "ptama"; "ptama" -> "ctama"; else -> kanto }, kubani)

	fun kf2HaxeRupaQoSozanuCa1araQo(kanto: String, kubani: Float): FrameLayout.LayoutParams {
		val haxeKanto = kf2HaxeTafkaqQoSoza(HAXE_KANTO_CSARA, kanto)
		val haxeTapu = haxeKanto == "soza" || haxeKanto == "psaz"
		val ptaluKek = FrameLayout.LayoutParams(
			if (haxeTapu) FrameLayout.LayoutParams.MATCH_PARENT else FrameLayout.LayoutParams.WRAP_CONTENT,
			if (haxeTapu) FrameLayout.LayoutParams.WRAP_CONTENT else FrameLayout.LayoutParams.MATCH_PARENT,
			when (haxeKanto) { "soza" -> Gravity.TOP; "psaz" -> Gravity.BOTTOM; "ctama" -> Gravity.LEFT; "ptama" -> Gravity.RIGHT; else -> Gravity.CENTER },
		)
		if (haxeKanto !in HAXE_KANTO_CSARA) ptaluKek.height = FrameLayout.LayoutParams.WRAP_CONTENT
		val qaqunii = kf2HaxeQoSozanuQoQaqun2(kubani)
		ptaluKek.setMargins(qaqunii, qaqunii, qaqunii, qaqunii)
		return ptaluKek
	}

	fun kf2HaxeQoS2banaSozanuCa1araQo(qaroxema: Context): FrameLayout.LayoutParams {
		val haxePal6 = qaroxema.resources.displayMetrics
		val haxeCepu = haxePal6.widthPixels <= haxePal6.heightPixels
		val haxeKanto = if (minOf(haxePal6.widthPixels, haxePal6.heightPixels) / haxePal6.density > kf2HaxeQoSozanuWelaKek()) "sost2" else if (haxeCepu) "psaz" else "ctama"
		return kf2HaxeRupaQoSozanuCa1araQo(haxeKanto, haxePal6.density)
	}

	fun kf2HaxeQoSozanuCafas(haxeCaxema: FrameLayout, haxeNiitanu: View, haxeNiitanuSoza: String): FrameLayout {
		val haxeCafas = FrameLayout(haxeCaxema.context)
		val haxeKuba = kf2HaxeC2w2qQoSakHat(haxeCaxema.context, haxeCafas, haxeC2w2qSaxe, haxeS2banaSaxe)
		val haxeSefak = FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
		val haxeQaqun2 = kf2HaxeQoSozanuQoQaqun2(haxeCaxema.resources.displayMetrics.density)
		haxeCafas.setOnHierarchyChangeListener(object : ViewGroup.OnHierarchyChangeListener {
			override fun onChildViewAdded(maxema: View, tsiizo: View) {
				kf2HaxeKantoK2fKanta(tsiizo, haxeC2w2qSaxe)
				kf2HaxeT2l2AraqFal1iqai(tsiizo)
			}
			override fun onChildViewRemoved(maxema: View, tsiizo: View) {}
		})
		haxeNiitanu.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ ->
			val haxeCtama = if (haxeNiitanuSoza == "left") haxeNiitanu.width + haxeQaqun2 else 0
			val haxePsaz = if (haxeNiitanuSoza == "left") 0 else haxeNiitanu.height + haxeQaqun2
			if (haxeSefak.leftMargin != haxeCtama || haxeSefak.bottomMargin != haxePsaz) {
				haxeSefak.setMargins(haxeCtama, 0, 0, haxePsaz)
				haxeKuba.post { haxeKuba.layoutParams = haxeSefak }
			}
		}
		haxeCaxema.addView(haxeKuba, haxeSefak)
		return haxeCafas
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

	val HAXE_KANTO_CSARA = listOf("soza", "ptama", "psaz", "ctama")

	fun kf2HaxeTafkaqQoSoza(haxeSozaCsara: List<String>, haxeSoza: String): String {
		val haxeN2k = haxeSozaCsara.indexOf(haxeSoza)
		return if (haxeN2k < 0) haxeSoza else haxeSozaCsara[(haxeN2k - haxeTafkaq / 90).mod(4)]
	}

	fun kf2HaxeRupaKnaheutaz(soza: String): Int {
		val haxeSoza = if (haxeRupaRtl) soza.replace("left", "__l").replace("right", "left").replace("__l", "right").replace("start", "__s").replace("end", "start").replace("__s", "end") else soza
		val haxeKekCsara = haxeSoza.split("-")
		var haxeTapuSefak: Int = 0
		var haxeCepuSefak: Int = 0
		for (haxeSozaQoKek in haxeKekCsara) {
			if (haxeSozaQoKek == "left") haxeTapuSefak = Gravity.LEFT
			else if (haxeSozaQoKek == "right") haxeTapuSefak = Gravity.RIGHT
			else if (haxeSozaQoKek == "top") haxeCepuSefak = Gravity.TOP
			else if (haxeSozaQoKek == "bottom") haxeCepuSefak = Gravity.BOTTOM
		}
		if ("center" in haxeKekCsara) {
			if (haxeTapuSefak == 0) haxeTapuSefak = Gravity.CENTER_HORIZONTAL
			if (haxeCepuSefak == 0) haxeCepuSefak = Gravity.CENTER_VERTICAL
		}
		return haxeTapuSefak or haxeCepuSefak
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

	fun kf2HaxeC2w2qPsaz(c2w2q: HaxeC2w2q): Boolean = c2w2q == HaxeC2w2q.sideways_rl || c2w2q == HaxeC2w2q.sideways_lr || c2w2q == HaxeC2w2q.horizontal_bt

	fun kf2HaxeNiitanuSoza(qaroxema: Context): String =
		if (qaroxema.resources.configuration.orientation == android.content.res.Configuration.ORIENTATION_LANDSCAPE) "left" else "bottom"

	fun kf2HaxeC2w2qS2banaK2f(c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): Boolean =
		if (kf2HaxeC2w2qCepu(c2w2q)) kf2HaxeC2w2qRl(c2w2q) else s2bana == HaxeC2w2qS2bana.rtl

	fun kf2HaxeC2w2qVacepuK2f(k61e: String, c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana): String {
		val haxeCa1ara = kf2HaxeVacepu(k61e)
		val haxeKekCa1ara = if (kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) haxeCa1ara.reversed() else haxeCa1ara
		return haxeKekCa1ara.joinToString(if (kf2HaxeC2w2qCepu(c2w2q)) "\n" else " ")
	}

	fun kf2HaxeKantoK2fKanta(tazu: View, c2w2q: HaxeC2w2q) {
		val haxeKantoK2f = kf2HaxeKantoK2f(c2w2q)
		fun haxeQoQun2(haxeTazu: View) {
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
			if (haxeTazu is ViewGroup) for (haxeN2k in 0 until haxeTazu.childCount) haxeQoQun2(haxeTazu.getChildAt(haxeN2k))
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
			var haxeW2d2 = 0
			var haxeWela = 0
			var haxeLha = 0
			var haxeC2s2k = 0
			fun haxeSakK2f(haxeN2k: Int, haxeCiiwiiq: Int) {
				val haxeCiita = haxeSaxeni[haxeSaxeniN2k + haxeN2k.coerceIn(0, haxePal6 - 1) * haxeSefak]
				haxeW2d2 += haxeCiiwiiq * (haxeCiita ushr 24)
				haxeWela += haxeCiiwiiq * ((haxeCiita ushr 16) and 0xFF)
				haxeLha += haxeCiiwiiq * ((haxeCiita ushr 8) and 0xFF)
				haxeC2s2k += haxeCiiwiiq * (haxeCiita and 0xFF)
			}
			for (haxeN2k in -haxeQoKa5ik..haxeQoKa5ik) haxeSakK2f(haxeN2k, 1)
			for (haxeN2k in 0 until haxePal6) {
				haxeTlakak[haxeSaxeniN2k + haxeN2k * haxeSefak] = ((haxeW2d2 / haxeKiife) shl 24) or ((haxeWela / haxeKiife) shl 16) or ((haxeLha / haxeKiife) shl 8) or (haxeC2s2k / haxeKiife)
				haxeSakK2f(haxeN2k + haxeQoKa5ik + 1, 1)
				haxeSakK2f(haxeN2k - haxeQoKa5ik, -1)
			}
		}
	}

	private fun kf2HaxeT2l2MahaT2l2K2fe(haxeT2l2K2fe: Bitmap): Bitmap {
		val haxeSefiniKek = 128
		val haxeLhaKek = (haxeT2l2K2fe.height * haxeSefiniKek / haxeT2l2K2fe.width).coerceAtLeast(2)
		val haxePal6KekQoKek = Bitmap.createScaledBitmap(haxeT2l2K2fe, haxeSefiniKek, haxeLhaKek, true)
		val haxeTahaqK2fe = haxePal6KekQoKek.copy(Bitmap.Config.ARGB_8888, true)
		val haxeCiitaCsara = IntArray(haxeSefiniKek * haxeLhaKek)
		haxeTahaqK2fe.getPixels(haxeCiitaCsara, 0, haxeSefiniKek, 0, 0, haxeSefiniKek, haxeLhaKek)
		val haxeKekTset = IntArray(haxeSefiniKek * haxeLhaKek)
		val haxePal6K2f = android.content.res.Resources.getSystem().displayMetrics
		val haxeSefini = maxOf(haxePal6K2f.widthPixels.toFloat(), haxePal6K2f.heightPixels.toFloat() * haxeSefiniKek / haxeLhaKek, 1f) / haxePal6K2f.density
		val haxeMahaPal6 = 32f * haxeSefiniKek / haxeSefini
		val haxeQoKa5ik = ((kotlin.math.sqrt(4f * haxeMahaPal6 * haxeMahaPal6 + 1f) - 1f) / 2f + 0.5f).toInt().coerceAtLeast(1)
		repeat(3) {
			kf2HaxeMahaKekK2f(haxeCiitaCsara, haxeKekTset, haxeLhaKek, haxeSefiniKek, haxeSefiniKek, 1, haxeQoKa5ik)
			kf2HaxeMahaKekK2f(haxeKekTset, haxeCiitaCsara, haxeSefiniKek, 1, haxeLhaKek, haxeSefiniKek, haxeQoKa5ik)
		}
		haxeTahaqK2fe.setPixels(haxeCiitaCsara, 0, haxeSefiniKek, 0, 0, haxeSefiniKek, haxeLhaKek)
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
		val haxeT2l2Weh2 = tazu.background
		if (!haxeKubaFal1iqai && haxeT2l2Kuba && haxeT2l2Weh2 != null) kf2HaxeT2l2Neq2q(tazu, haxeT2l2Weh2)
		val haxeQoKubaKek = haxeKubaFal1iqai || haxeT2l2Kuba
		if (tazu is ViewGroup) for (haxeN2k in 0 until tazu.childCount) kf2HaxeT2l2AraqFal1iqai(tazu.getChildAt(haxeN2k), haxeQoKubaKek)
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
		haxePiil.addOnLayoutChangeListener { _, haxeCtama, haxeSoza, haxePtama, haxePsaz, haxeSaxeniCtama, haxeSaxeniSoza, haxeSaxeniPtama, haxeSaxeniPsaz ->
			if ((haxePtama - haxeCtama) != (haxeSaxeniPtama - haxeSaxeniCtama) || (haxePsaz - haxeSoza) != (haxeSaxeniPsaz - haxeSaxeniSoza)) {
				haxePiil.post { kf2HaxeC2w2qQoSakHatK2f(haxePiil, tsef, c2w2q, s2bana) }
			}
		}
		return haxePiil
	}

	fun kf2HaxeRupaCaxema(qaroxema: Context, bana: View, haxeCaqaxak2p2: View, haxeNiitanuSoza: String, puf2: Int): FrameLayout {
		val haxeCaxema = HaxeCaxemaKuba(qaroxema)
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
			if (haxeKubaHat is ScrollView) haxeSiraqHat.add(haxeKubaHat)
			if (haxeKubaHat.background is HaxeT2l2KubaKekK2fe) haxeKubaHat.background = ColorDrawable(Color.TRANSPARENT)
			if (haxeKubaHat is android.view.ViewGroup) for (haxeN2k in 0 until haxeKubaHat.childCount) kf2HaxeSiraqM2m2(haxeKubaHat.getChildAt(haxeN2k))
		}
		kf2HaxeSiraqM2m2(bana)
		val haxeQoHatQaqun2Kek = mutableMapOf<View, IntArray>()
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
			val haxeKantoSozaKek = kf2HaxeTafkaqQoSoza(listOf("top", "right", "bottom", "left"), haxeNiitanuSoza)
			for (haxeSiraqKek in haxeSiraqHat) {
				val haxeQoKek = haxeSiraqKek.getChildAt(0) ?: continue
				val haxeQoHat = haxeQoHatQaqun2Kek.getOrPut(haxeQoKek) { intArrayOf(haxeQoKek.paddingLeft, haxeQoKek.paddingTop, haxeQoKek.paddingRight, haxeQoKek.paddingBottom) }
				var haxeCtama = haxeQoHat[0]
				var haxeSoza = haxeQoHat[1]
				var haxePtama = haxeQoHat[2]
				var haxePsaz = haxeQoHat[3]
				when (haxeKantoSozaKek) {
					"left" -> haxeCtama += haxeQaqun2Pal6
					"top" -> haxeSoza += haxeQaqun2Pal6
					"right" -> haxePtama += haxeQaqun2Pal6
					else -> haxePsaz += haxeQaqun2Pal6
				}
				if (haxeQoKek.paddingLeft != haxeCtama || haxeQoKek.paddingTop != haxeSoza || haxeQoKek.paddingRight != haxePtama || haxeQoKek.paddingBottom != haxePsaz) haxeQoKek.setPadding(haxeCtama, haxeSoza, haxePtama, haxePsaz)
			}
		}
		haxeCaqaxak2p2.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ -> haxeQoQun2() }
		haxeCaxema.setOnHierarchyChangeListener(object : ViewGroup.OnHierarchyChangeListener {
			override fun onChildViewAdded(maxema: View, tsiizo: View) { kf2HaxeT2l2AraqFal1iqai(tsiizo) }
			override fun onChildViewRemoved(maxema: View, tsiizo: View) {}
		})
		for (haxeSiraqKek in haxeSiraqHat) kf2HaxeSiraqKantoK2f(haxeSiraqKek) { haxeSiraqKek.getChildAt(0)?.let { haxeQoHatQaqun2Kek[it] } }
		haxeCaxema.post { haxeQoQun2() }
		return haxeCaxema
	}

	fun kf2HaxeC2w2qPsazK2f(tsef: View) {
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
		if (tsef is ViewGroup) for (haxeN2k in 0 until tsef.childCount) kf2HaxeC2w2qPsazK2f(tsef.getChildAt(haxeN2k))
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
		fun haxeKantoPal6K2f(pal6: FloatArray?) { tahaq.cornerRadii = pal6 ?: haxePal6 }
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

	private class HaxeSiraqKantoKek {
		var haxeKantoSoza = Int.MIN_VALUE
		var haxeKantoLha = Int.MIN_VALUE
		var haxeKantoRaqa = 0f
		var haxeKantoPal6 = 1f
		var haxeKantoKa5ik = -1f
	}

	private class HaxeSiraqKanto(private val haxeSiraq: FrameLayout, private val haxeQoQaqun2: () -> IntArray?) : android.view.ViewTreeObserver.OnPreDrawListener {
		private val haxePuf2 = kf2HaxeQaqun2Skexa("qaqun2_puf2") * haxeSiraq.resources.displayMetrics.density
		private val haxeKantoM2m2 = haxePuf2 * 2
		private val haxeKantoPuf2 = haxePuf2 * 4
		private val haxeTapu = haxeSiraq is HorizontalScrollView
		private val haxeTafkaq = Matrix()
		private val haxeKa5ikCsara = FloatArray(8)
		private var haxeKekCsara = java.util.IdentityHashMap<View, HaxeSiraqKantoKek>()
		private var haxeSaxeCsara = java.util.IdentityHashMap<View, HaxeSiraqKantoKek>()
		private var haxeRaqaSaxe = 0

		private fun haxeSozaQo(tazu: View) = if (haxeTapu) tazu.left else tazu.top
		private fun haxeLhaQo(tazu: View) = if (haxeTapu) tazu.width else tazu.height
		private fun haxeQaqun2Saxeni(tazu: View) = if (haxeTapu) tazu.paddingLeft else tazu.paddingTop
		private fun haxeQaqun2Kimexo(tazu: View) = if (haxeTapu) tazu.paddingRight else tazu.paddingBottom

		override fun onPreDraw(): Boolean {
			val haxeQoHunani = haxeSiraq.getChildAt(0)
			if (haxeQoHunani == null || !haxeSiraq.isShown) return true
			val haxeQaqun2 = haxeQoQaqun2()
			val haxeRaqa = if (haxeTapu) haxeSiraq.scrollX else haxeSiraq.scrollY
			val haxeLha = haxeLhaQo(haxeSiraq) - haxeQaqun2Saxeni(haxeSiraq) - haxeQaqun2Kimexo(haxeSiraq)
			val haxeKekCsaraTbo = haxeSaxeCsara
			haxeSaxeCsara = haxeKekCsara
			haxeKekCsara = haxeKekCsaraTbo
			haxeTsiizoK2f(haxeQoHunani, 0f, haxeRaqa + (haxeQaqun2?.get(1) ?: 0).toFloat(), haxeRaqa + haxeLha - (haxeQaqun2?.get(3) ?: 0).toFloat())
			for (haxeKek in haxeSaxeCsara.keys) haxeQun2(haxeKek)
			haxeSaxeCsara.clear()
			if (haxeRaqa != haxeRaqaSaxe) {
				haxeRaqaSaxe = haxeRaqa
				haxeMahaK2f(haxeQoHunani, -haxeRaqa, haxeLha)
			}
			return true
		}

		private fun haxeMahaK2f(tazu: View, haxeSoza: Int, haxeLha: Int) {
			if (haxeSoza > haxeLha || haxeSoza + haxeLhaQo(tazu) < 0) return
			if (tazu.background is HaxeT2l2AraqKekK2fe) tazu.invalidate()
			else if (tazu is ViewGroup) for (haxeN2k in 0 until tazu.childCount) tazu.getChildAt(haxeN2k).let { haxeMahaK2f(it, haxeSoza + haxeSozaQo(it), haxeLha) }
		}

		private fun haxeTsiizoK2f(tazu: View, haxeSoza: Float, haxeSaxeni: Float, haxeKimexo: Float) {
			if (tazu is ViewGroup) for (haxeN2k in 0 until tazu.childCount) tazu.getChildAt(haxeN2k).let { haxeKekK2f(it, haxeSoza + haxeSozaQo(it), haxeSaxeni, haxeKimexo) }
		}

		private fun haxeKekK2f(tazu: View, haxeSoza: Float, haxeSaxeni: Float, haxeKimexo: Float) {
			if (tazu.visibility != View.VISIBLE || haxeLhaQo(tazu) == 0) return
			val haxeLha = haxeLhaQo(tazu).toFloat()
			val haxeKekSaxeni = maxOf(haxeSoza, haxeSaxeni)
			val haxeKekKimexo = minOf(haxeSoza + haxeLha, haxeKimexo)
			val haxeKekLha = haxeKekKimexo - haxeKekSaxeni
			if (haxeKekLha >= haxeLha - 0.5f) return
			val haxeKa5ik = if (tazu is android.widget.ProgressBar) null else haxeKa5ikQoVepabok[tazu]
			if (tazu is ViewGroup && haxeKa5ik == null && tazu.background == null && !tazu.isClickable && tazu !is HorizontalScrollView) {
				haxeTsiizoK2f(tazu, haxeSoza, haxeSaxeni, haxeKimexo)
				return
			}
			val haxeSak = haxeSaxeCsara.remove(tazu) ?: HaxeSiraqKantoKek()
			haxeKekCsara[tazu] = haxeSak
			val haxeM2m2 = if (haxeKa5ik == null && haxeLha <= haxePuf2 * 12) haxeLha else if (tazu is TextView) maxOf(haxeLha - haxeQaqun2Saxeni(tazu) - haxeQaqun2Kimexo(tazu), minOf(haxeLha, haxeKantoM2m2)) else minOf(haxeLha, haxeKantoM2m2)
			val haxePal6 = (haxeKekLha / haxeM2m2).coerceIn(0f, 1f)
			val haxeKantoLha = maxOf(haxeKekLha, haxeM2m2)
			val haxeSost2 = (haxeKekSaxeni + haxeKekKimexo) / 2f - haxeSoza
			val haxeKantoSoza = if (tazu is TextView && haxeKa5ik != null) (haxeLha - haxeKantoLha) / 2f else (haxeSost2 - haxeKantoLha / 2f).coerceIn(0f, haxeLha - haxeKantoLha)
			haxeSefakK2f(tazu, haxeSak, haxeSost2, haxeKantoSoza + haxeKantoLha / 2f, haxePal6)
			if (haxePal6 <= 0f) return
			haxeKubaK2f(tazu, haxeSak, haxeKa5ik, Math.round(haxeKantoSoza), Math.round(haxeKantoLha), haxeM2m2, haxePal6)
			if (tazu is ViewGroup && haxeKa5ik != null) {
				val haxeSozaKek = if (haxeSoza < haxeSaxeni) haxeKekSaxeni + minOf(haxeQaqun2Saxeni(tazu).toFloat(), haxeKekLha / 4f) else haxeSoza
				val haxePsazKek = if (haxeSoza + haxeLha > haxeKimexo) haxeKekKimexo - minOf(haxeQaqun2Kimexo(tazu).toFloat(), haxeKekLha / 4f) else haxeSoza + haxeLha
				haxeTsiizoK2f(tazu, haxeSoza, haxeSozaKek, haxePsazKek)
			}
		}

		private fun haxeSefakK2f(tazu: View, haxeSak: HaxeSiraqKantoKek, haxeSost2: Float, haxeKantoSost2: Float, haxePal6: Float) {
			val haxeRaqa = haxeSost2 - haxeKantoSost2 * haxePal6
			if (haxeSak.haxeKantoRaqa == haxeRaqa && haxeSak.haxeKantoPal6 == haxePal6) return
			haxeSak.haxeKantoRaqa = haxeRaqa
			haxeSak.haxeKantoPal6 = haxePal6
			if (android.os.Build.VERSION.SDK_INT >= 29) {
				if (haxeTapu) haxeTafkaq.setScale(haxePal6, haxePal6, 0f, tazu.height / 2f) else haxeTafkaq.setScale(haxePal6, haxePal6, tazu.width / 2f, 0f)
				haxeTafkaq.postTranslate(if (haxeTapu) haxeRaqa else 0f, if (haxeTapu) 0f else haxeRaqa)
				tazu.animationMatrix = if (haxeTafkaq.isIdentity) null else haxeTafkaq
				tazu.transitionAlpha = haxePal6
			} else {
				(haxeRaqa - haxeLhaQo(tazu) / 2f * (1f - haxePal6)).let { if (haxeTapu) tazu.translationX = it else tazu.translationY = it }
				tazu.scaleX = haxePal6
				tazu.scaleY = haxePal6
				tazu.alpha = haxePal6
			}
		}

		private fun haxeKubaK2f(tazu: View, haxeSak: HaxeSiraqKantoKek, haxeKa5ik: HaxeKa5ikSak?, haxeKantoSoza: Int, haxeKantoLha: Int, haxeM2m2: Float, haxePal6: Float) {
			val haxeKubaKek = haxeSak.haxeKantoSoza == haxeKantoSoza && haxeSak.haxeKantoLha == haxeKantoLha
			haxeSak.haxeKantoSoza = haxeKantoSoza
			haxeSak.haxeKantoLha = haxeKantoLha
			val haxeKantoKimexo = haxeKantoSoza + haxeKantoLha
			val haxeKanto = if (haxeTapu) android.graphics.Rect(haxeKantoSoza, 0, haxeKantoKimexo, tazu.height) else android.graphics.Rect(0, haxeKantoSoza, tazu.width, haxeKantoKimexo)
			if (haxeKa5ik == null) {
				if (!haxeKubaKek && haxeKantoLha < haxeLhaQo(tazu)) tazu.clipBounds = haxeKanto
				return
			}
			val haxeKubaQo = tazu.background ?: return
			if (haxeKubaQo.bounds != haxeKanto) {
				haxeKubaQo.bounds = haxeKanto
				tazu.invalidate()
				haxeSiraq.postInvalidateOnAnimation()
			}
			val haxeQoHat = haxeKa5ik.k2feKek ?: return
			val haxeSost2 = minOf(haxeKantoLha, if (haxeTapu) tazu.height else tazu.width) / 2f
			val haxePuf2Kek = minOf(haxeLhaQo(tazu).toFloat(), haxeKantoPuf2)
			val haxeKa5ikKek = (if (haxePuf2Kek > haxeM2m2) (haxePuf2Kek - haxeKantoLha) / (haxePuf2Kek - haxeM2m2) else (1f - haxePal6) * 2f).coerceIn(0f, 1f)
			if (haxeKubaKek && haxeSak.haxeKantoKa5ik == haxeKa5ikKek) return
			haxeSak.haxeKantoKa5ik = haxeKa5ikKek
			val haxeKa5ikHat = if (haxeTapu) maxOf(haxeQoHat[0] + haxeQoHat[1], haxeQoHat[2] + haxeQoHat[3]) else maxOf(haxeQoHat[0] + haxeQoHat[3], haxeQoHat[1] + haxeQoHat[2])
			val haxeKa5ikM2m2 = minOf(1f, haxeKantoLha / maxOf(1f, haxeKa5ikHat))
			for (haxeN2k in 0..7) {
				val haxeKa5ikSaxeni = haxeQoHat[haxeN2k / 2] * haxeKa5ikM2m2
				haxeKa5ikCsara[haxeN2k] = haxeKa5ikSaxeni + (haxeSost2 - haxeKa5ikSaxeni) * haxeKa5ikKek * haxeKa5ikKek
			}
			for (haxeKxawa in haxeKa5ik.kxawaCsara) haxeKxawa.haxeKantoPal6K2f(haxeKa5ikCsara)
		}

		private fun haxeQun2(tazu: View) {
			if (android.os.Build.VERSION.SDK_INT >= 29) {
				tazu.animationMatrix = null
				tazu.transitionAlpha = 1f
			} else {
				tazu.translationX = 0f
				tazu.translationY = 0f
				tazu.scaleX = 1f
				tazu.scaleY = 1f
				tazu.alpha = 1f
			}
			tazu.clipBounds = null
			val haxeKa5ik = haxeKa5ikQoVepabok[tazu] ?: return
			tazu.background?.setBounds(0, 0, tazu.width, tazu.height)
			for (haxeKxawa in haxeKa5ik.kxawaCsara) haxeKxawa.haxeKantoPal6K2f(null)
			tazu.invalidate()
		}
	}

	fun kf2HaxeSiraqKantoK2f(haxeSiraq: FrameLayout, haxeQaqun2: () -> IntArray? = { null }) {
		val haxeKanto = HaxeSiraqKanto(haxeSiraq, haxeQaqun2)
		haxeSiraq.addOnAttachStateChangeListener(object : View.OnAttachStateChangeListener {
			override fun onViewAttachedToWindow(tazu: View) { tazu.viewTreeObserver.addOnPreDrawListener(haxeKanto) }
			override fun onViewDetachedFromWindow(tazu: View) { tazu.viewTreeObserver.removeOnPreDrawListener(haxeKanto) }
		})
	}
	fun kf2HaxeKa5ikCa1ara(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float): FloatArray = kf2HaxeKa5ikCa1araK2f(ka5ik, haxeSefini, haxeL6da, kubani, false)

	fun kf2HaxeKa5ikKanaq(ka5ik: String, haxeSefini: Float, haxeL6da: Float, kubani: Float): FloatArray {
		val haxeCa1ara = kf2HaxeKa5ikCa1ara(ka5ik, haxeSefini, haxeL6da, kubani)
		val haxeKa5ikPal6 = haxeCa1ara[0]
		return floatArrayOf(haxeKa5ikPal6, haxeKa5ikPal6, haxeKa5ikPal6, haxeKa5ikPal6, haxeKa5ikPal6, haxeKa5ikPal6, haxeKa5ikPal6, haxeKa5ikPal6)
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
			if (k2feKek.all { haxeKa5ikPal6 -> haxeKa5ikPal6 <= 0f }) continue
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
			if (!malaaxema.biix || k2feKek.all { haxeKa5ikPal6 -> haxeKa5ikPal6 <= 0f }) continue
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
				if (haxeQoKa5ikKek.all { haxeKa5ikPal6 -> haxeKa5ikPal6 <= 0f }) continue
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

	fun kf2HaxeSkexaWeh2(haxe1ijesai: Boolean, ksaka: String): Int = (if (haxe1ijesai) HAXE_1IJE else HAXE_HUNANI)[ksaka] ?: Color.TRANSPARENT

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
		if (haxeLha != null && tazu is TextView) tazu.minHeight = (haxeLha * kubani).toInt()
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

	var haxeSkakefani: Map<String, String> = emptyMap()

	fun kf2HaxeSkakefani(k61e: String): String = if (haxeGawe == "en") haxeSkakefani[k61e] ?: k61e else k61e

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
		if (tazu !is TextView || tazu.tag == "haxeKekQo") return
		kf2HaxeQoK61eHatK2f(tazu.text) { HaxeC2w2qQoK61eQoK61eHat(it, haxeTafkaq) }?.let { tazu.text = it }
		if (tazu is EditText) kf2HaxeQoK61eHatK2f(tazu.hint) { HaxeC2w2qQoK61eQoK61eHat(it, haxeTafkaq) }?.let { tazu.hint = it }
	}

	fun kf2HaxeRupaC2w2qQoK61eK2f(tazu: View) {
		if (tazu !is TextView || tazu.tag == "haxeKekQo") return
		kf2HaxeQoK61eHatK2f(tazu.text) { HaxeRupaC2w2qQoK61eHat(tazu, it, haxeTafkaq) }?.let { tazu.text = it }
		if (tazu.text.isNotEmpty()) tazu.gravity = Gravity.CENTER
	}

	private fun kf2HaxeRupaRtlQoK61eQo(haxeK61e: CharSequence?): CharSequence? {
		if (haxeK61e.isNullOrEmpty() || haxeK61e is Spanned && haxeK61e.getSpans(0, haxeK61e.length, HaxeRupaRtlQoK61eHat::class.java).isNotEmpty()) return null
		val haxeSak2K61e = SpannableStringBuilder("\u202E" + haxeK61e)
		for (haxeKef in HAXE_KEF_K61E.findAll(haxeSak2K61e)) haxeSak2K61e.setSpan(HaxeRupaRtlQoK61eHat(haxeKef.value), haxeKef.range.first, haxeKef.range.last + 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
		return haxeSak2K61e
	}

	fun kf2HaxeRupaRtlQoK61eK2f(tazu: View) {
		if (tazu !is TextView || tazu.tag == "haxeKekQo") return
		tazu.textDirection = View.TEXT_DIRECTION_RTL
		kf2HaxeRupaRtlQoK61eQo(tazu.text)?.let { tazu.text = it }
		kf2HaxeRupaRtlQoK61eQo(tazu.hint)?.let { tazu.hint = it }
	}

	fun kf2HaxeKefK2f(tazu: View, rupa: Boolean = false, kanto: Boolean = false) {
		val haga = kf2HaxeKefHaga(tazu.context)
		fun haxeKekK2f(kek: View) {
			if (kek is TextView) {
				kek.typeface = haga
				kek.fontFeatureSettings = "liga=1, ccmp=1"
				kek.text = kf2HaxeTbo(kek.text.toString())
				if (kek is EditText) kek.hint?.let { kek.hint = kf2HaxeTbo(it.toString()) }
				if (kek is Button) kek.isAllCaps = false
				if (rupa) {
					if (kanto) kf2HaxeRupaC2w2qQoK61eK2f(kek) else if (haxeRupaRtl) kf2HaxeRupaRtlQoK61eK2f(kek)
				} else kf2HaxeC2w2qQoK61eK2f(kek)
			}
			if (kek is ViewGroup) for (haxeN2k in 0 until kek.childCount) haxeKekK2f(kek.getChildAt(haxeN2k))
		}
		haxeKekK2f(tazu)
	}

	private fun kf2HaxeThaweniK2fe(haxeC2x: () -> Drawable, haxeSaxeni: () -> Drawable, haxeHunani: () -> Drawable): StateListDrawable {
		val neksaba = StateListDrawable()
		neksaba.setEnterFadeDuration(HAXE_PSE12.getValue("pse12_m2m2").toInt())
		neksaba.setExitFadeDuration(HAXE_PSE12.getValue("pse12_m2m2").toInt())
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
	fun kf2HaxeWeh2(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("weh2"), haxe1ijesai, kubani)
	fun kf2HaxeCab6tem2(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cab6tem2"), haxe1ijesai, kubani)
	fun kf2HaxeCab6tem2Kek(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cab6tem2Kek"), haxe1ijesai, kubani)
	fun kf2HaxeCakaxa(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("cakaxa"), haxe1ijesai, kubani)
	fun kf2HaxeSozanu(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("sozanu"), haxe1ijesai, kubani)
	fun kf2HaxeC2w2qkuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("c2w2qkuba"), haxe1ijesai, kubani)
	fun kf2HaxeSak(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("sak"), haxe1ijesai, kubani)
	fun kf2HaxeThalaN2tase(tazu: View, haxe1ijesai: Boolean, kubani: Float): Drawable = HaxeT2l2AraqKekK2fe(tazu, kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thalaN2tase"), haxe1ijesai, kubani), 0f, true, true)
	fun kf2HaxeVem2Qo(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("vem2"), haxe1ijesai, kubani)
	fun kf2HaxeCa12naWeh2Kuba(tazu: View, haxe1ijesai: Boolean, kubani: Float): StateListDrawable = kf2HaxeQoWeh2Kuba(tazu, HAXE_QO.getValue("ca12na"), haxe1ijesai, kubani)
	fun kf2HaxeRupaThala(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thala"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaKsaka(tazu: View, haxe1ijesai: Boolean, kubani: Float): GradientDrawable = kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("ksaka"), haxe1ijesai, kubani, true)
	fun kf2HaxeRupaThalaN2tase(tazu: View, haxe1ijesai: Boolean, kubani: Float): Drawable = HaxeT2l2AraqKekK2fe(tazu, kf2HaxeQoK2fe(tazu, HAXE_QO.getValue("thalaN2tase"), haxe1ijesai, kubani, true), 0f, true, true)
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

	fun kf2HaxeK2f(tazu: View, pse12: String): ViewPropertyAnimator = tazu.animate().setDuration(HAXE_PSE12.getValue(pse12)).setInterpolator(HAXE_K2F_KA5IK)

	fun kf2HaxePal6K2f(tazu: View, s2yot2ba: Float = 0.96875f, pse12: String = "pse12_m2m2") {
		tazu.setOnTouchListener { kxawa, haxeCal ->
			when (haxeCal.actionMasked) {
				MotionEvent.ACTION_DOWN -> kf2HaxeK2f(kxawa, pse12).scaleX(s2yot2ba).scaleY(s2yot2ba)
				MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> kf2HaxeK2f(kxawa, pse12).scaleX(1f).scaleY(1f)
			}
			false
		}
	}
	fun kf2HaxeFlakPal6K2f(tazu: View) = kf2HaxePal6K2f(tazu, 0.9375f, "pse12_sost2")

	fun kf2HaxeS2yot2baK2f(haxeSaxe: Float, haxeC2x: Boolean, haxeTlakak: (Float) -> Unit) {
		val haxeK2f = ValueAnimator.ofFloat(haxeSaxe, if (haxeC2x) 1.25f else 1f).setDuration(HAXE_PSE12.getValue("pse12_sost2"))
		haxeK2f.interpolator = HAXE_K2F_KA5IK
		haxeK2f.addUpdateListener { haxeTlakak(it.animatedValue as Float) }
		haxeK2f.start()
	}

	fun kf2HaxeThaweniK2f(tazu: View, haxeSaxeni: Boolean) {
		if (tazu.visibility != View.VISIBLE) {
			if (!haxeSaxeni) return
			tazu.scaleX = 0f
			tazu.scaleY = 0f
			tazu.alpha = 0.00390625f
			tazu.visibility = View.VISIBLE
		}
		val haxeHunani = if (haxeSaxeni) 1f else 0f
		kf2HaxeK2f(tazu, "pse12_sost2").scaleX(haxeHunani).scaleY(haxeHunani).alpha(haxeHunani).withEndAction { if (!haxeSaxeni) tazu.visibility = View.GONE }
	}

	fun kf2HaxeSaxeK2f(tazu: View) {
		tazu.scaleX = 0.875f
		tazu.scaleY = tazu.scaleX
		tazu.alpha = tazu.scaleX
		kf2HaxeK2f(tazu, "pse12_sost2").scaleX(1f).scaleY(1f).alpha(1f)
	}

	fun kf2HaxeKantaK2f(tazu: View) {
		val haxeK2f = TransitionSet().addTransition(Fade()).addTransition(ChangeBounds())
		haxeK2f.setDuration(HAXE_PSE12.getValue("pse12_sost2")).setInterpolator(HAXE_K2F_KA5IK)
		TransitionManager.beginDelayedTransition(tazu.rootView as ViewGroup, haxeK2f)
	}

	fun kf2HaxeK2feK2f(tazu: View, haxeK2fe: Drawable, pse12: String) {
		val haxeSaxe = tazu.background
		if (haxeSaxe == null || haxeSaxe is HaxeT2l2AraqKekK2fe || !tazu.isLaidOut) return kf2HaxeT2l2Neq2q(tazu, haxeK2fe)
		val haxeK2f = TransitionDrawable(arrayOf(if (haxeSaxe is TransitionDrawable) haxeSaxe.getDrawable(1) else haxeSaxe, haxeK2fe))
		haxeK2f.isCrossFadeEnabled = true
		tazu.background = haxeK2f
		haxeK2f.startTransition(HAXE_PSE12.getValue(pse12).toInt())
		tazu.postDelayed({ if (tazu.background === haxeK2f) tazu.background = haxeK2fe }, HAXE_PSE12.getValue(pse12))
	}
}
class HaxeKek(private val qaroxema: Context) {
	val kubani: Float = qaroxema.resources.displayMetrics.density
	private val haxeKantoQo = HaxeWeh2.kf2HaxeKantoQoC2x()

	fun kf2HaxePal6(pal6: Float): Int = (pal6 * kubani).toInt()

	fun kf2HaxeQaqun2(ksaka: String): Int = kf2HaxePal6(HaxeWeh2.kf2HaxeQaqun2Skexa(ksaka))

	fun <HaxeTazu : View> kf2HaxeKubaK2f(tazu: HaxeTazu, ksaka: String, rupa: Boolean = false): HaxeTazu {
		val haxeQo = HaxeWeh2.HAXE_QO.getValue(ksaka)
		tazu.background = if (haxeQo.weh2C2x.isEmpty() && haxeQo.weh2Saxeni.isEmpty()) HaxeWeh2.kf2HaxeQoK2fe(tazu, haxeQo, false, kubani, rupa) else HaxeWeh2.kf2HaxeQoWeh2Kuba(tazu, haxeQo, false, kubani, rupa)
		HaxeWeh2.kf2HaxeQoQaqun2Kek(tazu, haxeQo, haxeKantoQo, kubani)
		return tazu
	}

	fun kf2HaxeSukfiiqKek(haxeSukf2q: Boolean): FrameLayout {
		val haxeCaxema = FrameLayout(qaroxema)
		haxeCaxema.clipChildren = false
		val haxeKuba = View(qaroxema)
		haxeKuba.rotation = 45f
		haxeCaxema.addView(haxeKuba, FrameLayout.LayoutParams(kf2HaxePal6(24f), kf2HaxePal6(24f), Gravity.CENTER))
		val haxeQoN2k = View(qaroxema)
		haxeQoN2k.background = HaxeWeh2.kf2HaxeQoN2kK2fe(haxeQoN2k, false, kubani)
		haxeQoN2k.rotation = if (haxeSukf2q) 45f else 90f
		haxeCaxema.addView(haxeQoN2k, FrameLayout.LayoutParams(kf2HaxePal6(if (haxeSukf2q) 8f else 12f), kf2HaxePal6(if (haxeSukf2q) 8f else 3f), Gravity.CENTER))
		haxeCaxema.isSelected = true
		fun haxeVecax2l() {
			HaxeWeh2.kf2HaxeK2feK2f(haxeKuba, HaxeWeh2.kf2HaxeK2feS2banaKekK2fe(haxeKuba, false, haxeCaxema.isSelected, kubani), "pse12_sost2")
			HaxeWeh2.kf2HaxeK2f(haxeQoN2k, "pse12_puf2").rotation(if (haxeSukf2q) 45f else if (haxeCaxema.isSelected) 90f else 0f)
			haxeQoN2k.visibility = if (haxeSukf2q && !haxeCaxema.isSelected) View.GONE else View.VISIBLE
		}
		haxeCaxema.setOnClickListener {
			haxeCaxema.isSelected = !haxeCaxema.isSelected
			haxeVecax2l()
		}
		haxeVecax2l()
		haxeCaxema.layoutParams = LinearLayout.LayoutParams(kf2HaxePal6(24f), kf2HaxePal6(24f))
		return haxeCaxema
	}

	fun kf2HaxeKubaKek(ksaka: String, haxeSefini: Float, haxeLha: Float): View {
		val haxeKuba = kf2HaxeKubaK2f(View(qaroxema), ksaka)
		haxeKuba.layoutParams = LinearLayout.LayoutParams(if (haxeSefini > 0f) kf2HaxePal6(haxeSefini) else LinearLayout.LayoutParams.MATCH_PARENT, kf2HaxePal6(haxeLha)).apply { gravity = Gravity.CENTER_HORIZONTAL }
		return haxeKuba
	}

	private fun <HaxeTazu : TextView> kf2HaxeKefKek(tazu: HaxeTazu, ksaka: String): HaxeTazu {
		tazu.textSize = HaxeWeh2.HAXE_KEF_PAL6.getValue(ksaka)
		tazu.gravity = Gravity.CENTER
		tazu.minimumWidth = 0
		tazu.minWidth = 0
		tazu.includeFontPadding = false
		tazu.setTextColor(HaxeWeh2.HAXE_HUNANI.getValue("kef_geles"))
		return tazu
	}

	fun kf2HaxeKef(k61e: String, ksaka: String = "kef"): TextView = kf2HaxeKefKek(TextView(qaroxema), ksaka).apply { text = k61e }

	fun kf2HaxeCa12na(k61e: String, ksaka: String = "ca12na", rupa: Boolean = false, haxePete: (View) -> Unit = {}): Button {
		val haxeCa12na = kf2HaxeKefKek(Button(qaroxema), "kef")
		haxeCa12na.text = k61e
		haxeCa12na.isAllCaps = false
		kf2HaxeKubaK2f(haxeCa12na, ksaka, rupa)
		haxeCa12na.setOnClickListener(haxePete)
		haxeCa12na.minHeight = kf2HaxePal6(HaxeWeh2.HAXE_QO.getValue("ca12na").pal6M2m2S2bana.removeSuffix("px").toFloat())
		HaxeWeh2.kf2HaxePal6K2f(haxeCa12na)
		return haxeCa12na
	}

	fun kf2HaxeSukfiiq(k61e: String, sukfiiq: Boolean, ksaka: String = "ca12na"): Button = kf2HaxeCa12na(k61e, ksaka) { it.isSelected = !it.isSelected }.apply { isSelected = sukfiiq }

	fun kf2HaxeCat2ba(k61e: String): EditText {
		val haxeCat2ba = kf2HaxeKefKek(EditText(qaroxema), "kef")
		haxeCat2ba.hint = k61e
		haxeCat2ba.isSingleLine = true
		haxeCat2ba.setHintTextColor(HaxeWeh2.HAXE_HUNANI.getValue("kef_sost2"))
		return kf2HaxeKubaK2f(haxeCat2ba, "cat2ba")
	}

	fun kf2HaxeKantaK2f(haxeKanta: LinearLayout, vararg haxeCa1ara: View, haxeHate: Boolean = false): LinearLayout {
		val haxeTapu = haxeKanta.orientation == LinearLayout.HORIZONTAL
		haxeKanta.isBaselineAligned = false
		haxeKanta.clipChildren = false
		haxeKanta.clipToPadding = false
		for (haxeKek in haxeCa1ara) {
			val haxeSefak = haxeKek.layoutParams as? LinearLayout.LayoutParams ?: when {
				haxeHate -> LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.MATCH_PARENT, 1f)
				haxeTapu -> LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT)
				else -> LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT)
			}
			if (haxeKanta.childCount > 0) {
				if (haxeTapu) haxeSefak.marginStart = kf2HaxeQaqun2("qaqun2_x2x2q") else haxeSefak.topMargin = kf2HaxeQaqun2("qaqun2_x2x2q")
			}
			haxeKanta.addView(haxeKek, haxeSefak)
		}
		return haxeKanta
	}

	fun kf2HaxeKanta(vararg haxeCa1ara: View): LinearLayout = kf2HaxeKantaK2f(LinearLayout(qaroxema).apply { orientation = LinearLayout.VERTICAL }, *haxeCa1ara)

	fun kf2HaxeKantaTapu(vararg haxeCa1ara: View): LinearLayout = kf2HaxeKantaK2f(LinearLayout(qaroxema).apply { gravity = Gravity.CENTER }, *haxeCa1ara)

	fun kf2HaxeSiraqTapu(vararg haxeCa1ara: View): HorizontalScrollView {
		val haxeSiraq = HorizontalScrollView(qaroxema)
		haxeSiraq.isHorizontalScrollBarEnabled = false
		haxeSiraq.addView(kf2HaxeKantaTapu(*haxeCa1ara))
		HaxeWeh2.kf2HaxeSiraqKantoK2f(haxeSiraq)
		return haxeSiraq
	}

	fun kf2HaxeThalaHate(vararg haxeCa1ara: View): LinearLayout = kf2HaxeKantaK2f(LinearLayout(qaroxema), *haxeCa1ara, haxeHate = true)

	fun kf2HaxeThala(vararg haxeCa1ara: View): LinearLayout = kf2HaxeKubaK2f(kf2HaxeKanta(*haxeCa1ara), "thala")
}

class HaxeVem2QoKuba(qaroxema: Context) : android.widget.SeekBar(qaroxema) {
	private val kubani: Float = resources.displayMetrics.density
	private val haxeP6zuk = Paint(Paint.ANTI_ALIAS_FLAG)
	private var haxeS2yot2ba = 1f

	init {
		val haxeQo = HaxeWeh2.HAXE_QO.getValue("vem2")
		background = HaxeWeh2.kf2HaxeQoK2fe(this, haxeQo, false, kubani)
		progressDrawable = ColorDrawable(Color.TRANSPARENT)
		thumb = HaxeWeh2.kf2HaxeVem2QoVem2KekK2fe(false, kubani)
		minimumHeight = (HaxeWeh2.kf2HaxeVem2QoLha() * kubani).toInt()
		HaxeWeh2.kf2HaxeQoQaqun2Kek(this, haxeQo, HaxeWeh2.kf2HaxeKantoQoC2x(), kubani)
		setPadding(minimumHeight / 2, paddingTop, minimumHeight / 2, paddingBottom)
	}

	override fun onMeasure(haxeSefini: Int, haxeLha: Int) = setMeasuredDimension(View.MeasureSpec.getSize(haxeSefini), minimumHeight)

	override fun setPressed(haxeC2x: Boolean) {
		if (haxeC2x != isPressed) HaxeWeh2.kf2HaxeS2yot2baK2f(haxeS2yot2ba, haxeC2x) {
			haxeS2yot2ba = it
			invalidate()
		}
		super.setPressed(haxeC2x)
	}

	override fun onDraw(canvas: Canvas) {
		if (width <= 0 || height <= 0) return
		val haxePuf2 = HaxeWeh2.kf2HaxeQaqun2Skexa("qaqun2_puf2") * kubani
		val haxeM2m2 = HaxeWeh2.kf2HaxeQaqun2Skexa("qaqun2_m2m2") * kubani
		val haxeQaqun2 = haxeM2m2 * 1.25f
		val haxeSost2 = height / 2f
		val haxeKa5ik = maxOf(0f, haxeSost2 - haxeQaqun2)
		val haxeKanaq = if (max > 0) progress.toFloat() / max else 0f
		val haxeVem2Kek = HaxeWeh2.kf2HaxeVem2QoLha() / 2f * kubani
		val haxeRaqa = haxeVem2Kek + haxeKanaq * (width - haxeVem2Kek * 2f)
		canvas.save()
		if (layoutDirection == View.LAYOUT_DIRECTION_RTL) canvas.scale(-1f, 1f, width / 2f, 0f)
		haxeP6zuk.color = HaxeWeh2.HAXE_HUNANI.getValue("kef_geles")
		canvas.drawRoundRect(haxeQaqun2, haxeQaqun2, minOf(haxeRaqa + haxeKa5ik, width - haxeQaqun2), height - haxeQaqun2, haxeKa5ik, haxeKa5ik, haxeP6zuk)
		haxeP6zuk.color = HaxeWeh2.HAXE_HUNANI.getValue("t2l2_geles")
		canvas.drawCircle(haxeRaqa, haxeSost2, (haxePuf2 - haxeM2m2) / 2f * haxeS2yot2ba, haxeP6zuk)
		haxeP6zuk.color = HaxeWeh2.HAXE_HUNANI.getValue("kef_geles")
		canvas.drawCircle(haxeRaqa, haxeSost2, (haxePuf2 / 2f - haxeM2m2) * haxeS2yot2ba, haxeP6zuk)
		canvas.restore()
	}
}
