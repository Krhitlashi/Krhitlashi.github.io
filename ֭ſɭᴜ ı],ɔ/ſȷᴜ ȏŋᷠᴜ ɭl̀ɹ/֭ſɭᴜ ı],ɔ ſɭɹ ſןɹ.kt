package com.example.haxes2bana

// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import android.animation.ArgbEvaluator
import android.animation.ValueAnimator
import android.app.Activity
import android.content.Context
import android.content.res.ColorStateList
import android.content.res.Resources
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.graphics.Outline
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Rect
import android.graphics.PixelFormat
import android.graphics.RectF
import android.graphics.RenderEffect
import android.graphics.RenderNode
import android.graphics.Shader
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.ColorDrawable
import android.graphics.drawable.Drawable
import android.graphics.Typeface
import android.text.SpannableStringBuilder
import android.text.Spannable
import android.text.Spanned
import android.text.style.CharacterStyle
import android.text.style.LineBackgroundSpan
import android.text.style.ReplacementSpan
import android.graphics.drawable.GradientDrawable
import android.transition.ChangeBounds
import android.transition.Fade
import android.transition.TransitionManager
import android.transition.TransitionSet
import android.util.AttributeSet
import android.util.StateSet
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.ViewPropertyAnimator
import android.view.animation.PathInterpolator
import android.widget.Button
import android.widget.CheckBox
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.view.WindowInsets
import org.xmlpull.v1.XmlPullParser

enum class C2w2q(val k2fe: String) {
	horizontal_tb("horizontal-tb"),
	horizontal_bt("horizontal-bt"),
	vertical_rl("vertical-rl"),
	vertical_lr("vertical-lr"),
	sideways_rl("sideways-rl"),
	sideways_lr("sideways-lr"),
}

enum class C2w2qS2bana { ltr, rtl }
enum class T2l2 { qun2, tahaq, tahaqt2l2sai }
enum class T2l2S2yot2ba { t2l2, kek }
enum class Kanto { tapu, cepu }
enum class Soza { soza, psaz, ctamasai, ptamasai }

data class Catu5ek(val pal6: Float, val weh2: String)

private fun kf2T2l2SefakK2f(sefak: RectF, t2l2S2banaKek: Bitmap, sefini: Float, l6da: Float) {
	val pal6KekSiihaba = maxOf(sefini / t2l2S2banaKek.width, l6da / t2l2S2banaKek.height)
	val wela = t2l2S2banaKek.width * pal6KekSiihaba
	val lha = t2l2S2banaKek.height * pal6KekSiihaba
	sefak.set((sefini - wela) / 2f, (l6da - lha) / 2f, (sefini + wela) / 2f, (l6da + lha) / 2f)
}

private class T2l2KubaKekK2fe(private val t2l2S2banaKek: Bitmap?, private val weh2Kek: Boolean) : Drawable() {
	private val k2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
	private val sefakKek = RectF()
	override fun draw(canvas: Canvas) {
		if (t2l2S2banaKek == null) {
			if (weh2Kek) canvas.drawColor(Weh2.kf2Ch2niWeh2())
			return
		}
		canvas.drawColor(Color.BLACK)
		if (bounds.isEmpty) return
		kf2T2l2SefakK2f(sefakKek, t2l2S2banaKek, bounds.width().toFloat(), bounds.height().toFloat())
		sefakKek.offset(bounds.left.toFloat(), bounds.top.toFloat())
		canvas.drawBitmap(t2l2S2banaKek, null, sefakKek, k2feWeh2)
		if (weh2Kek) canvas.drawColor(Weh2.kf2Ch2niWeh2())
	}
	override fun setAlpha(alpha: Int) { k2feWeh2.alpha = alpha }
	override fun setColorFilter(colorFilter: android.graphics.ColorFilter?) { k2feWeh2.colorFilter = colorFilter }
	@Deprecated("Deprecated in Java")
	override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
}

class CaxemaKuba(qaroxema: Context, hat: AttributeSet? = null) : FrameLayout(qaroxema, hat) {
	internal val tahaq: RenderNode? = if (android.os.Build.VERSION.SDK_INT >= 31) RenderNode("caxema") else null
	override fun drawChild(canvas: Canvas, tsiizo: View, pse12: Long): Boolean {
		val tahaqKek = tahaq
		if (tahaqKek == null || android.os.Build.VERSION.SDK_INT < 31 || !canvas.isHardwareAccelerated || tsiizo !== getChildAt(0)) return super.drawChild(canvas, tsiizo, pse12)
		tahaqKek.setPosition(0, 0, width, height)
		val tahaqCakak2f = tahaqKek.beginRecording()
		background?.draw(tahaqCakak2f)
		val thaweni = super.drawChild(tahaqCakak2f, tsiizo, pse12)
		tahaqKek.endRecording()
		canvas.drawRenderNode(tahaqKek)
		return thaweni
	}
}

private class T2l2Ch2niKekK2fe(
	private val kubaHat: View,
	private val neksaba: Drawable,
	private val hac0zaniIitbe: Float,
	private val weh2Kek: Boolean,
	private val sozanu: Boolean = false,
	private val caxemaKek: CaxemaKuba? = null,
) : Drawable() {
	private val k2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
	private val kantoKekKuba = Path()
	private val sefakKek = RectF()
	private val raqaKek = IntArray(2)
	private val s2saboniKek = Matrix()
	private val s2saboniQun2 = Matrix()
	private fun hac0zaniIitbeCsara(): FloatArray? {
		val k2fe = neksaba as? GradientDrawable ?: return null
		if (k2fe.cornerRadius > 0f) return FloatArray(8) { k2fe.cornerRadius }
		return k2fe.cornerRadii?.takeIf { it.size == 8 && it.any { iitbePal6 -> iitbePal6 > 0f } }
	}
	private fun s2saboniK2f(canvas: Canvas) {
		if (android.os.Build.VERSION.SDK_INT >= 29) {
			s2saboniKek.reset()
			kubaHat.transformMatrixToGlobal(s2saboniKek)
			kubaHat.animationMatrix?.let { s2saboniKek.preConcat(it) }
			if (s2saboniKek.invert(s2saboniQun2)) canvas.concat(s2saboniQun2)
			return
		}
		kubaHat.getLocationOnScreen(raqaKek)
		canvas.translate(-raqaKek[0].toFloat(), -raqaKek[1].toFloat())
	}
	private var sozanuTahaq: RenderNode? = null
	private fun sozanuK2f(canvas: Canvas) {
		var maxema = kubaHat.parent as? View
		var ctama = kubaHat.left.toFloat()
		var soza = kubaHat.top.toFloat()
		while (maxema != null && maxema.scaleX >= 0f && maxema.scaleX < 1f) {
			ctama += maxema.left
			soza += maxema.top
			maxema = maxema.parent as? View
		}
		val caxema = caxemaKek ?: generateSequence(kubaHat.parent) { it.parent }.firstOrNull { it is CaxemaKuba } as? CaxemaKuba
		val tahaqKek = caxema?.tahaq
		if (android.os.Build.VERSION.SDK_INT < 29 || maxema == null || caxema == null) {
			canvas.drawColor(Weh2.kf2SkexaWeh2("t2l2_geles"))
			return
		}
		s2saboniQun2.reset()
		caxema.transformMatrixToGlobal(s2saboniQun2)
		s2saboniQun2.invert(s2saboniKek)
		s2saboniQun2.reset()
		maxema.transformMatrixToGlobal(s2saboniQun2)
		s2saboniKek.preConcat(s2saboniQun2)
		s2saboniKek.preTranslate(ctama, soza)
		if (!s2saboniKek.invert(s2saboniQun2)) return
		val t2l2Hat = Weh2.t2l2Tahaq && Weh2.t2l2S2yot2baSaxe == T2l2S2yot2ba.t2l2
		if (t2l2Hat || android.os.Build.VERSION.SDK_INT < 31 || !canvas.isHardwareAccelerated || tahaqKek == null || !tahaqKek.hasDisplayList()) {
			canvas.save()
			canvas.concat(s2saboniQun2)
			caxema.background?.draw(canvas)
			canvas.restore()
			return
		}
		sefakKek.set(bounds)
		s2saboniKek.mapRect(sefakKek)
		val raqa = android.graphics.Rect()
		sefakKek.roundOut(raqa)
		val ch2ni = sozanuTahaq ?: RenderNode("sozanu").also {
			val ch2niPal6 = (32f * kubaHat.resources.displayMetrics.density - 0.5f) * kotlin.math.sqrt(3f)
			it.setRenderEffect(RenderEffect.createBlurEffect(ch2niPal6, ch2niPal6, Shader.TileMode.CLAMP))
			sozanuTahaq = it
		}
		ch2ni.setPosition(raqa)
		val ch2niCakak2f = ch2ni.beginRecording()
		ch2niCakak2f.translate(-raqa.left.toFloat(), -raqa.top.toFloat())
		ch2niCakak2f.drawRenderNode(tahaqKek)
		ch2ni.endRecording()
		canvas.save()
		canvas.concat(s2saboniQun2)
		canvas.drawRenderNode(ch2ni)
		canvas.restore()
		canvas.drawColor(Weh2.kf2SkexaWeh2("t2l2_w2d2"))
	}
	override fun draw(canvas: Canvas) {
		val t2l2S2banaKek = if (sozanu) null else Weh2.kf2T2l2Ch2niS2banaKek()
		if (sozanu || t2l2S2banaKek != null) {
			val k2feS2bana = canvas.save()
			sefakKek.set(bounds)
			kantoKekKuba.rewind()
			val hac0zaniIitbeCsara = hac0zaniIitbeCsara()
			if (hac0zaniIitbeCsara != null) kantoKekKuba.addRoundRect(sefakKek, hac0zaniIitbeCsara, Path.Direction.CW)
			else kantoKekKuba.addRoundRect(sefakKek, hac0zaniIitbe, hac0zaniIitbe, Path.Direction.CW)
			canvas.clipPath(kantoKekKuba)
			if (sozanu) sozanuK2f(canvas)
			else if (t2l2S2banaKek != null) {
				s2saboniK2f(canvas)
				val tsef = kubaHat.rootView
				kf2T2l2SefakK2f(sefakKek, t2l2S2banaKek, tsef.width.toFloat(), tsef.height.toFloat())
				canvas.drawBitmap(t2l2S2banaKek, null, sefakKek, k2feWeh2)
			}
			if (weh2Kek && !sozanu) canvas.drawColor(Weh2.kf2Ch2niWeh2())
			canvas.restoreToCount(k2feS2bana)
		}
		neksaba.setBounds(bounds)
		neksaba.draw(canvas)
	}
	override fun setState(thaweni: IntArray): Boolean {
		val s2banaK2feKek = neksaba.setState(thaweni)
		if (s2banaK2feKek) invalidateSelf()
		return s2banaK2feKek
	}
	override fun isStateful(): Boolean = neksaba.isStateful
	override fun jumpToCurrentState() { neksaba.jumpToCurrentState() }
	override fun setAlpha(alpha: Int) { neksaba.alpha = alpha; k2feWeh2.alpha = alpha; invalidateSelf() }
	override fun setColorFilter(colorFilter: android.graphics.ColorFilter?) { neksaba.colorFilter = colorFilter; k2feWeh2.colorFilter = colorFilter; invalidateSelf() }
	@Deprecated("Deprecated in Java")
	override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
	override fun setBounds(ctama: Int, soza: Int, ptama: Int, psaz: Int) { super.setBounds(ctama, soza, ptama, psaz); neksaba.bounds = bounds }
	override fun getOutline(outline: Outline) { neksaba.getOutline(outline) }
}

data class C2w2qSiihaba(
	val c2w2q: C2w2q,
	val sakKanto: Kanto,
	val s2banaKanto: Kanto,
	val soza: Soza,
	val psaz: Soza,
	val saxeni: Soza,
	val tlakak: Soza,
	val s2saboni: Int,
)

data class KantoSiihaba(
	val c2w2q: C2w2q,
	val s2bana: C2w2qS2bana,
	val sakKanto: Kanto,
	val s2banaKanto: Kanto,
	val sakSaxeni: Soza,
	val sakTlakak: Soza,
	val s2banaSaxeni: Soza,
	val s2banaTlakak: Soza,
	val s2saboni: Int,
)

data class Hac0zani(
	val ksakaLa3os: String = "",
	val weh2: String = "",
	val weh2Saxeni: String = "",
	val weh2C2x: String = "",
	val kefWeh2: String = "",
	val kefWeh2C2x: String = "",
	val kefSost2Weh2: String = "",
	val catu5ek: String = "",
	val catu5ekC2x: String = "",
	val iitbe: String = "",
	val iitbeC2x: String = "",
	val qaqun2SakSaxeni: String = "",
	val qaqun2SakTlakak: String = "",
	val qaqun2S2banaSaxeni: String = "",
	val qaqun2S2banaTlakak: String = "",
	val qaqun2: String = "",
	val pal6Sak: String = "",
	val pal6S2bana: String = "",
	val pal6M2m2Sak: String = "",
	val pal6M2m2S2bana: String = "",
	val ch2ni: String = "",
	val ch2niWeh2: String = "",
	val kanto: String = "",
	val sefak: String = "",
	val t2l2: Boolean = false,
)

private val QAQUN2_K61E = Regex("\\s+")
private val KEF_K61E = Regex("[^\\s\u202E]+")

private fun kf2CepuK2f(k61e: String): List<String> = k61e.split(QAQUN2_K61E).filter { it.isNotEmpty() }

abstract class K61eHat(protected val csara: List<String>, protected val kubaHat: TextView) : ReplacementSpan() {
	private val k2feWeh2 = Paint()
	private var welaHat: FloatArray? = null
	private var welaPal6 = 0f
	private var welaQaqun2 = 0f
	private var welaHaga: Typeface? = null
	protected fun wela(paint: Paint): FloatArray {
		welaHat?.let { if (welaPal6 == paint.textSize && welaQaqun2 == paint.letterSpacing && welaHaga === paint.typeface) return it }
		welaPal6 = paint.textSize
		welaQaqun2 = paint.letterSpacing
		welaHaga = paint.typeface
		return FloatArray(csara.size) { paint.measureText(csara[it]) }.also { welaHat = it }
	}
	protected fun k2feWeh2K2f(paint: Paint): Paint {
		k2feWeh2.set(paint)
		k2feWeh2.textAlign = Paint.Align.CENTER
		return k2feWeh2
	}
	protected fun kutsuqK2f(fm: Paint.FontMetricsInt?, lha: Float) {
		if (fm == null) return
		val kubaLha = kotlin.math.ceil(lha).toInt().coerceAtLeast(1)
		fm.top = -(kubaLha / 2)
		fm.ascent = fm.top
		fm.descent = fm.top + kubaLha
		fm.bottom = fm.descent
		fm.leading = 0
	}
	protected fun k61eK2f(canvas: Canvas, k61e: String, raqaX: Float, raqaY: Float, s2saboni: Float, pal6: Float, rtl: Boolean, weh2: Paint) {
		canvas.save()
		canvas.translate(raqaX, raqaY)
		if (s2saboni != 0f) canvas.rotate(s2saboni)
		canvas.scale(if (rtl) -pal6 else pal6, pal6)
		Weh2.kf2K61eTahaq(kubaHat, weh2) { canvas.drawText(k61e, 0f, -(weh2.ascent() + weh2.descent()) * 0.5f, it) }
		canvas.restore()
	}
	protected abstract fun sefini(paint: Paint, fm: Paint.FontMetricsInt?): Float
	override fun getSize(paint: Paint, text: CharSequence, saxe: Int, tlakak: Int, fm: Paint.FontMetricsInt?): Int {
		if (csara.isEmpty()) {
			if (fm != null) paint.getFontMetricsInt(fm)
			return 1
		}
		return kotlin.math.ceil(sefini(paint, fm)).toInt().coerceAtLeast(1)
	}
}

class Catu5ekK61eHat(private val kubaHat: TextView, private val kekSai: Boolean) : LineBackgroundSpan {
	override fun drawBackground(canvas: Canvas, paint: Paint, ctama: Int, ptama: Int, soza: Int, y: Int, psaz: Int, text: CharSequence, saxe: Int, tlakak: Int, sakN2k: Int) {
		val nekant2 = if (tlakak > saxe && text[tlakak - 1] == '\n') tlakak - 1 else tlakak
		val saxeni = if (kekSai) (ctama + ptama - paint.measureText(text, saxe, nekant2)) / 2f else kubaHat.layout?.getLineLeft(sakN2k) ?: return
		Weh2.kf2K61eCatu5ek(kubaHat, paint)?.let { canvas.drawText(text, saxe, nekant2, saxeni, y.toFloat(), it) }
	}
}

class C2w2qK61eHat(kubaHat: TextView, k61e: String, private val s2saboni: Int) : K61eHat(kf2CepuK2f(k61e).let { if (Weh2.rupaRtl) it.reversed() else it }, kubaHat) {
	private val kutsuqPal6: Float = 1.75f
	override fun sefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		kutsuqK2f(fm, maxOf(wela(paint).max(), paint.textSize * 1.2f))
		return csara.size * paint.textSize * kutsuqPal6
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		val kutsuq = paint.textSize * kutsuqPal6
		val weh2 = k2feWeh2K2f(paint)
		for (n2k in csara.indices) {
			k61eK2f(canvas, csara[n2k], x + (n2k + 0.5f) * kutsuq, (soza + psaz) * 0.5f, -s2saboni.toFloat(), 1f, Weh2.rupaRtl, weh2)
		}
	}
}

class RupaRtlK61eHat(kubaHat: TextView, kef: String) : K61eHat(listOf(kef), kubaHat) {
	override fun sefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		if (fm != null) paint.getFontMetricsInt(fm)
		return wela(paint)[0]
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		canvas.save()
		canvas.scale(-1f, 1f, x + wela(paint)[0] * 0.5f, 0f)
		Weh2.kf2K61eTahaq(kubaHat, paint) { canvas.drawText(csara[0], x, y.toFloat(), it) }
		canvas.restore()
	}
}

class RupaC2w2qK61eHat(kubaHat: TextView, k61e: String, private val s2saboni: Int) : K61eHat(kf2CepuK2f(k61e), kubaHat) {
	private val kutsuqPal6: Float = 1.75f
	private val qaqun2Pal6Pal6: Float = 0.25f
	private var kantoPal6 = 0
	private var kantoKekWela = FloatArray(0)
	private var kantoKekSaxeni = IntArray(1)
	private fun kantoVakokala(): Int = minOf(maxOf(2, kubaHat.maxLines), csara.size)
	private fun puf2KantoPal6(paint: Paint): Int {
		val kutsuq = paint.textSize * kutsuqPal6
		val vasiiflof = (kubaHat.layoutParams?.height ?: ViewGroup.LayoutParams.WRAP_CONTENT) == ViewGroup.LayoutParams.WRAP_CONTENT
		val tazuBukii = (kubaHat.height - kubaHat.paddingTop - kubaHat.paddingBottom).toFloat()
		val kantoPal6 = if (tazuBukii > 0f && !(vasiiflof && tazuBukii < kutsuq * 1.5f)) (tazuBukii / kutsuq).toInt() else 2
		return maxOf(kantoPal6, minOf(2, csara.size)).coerceIn(1, kantoVakokala())
	}
	private fun kantoKekK2f(paint: Paint): Float {
		val welaHat = wela(paint)
		val welaLha = (if (kubaHat.width > 0) kubaHat.width else kubaHat.maxWidth) - kubaHat.paddingLeft - kubaHat.paddingRight
		var puf2KantoPal6 = puf2KantoPal6(paint)
		var sefini = kantoKekSefak(paint, welaHat, puf2KantoPal6)
		while (welaLha in 1 until sefini.toInt() && puf2KantoPal6 < kantoVakokala()) sefini = kantoKekSefak(paint, welaHat, ++puf2KantoPal6)
		return sefini
	}
	private fun kantoKekSefak(paint: Paint, welaHat: FloatArray, puf2KantoPal6: Int): Float {
		val kantoKekPal6 = (csara.size + puf2KantoPal6 - 1) / puf2KantoPal6
		kantoPal6 = (csara.size + kantoKekPal6 - 1) / kantoKekPal6
		if (kantoKekWela.size != kantoKekPal6) {
			kantoKekWela = FloatArray(kantoKekPal6)
			kantoKekSaxeni = IntArray(kantoKekPal6 + 1)
		}
		var n2k = 0
		for (kantoN2k in 0 until kantoKekPal6) {
			val kekTlakak = kantoKekPal6 - kantoN2k
			val tlakak = n2k + (csara.size - n2k + kekTlakak - 1) / kekTlakak
			var kantoKekSefini = 0f
			while (n2k < tlakak) kantoKekSefini = maxOf(kantoKekSefini, welaHat[n2k++])
			kantoKekWela[kantoN2k] = kantoKekSefini
			kantoKekSaxeni[kantoN2k + 1] = tlakak
		}
		return kantoKekWela.sum() + paint.textSize * qaqun2Pal6Pal6 * (kantoKekPal6 - 1)
	}
	private fun hunaniPal6(sefakPal6: Int, kubaPal6: Int, qaqun2: Int, hac0zaniPal6: Float): Float {
		val pal6 = if (sefakPal6 > 0) sefakPal6.toFloat() else if (kubaPal6 > 0) kubaPal6.toFloat() else hac0zaniPal6
		return minOf(hac0zaniPal6, (pal6 - qaqun2).coerceAtLeast(1f))
	}
	private fun hunaniSefini(hac0zaniPal6: Float): Float = hunaniPal6(kubaHat.layoutParams?.width ?: 0, kubaHat.width, kubaHat.paddingLeft + kubaHat.paddingRight, hac0zaniPal6)
	private fun hunaniLha(hac0zaniPal6: Float): Float = hunaniPal6(kubaHat.layoutParams?.height ?: 0, kubaHat.height, kubaHat.paddingTop + kubaHat.paddingBottom, hac0zaniPal6)
	override fun sefini(paint: Paint, fm: Paint.FontMetricsInt?): Float {
		val hac0zaniPal6HatSefini = kantoKekK2f(paint)
		kutsuqK2f(fm, kantoPal6 * paint.textSize * kutsuqPal6)
		return hunaniSefini(hac0zaniPal6HatSefini)
	}
	override fun draw(canvas: Canvas, text: CharSequence, saxe: Int, tlakak: Int, x: Float, soza: Int, y: Int, psaz: Int, paint: Paint) {
		if (csara.isEmpty()) return
		val weh2 = k2feWeh2K2f(paint)
		val kutsuq = paint.textSize * kutsuqPal6
		val hac0zaniPal6HatSefini = kantoKekK2f(paint).coerceAtLeast(1f)
		val hac0zaniPal6HatLha = kutsuq * kantoPal6
		val k61eHatSefini = hunaniSefini(hac0zaniPal6HatSefini)
		val pal6KekSiihaba = minOf(1f, k61eHatSefini / hac0zaniPal6HatSefini, hunaniLha(hac0zaniPal6HatLha) / hac0zaniPal6HatLha)
		val saxeniSoza = ((soza + psaz) - hac0zaniPal6HatLha * pal6KekSiihaba) * 0.5f
		val rtl = Weh2.rupaRtl
		var saxeniCtama = x + (k61eHatSefini - hac0zaniPal6HatSefini * pal6KekSiihaba) * 0.5f
		for (tona in kantoKekWela.indices) {
			val kantoN2k = if (rtl) kantoKekWela.lastIndex - tona else tona
			val kantoKekSefini = kantoKekWela[kantoN2k] * pal6KekSiihaba
			for (n2k in kantoKekSaxeni[kantoN2k] until kantoKekSaxeni[kantoN2k + 1]) {
				val kekN2k = n2k - kantoKekSaxeni[kantoN2k]
				val k2feKekN2k = if (Weh2.rupaPsaz) kantoPal6 - 1 - kekN2k else kekN2k
				k61eK2f(canvas, csara[n2k], saxeniCtama + kantoKekSefini * 0.5f, saxeniSoza + (k2feKekN2k + 0.5f) * kutsuq * pal6KekSiihaba, 0f, pal6KekSiihaba, rtl, weh2)
			}
			saxeniCtama += kantoKekSefini + paint.textSize * qaqun2Pal6Pal6 * pal6KekSiihaba
		}
	}
}

object Weh2 {
	@Volatile var s2saboni: Int = 0
	@Volatile var c2w2qSaxe: C2w2q = C2w2q.horizontal_tb
	@Volatile var gawe: String = "aih"
	@Volatile var s2banaSaxe: C2w2qS2bana = C2w2qS2bana.ltr
	@Volatile var flakaiSaxe: Rect? = null
	@Volatile var t2l2Saxe: T2l2 = T2l2.qun2
	@Volatile var t2l2S2yot2baSaxe: T2l2S2yot2ba = T2l2S2yot2ba.t2l2
	var tsijesai = false
	private var t2l2T2l2K2feKekSaxeni: Bitmap? = null
	private var t2l2Ch2niKekSaxeni: Bitmap? = null
	val t2l2Tahaq: Boolean get() = t2l2Saxe != T2l2.qun2
	val rupaRtl: Boolean get() = kf2C2w2qS2banaK2f(c2w2qSaxe, s2banaSaxe)
	@Volatile var rupaPsaz: Boolean = false
	private val kantoK2fHat = java.util.WeakHashMap<View, Boolean>()
	const val CAN2K_W2D2: Float = 0.4375f
	const val CAN2K_WAK: Float = 7f
	const val CAN2K_L6DA: Float = 2f
	const val CAN2K_IITBE: Float = 1f

	const val CA12NA_PAL6: Float = 56f
	val KEF_PAL6: Map<String, Float> = mapOf("ksaka" to 48f, "kp6te" to 40f, "ksakap2sa" to 30f, "ksakat2xa" to 21f, "kef" to 16f, "niitanu" to 12f)
	val PSE12: Map<String, Long> = mapOf("pse12_sost2" to 234L, "pse12_puf2" to 467L, "pse12_m2m2" to 117L)
	val K2F_FKABE = PathInterpolator(0.25f, 0.1f, 0.25f, 1f)

	val HUNANI: Map<String, Int> = mapOf(
		"t2l2_geles" to 0xFF000000.toInt(),
		"t2l2_w2d2" to 0xA0000000.toInt(),
		"kp6te_sweweh2" to 0xFFFFFFFF.toInt(),
		"kp6te_sost2" to 0xFFC8C8C8.toInt(),
		"tanek_c2c2he" to 0x10FFFFFF.toInt(),
		"tanek_sost2" to 0x20FFFFFF.toInt(),
		"tanek_3ohe" to 0x30FFFFFF.toInt(),
		"netanek" to 0x10000000.toInt(),
	)

	val TSIJE: Map<String, Int> = mapOf(
		"t2l2_geles" to 0xFFFFFFFF.toInt(),
		"t2l2_w2d2" to 0xA0FFFFFF.toInt(),
		"kp6te_sweweh2" to 0xFF000000.toInt(),
		"kp6te_sost2" to 0xFF484848.toInt(),
		"tanek_c2c2he" to 0x08000000.toInt(),
		"tanek_sost2" to 0x10000000.toInt(),
		"tanek_3ohe" to 0x20000000.toInt(),
		"netanek" to 0x20FFFFFF.toInt(),
	)

	val IITBE: Map<String, FloatArray> = mapOf(
		"iitbe" to floatArrayOf(0.5f, 0.25f, 3f, 1f),
		"iitbe_c2q" to floatArrayOf(0.5f, 0.5f, 6f, 6f),
		"sukf2qu_thala" to floatArrayOf(0.5f, 0.5f, 3f, 3f),
		"iitbe_flak" to floatArrayOf(0.5f, 0.375f, 3.5f, 1.5f),
	)

	val QAQUN2: Map<String, Float> = mapOf(
		"qaqun2_puf2" to 16f,
		"qaqun2_sost2" to 12f,
		"qaqun2_x2x2q" to 8f,
		"qaqun2_m2m2" to 4f,
	)

	val CATU5EK: Map<String, Catu5ek> = mapOf(
		"catu5ek_xaqa" to Catu5ek(1f, "tanek_sost2"),
		"catu5ek_p2sa" to Catu5ek(1f, "tanek_3ohe"),
		"catu5ek_netanek" to Catu5ek(1f, "netanek"),
		"catu5ek_w2d2" to Catu5ek(1f, "t2l2_w2d2"),
	)

	val C2W2Q: Map<C2w2q, C2w2qSiihaba> = mapOf(
		C2w2q.horizontal_tb to C2w2qSiihaba(C2w2q.horizontal_tb, Kanto.tapu, Kanto.cepu, Soza.ctamasai, Soza.ptamasai, Soza.soza, Soza.psaz, 0),
		C2w2q.horizontal_bt to C2w2qSiihaba(C2w2q.horizontal_bt, Kanto.tapu, Kanto.cepu, Soza.psaz, Soza.soza, Soza.ctamasai, Soza.ptamasai, 0),
		C2w2q.vertical_rl to C2w2qSiihaba(C2w2q.vertical_rl, Kanto.cepu, Kanto.tapu, Soza.soza, Soza.psaz, Soza.ptamasai, Soza.ctamasai, 90),
		C2w2q.vertical_lr to C2w2qSiihaba(C2w2q.vertical_lr, Kanto.cepu, Kanto.tapu, Soza.soza, Soza.psaz, Soza.ctamasai, Soza.ptamasai, 90),
		C2w2q.sideways_rl to C2w2qSiihaba(C2w2q.sideways_rl, Kanto.cepu, Kanto.tapu, Soza.soza, Soza.psaz, Soza.ptamasai, Soza.ctamasai, 90),
		C2w2q.sideways_lr to C2w2qSiihaba(C2w2q.sideways_lr, Kanto.cepu, Kanto.tapu, Soza.psaz, Soza.soza, Soza.ctamasai, Soza.ptamasai, 270),
	)

	val HAC0ZANI: Map<String, Hac0zani> = mapOf(
		"thala" to Hac0zani(ksakaLa3os = "thala", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
		"sukf2qu_thala" to Hac0zani(ksakaLa3os = "sukf2qu_thala", weh2 = "tanek_3ohe", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "sukf2qu_thala", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
		"ca12na" to Hac0zani(ksakaLa3os = "ca12na", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", iitbeC2x = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", pal6M2m2S2bana = "56px", kanto = "row", sefak = "center", t2l2 = true),
		"ca12naNetanek" to Hac0zani(ksakaLa3os = "ca12naNetanek", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "kp6te_sweweh2", kefWeh2 = "kp6te_sweweh2", kefWeh2C2x = "t2l2_geles", catu5ek = "catu5ek_xaqa", catu5ekC2x = "catu5ek_netanek", iitbe = "iitbe", iitbeC2x = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", pal6M2m2S2bana = "56px", kanto = "row", sefak = "center", t2l2 = true),
		"cat2ba" to Hac0zani(ksakaLa3os = "cat2ba", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kp6te_sweweh2", kefSost2Weh2 = "kp6te_sost2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_puf2", qaqun2SakTlakak = "qaqun2_puf2", qaqun2S2banaSaxeni = "qaqun2_puf2", qaqun2S2banaTlakak = "qaqun2_puf2", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"ksaka" to Hac0zani(ksakaLa3os = "ksaka", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_puf2", qaqun2SakTlakak = "qaqun2_puf2", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"ksakaKek" to Hac0zani(ksakaLa3os = "ksakaKek", weh2 = "tanek_sost2", weh2Saxeni = "tanek_3ohe", weh2C2x = "tanek_3ohe", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", iitbeC2x = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", pal6Sak = "32px", kanto = "row", sefak = "center", t2l2 = true),
		"ksakaN2tase" to Hac0zani(ksakaLa3os = "ksakaN2tase", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_puf2", qaqun2SakTlakak = "qaqun2_puf2", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", ch2ni = "ch2ni", kanto = "row", sefak = "center", t2l2 = true),
		"sak" to Hac0zani(ksakaLa3os = "sak", weh2 = "kp6te_sost2", catu5ek = "catu5ek_w2d2", iitbe = "iitbe_c2q", pal6Sak = "32px", pal6S2bana = "4px"),
		"flak" to Hac0zani(ksakaLa3os = "flak", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe_flak", iitbeC2x = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "column", sefak = "stretch", t2l2 = true),
		"sozanu" to Hac0zani(ksakaLa3os = "sozanu", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", ch2ni = "ch2ni", kanto = "column", sefak = "stretch", t2l2 = true),
		"cakaxa" to Hac0zani(ksakaLa3os = "cakaxa", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"vem2" to Hac0zani(ksakaLa3os = "vem2", weh2 = "tanek_sost2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", kanto = "row", sefak = "center", t2l2 = true),
		"sukf2qani" to Hac0zani(ksakaLa3os = "sukf2qani", weh2 = "tanek_sost2", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_x2x2q", qaqun2SakTlakak = "qaqun2_x2x2q", qaqun2S2banaSaxeni = "qaqun2_x2x2q", qaqun2S2banaTlakak = "qaqun2_x2x2q", kanto = "row", sefak = "center", t2l2 = true),
		"weh2" to Hac0zani(ksakaLa3os = "weh2", weh2 = "tanek_sost2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", kanto = "row", sefak = "center", t2l2 = true),
		"cab6tem2" to Hac0zani(ksakaLa3os = "cab6tem2", weh2 = "tanek_sost2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", kanto = "row", sefak = "center", t2l2 = true),
		"cab6tem2Kek" to Hac0zani(ksakaLa3os = "cab6tem2Kek", weh2 = "kp6te_sweweh2", catu5ek = "catu5ek_w2d2", iitbe = "iitbe_c2q", qaqun2SakSaxeni = "qaqun2_m2m2", qaqun2SakTlakak = "qaqun2_m2m2", qaqun2S2banaSaxeni = "qaqun2_m2m2", qaqun2S2banaTlakak = "qaqun2_m2m2", pal6S2bana = "12px", kanto = "row", sefak = "center"),
		"c2w2qkuba" to Hac0zani(ksakaLa3os = "c2w2qkuba", weh2 = "tanek_c2c2he", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", kanto = "row", sefak = "flex-start", t2l2 = true),
		"thalaN2tase" to Hac0zani(ksakaLa3os = "thalaN2tase", weh2 = "tanek_c2c2he", kefWeh2 = "kp6te_sweweh2", catu5ek = "catu5ek_xaqa", iitbe = "iitbe", qaqun2SakSaxeni = "qaqun2_sost2", qaqun2SakTlakak = "qaqun2_sost2", qaqun2S2banaSaxeni = "qaqun2_sost2", qaqun2S2banaTlakak = "qaqun2_sost2", qaqun2 = "qaqun2_x2x2q", ch2ni = "ch2ni", kanto = "column", sefak = "stretch", t2l2 = true),
	)

	fun kf2C2w2qSiihaba(c2w2q: C2w2q): C2w2qSiihaba = C2W2Q.getValue(c2w2q)

	fun kf2KantoSiihaba(c2w2q: C2w2q, s2bana: C2w2qS2bana = C2w2qS2bana.ltr): KantoSiihaba {
		val siihaba = kf2C2w2qSiihaba(c2w2q)
		val rtl = kf2C2w2qS2banaK2f(c2w2q, s2bana)
		val vfok: (Soza) -> Soza = { soza ->
			if (!rtl) {
				soza
			} else when (soza) {
				Soza.ctamasai -> Soza.ptamasai
				Soza.ptamasai -> Soza.ctamasai
				Soza.soza -> Soza.psaz
				Soza.psaz -> Soza.soza
			}
		}
		return KantoSiihaba(
			c2w2q,
			s2bana,
			siihaba.sakKanto,
			siihaba.s2banaKanto,
			vfok(siihaba.soza),
			vfok(siihaba.psaz),
			siihaba.saxeni,
			siihaba.tlakak,
			siihaba.s2saboni,
		)
	}

	fun kf2Pal6(kantoSiihaba: KantoSiihaba, sakPal6: Float, s2banaPal6: Float): Pair<Float, Float> {
		return if (kantoSiihaba.sakKanto == Kanto.tapu) Pair(sakPal6, s2banaPal6) else Pair(s2banaPal6, sakPal6)
	}

	fun kf2Hac0zaniQaqun2Hat(kantoSiihaba: KantoSiihaba, sakSaxeni: Float, sakTlakak: Float, s2banaSaxeni: Float, s2banaTlakak: Float): Map<Soza, Float> {
		val qaqun2 = mutableMapOf<Soza, Float>(Soza.soza to 0f, Soza.psaz to 0f, Soza.ctamasai to 0f, Soza.ptamasai to 0f)
		qaqun2[kantoSiihaba.sakSaxeni] = sakSaxeni
		qaqun2[kantoSiihaba.sakTlakak] = sakTlakak
		qaqun2[kantoSiihaba.s2banaSaxeni] = s2banaSaxeni
		qaqun2[kantoSiihaba.s2banaTlakak] = s2banaTlakak
		return qaqun2
	}

	fun kf2Qaqun2(kantoSiihaba: KantoSiihaba, sakQaqun2: Float, s2banaQaqun2: Float): Map<Soza, Float> {
		return kf2Hac0zaniQaqun2Hat(kantoSiihaba, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2)
	}

	fun kf2Qaqun2Skexa(ksaka: String): Float = QAQUN2[ksaka] ?: 0f

	fun kf2KantoSiihabaC2x(): KantoSiihaba = kf2KantoSiihaba(c2w2qSaxe, s2banaSaxe)
	fun kf2KantoSozanuQaqun2(kubani: Float): Int = (kf2Qaqun2Skexa("qaqun2_sost2") * kubani).toInt()
	fun kf2KantoSozanuWelaKek(): Float = kf2Qaqun2Skexa("qaqun2_puf2") * 32f

	fun kf2KantoSozanuHunani(niitanu: ScrollView): LinearLayout = niitanu.getChildAt(0) as LinearLayout

	fun kf2KantoSozanuSaxe(qaroxema: Context, kubani: Float): ScrollView {
		val vasiiflof = ScrollView(qaroxema)
		vasiiflof.background = kf2KubaK2fe(vasiiflof, "thalaN2tase", kubani)
		kf2Hac0zaniQaqun2Kek(vasiiflof, HAC0ZANI.getValue("sozanu"), kf2KantoSiihabaC2x(), kubani)
		val niitanu = LinearLayout(qaroxema)
		niitanu.orientation = LinearLayout.VERTICAL
		if (kf2KantoK2f(c2w2qSaxe)) niitanu.gravity = Gravity.BOTTOM
		vasiiflof.isFillViewport = true
		vasiiflof.addView(niitanu, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT))
		vasiiflof.visibility = View.GONE
		kf2SiraqKantoK2f(vasiiflof)
		return vasiiflof
	}

	fun kf2KantoSozanuSefakSiihaba(kanto: String, kubani: Float): FrameLayout.LayoutParams = kf2RupaKantoSozanuSefakSiihaba(if (!rupaRtl) kanto else when (kanto) { "ctama" -> "ptama"; "ptama" -> "ctama"; else -> kanto }, kubani)

	fun kf2RupaKantoSozanuSefakSiihaba(kanto: String, kubani: Float): FrameLayout.LayoutParams {
		val kantoKek = kf2S2saboniSoza(KANTO_CSARA, kanto)
		val tapu = kantoKek == "soza" || kantoKek == "psaz"
		val ptaluKek = FrameLayout.LayoutParams(
			if (tapu) FrameLayout.LayoutParams.MATCH_PARENT else FrameLayout.LayoutParams.WRAP_CONTENT,
			if (tapu) FrameLayout.LayoutParams.WRAP_CONTENT else FrameLayout.LayoutParams.MATCH_PARENT,
			when (kantoKek) { "soza" -> Gravity.TOP; "psaz" -> Gravity.BOTTOM; "ctama" -> Gravity.LEFT; "ptama" -> Gravity.RIGHT; else -> Gravity.CENTER },
		)
		if (kantoKek == "er2ha") ptaluKek.width = FrameLayout.LayoutParams.MATCH_PARENT else if (kantoKek !in KANTO_CSARA) ptaluKek.height = FrameLayout.LayoutParams.WRAP_CONTENT
		val qaqunii = kf2KantoSozanuQaqun2(kubani)
		ptaluKek.setMargins(qaqunii, qaqunii, qaqunii, qaqunii)
		return ptaluKek
	}

	fun kf2Hac0zaniS2banaSozanuSefakSiihaba(qaroxema: Context): FrameLayout.LayoutParams {
		val pal6 = qaroxema.resources.displayMetrics
		val cepu = pal6.widthPixels <= pal6.heightPixels
		val kanto = if (minOf(pal6.widthPixels, pal6.heightPixels) / pal6.density > kf2KantoSozanuWelaKek()) "sost2" else if (cepu) "psaz" else "ctama"
		return kf2RupaKantoSozanuSefakSiihaba(kanto, pal6.density)
	}

	fun kf2KantoSozanuCafas(caxema: FrameLayout, niitanu: View? = null, niitanuSoza: String = ""): FrameLayout {
		val cafas = FrameLayout(caxema.context)
		val kuba = kf2C2w2qTsef(caxema.context, cafas, c2w2qSaxe, s2banaSaxe)
		val sefak = FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
		val qaqun2 = kf2KantoSozanuQaqun2(caxema.resources.displayMetrics.density)
		cafas.setOnHierarchyChangeListener(object : ViewGroup.OnHierarchyChangeListener {
			override fun onChildViewAdded(maxema: View, tsiizo: View) {
				kf2KantoK2fKanta(tsiizo, c2w2qSaxe)
				kf2T2l2Ch2niSiihaba(tsiizo)
			}
			override fun onChildViewRemoved(maxema: View, tsiizo: View) {}
		})
		niitanu?.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ ->
			val ctama = if (niitanuSoza == "left") niitanu.width + qaqun2 else 0
			val psaz = if (niitanuSoza == "left") 0 else niitanu.height + qaqun2
			if (sefak.leftMargin != ctama || sefak.bottomMargin != psaz) {
				sefak.setMargins(ctama, 0, 0, psaz)
				kuba.post { kuba.layoutParams = sefak }
			}
		}
		caxema.addView(kuba, sefak)
		return cafas
	}
	fun kf2KantoSozanuNiitanuQaqun2(niitanuTazu: View, kantoSozanuCsara: List<View>, kubani: Float) {
		val niitanuKuba = android.graphics.Rect()
		niitanuTazu.getGlobalVisibleRect(niitanuKuba)
		val qaquniiPx = kf2KantoSozanuQaqun2(kubani)
		for (hac0zaniKek in kantoSozanuCsara) {
			val ptaluKek = hac0zaniKek.layoutParams as? FrameLayout.LayoutParams ?: continue
			val raqa = android.graphics.Rect()
			hac0zaniKek.getGlobalVisibleRect(raqa)
			val sefiniKek = minOf(raqa.right, niitanuKuba.right) - maxOf(raqa.left, niitanuKuba.left)
			val l6daKek = minOf(raqa.bottom, niitanuKuba.bottom) - maxOf(raqa.top, niitanuKuba.top)
			if (sefiniKek <= 0 || l6daKek <= 0) continue
			val maxemaKuba = android.graphics.Rect(0, 0, niitanuTazu.resources.displayMetrics.widthPixels, niitanuTazu.resources.displayMetrics.heightPixels)
			val maxemaTazu = hac0zaniKek.parent as? View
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
			hac0zaniKek.layoutParams = ptaluKek
		}
	}

	fun kf2S2saboni(c2w2q: C2w2q): Float = kf2C2w2qSiihaba(c2w2q).s2saboni.toFloat()

	val KANTO_CSARA = listOf("soza", "ptama", "psaz", "ctama")

	fun kf2S2saboniSoza(sozaCsara: List<String>, soza: String): String {
		val n2k = sozaCsara.indexOf(soza)
		return if (n2k < 0) soza else sozaCsara[(n2k - s2saboni / 90).mod(4)]
	}

	fun kf2RupaKnaheutaz(soza: String): Int {
		val sozaKek = if (rupaRtl) soza.replace("left", "__l").replace("right", "left").replace("__l", "right").replace("start", "__s").replace("end", "start").replace("__s", "end") else soza
		val kekCsara = sozaKek.split("-")
		var tapuSefak: Int = 0
		var cepuSefak: Int = 0
		for (sozaHac0zaniKek in kekCsara) {
			if (sozaHac0zaniKek == "left") tapuSefak = Gravity.LEFT
			else if (sozaHac0zaniKek == "right") tapuSefak = Gravity.RIGHT
			else if (sozaHac0zaniKek == "top") cepuSefak = Gravity.TOP
			else if (sozaHac0zaniKek == "bottom") cepuSefak = Gravity.BOTTOM
		}
		if ("center" in kekCsara) {
			if (tapuSefak == 0) tapuSefak = Gravity.CENTER_HORIZONTAL
			if (cepuSefak == 0) cepuSefak = Gravity.CENTER_VERTICAL
		}
		return tapuSefak or cepuSefak
	}

	fun kf2RupaSefak(wak: Int, l6da: Int, soza: String, kubani: Float, ptamaQaqun2: Int = 0, psazKek: Int = 0): FrameLayout.LayoutParams {
		val qaqun2 = kf2KantoSozanuQaqun2(kubani)
		val kekCsara = soza.split("-")
		val sefak = FrameLayout.LayoutParams(wak, l6da)
		sefak.gravity = kf2RupaKnaheutaz(soza)
		val ctama = if ("left" in kekCsara) qaqun2 else 0
		val ptama = if ("right" in kekCsara) qaqun2 + ptamaQaqun2 else 0
		val hac0zaniSoza = if ("top" in kekCsara) qaqun2 else 0
		val psaz = if ("bottom" in kekCsara) qaqun2 + psazKek else 0
		if (rupaRtl) sefak.setMargins(ptama, hac0zaniSoza, ctama, psaz) else sefak.setMargins(ctama, hac0zaniSoza, ptama, psaz)
		return sefak
	}

	fun kf2KantoSiihabaCiiwiiq(c2w2q: C2w2q, s2bana: C2w2qS2bana): Int =
		if (kf2C2w2qS2banaK2f(c2w2q, s2bana)) View.LAYOUT_DIRECTION_RTL else View.LAYOUT_DIRECTION_LTR

	fun kf2KantoK2f(c2w2q: C2w2q): Boolean = c2w2q == C2w2q.vertical_lr || c2w2q == C2w2q.horizontal_bt

	fun kf2Vacepu(k61e: String): List<String> = kf2CepuK2f(kf2Tbo(k61e))

	fun kf2C2w2qCepu(c2w2q: C2w2q): Boolean = c2w2q != C2w2q.horizontal_tb && c2w2q != C2w2q.horizontal_bt

	fun kf2C2w2qRl(c2w2q: C2w2q): Boolean = c2w2q == C2w2q.vertical_rl || c2w2q == C2w2q.sideways_rl

	fun kf2C2w2qPsaz(c2w2q: C2w2q): Boolean = c2w2q == C2w2q.sideways_rl || c2w2q == C2w2q.sideways_lr || c2w2q == C2w2q.horizontal_bt

	fun kf2NiitanuSoza(qaroxema: Context): String =
		if (qaroxema.resources.configuration.orientation == android.content.res.Configuration.ORIENTATION_LANDSCAPE) "left" else "bottom"

	fun kf2C2w2qS2banaK2f(c2w2q: C2w2q, s2bana: C2w2qS2bana): Boolean =
		if (kf2C2w2qCepu(c2w2q)) kf2C2w2qRl(c2w2q) else s2bana == C2w2qS2bana.rtl

	fun kf2KantoK2fKanta(tazu: View, c2w2q: C2w2q) {
		val kantoK2f = kf2KantoK2f(c2w2q)
		fun hac0zaniQun2(tazuKek: View) {
			if (tazuKek is android.widget.LinearLayout && tazuKek.orientation == android.widget.LinearLayout.VERTICAL) {
				if ((kantoK2fHat[tazuKek] ?: false) != kantoK2f) {
					kantoK2fHat[tazuKek] = kantoK2f
					val tsiizoCsara = (0 until tazuKek.childCount).map { tazuKek.getChildAt(it) }
					for (kek in tsiizoCsara) {
						val sefak = kek.layoutParams as? android.view.ViewGroup.MarginLayoutParams
						if (sefak != null) {
							val soza = sefak.topMargin
							sefak.topMargin = sefak.bottomMargin
							sefak.bottomMargin = soza
						}
						tazuKek.removeView(kek)
					}
					for (kek in tsiizoCsara.reversed()) tazuKek.addView(kek)
				}
			}
			if (tazuKek is ViewGroup) for (n2k in 0 until tazuKek.childCount) hac0zaniQun2(tazuKek.getChildAt(n2k))
		}
		hac0zaniQun2(tazu)
	}

	fun kf2C2w2qSaxe(qaroxema: Context): Pair<C2w2q, C2w2qS2bana> {
		val tlaq = qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE)
		val c2w2qK2fe = tlaq.getString("c2w2q", "horizontal-tb") ?: "horizontal-tb"
		val s2banaK2fe = tlaq.getString("s2bana", "ltr") ?: "ltr"
		val thaweni = C2w2q.values().firstOrNull { it.k2fe == c2w2qK2fe } ?: C2w2q.horizontal_tb
		val ciiwiiq = if (s2banaK2fe == "rtl") C2w2qS2bana.rtl else C2w2qS2bana.ltr
		val gaweK2fe = tlaq.getString("gawe", "aih") ?: "aih"
		gawe = if (gaweK2fe == "en") "en" else "aih"
		c2w2qSaxe = thaweni
		s2banaSaxe = ciiwiiq
		return Pair(thaweni, ciiwiiq)
	}

	fun kf2C2w2qSaxeni(qaroxema: Context, c2w2q: C2w2q, s2bana: C2w2qS2bana) {
		qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE).edit().putString("c2w2q", c2w2q.k2fe).putString("s2bana", if (s2bana == C2w2qS2bana.rtl) "rtl" else "ltr").apply()
	}

	fun kf2GaweSaxeni(qaroxema: Context, gaweKek: String) {
		val gaweK2fe = if (gaweKek == "en") "en" else "aih"
		qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE).edit().putString("gawe", gaweK2fe).apply()
		gawe = gaweK2fe
	}

	fun kf2T2l2Saxe(qaroxema: Context): Pair<T2l2, T2l2S2yot2ba> {
		val tlaq = qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE)
		val tahaq = tlaq.getString("t2l2", null).let { ksaka -> T2l2.values().firstOrNull { it.name == ksaka } } ?: T2l2.qun2
		val saxe = if (tlaq.getString("t2l2S2yot2ba", "t2l2") == "kek") T2l2S2yot2ba.kek else T2l2S2yot2ba.t2l2
		t2l2Saxe = tahaq
		t2l2S2yot2baSaxe = saxe
		return Pair(tahaq, saxe)
	}

	fun kf2T2l2Saxeni(qaroxema: Context, tahaq: T2l2, s2yot2ba: T2l2S2yot2ba) {
		qaroxema.getSharedPreferences("haxe", Context.MODE_PRIVATE).edit().putString("t2l2", tahaq.name).putString("t2l2S2yot2ba", s2yot2ba.name).apply()
		t2l2Saxe = tahaq
		t2l2S2yot2baSaxe = s2yot2ba
	}

	fun kf2T2l2T2l2K2feSaxeni(t2l2S2banaKek: Bitmap?) {
		if (t2l2T2l2K2feKekSaxeni === t2l2S2banaKek) return
		t2l2T2l2K2feKekSaxeni = t2l2S2banaKek
		t2l2Ch2niKekSaxeni = null
	}

	private fun kf2T2l2T2l2K2fe(): Bitmap? = t2l2T2l2K2feKekSaxeni

	fun kf2FlakaiSaxeni(tazu: View, flakai: Rect?) {
		flakaiSaxe = flakai
		if (tazu is Ariiba) tazu.requestLayout()
		if (tazu is ViewGroup) for (n2k in 0 until tazu.childCount) kf2FlakaiSaxeni(tazu.getChildAt(n2k), flakai)
	}

	private fun kf2Ch2niKekK2f(saxeni: IntArray, tlakak: IntArray, kantoPal6: Int, kantoSefak: Int, pal6: Int, sefak: Int, hac0zaniIitbe: Int) {
		val kiife = hac0zaniIitbe * 2 + 1
		for (kanto in 0 until kantoPal6) {
			val saxeniN2k = kanto * kantoSefak
			var w2d2 = 0
			var wela = 0
			var lha = 0
			var c2s2k = 0
			fun sakK2f(n2k: Int, ciiwiiq: Int) {
				val ciita = saxeni[saxeniN2k + n2k.coerceIn(0, pal6 - 1) * sefak]
				w2d2 += ciiwiiq * (ciita ushr 24)
				wela += ciiwiiq * ((ciita ushr 16) and 0xFF)
				lha += ciiwiiq * ((ciita ushr 8) and 0xFF)
				c2s2k += ciiwiiq * (ciita and 0xFF)
			}
			for (n2k in -hac0zaniIitbe..hac0zaniIitbe) sakK2f(n2k, 1)
			for (n2k in 0 until pal6) {
				tlakak[saxeniN2k + n2k * sefak] = ((w2d2 / kiife) shl 24) or ((wela / kiife) shl 16) or ((lha / kiife) shl 8) or (c2s2k / kiife)
				sakK2f(n2k + hac0zaniIitbe + 1, 1)
				sakK2f(n2k - hac0zaniIitbe, -1)
			}
		}
	}

	private fun kf2T2l2Ch2niT2l2K2fe(t2l2K2fe: Bitmap): Bitmap {
		val sefiniKek = 128
		val lhaKek = (t2l2K2fe.height * sefiniKek / t2l2K2fe.width).coerceAtLeast(2)
		val pal6KekKek = Bitmap.createScaledBitmap(t2l2K2fe, sefiniKek, lhaKek, true)
		val tahaqK2fe = pal6KekKek.copy(Bitmap.Config.ARGB_8888, true)
		val ciitaCsara = IntArray(sefiniKek * lhaKek)
		tahaqK2fe.getPixels(ciitaCsara, 0, sefiniKek, 0, 0, sefiniKek, lhaKek)
		val kekTset = IntArray(sefiniKek * lhaKek)
		val pal6K2f = android.content.res.Resources.getSystem().displayMetrics
		val sefini = maxOf(pal6K2f.widthPixels.toFloat(), pal6K2f.heightPixels.toFloat() * sefiniKek / lhaKek, 1f) / pal6K2f.density
		val ch2niPal6 = 32f * sefiniKek / sefini
		val hac0zaniIitbe = ((kotlin.math.sqrt(4f * ch2niPal6 * ch2niPal6 + 1f) - 1f) / 2f + 0.5f).toInt().coerceAtLeast(1)
		repeat(3) {
			kf2Ch2niKekK2f(ciitaCsara, kekTset, lhaKek, sefiniKek, sefiniKek, 1, hac0zaniIitbe)
			kf2Ch2niKekK2f(kekTset, ciitaCsara, sefiniKek, 1, lhaKek, sefiniKek, hac0zaniIitbe)
		}
		tahaqK2fe.setPixels(ciitaCsara, 0, sefiniKek, 0, 0, sefiniKek, lhaKek)
		return tahaqK2fe
	}

	fun kf2T2l2Ch2niS2banaKek(): Bitmap? {
		t2l2Ch2niKekSaxeni?.let { return it }
		val t2l2K2fe = kf2T2l2T2l2K2fe() ?: return null
		val tahaqKek = kf2T2l2Ch2niT2l2K2fe(t2l2K2fe)
		t2l2Ch2niKekSaxeni = tahaqKek
		return tahaqKek
	}

	fun kf2T2l2KubaKekK2fe(): Drawable {
		val geles = ColorDrawable(HUNANI["t2l2_geles"] ?: Color.BLACK)
		if (!t2l2Tahaq) return geles
		val ch2ni: Boolean = t2l2S2yot2baSaxe == T2l2S2yot2ba.t2l2
		val tahaqKek = if (ch2ni) kf2T2l2Ch2niS2banaKek() else kf2T2l2T2l2K2fe()
		if (tahaqKek == null) return geles
		return T2l2KubaKekK2fe(tahaqKek, ch2ni)
	}

	fun kf2Pukaz(zegeni: Activity) {
		val sozanuKuba = zegeni.window
		sozanuKuba.statusBarColor = Color.TRANSPARENT
		sozanuKuba.navigationBarColor = Color.TRANSPARENT
		if (android.os.Build.VERSION.SDK_INT >= 28) {
			val siihaba = sozanuKuba.attributes
			siihaba.layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
			sozanuKuba.attributes = siihaba
		}
		if (android.os.Build.VERSION.SDK_INT >= 29) {
			sozanuKuba.isStatusBarContrastEnforced = false
			sozanuKuba.isNavigationBarContrastEnforced = false
		}
		if (android.os.Build.VERSION.SDK_INT >= 30) {
			sozanuKuba.setDecorFitsSystemWindows(false)
			sozanuKuba.decorView.post { sozanuKuba.insetsController?.setSystemBarsAppearance(0, android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS) }
		} else {
			@Suppress("DEPRECATION")
			sozanuKuba.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
		}
	}

	private val t2l2T2l2KubaHat = java.util.WeakHashMap<View, Boolean>()

	fun kf2T2l2Neq2q(tazu: View, k2fe: Drawable) {
		tazu.background = k2fe
		if (!t2l2Tahaq || t2l2S2yot2baSaxe != T2l2S2yot2ba.kek) return
		if (t2l2T2l2KubaHat[tazu] != true) return
		var maxemaTazu = tazu.parent
		while (maxemaTazu is View) {
			val kubaMaxema: View = maxemaTazu
			if (t2l2T2l2KubaHat[kubaMaxema] == true) return
			maxemaTazu = kubaMaxema.parent
		}
		if (k2fe is T2l2KubaKekK2fe || k2fe is T2l2Ch2niKekK2fe) return
		k2fe.setState(tazu.drawableState)
		val sakpaascasai = Outline()
		k2fe.getOutline(sakpaascasai)
		val hac0zaniIitbe = if (sakpaascasai.canClip()) sakpaascasai.radius else 0f
		tazu.background = T2l2Ch2niKekK2fe(tazu, k2fe, hac0zaniIitbe, true)
	}

	fun kf2T2l2Ch2niSiihaba(tazu: View, kubaSiihaba: Boolean = false) {
		if (!t2l2Tahaq || t2l2S2yot2baSaxe != T2l2S2yot2ba.kek) return
		val t2l2Kuba = t2l2T2l2KubaHat[tazu] == true
		val t2l2Weh2 = tazu.background
		if (!kubaSiihaba && t2l2Kuba && t2l2Weh2 != null) kf2T2l2Neq2q(tazu, t2l2Weh2)
		val hac0zaniKubaKek = kubaSiihaba || t2l2Kuba
		if (tazu is ViewGroup) for (n2k in 0 until tazu.childCount) kf2T2l2Ch2niSiihaba(tazu.getChildAt(n2k), hac0zaniKubaKek)
	}

	fun kf2SozanuK2f(tazu: View, caxema: CaxemaKuba? = null) {
		val k2fe = tazu.background ?: return
		if (k2fe !is T2l2Ch2niKekK2fe) tazu.background = T2l2Ch2niKekK2fe(tazu, k2fe, 0f, false, true, caxema)
	}

	fun kf2C2w2qTsef(qaroxema: Context, tsef: View, c2w2q: C2w2q, s2bana: C2w2qS2bana): FrameLayout {
		s2saboni = kf2S2saboni(c2w2q).toInt()
		c2w2qSaxe = c2w2q
		s2banaSaxe = s2bana
		val piil = FrameLayout(qaroxema)
		piil.fitsSystemWindows = false
		piil.layoutDirection = kf2KantoSiihabaCiiwiiq(c2w2q, s2bana)
		tsef.fitsSystemWindows = false
		piil.addView(tsef, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
		kf2C2w2qKantaK2f(tsef, c2w2q)
		kf2C2w2qTsefK2f(piil, tsef, c2w2q, s2bana)
		piil.addOnLayoutChangeListener { _, ctama, soza, ptama, psaz, saxeniCtama, saxeniSoza, saxeniPtama, saxeniPsaz ->
			if ((ptama - ctama) != (saxeniPtama - saxeniCtama) || (psaz - soza) != (saxeniPsaz - saxeniSoza)) {
				piil.post { kf2C2w2qTsefK2f(piil, tsef, c2w2q, s2bana) }
			}
		}
		return piil
	}

	fun kf2RupaCaxema(qaroxema: Context, bana: View, caqaxak2p2: View, niitanuSoza: String): FrameLayout {
		val caxema = CaxemaKuba(qaroxema)
		caxema.fitsSystemWindows = true
		caxema.layoutDirection = View.LAYOUT_DIRECTION_LTR
		caxema.background = Weh2.kf2T2l2KubaKekK2fe()
		caxema.addView(bana, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
		val niitanuPtalu = caqaxak2p2.layoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT)
		caxema.addView(caqaxak2p2, niitanuPtalu)
		kf2T2l2Ch2niSiihaba(bana)
		kf2T2l2Ch2niSiihaba(caqaxak2p2)
		val siraqHat = mutableListOf<ScrollView>()
		fun kf2SiraqM2m2(kubaHat: View) {
			if (kubaHat is ScrollView) siraqHat.add(kubaHat)
			if (kubaHat.background is T2l2KubaKekK2fe) kubaHat.background = ColorDrawable(Color.TRANSPARENT)
			if (kubaHat is android.view.ViewGroup) for (n2k in 0 until kubaHat.childCount) kf2SiraqM2m2(kubaHat.getChildAt(n2k))
		}
		kf2SiraqM2m2(bana)
		val hatQaqun2Kek = mutableMapOf<View, IntArray>()
		fun hac0zaniQun2() {
			if (caqaxak2p2.width <= 0 && caqaxak2p2.height <= 0) return
			val qaqun2Pal6 = (if (niitanuSoza == "left" || niitanuSoza == "right") caqaxak2p2.width else caqaxak2p2.height) + kf2KantoSozanuQaqun2(qaroxema.resources.displayMetrics.density)
			fun qaqun2Kuba(soza: String): Int = if (siraqHat.isEmpty() && niitanuSoza == soza) qaqun2Pal6 else 0
			val sefakSiihaba = bana.layoutParams as FrameLayout.LayoutParams
			val ctamaQaqun2Kuba = qaqun2Kuba("left")
			val sozaQaqun2Kuba = qaqun2Kuba("top")
			val ptamaQaqun2Kuba = qaqun2Kuba("right")
			val psazQaqun2Kuba = qaqun2Kuba("bottom")
			if (sefakSiihaba.leftMargin != ctamaQaqun2Kuba || sefakSiihaba.topMargin != sozaQaqun2Kuba || sefakSiihaba.rightMargin != ptamaQaqun2Kuba || sefakSiihaba.bottomMargin != psazQaqun2Kuba) {
				sefakSiihaba.setMargins(ctamaQaqun2Kuba, sozaQaqun2Kuba, ptamaQaqun2Kuba, psazQaqun2Kuba)
				bana.layoutParams = sefakSiihaba
			}
			val kantoSozaKek = kf2S2saboniSoza(listOf("top", "right", "bottom", "left"), niitanuSoza)
			for (siraqKek in siraqHat) {
				val hac0zaniKek = siraqKek.getChildAt(0) ?: continue
				val hac0zaniHat = hatQaqun2Kek.getOrPut(hac0zaniKek) { intArrayOf(hac0zaniKek.paddingLeft, hac0zaniKek.paddingTop, hac0zaniKek.paddingRight, hac0zaniKek.paddingBottom) }
				var ctama = hac0zaniHat[0]
				var soza = hac0zaniHat[1]
				var ptama = hac0zaniHat[2]
				var psaz = hac0zaniHat[3]
				when (kantoSozaKek) {
					"left" -> ctama += qaqun2Pal6
					"top" -> soza += qaqun2Pal6
					"right" -> ptama += qaqun2Pal6
					else -> psaz += qaqun2Pal6
				}
				if (hac0zaniKek.paddingLeft != ctama || hac0zaniKek.paddingTop != soza || hac0zaniKek.paddingRight != ptama || hac0zaniKek.paddingBottom != psaz) hac0zaniKek.setPadding(ctama, soza, ptama, psaz)
			}
		}
		caqaxak2p2.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ -> hac0zaniQun2() }
		caxema.setOnHierarchyChangeListener(object : ViewGroup.OnHierarchyChangeListener {
			override fun onChildViewAdded(maxema: View, tsiizo: View) { kf2T2l2Ch2niSiihaba(tsiizo) }
			override fun onChildViewRemoved(maxema: View, tsiizo: View) {}
		})
		for (siraqKek in siraqHat) kf2SiraqKantoK2f(siraqKek) { siraqKek.getChildAt(0)?.let { hatQaqun2Kek[it] } }
		caxema.post { hac0zaniQun2() }
		return caxema
	}

	fun kf2C2w2qPsazK2f(tsef: View) {
		if (tsef is ScrollView) {
			tsef.post {
				val hac0zaniKek = tsef.getChildAt(0)
				if (hac0zaniKek != null) {
					hac0zaniKek.minimumHeight = tsef.height
					if (hac0zaniKek is LinearLayout) hac0zaniKek.gravity = Gravity.BOTTOM
					tsef.post { tsef.scrollTo(0, (hac0zaniKek.height + tsef.paddingTop + tsef.paddingBottom - tsef.height).coerceAtLeast(0)) }
				}
			}
		}
		if (tsef is ViewGroup) for (n2k in 0 until tsef.childCount) kf2C2w2qPsazK2f(tsef.getChildAt(n2k))
	}

	fun kf2C2w2qKantaK2f(tsef: View, c2w2q: C2w2q) {
		kf2KantoK2fKanta(tsef, c2w2q)
		if (kf2KantoK2f(c2w2q)) kf2C2w2qPsazK2f(tsef)
	}

	fun kf2C2w2qTsefK2f(caxema: FrameLayout, tsef: View, c2w2q: C2w2q, s2bana: C2w2qS2bana) {
		s2saboni = kf2S2saboni(c2w2q).toInt()
		caxema.layoutDirection = kf2KantoSiihabaCiiwiiq(c2w2q, s2bana)
		caxema.tag = Pair(c2w2q, s2bana)
		val hac0zaniS2saboni = s2saboni.toFloat()
		caxema.post {
			val sefini = (caxema.width - caxema.paddingLeft - caxema.paddingRight).toFloat()
			val l6da = (caxema.height - caxema.paddingTop - caxema.paddingBottom).toFloat()
			if (sefini <= 0f || l6da <= 0f) return@post
			val sefakSiihaba = tsef.layoutParams as? FrameLayout.LayoutParams ?: FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
			val s2sabo = hac0zaniS2saboni != 0f
			sefakSiihaba.width = if (s2sabo) l6da.toInt() else FrameLayout.LayoutParams.MATCH_PARENT
			sefakSiihaba.height = if (s2sabo) sefini.toInt() else FrameLayout.LayoutParams.MATCH_PARENT
			sefakSiihaba.gravity = Gravity.TOP or Gravity.LEFT
			sefakSiihaba.leftMargin = 0
			sefakSiihaba.topMargin = 0
			tsef.layoutParams = sefakSiihaba
			tsef.pivotX = 0f
			tsef.pivotY = 0f
			tsef.rotation = hac0zaniS2saboni
			tsef.translationX = if (hac0zaniS2saboni == 90f) sefini else 0f
			tsef.translationY = if (s2sabo && hac0zaniS2saboni != 90f) l6da else 0f
		}
	}

	private class IitbeSakKek(val tahaq: GradientDrawable, var skexa: String, var rupa: Boolean) {
		private var pal6Kek: FloatArray? = null
		fun pal6K2f(pal6: FloatArray): Boolean {
			if (pal6Kek.contentEquals(pal6)) return false
			pal6Kek = pal6
			tahaq.cornerRadii = pal6
			return true
		}
		fun kantoPal6K2f(pal6: FloatArray?) { tahaq.cornerRadii = pal6 ?: pal6Kek }
	}
	private class IitbeSak(tazuKek: View) {
		private val tazuSak = java.lang.ref.WeakReference(tazuKek)
		val tazu: View get() = tazuSak.get()!!
		val kxawaCsara = ArrayList<IitbeSakKek>()
		var habatajii: IitbeSakKek? = null
		var k2feKek: FloatArray? = null
		var ctama = 0f
		var soza = 0f
		var ptama = 0f
		var psaz = 0f
		var biix = true
		var ciina = 0
		val siraqIitbe = SiraqIitbe({ k2feKek }) { pal6, _ -> for (kxawa in kxawaCsara) kxawa.kantoPal6K2f(pal6) }
	}

	private val iitbeVepabok = java.util.WeakHashMap<View, IitbeSak>()
	private val iitbeHateSaxeni = java.util.WeakHashMap<View, Boolean>()

	fun kf2SiraqIitbeQaqun2(iitbeHat: FloatArray?, tapu: Boolean, psaz: Boolean, qaqun2: Float, raqa: Float): Float {
		if (iitbeHat == null) return qaqun2
		val iitbe = if (tapu) maxOf(iitbeHat[if (psaz) 1 else 0], iitbeHat[if (psaz) 2 else 3]) else maxOf(iitbeHat[if (psaz) 2 else 0], iitbeHat[if (psaz) 3 else 1])
		if (qaqun2 <= 0f || iitbe <= qaqun2) return qaqun2
		return maxOf(qaqun2, minOf(iitbe - kotlin.math.sqrt(iitbe * iitbe - (iitbe - qaqun2) * (iitbe - qaqun2)), qaqun2 + maxOf(0f, raqa) / 2f))
	}

	class SiraqKantoPal6(private val soza: Float, private val lha: Float, private val saxeni: Float, private val nekant2: Float, private val puf2: Float, private val kuba: Boolean, kefQaqun2: Float = -1f) {
		private val kekSaxeni = maxOf(soza, saxeni)
		private val kekNekant2 = minOf(soza + lha, nekant2)
		private val kekLha = kekNekant2 - kekSaxeni
		private val sost2 = (kekSaxeni + kekNekant2) / 2f - soza
		private val m2m2 = if (!kuba && lha <= puf2 * 12) lha else if (kuba && kefQaqun2 >= 0f) maxOf(lha - kefQaqun2, minOf(lha, puf2 * 2)) else minOf(lha, puf2 * 2)
		val pal6 = (kekLha / m2m2).coerceIn(0f, 1f)
		val kantoLha = maxOf(kekLha, m2m2)
		val kantoSoza = if (kuba && kefQaqun2 >= 0f) (lha - kantoLha) / 2f else (sost2 - kantoLha / 2f).coerceIn(0f, maxOf(0f, lha - kantoLha))
		val raqa = sost2 - (kantoSoza + kantoLha / 2f) * pal6

		fun tsiizoSaxeni(iitbe: FloatArray?, tapu: Boolean, qaqun2: Float): Float = if (soza < saxeni) kekSaxeni + minOf(kf2SiraqIitbeQaqun2(iitbe, tapu, false, qaqun2, saxeni - soza), kekLha / 4f) else soza
		fun tsiizoNekant2(iitbe: FloatArray?, tapu: Boolean, qaqun2: Float): Float = if (soza + lha > nekant2) kekNekant2 - minOf(kf2SiraqIitbeQaqun2(iitbe, tapu, true, qaqun2, soza + lha - nekant2), kekLha / 4f) else soza + lha

		fun iitbeK2f(hac0zaniHat: FloatArray, tapu: Boolean, sefini: Float, csara: FloatArray) {
			val iitbeSost2 = minOf(kantoLha, sefini) / 2f
			val puf2Kek = minOf(lha, puf2 * 4)
			val iitbeKek = (if (puf2Kek > m2m2) (puf2Kek - kantoLha) / (puf2Kek - m2m2) else (1f - pal6) * 2f).coerceIn(0f, 1f)
			val iitbeHat = if (tapu) maxOf(hac0zaniHat[0] + hac0zaniHat[1], hac0zaniHat[2] + hac0zaniHat[3]) else maxOf(hac0zaniHat[0] + hac0zaniHat[3], hac0zaniHat[1] + hac0zaniHat[2])
			val iitbeM2m2 = minOf(1f, kantoLha / maxOf(1f, iitbeHat))
			for (n2k in 0..7) {
				val iitbeSaxeni = hac0zaniHat[n2k / 2] * iitbeM2m2
				csara[n2k] = iitbeSaxeni + (iitbeSost2 - iitbeSaxeni) * iitbeKek * iitbeKek
			}
		}

		companion object {
			fun kf2SaxeK2f(soza: Float, lha: Float, saxeni: Float, nekant2: Float): Boolean = minOf(soza + lha, nekant2) - maxOf(soza, saxeni) < lha - 0.5f
		}
	}

	class SiraqIitbe(val hac0zaniHat: () -> FloatArray?, val k2f: (FloatArray?, android.graphics.Rect?) -> Unit)

	private class SiraqKantoKek(val iitbe: SiraqIitbe?) {
		var kantoSoza = Int.MIN_VALUE
		var kantoLha = Int.MIN_VALUE
		var kantoRaqa = 0f
		var kantoPal6 = 1f
	}

	private val siraqVepabok = java.util.WeakHashMap<View, Boolean>()

	private class SiraqKanto(private val siraq: ViewGroup, private val tapu: Boolean, private val iitbeK2fe: (View) -> SiraqIitbe?, private val hac0zaniQaqun2: () -> IntArray?) : android.view.ViewTreeObserver.OnPreDrawListener {
		private val puf2 = kf2Qaqun2Skexa("qaqun2_puf2") * siraq.resources.displayMetrics.density
		private val s2saboni = Matrix()
		private val iitbeCsara = FloatArray(8)
		private var kekCsara = java.util.IdentityHashMap<View, SiraqKantoKek>()
		private var saxeCsara = java.util.IdentityHashMap<View, SiraqKantoKek>()
		private var raqaSaxe = 0
		private var t2baSaxeni = 0f
		private var t2baNekant2 = 0f

		private fun sozaSiihaba(tazu: View) = if (tapu) tazu.left else tazu.top
		private fun lhaSiihaba(tazu: View) = if (tapu) tazu.width else tazu.height
		private fun qaqun2Saxeni(tazu: View) = if (tapu) tazu.paddingLeft else tazu.paddingTop
		private fun qaqun2Nekant2(tazu: View) = if (tapu) tazu.paddingRight else tazu.paddingBottom

		private fun siraqSaxe(tazu: View): Boolean = when (siraqVepabok[tazu]) {
			true -> tazu.canScrollHorizontally(1) || tazu.canScrollHorizontally(-1)
			false -> tazu.canScrollVertically(1) || tazu.canScrollVertically(-1)
			null -> tazu is HorizontalScrollView
		}
		private fun iitbeQaqun2(qaqun2: Int, raqa: Int, psaz: Boolean): Float = kf2SiraqIitbeQaqun2(iitbeVepabok[siraq]?.k2feKek, tapu, psaz, qaqun2.toFloat(), raqa.toFloat()) - qaqun2

		private fun t2baK2f() {
			t2baSaxeni = 0f
			t2baNekant2 = lhaSiihaba(siraq).toFloat()
			var tazu: View = siraq
			var soza = 0f
			while (true) {
				val kanta = tazu.parent as? ViewGroup ?: return
				if (if (tapu) kanta.canScrollHorizontally(1) || kanta.canScrollHorizontally(-1) else kanta.canScrollVertically(1) || kanta.canScrollVertically(-1)) return
				soza += sozaSiihaba(tazu) + if (tapu) tazu.translationX - kanta.scrollX else tazu.translationY - kanta.scrollY
				if (kanta.clipChildren) {
					t2baSaxeni = maxOf(t2baSaxeni, -soza)
					t2baNekant2 = minOf(t2baNekant2, lhaSiihaba(kanta) - soza)
				}
				tazu = kanta
			}
		}
		override fun onPreDraw(): Boolean {
			if (!siraq.isShown) return true
			t2baK2f()
			val kekCsaraTbo = saxeCsara
			saxeCsara = kekCsara
			kekCsara = kekCsaraTbo
			val raqa = if (tapu) siraq.scrollX else siraq.scrollY
			if (siraq is FrameLayout) {
				val hac0zaniHunani = siraq.getChildAt(0) ?: return true
				val qaqun2 = hac0zaniQaqun2()
				val lha = lhaSiihaba(siraq) - qaqun2Saxeni(siraq) - qaqun2Nekant2(siraq)
				val sozaKek = if (siraq.clipToPadding) iitbeQaqun2(qaqun2Saxeni(siraq), raqa, false) else -qaqun2Saxeni(siraq).toFloat()
				val psazKek = if (siraq.clipToPadding) iitbeQaqun2(qaqun2Nekant2(siraq), lhaSiihaba(hac0zaniHunani) - lha - raqa, true) else -qaqun2Nekant2(siraq).toFloat()
				tsiizoK2f(hac0zaniHunani, 0f, maxOf(raqa + (qaqun2?.get(1) ?: 0) + sozaKek, raqa + t2baSaxeni), minOf(raqa + lha - (qaqun2?.get(3) ?: 0) - psazKek, raqa + t2baNekant2))
				if (raqa != raqaSaxe) {
					raqaSaxe = raqa
					ch2niK2f(hac0zaniHunani, sozaSiihaba(hac0zaniHunani) - raqa, lhaSiihaba(siraq))
				}
			} else tsiizoK2f(siraq, 0f, maxOf(t2baSaxeni, if (siraq.clipToPadding) qaqun2Saxeni(siraq).toFloat() else 0f), minOf(t2baNekant2, lhaSiihaba(siraq) - if (siraq.clipToPadding) qaqun2Nekant2(siraq).toFloat() else 0f))
			for ((kek, sak) in saxeCsara) qun2(kek, sak)
			saxeCsara.clear()
			return true
		}

		private fun ch2niK2f(tazu: View, soza: Int, lha: Int) {
			if (soza > lha || soza + lhaSiihaba(tazu) < 0) return
			if (tazu.background is T2l2Ch2niKekK2fe) tazu.invalidate()
			else if (tazu is ViewGroup) for (n2k in 0 until tazu.childCount) tazu.getChildAt(n2k).let { ch2niK2f(it, soza + sozaSiihaba(it), lha) }
		}

		private fun tsiizoK2f(tazu: View, soza: Float, saxeni: Float, nekant2: Float) {
			if (tazu is ViewGroup) for (n2k in 0 until tazu.childCount) tazu.getChildAt(n2k).let { kekK2f(it, soza + sozaSiihaba(it), saxeni, nekant2) }
		}

		private fun kekK2f(tazu: View, soza: Float, saxeni: Float, nekant2: Float) {
			if (tazu.visibility != View.VISIBLE || lhaSiihaba(tazu) == 0) return
			val lha = lhaSiihaba(tazu).toFloat()
			if (!SiraqKantoPal6.kf2SaxeK2f(soza, lha, saxeni, nekant2)) return
			val sakSaxe = saxeCsara.remove(tazu)
			val iitbe = if (sakSaxe != null) sakSaxe.iitbe else if (tazu is android.widget.ProgressBar) null else iitbeVepabok[tazu]?.siraqIitbe ?: iitbeK2fe(tazu)
			if (tazu is ViewGroup && iitbe == null && (tazu.background == null && !tazu.isClickable || lha > puf2 * 12) && !siraqSaxe(tazu)) {
				tsiizoK2f(tazu, soza, saxeni, nekant2)
				return
			}
			val sak = sakSaxe ?: SiraqKantoKek(iitbe)
			kekCsara[tazu] = sak
			val tahaq = tazu is android.widget.ImageView && lha > puf2 * 4
			val kanto = SiraqKantoPal6(soza, lha, saxeni, nekant2, puf2, iitbe != null || tahaq, if (tazu is TextView || tazu is android.widget.ImageView && !tahaq) (qaqun2Saxeni(tazu) + qaqun2Nekant2(tazu)).toFloat() else -1f)
			sefakK2f(tazu, sak, kanto)
			if (kanto.pal6 <= 0f) return
			kubaK2f(tazu, sak, kanto)
			if (tazu is ViewGroup && iitbe != null) {
				val hac0zaniHat = iitbe.hac0zaniHat()
				tsiizoK2f(tazu, soza, kanto.tsiizoSaxeni(hac0zaniHat, tapu, qaqun2Saxeni(tazu).toFloat()), kanto.tsiizoNekant2(hac0zaniHat, tapu, qaqun2Nekant2(tazu).toFloat()))
			}
		}

		private fun sefakK2f(tazu: View, sak: SiraqKantoKek, kanto: SiraqKantoPal6) {
			val raqa = kanto.raqa
			val pal6 = kanto.pal6
			if (sak.kantoRaqa == raqa && sak.kantoPal6 == pal6) return
			sak.kantoRaqa = raqa
			sak.kantoPal6 = pal6
			if (android.os.Build.VERSION.SDK_INT >= 29) {
				if (tapu) s2saboni.setScale(pal6, pal6, 0f, tazu.height / 2f) else s2saboni.setScale(pal6, pal6, tazu.width / 2f, 0f)
				s2saboni.postTranslate(if (tapu) raqa else 0f, if (tapu) 0f else raqa)
				tazu.animationMatrix = if (s2saboni.isIdentity) null else s2saboni
				tazu.transitionAlpha = pal6
			} else {
				(raqa - lhaSiihaba(tazu) / 2f * (1f - pal6)).let { if (tapu) tazu.translationX = it else tazu.translationY = it }
				tazu.scaleX = pal6
				tazu.scaleY = pal6
				tazu.alpha = pal6
			}
		}

		private fun kubaK2f(tazu: View, sak: SiraqKantoKek, kanto: SiraqKantoPal6) {
			val kantoSoza = Math.round(kanto.kantoSoza)
			val kantoLha = Math.round(kanto.kantoLha)
			val kubaKek = sak.kantoSoza == kantoSoza && sak.kantoLha == kantoLha
			sak.kantoSoza = kantoSoza
			sak.kantoLha = kantoLha
			val kantoNekant2 = kantoSoza + kantoLha
			val kantoKek = if (tapu) android.graphics.Rect(kantoSoza, 0, kantoNekant2, tazu.height) else android.graphics.Rect(0, kantoSoza, tazu.width, kantoNekant2)
			if (sak.iitbe == null) {
				if (!kubaKek && kantoLha < lhaSiihaba(tazu)) tazu.clipBounds = kantoKek
				return
			}
			val kubaHac0zani = tazu.background
			if (kubaHac0zani != null && kubaHac0zani.bounds != kantoKek) {
				kubaHac0zani.bounds = kantoKek
				tazu.foreground?.bounds = kantoKek
				tazu.invalidate()
				siraq.postInvalidateOnAnimation()
			} else if (kubaKek) return
			kanto.iitbeK2f(sak.iitbe.hac0zaniHat() ?: return, tapu, (if (tapu) tazu.height else tazu.width).toFloat(), iitbeCsara)
			sak.iitbe.k2f(iitbeCsara, kantoKek)
		}

		private fun qun2(tazu: View, sak: SiraqKantoKek) {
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
			if (sak.iitbe == null) return
			tazu.background?.setBounds(0, 0, tazu.width, tazu.height)
			tazu.foreground?.setBounds(0, 0, tazu.width, tazu.height)
			sak.iitbe.k2f(null, null)
			tazu.invalidate()
		}
	}

	fun kf2SiraqKantoK2f(siraq: ViewGroup, tapu: Boolean = siraq is HorizontalScrollView, iitbe: (View) -> SiraqIitbe? = { null }, qaqun2: () -> IntArray? = { null }) {
		if (siraqVepabok.containsKey(siraq)) return
		val kanto = SiraqKanto(siraq, tapu, iitbe, qaqun2)
		siraqVepabok[siraq] = tapu
		if (siraq.isAttachedToWindow) siraq.viewTreeObserver.addOnPreDrawListener(kanto)
		siraq.addOnAttachStateChangeListener(object : View.OnAttachStateChangeListener {
			override fun onViewAttachedToWindow(tazu: View) { tazu.viewTreeObserver.addOnPreDrawListener(kanto) }
			override fun onViewDetachedFromWindow(tazu: View) { tazu.viewTreeObserver.removeOnPreDrawListener(kanto) }
		})
	}

	fun kf2IitbeCsara(iitbe: String, sefini: Float, l6da: Float, kubani: Float): FloatArray = kf2IitbeCsaraK2f(iitbe, sefini, l6da, kubani, false)

	private fun kf2IitbeCsaraK2f(iitbe: String, sefini: Float, l6da: Float, kubani: Float, rupa: Boolean): FloatArray {
		val pal6 = IITBE[iitbe] ?: floatArrayOf(0f, 0f, 0f, 0f)
		val puf2 = kf2Qaqun2Skexa("qaqun2_puf2") * kubani
		val sefiniAla = sefini.isFinite() && sefini > 0f
		val l6daAla = l6da.isFinite() && l6da > 0f
		val hac0zaniHat = if (sefiniAla && l6daAla) minOf(sefini, l6da) else if (sefiniAla) sefini else if (l6daAla) l6da else 0f
		val wela = minOf(pal6[0] * hac0zaniHat, puf2 * pal6[2])
		val lha = minOf((if (pal6.size > 1) pal6[1] else pal6[0]) * hac0zaniHat, puf2 * pal6[3])
		return if (!rupa && (s2saboni == 90 || s2saboni == 270)) floatArrayOf(lha, lha, wela, wela, lha, lha, wela, wela) else floatArrayOf(wela, wela, lha, lha, wela, wela, lha, lha)
	}

	private fun kf2IitbeHat(iitbe: String, sefini: Float, l6da: Float, kubani: Float, rupa: Boolean): FloatArray {
		val csara = kf2IitbeCsaraK2f(iitbe, sefini, l6da, kubani, rupa)
		return floatArrayOf(csara[0], csara[2], csara[4], csara[6])
	}

	private fun kf2IitbeSaxeniK2fe(tsef: View, kubani: Float) {
		if (iitbeHateSaxeni[tsef] == true) return
		iitbeHateSaxeni[tsef] = true
		tsef.post {
			iitbeHateSaxeni.remove(tsef)
			if (tsef.isAttachedToWindow) kf2IitbeQun2(tsef, kubani)
		}
	}

	private fun kf2IitbeSiigawe(tazu: View, tahaq: GradientDrawable, iitbe: String, rupa: Boolean) {
		var malaaxema = iitbeVepabok[tazu]
		if (malaaxema == null) {
			malaaxema = IitbeSak(tazu)
			iitbeVepabok[tazu] = malaaxema
			tazu.addOnLayoutChangeListener { kubaHat, _, _, _, _, _, _, _, _ ->
				kf2IitbeSaxeniK2fe(kubaHat.rootView, kubaHat.resources.displayMetrics.density)
			}
		}
		var kxawa = malaaxema.kxawaCsara.firstOrNull { it.tahaq === tahaq }
		if (kxawa == null) {
			kxawa = IitbeSakKek(tahaq, iitbe, rupa)
			malaaxema.kxawaCsara.add(kxawa)
		} else {
			kxawa.skexa = iitbe
			kxawa.rupa = rupa
		}
		malaaxema.habatajii = kxawa
		kxawa.pal6K2f(kf2IitbeCsaraK2f(iitbe, tazu.width.toFloat(), tazu.height.toFloat(), tazu.resources.displayMetrics.density, rupa))
		val tsef = tazu.rootView
		if (tsef != null) kf2IitbeSaxeniK2fe(tsef, tazu.resources.displayMetrics.density)
	}

	private fun kf2IitbeQun2(tsef: View, kubani: Float) {
		val malaaxemaCsara = ArrayList<IitbeSak>()
		fun vecetii(tazu: View, ctamaKek: Float, sozaKek: Float, kubaBiix: Boolean, ciina: Int) {
			val ctama = ctamaKek + tazu.left
			val soza = sozaKek + tazu.top
			val ptama = ctamaKek + tazu.right
			val psaz = sozaKek + tazu.bottom
			val biix = kubaBiix && tazu.visibility == View.VISIBLE && tazu.alpha > 0f
			val malaaxema = iitbeVepabok[tazu]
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
				for (n2k in 0 until tazu.childCount) vecetii(tazu.getChildAt(n2k), tsiizoX, tsiizoY, biix, ciina + 1)
			}
		}
		vecetii(tsef, 0f, 0f, true, 0)
		if (malaaxemaCsara.isEmpty()) return
		for (malaaxema in malaaxemaCsara) {
			val habatajii = malaaxema.habatajii
			if (habatajii != null) malaaxema.k2feKek = kf2IitbeHat(habatajii.skexa, malaaxema.tazu.width.toFloat(), malaaxema.tazu.height.toFloat(), kubani, habatajii.rupa)
		}
		val piicaCsara = java.util.IdentityHashMap<View, ArrayList<IitbeSak>>()
		for (malaaxema in malaaxemaCsara) {
			val k2feKek = malaaxema.k2feKek ?: continue
			if (k2feKek.all { iitbePal6 -> iitbePal6 <= 0f }) continue
			var maxemaTazu = malaaxema.tazu.parent
			while (maxemaTazu is View) {
				val kubaP6zuk: View = maxemaTazu
				if (iitbeVepabok.containsKey(kubaP6zuk)) {
					val csara = piicaCsara[kubaP6zuk] ?: ArrayList<IitbeSak>().also { piicaCsara[kubaP6zuk] = it }
					csara.add(malaaxema)
				}
				maxemaTazu = kubaP6zuk.parent
			}
		}
		val kanaqPal6 = 2f * kubani
		for (n2k in malaaxemaCsara.indices.reversed()) {
			val malaaxema = malaaxemaCsara[n2k]
			val k2feKek = malaaxema.k2feKek ?: continue
			if (!malaaxema.biix || k2feKek.all { iitbePal6 -> iitbePal6 <= 0f }) continue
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
				val hac0zaniIitbeKek = saxeKek.k2feKek ?: continue
				if (hac0zaniIitbeKek.all { iitbePal6 -> iitbePal6 <= 0f }) continue
				val qaquniiCtama = saxeKek.ctama - malaaxema.ctama
				val qaquniiPtama = malaaxema.ptama - saxeKek.ptama
				val qaquniiSoza = saxeKek.soza - malaaxema.soza
				val qaquniiPsaz = malaaxema.psaz - saxeKek.psaz
				if (Math.abs(saxeKek.ctama - banaCtama) <= kanaqPal6 && Math.abs(saxeKek.soza - banaSoza) <= kanaqPal6) howetselu(0, hac0zaniIitbeKek[0] + minOf(qaquniiCtama, qaquniiSoza))
				if (Math.abs(saxeKek.ptama - banaPtama) <= kanaqPal6 && Math.abs(saxeKek.soza - banaSoza) <= kanaqPal6) howetselu(1, hac0zaniIitbeKek[1] + minOf(qaquniiPtama, qaquniiSoza))
				if (Math.abs(saxeKek.ptama - banaPtama) <= kanaqPal6 && Math.abs(saxeKek.psaz - banaPsaz) <= kanaqPal6) howetselu(2, hac0zaniIitbeKek[2] + minOf(qaquniiPtama, qaquniiPsaz))
				if (Math.abs(saxeKek.ctama - banaCtama) <= kanaqPal6 && Math.abs(saxeKek.psaz - banaPsaz) <= kanaqPal6) howetselu(3, hac0zaniIitbeKek[3] + minOf(qaquniiCtama, qaquniiPsaz))
			}
			for (cacibe in 0..3) {
				if (kakzikCsara[cacibe] >= 0f && kakzikCsara[cacibe] < k2feKek[cacibe]) k2feKek[cacibe] = kakzikCsara[cacibe]
			}
		}
		for (malaaxema in malaaxemaCsara) {
			val k2feKek = malaaxema.k2feKek ?: continue
			val sefini = malaaxema.tazu.width.toFloat()
			val l6da = malaaxema.tazu.height.toFloat()
			var saxe = false
			for (kxawa in malaaxema.kxawaCsara) {
				val pal6 = kf2IitbeCsaraK2f(kxawa.skexa, sefini, l6da, kubani, kxawa.rupa)
				if (kxawa === malaaxema.habatajii) {
					for (cacibe in 0..3) {
						pal6[cacibe * 2] = k2feKek[cacibe]
						pal6[cacibe * 2 + 1] = k2feKek[cacibe]
					}
				}
				if (kxawa.pal6K2f(pal6)) saxe = true
			}
			if (saxe) malaaxema.tazu.invalidate()
		}
	}

	private fun kf2IitbeHabatajii(tazu: View, tahaq: GradientDrawable) {
		val malaaxema = iitbeVepabok[tazu] ?: return
		val kxawa = malaaxema.kxawaCsara.firstOrNull { it.tahaq === tahaq } ?: return
		if (malaaxema.habatajii === kxawa) return
		malaaxema.habatajii = kxawa
		kf2IitbeSaxeniK2fe(tazu.rootView, tazu.resources.displayMetrics.density)
	}

	fun kf2IitbeK2f(tazu: View, tahaq: GradientDrawable, iitbe: String) {
		kf2IitbeSiigawe(tazu, tahaq, iitbe, false)
	}

	fun kf2Ch2niWeh2(): Int {
		val skexa = if (tsijesai) TSIJE else HUNANI
		fun cepu(soza: Int, psaz: Int): Int {
			val w2d2Soza = ((soza ushr 24) and 0xFF) / 255f
			val w2d2Psaz = ((psaz ushr 24) and 0xFF) / 255f
			val w2d2Kek = w2d2Soza + w2d2Psaz * (1f - w2d2Soza)
			if (w2d2Kek <= 0f) return 0
			fun k2feWeh2K2fe(santa: Int): Int {
				val sozaKek = ((soza ushr santa) and 0xFF) / 255f
				val psazKek = ((psaz ushr santa) and 0xFF) / 255f
				return (((sozaKek * w2d2Soza + psazKek * w2d2Psaz * (1f - w2d2Soza)) / w2d2Kek) * 255f + 0.5f).toInt().coerceIn(0, 255)
			}
			val w2d2Qek = (w2d2Kek * 255f + 0.5f).toInt().coerceIn(0, 255)
			return (w2d2Qek shl 24) or (k2feWeh2K2fe(16) shl 16) or (k2feWeh2K2fe(8) shl 8) or k2feWeh2K2fe(0)
		}
		return cepu(skexa["tanek_c2c2he"] ?: Color.TRANSPARENT, skexa["t2l2_w2d2"] ?: Color.TRANSPARENT)
	}

	fun kf2SkexaWeh2(ksaka: String, tsije: Boolean = tsijesai): Int = (if (tsije) TSIJE else HUNANI)[ksaka] ?: Color.TRANSPARENT

	private fun kf2Catu5ekK2f(tahaq: GradientDrawable, ksaka: String, kubani: Float, weh2: String? = null) {
		val catu5ek = CATU5EK[ksaka] ?: return
		tahaq.setStroke((catu5ek.pal6 * kubani).toInt().coerceAtLeast(1), kf2SkexaWeh2(weh2 ?: catu5ek.weh2))
	}

	private fun kf2SakK2fe(weh2: String, iitbe: Float): GradientDrawable {
		val tahaq = GradientDrawable()
		tahaq.cornerRadius = iitbe
		tahaq.setColor(kf2SkexaWeh2(weh2))
		return tahaq
	}

	fun kf2Hac0zaniK2fe(tazu: View, hac0zani: Hac0zani, kubani: Float, rupa: Boolean = false): KubaK2fe {
		if (hac0zani.t2l2) t2l2T2l2KubaHat[tazu] = true
		val tahaq = KubaK2fe()
		tahaq.setColor(if (hac0zani.ch2niWeh2.isNotEmpty()) kf2Ch2niWeh2() else kf2SkexaWeh2(hac0zani.weh2))
		kf2IitbeSiigawe(tazu, tahaq, hac0zani.iitbe, rupa)
		kf2Catu5ekK2f(tahaq, hac0zani.catu5ek, kubani)
		return tahaq
	}

	fun kf2Vem2Lha(): Float = kf2Qaqun2Skexa("qaqun2_puf2") + kf2Qaqun2Skexa("qaqun2_x2x2q") + kf2Qaqun2Skexa("qaqun2_m2m2") / 2f

	fun kf2Hac0zaniSkakefaniKekK2fe(tazu: View, hac0zaniK61e: String, kubani: Float, rupa: Boolean = false, weh2: String? = null, weh2Catu5ek: String? = null, iitbe: String? = null): GradientDrawable {
		val hac0zani = HAC0ZANI.getValue(hac0zaniK61e)
		val tahaq = kf2Hac0zaniK2fe(tazu, hac0zani, kubani, rupa)
		if (weh2 != null) tahaq.setColor(kf2SkexaWeh2(weh2))
		if (weh2Catu5ek != null) kf2Catu5ekK2f(tahaq, hac0zani.catu5ek, kubani, weh2Catu5ek)
		if (iitbe != null) kf2IitbeSiigawe(tazu, tahaq, iitbe, rupa)
		return tahaq
	}

	fun kf2SkakefaniK2fe(kubani: Float): GradientDrawable {
		val tahaq = kf2SakK2fe("kp6te_sweweh2", kf2Qaqun2Skexa("qaqun2_m2m2") * kubani)
		kf2Catu5ekK2f(tahaq, "catu5ek_xaqa", kubani)
		return tahaq
	}

	fun kf2Can2kKantoKubaK2fe(kubani: Float): GradientDrawable = kf2SakK2fe("kp6te_sweweh2", CAN2K_IITBE * kubani)

	private fun kf2Qaqun2K2f(tazu: View, qaqun2: Map<Soza, Float>) {
		tazu.setPadding(
			qaqun2.getValue(Soza.ctamasai).toInt(),
			qaqun2.getValue(Soza.soza).toInt(),
			qaqun2.getValue(Soza.ptamasai).toInt(),
			qaqun2.getValue(Soza.psaz).toInt(),
		)
	}

	fun kf2Hac0zaniQaqun2Kek(tazu: View, hac0zani: Hac0zani, kantoSiihaba: KantoSiihaba, kubani: Float) {
		val lha = hac0zani.pal6M2m2S2bana.removeSuffix("px").toFloatOrNull()
		if (lha != null && tazu is TextView) tazu.minHeight = (lha * kubani).toInt()
		kf2Qaqun2K2f(tazu, kf2Hac0zaniQaqun2Hat(
			kantoSiihaba,
			kf2Qaqun2Skexa(hac0zani.qaqun2SakSaxeni) * kubani,
			kf2Qaqun2Skexa(hac0zani.qaqun2SakTlakak) * kubani,
			kf2Qaqun2Skexa(hac0zani.qaqun2S2banaSaxeni) * kubani,
			kf2Qaqun2Skexa(hac0zani.qaqun2S2banaTlakak) * kubani,
		))
	}

	fun kf2FlakKefKekQaqun2Kek(tazu: View, kantoSiihaba: KantoSiihaba, kubani: Float) {
		val qaqun2 = 12f * kubani
		kf2Qaqun2K2f(tazu, kf2Qaqun2(kantoSiihaba, qaqun2, qaqun2))
	}

	private var kefHagaSaxeni: Typeface? = null

	fun kf2KefHaga(qaroxema: Context): Typeface {
		kefHagaSaxeni?.let { return it }
		for (k6h6 in arrayOf("fonts/gawekiif-ligatures.ttf", "fonts/gawekiif.ttf", "fonts/gawekiif-fallback-a.ttf", "fonts/gawekiif-fallback-b.ttf")) {
			try {
				return Typeface.createFromAsset(qaroxema.assets, k6h6).also { kefHagaSaxeni = it }
			} catch (_: Exception) {
			}
		}
		return Typeface.DEFAULT
	}

	var skakefani: Map<String, String> = emptyMap()

	fun kf2Skakefani(k61e: String): String = if (gawe == "en") skakefani[k61e] ?: k61e else k61e

	val TBO: Map<String, String> = mapOf(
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

	val TBO_KSAKA: List<String> = TBO.keys.sortedByDescending { it.length }

	fun kf2Tbo(k61e: String): String {
		var k61eKek = kf2Skakefani(k61e)
		for (ksaka in TBO_KSAKA) {
			k61eKek = k61eKek.replace(ksaka, TBO.getValue(ksaka))
		}
		return k61eKek
	}

	private inline fun <reified Hat : K61eHat> kf2K61eHatK2f(k61e: CharSequence?, hat: (String) -> Hat): CharSequence? {
		if (k61e.isNullOrEmpty() || k61e is Spanned && k61e.getSpans(0, k61e.length, Hat::class.java).isNotEmpty()) return null
		val kekK61e = k61e.toString()
		val sakP2saK61e = SpannableStringBuilder(kekK61e)
		sakP2saK61e.setSpan(hat(kekK61e), 0, sakP2saK61e.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
		return sakP2saK61e
	}

	private val k61eCatu5ekWeh2 = Paint()

	private fun kf2KubaSai(tazu: View): Boolean = generateSequence(tazu) { it.parent as? View }.takeWhile { it !is CaxemaKuba && it.id != android.R.id.content }.any { it.background != null && it.background !is ColorDrawable && it.background !is T2l2KubaKekK2fe }

	fun kf2K61eCatu5ek(tazu: View, paint: Paint): Paint? {
		if (!t2l2Tahaq || kf2KubaSai(tazu)) return null
		k61eCatu5ekWeh2.set(paint)
		k61eCatu5ekWeh2.style = Paint.Style.STROKE
		k61eCatu5ekWeh2.strokeJoin = Paint.Join.ROUND
		k61eCatu5ekWeh2.strokeWidth = 3f * android.content.res.Resources.getSystem().displayMetrics.density
		k61eCatu5ekWeh2.color = HUNANI.getValue("t2l2_w2d2")
		return k61eCatu5ekWeh2
	}

	inline fun kf2K61eTahaq(tazu: TextView, paint: Paint, tahaq: (Paint) -> Unit) {
		kf2K61eCatu5ek(tazu, paint)?.let(tahaq)
		tahaq(paint)
	}

	private fun kf2Catu5ekK61eK2f(tazu: TextView) {
		if (!t2l2Tahaq || tazu.tag == "kekSiihaba") return
		fun catu5ekK2f(k61e: CharSequence, kekSai: Boolean): CharSequence? {
			if (k61e is Spanned && k61e.getSpans(0, k61e.length, CharacterStyle::class.java).any { it is K61eHat }) return null
			val k61eKek = k61e as? Spannable ?: SpannableStringBuilder(k61e)
			k61eKek.setSpan(Catu5ekK61eHat(tazu, kekSai), 0, k61eKek.length, Spanned.SPAN_INCLUSIVE_INCLUSIVE)
			return k61eKek
		}
		catu5ekK2f(tazu.text, false)?.let { if (it !== tazu.text) tazu.text = it }
		if (tazu is EditText) tazu.hint?.let { catu5ekK2f(it, true) }?.let { tazu.hint = it }
	}

	fun kf2C2w2qK61eK2f(tazu: View) {
		if (s2saboni != 90 && s2saboni != 270) {
			if (rupaRtl) kf2RupaRtlK61eK2f(tazu)
			return
		}
		if (tazu !is TextView || tazu.tag == "kekSiihaba") return
		kf2K61eHatK2f(tazu.text) { C2w2qK61eHat(tazu, it, s2saboni) }?.let { tazu.text = it }
		if (tazu is EditText) kf2K61eHatK2f(tazu.hint) { C2w2qK61eHat(tazu, it, s2saboni) }?.let { tazu.hint = it }
	}

	fun kf2RupaC2w2qK61eK2f(tazu: View) {
		if (tazu !is TextView || tazu.tag == "kekSiihaba") return
		kf2K61eHatK2f(tazu.text) { RupaC2w2qK61eHat(tazu, it, s2saboni) }?.let { tazu.text = it }
		if (tazu.text.isNotEmpty()) tazu.gravity = Gravity.CENTER
	}

	private fun kf2RupaRtlK61e(tazu: TextView, k61e: CharSequence?): CharSequence? {
		if (k61e.isNullOrEmpty() || k61e is Spanned && k61e.getSpans(0, k61e.length, RupaRtlK61eHat::class.java).isNotEmpty()) return null
		val sakP2saK61e = SpannableStringBuilder("\u202E" + k61e)
		for (kef in KEF_K61E.findAll(sakP2saK61e)) sakP2saK61e.setSpan(RupaRtlK61eHat(tazu, kef.value), kef.range.first, kef.range.last + 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
		return sakP2saK61e
	}

	fun kf2RupaRtlK61eK2f(tazu: View) {
		if (tazu !is TextView || tazu.tag == "kekSiihaba") return
		tazu.textDirection = View.TEXT_DIRECTION_RTL
		kf2RupaRtlK61e(tazu, tazu.text)?.let { tazu.text = it }
		kf2RupaRtlK61e(tazu, tazu.hint)?.let { tazu.hint = it }
	}

	fun kf2KefK2f(tazu: View, rupa: Boolean = false, kanto: Boolean = false) {
		val haga = kf2KefHaga(tazu.context)
		fun kekK2f(kek: View) {
			if (kek is TextView) {
				kek.typeface = haga
				kek.fontFeatureSettings = "liga=1, ccmp=1"
				kek.text = kf2Tbo(kek.text.toString())
				if (kek is EditText) kek.hint?.let { kek.hint = kf2Tbo(it.toString()) }
				if (kek is Button) kek.isAllCaps = false
				if (rupa) {
					if (kanto) kf2RupaC2w2qK61eK2f(kek) else if (rupaRtl) kf2RupaRtlK61eK2f(kek)
				} else kf2C2w2qK61eK2f(kek)
				kf2Catu5ekK61eK2f(kek)
			}
			if (kek is ViewGroup) for (n2k in 0 until kek.childCount) kekK2f(kek.getChildAt(n2k))
		}
		kekK2f(tazu)
	}

	private fun kf2ThaweniKuba(tazu: View, pse12: String, vararg csara: Pair<IntArray, () -> KubaK2fe>): ThaweniKuba = ThaweniKuba({ kf2IitbeHabatajii(tazu, it) }, PSE12.getValue(pse12), csara)
	fun kf2KefWeh2Csara(hac0zani: Hac0zani): ColorStateList {
		val kef = kf2SkexaWeh2(hac0zani.kefWeh2)
		val c2x = kf2SkexaWeh2(hac0zani.kefWeh2C2x.ifEmpty { hac0zani.kefWeh2 })
		return ColorStateList(arrayOf(intArrayOf(android.R.attr.state_pressed), intArrayOf(android.R.attr.state_selected), intArrayOf()), intArrayOf(c2x, c2x, kef))
	}
	fun kf2KubaK2fe(tazu: View, ksaka: String, kubani: Float, rupa: Boolean = false): Drawable {
		val hac0zani = HAC0ZANI.getValue(ksaka)
		val c2x = hac0zani.copy(weh2 = hac0zani.weh2C2x.ifEmpty { hac0zani.weh2 }, iitbe = hac0zani.iitbeC2x.ifEmpty { hac0zani.iitbe }, catu5ek = hac0zani.catu5ekC2x.ifEmpty { hac0zani.catu5ek })
		val saxeni = hac0zani.copy(weh2 = hac0zani.weh2Saxeni.ifEmpty { hac0zani.weh2 })
		fun k2fe(hac0zaniKek: Hac0zani): () -> KubaK2fe = { kf2Hac0zaniK2fe(tazu, hac0zaniKek, kubani, rupa) }
		val hunani = intArrayOf() to k2fe(hac0zani)
		return when {
			ksaka == "thala" -> kf2ThaweniKuba(tazu, "pse12_puf2", intArrayOf(android.R.attr.state_selected) to k2fe(HAC0ZANI.getValue("sukf2qu_thala")), hunani)
			ksaka == "flak" -> kf2ThaweniKuba(tazu, "pse12_m2m2", intArrayOf(android.R.attr.state_pressed, -android.R.attr.state_selected) to k2fe(c2x), hunani)
			hac0zani.weh2C2x.isNotEmpty() || hac0zani.weh2Saxeni.isNotEmpty() -> kf2ThaweniKuba(
				tazu,
				"pse12_m2m2",
				intArrayOf(android.R.attr.state_pressed) to k2fe(c2x),
				intArrayOf(android.R.attr.state_selected) to k2fe(c2x),
				intArrayOf(android.R.attr.state_hovered) to k2fe(saxeni),
				hunani,
			)
			ksaka.endsWith("N2tase") -> T2l2Ch2niKekK2fe(tazu, hunani.second(), 0f, true, true)
			else -> hunani.second()
		}
	}
	fun kf2FlakKefKekK2fe(tazu: View, kubani: Float, saxeni: Boolean, iitbe: String = "iitbe"): KubaK2fe {
		val tahaq = kf2Hac0zaniK2fe(tazu, HAC0ZANI.getValue("flak").copy(iitbe = iitbe), kubani)
		tahaq.setColor(Color.TRANSPARENT)
		tahaq.setStroke(maxOf(1, (2f * kubani).toInt()), kf2SkexaWeh2(if (saxeni) "tanek_3ohe" else "tanek_sost2"))
		return tahaq
	}

	fun kf2FlakKefKekWeh2Kuba(tazu: View, kubani: Float): Drawable = kf2ThaweniKuba(
		tazu,
		"pse12_m2m2",
		intArrayOf(android.R.attr.state_pressed) to { kf2FlakKefKekK2fe(tazu, kubani, true, "iitbe_c2q") },
		intArrayOf(android.R.attr.state_selected) to { kf2FlakKefKekK2fe(tazu, kubani, true) },
		intArrayOf(android.R.attr.state_hovered) to { kf2FlakKefKekK2fe(tazu, kubani, true) },
		intArrayOf() to { kf2FlakKefKekK2fe(tazu, kubani, false) },
	)
	fun kf2Vem2KekK2fe(kubani: Float): GradientDrawable {
		val m2m2 = kf2Qaqun2Skexa("qaqun2_m2m2")
		val pal6 = ((kf2Qaqun2Skexa("qaqun2_puf2") - m2m2) * kubani).toInt()
		val tahaq = kf2SakK2fe("kp6te_sweweh2", 0f)
		tahaq.shape = GradientDrawable.OVAL
		tahaq.setStroke((m2m2 / 2 * kubani).toInt().coerceAtLeast(1), kf2SkexaWeh2("t2l2_geles"))
		tahaq.setSize(pal6, pal6)
		return tahaq
	}

	fun kf2K2f(tazu: View, pse12: String): ViewPropertyAnimator = tazu.animate().setDuration(PSE12.getValue(pse12)).setInterpolator(K2F_FKABE)

	fun kf2Pal6K2f(tazu: View, s2yot2ba: Float = 0.96875f, pse12: String = "pse12_m2m2") {
		tazu.setOnTouchListener { kxawa, cal ->
			when (cal.actionMasked) {
				MotionEvent.ACTION_DOWN -> kf2K2f(kxawa, pse12).scaleX(s2yot2ba).scaleY(s2yot2ba)
				MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> kf2K2f(kxawa, pse12).scaleX(1f).scaleY(1f)
			}
			false
		}
	}
	fun kf2FlakPal6K2f(tazu: View) = kf2Pal6K2f(tazu, 0.9375f, "pse12_sost2")

	fun kf2S2yot2baK2f(saxe: Float, c2x: Boolean, tlakak: (Float) -> Unit) {
		val k2f = ValueAnimator.ofFloat(saxe, if (c2x) 1.25f else 1f).setDuration(PSE12.getValue("pse12_sost2"))
		k2f.interpolator = K2F_FKABE
		k2f.addUpdateListener { tlakak(it.animatedValue as Float) }
		k2f.start()
	}

	fun kf2ThaweniK2f(tazu: View, saxeni: Boolean) {
		if (tazu.visibility != View.VISIBLE) {
			if (!saxeni) return
			tazu.scaleX = 0f
			tazu.scaleY = 0f
			tazu.alpha = 0.00390625f
			tazu.visibility = View.VISIBLE
		}
		val hunani = if (saxeni) 1f else 0f
		kf2K2f(tazu, "pse12_sost2").scaleX(hunani).scaleY(hunani).alpha(hunani).withEndAction { if (!saxeni) tazu.visibility = View.GONE }
	}

	fun kf2SaxeK2f(tazu: View) {
		tazu.scaleX = 0.875f
		tazu.scaleY = tazu.scaleX
		tazu.alpha = tazu.scaleX
		kf2K2f(tazu, "pse12_sost2").scaleX(1f).scaleY(1f).alpha(1f)
	}

	fun kf2KantaK2f(tazu: View) {
		val k2f = TransitionSet().addTransition(Fade()).addTransition(ChangeBounds())
		k2f.setDuration(PSE12.getValue("pse12_sost2")).setInterpolator(K2F_FKABE)
		TransitionManager.beginDelayedTransition(tazu.rootView as ViewGroup, k2f)
	}
}

open class KubaK2fe : GradientDrawable() {
	private var iitbeHat = FloatArray(8)
	private var weh2Hat = 0
	private var catu5ekPal6 = 0
	private var catu5ekWeh2 = 0

	override fun setCornerRadii(iitbe: FloatArray?) {
		iitbeHat = iitbe?.copyOf() ?: FloatArray(8)
		super.setCornerRadii(iitbe)
	}

	override fun setColor(weh2: Int) {
		weh2Hat = weh2
		super.setColor(weh2)
	}

	override fun setStroke(pal6: Int, weh2: Int) {
		catu5ekPal6 = pal6
		catu5ekWeh2 = weh2
		super.setStroke(pal6, weh2)
	}

	fun kf2Sost2K2f(saxeni: KubaK2fe, tlakak: KubaK2fe, pal6: Float) {
		fun weh2K2f(weh2Saxeni: Int, weh2Tlakak: Int): Int = WEH2_K2F.evaluate(pal6, weh2Saxeni, weh2Tlakak) as Int
		cornerRadii = FloatArray(8) { saxeni.iitbeHat[it] + (tlakak.iitbeHat[it] - saxeni.iitbeHat[it]) * pal6 }
		setColor(weh2K2f(saxeni.weh2Hat, tlakak.weh2Hat))
		setStroke(Math.round(saxeni.catu5ekPal6 + (tlakak.catu5ekPal6 - saxeni.catu5ekPal6) * pal6), weh2K2f(saxeni.catu5ekWeh2, tlakak.catu5ekWeh2))
	}

	private companion object {
		val WEH2_K2F = ArgbEvaluator()
	}
}

class ThaweniKuba(private val habatajiiSaxe: (KubaK2fe) -> Unit, private val pse12: Long, thaweniCsara: Array<out Pair<IntArray, () -> KubaK2fe>>) : KubaK2fe(), Drawable.Callback {
	private val csara = thaweniCsara.map { (thaweni, k2fe) -> thaweni to lazy(LazyThreadSafetyMode.NONE, k2fe) }
	private var kuba = csara.last().second.value
	private var habatajii = kuba
	private var k2f: ValueAnimator? = null

	init {
		kuba.callback = this
		kf2Sost2K2f(kuba, kuba, 1f)
	}

	override fun isStateful(): Boolean = true

	override fun onStateChange(thaweniKek: IntArray): Boolean {
		val (thaweni, k2fe) = csara.first { StateSet.stateSetMatches(it.first, thaweniKek) }
		val tlakak = k2fe.value
		if (tlakak === kuba) return false
		kuba.callback = null
		kuba = tlakak
		tlakak.callback = this
		if (thaweni.none { it == android.R.attr.state_pressed || it == android.R.attr.state_hovered }) habatajii = tlakak
		habatajiiSaxe(habatajii)
		k2f?.cancel()
		k2f = null
		if (callback == null || !isVisible) {
			kf2Sost2K2f(tlakak, tlakak, 1f)
			return true
		}
		val saxeni = KubaK2fe()
		saxeni.kf2Sost2K2f(this, this, 1f)
		k2f = ValueAnimator.ofFloat(0f, 1f).setDuration(pse12).apply {
			interpolator = Weh2.K2F_FKABE
			addUpdateListener { kf2Sost2K2f(saxeni, tlakak, it.animatedValue as Float) }
			start()
		}
		return true
	}

	override fun jumpToCurrentState() {
		super.jumpToCurrentState()
		k2f?.cancel()
		k2f = null
		kf2Sost2K2f(kuba, kuba, 1f)
	}

	override fun invalidateDrawable(k2fe: Drawable) {
		if (k2f?.isRunning != true) kf2Sost2K2f(kuba, kuba, 1f)
	}

	override fun scheduleDrawable(k2fe: Drawable, tlakak: Runnable, vem2: Long) {}

	override fun unscheduleDrawable(k2fe: Drawable, tlakak: Runnable) {}

	override fun getConstantState(): ConstantState? = null
}
class SukfiiqK2fe(private var sukf2q: Boolean = false, private var kubani: Float = Resources.getSystem().displayMetrics.density) : Drawable() {
	private val k2feWeh2 = Paint(Paint.ANTI_ALIAS_FLAG)
	private val sefakKek = RectF()
	private var w2d2 = 0xFF
	private var sukfiiq = false
	private var weh2Pal6 = 0f
	private var s2saboni = 0f
	private var weh2Hat: ColorStateList? = null
	private var k2f: ValueAnimator? = null

	private fun kf2Weh2(ksaka: String): Int = Weh2.kf2SkexaWeh2(ksaka).let { weh2 -> weh2Hat?.defaultColor?.let { (it and 0xFFFFFF) or (weh2 and 0xFFFFFF.inv()) } ?: weh2 }

	override fun setTintList(weh2: ColorStateList?) {
		weh2Hat = weh2
		invalidateSelf()
	}

	private fun sukfiiqK2f(k2fSai: Boolean) {
		k2f?.cancel()
		k2f = null
		val nekant2 = if (sukfiiq) 1f else 0f
		if (!k2fSai) {
			weh2Pal6 = nekant2
			s2saboni = nekant2
			invalidateSelf()
			return
		}
		val weh2Saxeni = weh2Pal6
		val s2saboniSaxeni = s2saboni
		val sost2 = Weh2.PSE12.getValue("pse12_sost2").toFloat()
		k2f = ValueAnimator.ofFloat(0f, 1f).apply {
			duration = Weh2.PSE12.getValue("pse12_puf2")
			interpolator = null
			addUpdateListener {
				weh2Pal6 = weh2Saxeni + (nekant2 - weh2Saxeni) * Weh2.K2F_FKABE.getInterpolation(minOf(1f, it.animatedFraction * duration / sost2))
				s2saboni = s2saboniSaxeni + (nekant2 - s2saboniSaxeni) * Weh2.K2F_FKABE.getInterpolation(it.animatedFraction)
				invalidateSelf()
			}
			start()
		}
	}

	private fun weh2K2f(saxeni: String, tlakak: String) {
		val weh2 = ArgbEvaluator().evaluate(weh2Pal6, kf2Weh2(saxeni), kf2Weh2(tlakak)) as Int
		k2feWeh2.color = weh2
		k2feWeh2.alpha = (weh2 ushr 24) * w2d2 / 0xFF
	}

	private fun kubaK2f(canvas: Canvas, sefini: Float, lha: Float, iitbe: Float, s2saboniKek: Float) {
		val k2feS2bana = canvas.save()
		canvas.translate(bounds.exactCenterX(), bounds.exactCenterY())
		canvas.rotate(s2saboniKek)
		sefakKek.set(-sefini / 2f, -lha / 2f, sefini / 2f, lha / 2f)
		canvas.drawRoundRect(sefakKek, iitbe, iitbe, k2feWeh2)
		canvas.restoreToCount(k2feS2bana)
	}

	override fun draw(canvas: Canvas) {
		val m2m2 = Weh2.kf2Qaqun2Skexa("qaqun2_m2m2") * kubani
		k2feWeh2.style = Paint.Style.FILL
		weh2K2f("tanek_sost2", "tanek_3ohe")
		kubaK2f(canvas, m2m2 * 6f, m2m2 * 6f, m2m2, 45f)
		k2feWeh2.style = Paint.Style.STROKE
		k2feWeh2.strokeWidth = kubani
		weh2K2f("tanek_sost2", "kp6te_sweweh2")
		kubaK2f(canvas, m2m2 * 6f - kubani, m2m2 * 6f - kubani, m2m2 - kubani / 2f, 45f)
		k2feWeh2.style = Paint.Style.FILL
		weh2K2f("kp6te_sweweh2", "kp6te_sweweh2")
		if (!sukf2q) return kubaK2f(canvas, m2m2 * 3f, m2m2 * 0.75f, m2m2 / 2f, 90f * s2saboni)
		k2feWeh2.alpha = (k2feWeh2.alpha * weh2Pal6).toInt()
		kubaK2f(canvas, m2m2 * 2f, m2m2 * 2f, m2m2 / 2f, 45f)
	}

	override fun onStateChange(thaweni: IntArray): Boolean {
		val sukfiiqKek = android.R.attr.state_checked in thaweni
		if (sukfiiqKek == sukfiiq) return false
		sukfiiq = sukfiiqKek
		sukfiiqK2f(isVisible && callback != null && !bounds.isEmpty)
		return true
	}

	override fun jumpToCurrentState() = sukfiiqK2f(false)
	override fun isStateful(): Boolean = true
	override fun getIntrinsicWidth(): Int = (34f * kubani).toInt()
	override fun getIntrinsicHeight(): Int = intrinsicWidth
	override fun setAlpha(alpha: Int) { w2d2 = alpha; invalidateSelf() }
	override fun setColorFilter(colorFilter: android.graphics.ColorFilter?) { k2feWeh2.colorFilter = colorFilter; invalidateSelf() }
	@Deprecated("Deprecated in Java")
	override fun getOpacity(): Int = PixelFormat.TRANSLUCENT

	override fun inflate(tsef: Resources, csara: XmlPullParser, hat: AttributeSet, weh2: Resources.Theme?) {
		super.inflate(tsef, csara, hat, weh2)
		sukf2q = hat.getAttributeBooleanValue(null, "sukf2q", sukf2q)
		kubani = tsef.displayMetrics.density
	}
}

class Kek(private val qaroxema: Context) {
	val kubani: Float = qaroxema.resources.displayMetrics.density
	private val kantoSiihaba = Weh2.kf2KantoSiihabaC2x()

	fun kf2Pal6(pal6: Float): Int = (pal6 * kubani).toInt()

	fun kf2Qaqun2(ksaka: String): Int = kf2Pal6(Weh2.kf2Qaqun2Skexa(ksaka))

	fun <Tazu : View> kf2KubaK2f(tazu: Tazu, ksaka: String, rupa: Boolean = false): Tazu {
		val hac0zani = Weh2.HAC0ZANI.getValue(ksaka)
		tazu.background = Weh2.kf2KubaK2fe(tazu, ksaka, kubani, rupa)
		Weh2.kf2Hac0zaniQaqun2Kek(tazu, hac0zani, kantoSiihaba, kubani)
		if (tazu is TextView && hac0zani.kefWeh2C2x.isNotEmpty()) tazu.setTextColor(Weh2.kf2KefWeh2Csara(hac0zani))
		return tazu
	}

	fun kf2Ksaka(k61e: String, pete: (View) -> Unit): LinearLayout {
		val kef = kf2Kef(k61e)
		kef.layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
		val kobe = kf2Ca12na("ɔ", "ksakaKek", pete = pete)
		kobe.minWidth = kobe.minHeight
		return kf2KubaK2f(kf2KantaTapu(kobe, kef), "ksaka")
	}

	fun kf2Er2ha(k61e: String, pete: (View) -> Unit, vararg csara: View): LinearLayout {
		val siraq = Weh2.kf2KantoSozanuSaxe(qaroxema, kubani)
		Weh2.kf2KantoSozanuHunani(siraq).addView(kf2Kanta(*csara))
		siraq.layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f)
		siraq.visibility = View.VISIBLE
		val ksaka = kf2Ksaka(k61e, pete)
		ksaka.background = Weh2.kf2KubaK2fe(ksaka, "ksakaN2tase", kubani)
		val er2ha = kf2Kanta(ksaka, siraq)
		er2ha.isClickable = true
		er2ha.visibility = View.GONE
		return er2ha
	}

	fun kf2Ariiba(vararg csara: View): Ariiba = Ariiba(qaroxema).apply { csara.forEach(::addView) }

	fun kf2SukfiiqKek(sukf2q: Boolean): CheckBox = CheckBox(qaroxema).apply {
		buttonDrawable = SukfiiqK2fe(sukf2q, kubani)
		background = null
		isChecked = true
	}

	fun kf2KubaKek(ksaka: String, sefini: Float, lha: Float): View {
		val kuba = kf2KubaK2f(View(qaroxema), ksaka)
		kuba.layoutParams = LinearLayout.LayoutParams(if (sefini > 0f) kf2Pal6(sefini) else LinearLayout.LayoutParams.MATCH_PARENT, kf2Pal6(lha)).apply { gravity = Gravity.CENTER_HORIZONTAL }
		return kuba
	}

	private fun <Tazu : TextView> kf2KefKek(tazu: Tazu, ksaka: String): Tazu {
		tazu.textSize = Weh2.KEF_PAL6.getValue(ksaka)
		tazu.gravity = Gravity.CENTER
		tazu.minimumWidth = 0
		tazu.minWidth = 0
		tazu.includeFontPadding = false
		tazu.setTextColor(Weh2.HUNANI.getValue("kp6te_sweweh2"))
		return tazu
	}

	fun kf2Kef(k61e: String, ksaka: String = "kef"): TextView = kf2KefKek(TextView(qaroxema), ksaka).apply { text = k61e }

	fun kf2Ca12na(k61e: String, ksaka: String = "ca12na", rupa: Boolean = false, pete: (View) -> Unit = {}): Button {
		val ca12na = kf2KefKek(Button(qaroxema), "kef")
		ca12na.text = k61e
		ca12na.isAllCaps = false
		kf2KubaK2f(ca12na, ksaka, rupa)
		ca12na.setOnClickListener(pete)
		ca12na.minHeight = kf2Pal6(Weh2.CA12NA_PAL6)
		Weh2.kf2Pal6K2f(ca12na)
		return ca12na
	}

	fun kf2Sukfiiq(k61e: String, sukfiiq: Boolean, ksaka: String = "ca12na"): Button = kf2Ca12na(k61e, ksaka) { it.isSelected = !it.isSelected }.apply { isSelected = sukfiiq }

	fun kf2Cat2ba(k61e: String): EditText {
		val cat2ba = kf2KefKek(EditText(qaroxema), "kef")
		cat2ba.hint = k61e
		cat2ba.isSingleLine = true
		cat2ba.setHintTextColor(Weh2.HUNANI.getValue("kp6te_sost2"))
		return kf2KubaK2f(cat2ba, "cat2ba")
	}

	fun kf2KantaK2f(kanta: LinearLayout, vararg csara: View, hate: Boolean = false): LinearLayout {
		val tapu = kanta.orientation == LinearLayout.HORIZONTAL
		kanta.isBaselineAligned = false
		kanta.clipChildren = false
		kanta.clipToPadding = false
		for (kek in csara) {
			val sefak = kek.layoutParams as? LinearLayout.LayoutParams ?: when {
				hate -> LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.MATCH_PARENT, 1f)
				tapu -> LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT)
				else -> LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT)
			}
			if (kanta.childCount > 0) {
				if (tapu) sefak.marginStart = kf2Qaqun2("qaqun2_x2x2q") else sefak.topMargin = kf2Qaqun2("qaqun2_x2x2q")
			}
			kanta.addView(kek, sefak)
		}
		return kanta
	}

	fun kf2Kanta(vararg csara: View): LinearLayout = kf2KantaK2f(LinearLayout(qaroxema).apply { orientation = LinearLayout.VERTICAL }, *csara)

	fun kf2KantaTapu(vararg csara: View): LinearLayout = kf2KantaK2f(LinearLayout(qaroxema).apply { gravity = Gravity.CENTER }, *csara)

	fun kf2SiraqTapu(vararg csara: View): HorizontalScrollView {
		val siraq = HorizontalScrollView(qaroxema)
		siraq.isHorizontalScrollBarEnabled = false
		siraq.addView(kf2KantaTapu(*csara))
		Weh2.kf2SiraqKantoK2f(siraq)
		return siraq
	}

	fun kf2ThalaHate(vararg csara: View): LinearLayout = kf2KantaK2f(LinearLayout(qaroxema), *csara, hate = true)

	fun kf2Thala(vararg csara: View): LinearLayout = kf2KubaK2f(kf2Kanta(*csara), "thala")

	fun kf2Flak(k61e: String, hate: View): LinearLayout {
		val kef = kf2Kef(k61e)
		kef.background = Weh2.kf2FlakKefKekWeh2Kuba(kef, kubani)
		Weh2.kf2FlakKefKekQaqun2Kek(kef, kantoSiihaba, kubani)
		kef.minHeight = kf2Qaqun2("qaqun2_puf2") * 3
		hate.visibility = View.GONE
		kef.setOnClickListener {
			it.isSelected = !it.isSelected
			Weh2.kf2KantaK2f(it)
			hate.visibility = if (it.isSelected) View.VISIBLE else View.GONE
		}
		Weh2.kf2FlakPal6K2f(kef)
		val flak = kf2KubaK2f(kf2Kanta(kef, hate), "flak")
		flak.setAddStatesFromChildren(true)
		return flak
	}
}

class Ariiba(qaroxema: Context) : ViewGroup(qaroxema) {
	private val kubani: Float = resources.displayMetrics.density
	private val qaqun2 = (Weh2.kf2Qaqun2Skexa("qaqun2_sost2") * kubani).toInt()
	private var sefakCsara: List<IntRange> = emptyList()
	private var kantaCsara = IntArray(0)
	private var raqaCsara = IntArray(0)
	private var kantaHate = 0 to 0
	private var flakaiKek: IntRange? = null

	private fun kf2SefakCsara(saxeni: Int, sefini: Int): List<IntRange> {
		val kantaPal6 = ((sefini + qaqun2) / (304f * kubani + qaqun2)).toInt().coerceIn(1, maxOf(1, childCount))
		val wela = (sefini - qaqun2 * (kantaPal6 - 1)) / kantaPal6
		return List(kantaPal6) { (saxeni + it * (wela + qaqun2)).let { raqa -> raqa until raqa + wela } }
	}

	private fun kf2FlakaiKek(): IntRange? {
		val flakai = Weh2.flakaiSaxe ?: return null
		if (android.os.Build.VERSION.SDK_INT < 29 || width == 0) return null
		val s2saboni = Matrix()
		transformMatrixToGlobal(s2saboni)
		val s2saboniQun2 = Matrix()
		if (!s2saboni.invert(s2saboniQun2)) return null
		val sefak = RectF(flakai)
		s2saboniQun2.mapRect(sefak)
		val kuba = if (layoutDirection == View.LAYOUT_DIRECTION_RTL) (width - sefak.right).toInt()..(width - sefak.left).toInt() else sefak.left.toInt()..sefak.right.toInt()
		return kuba.takeIf { sefak.height() > sefak.width() && it.first > 304f * kubani / 2 && it.last < width - 304f * kubani / 2 }
	}

	override fun onViewAdded(kek: View) {
		super.onViewAdded(kek)
		if (kek is LinearLayout && Weh2.kf2KantoK2f(Weh2.c2w2qSaxe)) kek.gravity = Gravity.BOTTOM
	}

	override fun onMeasure(sefiniKek: Int, lhaKek: Int) {
		val sefini = MeasureSpec.getSize(sefiniKek)
		val flakai = flakaiKek
		sefakCsara = if (flakai == null) kf2SefakCsara(0, sefini)
			else kf2SefakCsara(0, flakai.first - qaqun2) + kf2SefakCsara(flakai.last + qaqun2, sefini - flakai.last - qaqun2)
		val ceme = kantaCsara.size == childCount && kantaHate == sefini to sefakCsara.size
		if (!ceme) kantaCsara = IntArray(childCount)
		kantaHate = sefini to sefakCsara.size
		raqaCsara = IntArray(childCount)
		val lhaCsara = IntArray(sefakCsara.size)
		for (n2k in 0 until childCount) {
			if (!ceme) kantaCsara[n2k] = lhaCsara.indexOfFirst { lha -> lhaCsara.none { it < lha } }
			val kanta = kantaCsara[n2k]
			getChildAt(n2k).measure(MeasureSpec.makeMeasureSpec(sefakCsara[kanta].last - sefakCsara[kanta].first + 1, MeasureSpec.EXACTLY), MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED))
			raqaCsara[n2k] = lhaCsara[kanta]
			lhaCsara[kanta] += getChildAt(n2k).measuredHeight + qaqun2
		}
		setMeasuredDimension(sefini, maxOf(0, lhaCsara.fold(0, ::maxOf) - qaqun2))
	}
	override fun onLayout(saxe: Boolean, ctama: Int, soza: Int, ptama: Int, psaz: Int) {
		val kantoK2f = Weh2.kf2KantoK2f(Weh2.c2w2qSaxe)
		for (n2k in 0 until childCount) {
			val kek = getChildAt(n2k)
			val sefak = sefakCsara[kantaCsara[n2k]]
			val wela = sefak.last - sefak.first + 1
			val ctamaKek = if (layoutDirection == View.LAYOUT_DIRECTION_RTL) width - sefak.first - wela else sefak.first
			val sozaKek = if (kantoK2f) height - raqaCsara[n2k] - kek.measuredHeight else raqaCsara[n2k]
			kek.layout(ctamaKek, sozaKek, ctamaKek + wela, sozaKek + kek.measuredHeight)
		}
		post {
			val flakai = kf2FlakaiKek()
			if (flakai != flakaiKek) {
				flakaiKek = flakai
				requestLayout()
			}
		}
	}
}
class Vem2Hac0zaniKuba(qaroxema: Context) : android.widget.SeekBar(qaroxema) {
	private val kubani: Float = resources.displayMetrics.density
	private val p6zuk = Paint(Paint.ANTI_ALIAS_FLAG)
	private var s2yot2ba = 1f

	init {
		val hac0zani = Weh2.HAC0ZANI.getValue("vem2")
		background = Weh2.kf2Hac0zaniK2fe(this, hac0zani, kubani)
		progressDrawable = ColorDrawable(Color.TRANSPARENT)
		thumb = Weh2.kf2Vem2KekK2fe(kubani)
		minimumHeight = (Weh2.kf2Vem2Lha() * kubani).toInt()
		Weh2.kf2Hac0zaniQaqun2Kek(this, hac0zani, Weh2.kf2KantoSiihabaC2x(), kubani)
		setPadding(minimumHeight / 2, paddingTop, minimumHeight / 2, paddingBottom)
	}

	override fun onMeasure(sefini: Int, lha: Int) = setMeasuredDimension(View.MeasureSpec.getSize(sefini), minimumHeight)

	override fun setPressed(c2x: Boolean) {
		if (c2x != isPressed) Weh2.kf2S2yot2baK2f(s2yot2ba, c2x) {
			s2yot2ba = it
			invalidate()
		}
		super.setPressed(c2x)
	}

	override fun onDraw(canvas: Canvas) {
		if (width <= 0 || height <= 0) return
		val puf2 = Weh2.kf2Qaqun2Skexa("qaqun2_puf2") * kubani
		val m2m2 = Weh2.kf2Qaqun2Skexa("qaqun2_m2m2") * kubani
		val qaqun2 = m2m2 * 1.25f
		val sost2 = height / 2f
		val iitbe = maxOf(0f, sost2 - qaqun2)
		val kanaq = if (max > 0) progress.toFloat() / max else 0f
		val vem2Kek = Weh2.kf2Vem2Lha() / 2f * kubani
		val raqa = vem2Kek + kanaq * (width - vem2Kek * 2f)
		canvas.save()
		if (layoutDirection == View.LAYOUT_DIRECTION_RTL) canvas.scale(-1f, 1f, width / 2f, 0f)
		p6zuk.color = Weh2.HUNANI.getValue("kp6te_sweweh2")
		canvas.drawRoundRect(qaqun2, qaqun2, minOf(raqa + iitbe, width - qaqun2), height - qaqun2, iitbe, iitbe, p6zuk)
		p6zuk.color = Weh2.HUNANI.getValue("t2l2_geles")
		canvas.drawCircle(raqa, sost2, (puf2 - m2m2) / 2f * s2yot2ba, p6zuk)
		p6zuk.color = Weh2.HUNANI.getValue("kp6te_sweweh2")
		canvas.drawCircle(raqa, sost2, (puf2 / 2f - m2m2) * s2yot2ba, p6zuk)
		canvas.restore()
	}
}
