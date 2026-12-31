package com.example.haxes2bana

// ⟪ ſ͕ɭɜ ı],ᴜ 🧩 ⟫
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.TweenSpec
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.State
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlurEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Outline
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.TileMode
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.graphics.drawscope.ContentDrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.node.GlobalPositionAwareModifierNode
import androidx.compose.ui.node.ModifierNodeElement
import androidx.compose.ui.node.TraversableNode
import androidx.compose.ui.node.findNearestAncestor
import androidx.compose.ui.node.requireDensity
import androidx.compose.ui.node.requireLayoutCoordinates
import androidx.compose.ui.platform.InspectorInfo
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import androidx.compose.ui.unit.toSize

private val HAGA_KEK = "liga, clig, dlig, hlig, calt"
private val K2F_FKABE = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
private val TsijeSak = staticCompositionLocalOf { false }
private val SukfiiqSak = compositionLocalOf { false }

private class CaxemaSak(val tahaq: GraphicsLayer) {
	var raqa by mutableStateOf(Offset.Zero)
}

private val CaxemaSaxe = compositionLocalOf<CaxemaSak?> { null }

fun <Pal6> kf2Pse12(pse12: String): TweenSpec<Pal6> = tween(Weh2.PSE12.getValue(pse12).toInt(), easing = K2F_FKABE)

fun kf2Qaqun2(ksaka: String): Dp = Weh2.kf2Qaqun2Skexa(ksaka).dp

@Composable
fun kf2Weh2(ksaka: String): Color = Color(Weh2.kf2SkexaWeh2(ksaka, TsijeSak.current))

// ⟨ ֭ſɭᴜ ı],ɔ 🎨 ⟩
@Composable
fun Weh2Kanta(tsije: Boolean = !isSystemInDarkTheme(), haga: FontFamily = FontFamily.Default, kanta: @Composable () -> Unit) {
	val weh2Csara = remember(tsije) {
		fun weh2(ksaka: String) = Color(Weh2.kf2SkexaWeh2(ksaka, tsije))
		val geles = weh2("t2l2_geles")
		val kef = weh2("kp6te_sweweh2")
		val kefSost2 = weh2("kp6te_sost2")
		val c2c2he = weh2("tanek_c2c2he").compositeOver(geles)
		val sost2 = weh2("tanek_sost2").compositeOver(geles)
		val tl6he = weh2("tanek_3ohe").compositeOver(geles)
		(if (tsije) lightColorScheme() else darkColorScheme()).copy(
			primary = kef, onPrimary = geles, primaryContainer = tl6he, onPrimaryContainer = kef,
			secondary = kefSost2, onSecondary = geles, secondaryContainer = tl6he, onSecondaryContainer = kef,
			tertiary = kefSost2, onTertiary = geles, tertiaryContainer = sost2, onTertiaryContainer = kef,
			background = geles, onBackground = kef, surface = geles, onSurface = kef,
			surfaceVariant = sost2, onSurfaceVariant = kefSost2, surfaceTint = Color.Transparent,
			surfaceContainerLowest = geles, surfaceContainerLow = c2c2he, surfaceContainer = c2c2he,
			surfaceContainerHigh = sost2, surfaceContainerHighest = tl6he,
			inverseSurface = kef, inverseOnSurface = geles, inversePrimary = geles,
			outline = tl6he, outlineVariant = sost2,
		)
	}
	val k61eCsara = remember(haga) {
		fun kef(ksaka: String) = kf2K61eK2f(ksaka, haga)
		Typography(
			displayLarge = kef("ksaka"), displayMedium = kef("ksaka"), displaySmall = kef("kp6te"),
			headlineLarge = kef("ksakap2sa"), headlineMedium = kef("ksakap2sa"), headlineSmall = kef("ksakap2sa"),
			titleLarge = kef("ksakat2xa"), titleMedium = kef("ksakat2xa"), titleSmall = kef("kef"),
			bodyLarge = kef("kef"), bodyMedium = kef("kef"), bodySmall = kef("niitanu"),
			labelLarge = kef("kef"), labelMedium = kef("niitanu"), labelSmall = kef("niitanu"),
		)
	}
	MaterialTheme(colorScheme = weh2Csara, typography = k61eCsara) {
		CompositionLocalProvider(
			TsijeSak provides tsije,
			LocalContentColor provides weh2Csara.onSurface,
			LocalTextStyle provides k61eCsara.bodyLarge,
			content = kanta,
		)
	}
}

private fun kf2K61eK2f(ksaka: String, haga: FontFamily) = TextStyle(
	fontFamily = haga,
	fontSize = Weh2.KEF_PAL6.getValue(ksaka).sp,
	lineHeight = 1.25.em,
	fontFeatureSettings = HAGA_KEK,
)

// ⟨ ſᶘɹ ɭʃᴜ }ʃꞇ 📐 ⟩
data class IitbeK2fe(private val iitbe: String, private val iitbeC2x: String = iitbe, private val saxeK2f: State<Float>? = null) : Shape {
	override fun createOutline(size: Size, layoutDirection: LayoutDirection, density: Density): Outline {
		val saxe = saxeK2f?.value ?: 0f
		val saxeniCsara = Weh2.kf2IitbeCsara(iitbe, size.width, size.height, density.density)
		val tlakakCsara = if (saxe == 0f) saxeniCsara else Weh2.kf2IitbeCsara(iitbeC2x, size.width, size.height, density.density)
		fun iitbe(n2k: Int) = CornerRadius(saxeniCsara[n2k] + (tlakakCsara[n2k] - saxeniCsara[n2k]) * saxe)
		return Outline.Rounded(RoundRect(0f, 0f, size.width, size.height, iitbe(0), iitbe(2), iitbe(4), iitbe(6)))
	}
}

@Composable
fun kf2Iitbe(iitbe: String, iitbeC2x: String, c2x: Boolean, pse12: String = "pse12_m2m2"): Shape = IitbeK2fe(iitbe, iitbeC2x, animateFloatAsState(if (c2x) 1f else 0f, kf2Pse12(pse12), label = "iitbe"))

@Composable
fun kf2Iitbe(ksaka: String, c2x: Boolean = false): Shape {
	val hac0zani = Weh2.HAC0ZANI.getValue(ksaka)
	return kf2Iitbe(hac0zani.iitbe, hac0zani.iitbeC2x.ifEmpty { hac0zani.iitbe }, c2x)
}

fun kf2Hac0zaniQaqun2(ksaka: String): PaddingValues {
	val hac0zani = Weh2.HAC0ZANI.getValue(ksaka)
	return PaddingValues(kf2Qaqun2(hac0zani.qaqun2SakSaxeni), kf2Qaqun2(hac0zani.qaqun2S2banaSaxeni), kf2Qaqun2(hac0zani.qaqun2SakTlakak), kf2Qaqun2(hac0zani.qaqun2S2banaTlakak))
}

@Composable
fun kf2KefWeh2(ksaka: String, c2x: Boolean = false): Color {
	val hac0zani = Weh2.HAC0ZANI.getValue(ksaka)
	val weh2 by animateColorAsState(kf2Weh2((if (c2x) hac0zani.kefWeh2C2x else "").ifEmpty { hac0zani.kefWeh2 }), kf2Pse12("pse12_m2m2"), label = "kefWeh2")
	return weh2
}

@Composable
fun Modifier.kf2Hac0zaniK2fe(ksaka: String, c2x: Boolean = false, n2tase: Boolean = false, iitbe: Shape = kf2Iitbe(ksaka, c2x), kek: Boolean = false, pse12: String = "pse12_m2m2"): Modifier {
	val hac0zani = Weh2.HAC0ZANI.getValue(ksaka)
	val weh2 = animateColorAsState(kf2Weh2((if (c2x) hac0zani.weh2C2x else "").ifEmpty { hac0zani.weh2 }), kf2Pse12(pse12), label = "weh2")
	val catu5ek = Weh2.CATU5EK.getValue((if (c2x) hac0zani.catu5ekC2x else "").ifEmpty { hac0zani.catu5ek })
	val catu5ekWeh2 = animateColorAsState(kf2Weh2(catu5ek.weh2), kf2Pse12(pse12), label = "catu5ek")
	return kf2IitbeK2fe(ksaka, iitbe, catu5ek.pal6.dp, catu5ekWeh2, kek, n2tase, if (n2tase) null else weh2).then(if (n2tase) Modifier.kf2Ch2ni().drawBehind { drawRect(weh2.value) } else Modifier)
}

@Composable
private fun Modifier.kf2IitbeK2fe(ksaka: String, iitbe: Shape, catu5ekPal6: Dp, catu5ekWeh2: State<Color>?, kek: Boolean, tahaqKek: Boolean = false, weh2: State<Color>? = null): Modifier {
	val sak = remember(ksaka, kek) { SiraqSak(null, ksaka, kek) }
	return kf2SiraqSefak(sak).drawWithCache {
		val iitbeKek = sak.iitbeK2f(iitbe.createOutline(size, layoutDirection, this), size)
		val pal6 = catu5ekPal6.toPx()
		val tahaq = Path().apply { addRoundRect(iitbeKek) }
		val catu5ek = Path().apply { addRoundRect(iitbeKek.kf2Qun2(pal6 / 2)) }
		val siihaba = sak.s2bana != null || sak.sak != null
		val tahaqCsara = if (tahaqKek || siihaba && kek) iitbeKek.kf2TahaqCsara() else null
		onDrawWithContent {
			if (weh2 != null) drawPath(tahaq, weh2.value)
			when {
				tahaqCsara != null -> {
					drawContext.canvas.save()
					tahaqCsara.forEach { drawContext.canvas.clipPath(it) }
					drawContent()
					drawContext.canvas.restore()
				}
				siihaba -> clipRect(iitbeKek.left, iitbeKek.top, iitbeKek.right, iitbeKek.bottom) { this@onDrawWithContent.drawContent() }
				else -> drawContent()
			}
			if (pal6 > 0f && catu5ekWeh2 != null) drawPath(catu5ek, catu5ekWeh2.value, style = Stroke(pal6))
		}
	}
}

private fun RoundRect.kf2TahaqCsara(): List<Path> {
	fun tahaq(topLeft: CornerRadius = CornerRadius.Zero, topRight: CornerRadius = CornerRadius.Zero, bottomRight: CornerRadius = CornerRadius.Zero, bottomLeft: CornerRadius = CornerRadius.Zero) =
		Path().apply { addRoundRect(RoundRect(left, top, right, bottom, topLeft, topRight, bottomRight, bottomLeft)) }
	if (setOf(topLeftCornerRadius, topRightCornerRadius, bottomRightCornerRadius, bottomLeftCornerRadius).size == 1) return listOf(Path().apply { addRoundRect(this@kf2TahaqCsara) })
	return listOf(tahaq(topLeft = topLeftCornerRadius), tahaq(topRight = topRightCornerRadius), tahaq(bottomRight = bottomRightCornerRadius), tahaq(bottomLeft = bottomLeftCornerRadius))
}

private fun RoundRect.kf2Qun2(qaqun2: Float): RoundRect {
	fun iitbe(iitbeKek: CornerRadius) = CornerRadius((iitbeKek.x - qaqun2).coerceAtLeast(0f))
	return RoundRect(left + qaqun2, top + qaqun2, right - qaqun2, bottom - qaqun2, iitbe(topLeftCornerRadius), iitbe(topRightCornerRadius), iitbe(bottomRightCornerRadius), iitbe(bottomLeftCornerRadius))
}

// ⟨ ſɭᴜ ſ̀ȷᴜ 📜 ⟩
private class SiraqSak(private val siraqTapu: Boolean?, private val ksaka: String, private val kek: Boolean, private val kef: (() -> TextLayoutResult?)? = null) {
	private val siihabaSaxe = FloatArray(8) { Float.NaN }
	private val siihabaCsara = arrayOfNulls<FloatArray>(2)
	private var sefini = Size.Zero
	private var kubani = 1f
	var s2bana by mutableStateOf<Weh2.SiraqKantoPal6?>(null)
		private set
	var sak by mutableStateOf<Weh2.SiraqKantoPal6?>(null)
		private set
	var kefSiihaba by mutableStateOf<FloatArray?>(null)
		private set

	fun kf2Qumu() {
		siihabaSaxe.fill(Float.NaN)
		siihabaCsara.fill(null)
		s2bana = null
		sak = null
		kefSiihaba = null
	}

	fun kf2Tsiizo(hat: SiraqSak?, raqa: Offset, sefiniKek: Size, kubaniKek: Float) {
		sefini = sefiniKek
		kubani = kubaniKek
		kf2TsiizoKek(hat, false, raqa.y, sefiniKek.height)
		kf2TsiizoKek(hat, true, raqa.x, sefiniKek.width)
	}

	private fun qaqun2(tapu: Boolean, psaz: Boolean): Float {
		val hac0zani = Weh2.HAC0ZANI[ksaka] ?: return 0f
		return kubani * Weh2.kf2Qaqun2Skexa(if (tapu) { if (psaz) hac0zani.qaqun2SakTlakak else hac0zani.qaqun2SakSaxeni } else if (psaz) hac0zani.qaqun2S2banaTlakak else hac0zani.qaqun2S2banaSaxeni)
	}

	private fun kf2TsiizoKek(hat: SiraqSak?, tapu: Boolean, soza: Float, lha: Float) {
		val n2k = if (tapu) 1 else 0
		val siihaba = hat?.siihabaCsara?.get(n2k)
		val saxeni = siihaba?.get(0) ?: Float.NEGATIVE_INFINITY
		val nekant2 = siihaba?.get(1) ?: Float.POSITIVE_INFINITY
		val saxeN2k = n2k * 4
		if (siihabaSaxe[saxeN2k] == soza && siihabaSaxe[saxeN2k + 1] == lha && siihabaSaxe[saxeN2k + 2] == saxeni && siihabaSaxe[saxeN2k + 3] == nekant2) return
		siihabaSaxe[saxeN2k] = soza
		siihabaSaxe[saxeN2k + 1] = lha
		siihabaSaxe[saxeN2k + 2] = saxeni
		siihabaSaxe[saxeN2k + 3] = nekant2
		if (siraqTapu != null) {
			siihabaCsara[n2k] = if (siraqTapu == tapu) floatArrayOf((saxeni - soza).coerceIn(0f, lha), (nekant2 - soza).coerceIn(0f, lha)) else siihaba?.let { floatArrayOf(saxeni - soza, nekant2 - soza) }
			return
		}
		val saxe = siihaba != null && lha > 0f && Weh2.SiraqKantoPal6.kf2SaxeK2f(soza, lha, saxeni, nekant2)
		if (!tapu && kef != null && (kef.invoke()?.lineCount ?: 0) > 1) {
			kefSiihaba = if (saxe) floatArrayOf(saxeni - soza, nekant2 - soza) else null
			s2bana = null
			return
		}
		val kanto = if (saxe) Weh2.SiraqKantoPal6(soza, lha, saxeni, nekant2, kubani * Weh2.kf2Qaqun2Skexa("qaqun2_puf2"), ksaka.isNotEmpty(), if (kek && ksaka.isNotEmpty()) qaqun2(tapu, false) + qaqun2(tapu, true) else -1f) else null
		if (tapu) sak = kanto else { s2bana = kanto; kefSiihaba = null }
		if (kek) return
		siihabaCsara[n2k] = kanto?.let {
			val csara = Weh2.kf2IitbeCsara(Weh2.HAC0ZANI.getValue(ksaka).iitbe, sefini.width, sefini.height, kubani)
			val iitbe = floatArrayOf(csara[0], csara[2], csara[4], csara[6])
			floatArrayOf(it.tsiizoSaxeni(iitbe, tapu, qaqun2(tapu, false)) - soza, it.tsiizoNekant2(iitbe, tapu, qaqun2(tapu, true)) - soza)
		}
	}

	fun iitbeK2f(outline: Outline, sefini: Size): RoundRect {
		val iitbe = (outline as? Outline.Rounded)?.roundRect ?: RoundRect(outline.bounds)
		val s2bana = s2bana
		val sak = sak
		if (s2bana == null && sak == null) return iitbe
		val csara = floatArrayOf(iitbe.topLeftCornerRadius.x, 0f, iitbe.topRightCornerRadius.x, 0f, iitbe.bottomRightCornerRadius.x, 0f, iitbe.bottomLeftCornerRadius.x, 0f)
		val sefiniSak = sak?.kantoLha ?: sefini.width
		val lhaS2bana = s2bana?.kantoLha ?: sefini.height
		s2bana?.iitbeK2f(floatArrayOf(csara[0], csara[2], csara[4], csara[6]), false, sefiniSak, csara)
		sak?.iitbeK2f(floatArrayOf(csara[0], csara[2], csara[4], csara[6]), true, lhaS2bana, csara)
		return RoundRect(Rect(Offset(sak?.kantoSoza ?: 0f, s2bana?.kantoSoza ?: 0f), Size(sefiniSak, lhaS2bana)), CornerRadius(csara[0]), CornerRadius(csara[2]), CornerRadius(csara[4]), CornerRadius(csara[6]))
	}
}

private class SiraqTazu(var sak: SiraqSak) : Modifier.Node(), TraversableNode, GlobalPositionAwareModifierNode {
	private var hat: SiraqTazu? = null
	override val traverseKey: Any get() = SiraqTazu

	override fun onAttach() {
		hat = findNearestAncestor()
	}
	override fun onDetach() {
		hat = null
		sak.kf2Qumu()
	}
	override fun onGloballyPositioned(coordinates: LayoutCoordinates) {
		val hat = hat?.takeIf { it.isAttached }
		val raqa = hat?.requireLayoutCoordinates()?.localPositionOf(coordinates.parentCoordinates ?: coordinates, Offset.Zero) ?: Offset.Zero
		sak.kf2Tsiizo(hat?.sak, raqa, coordinates.size.toSize(), requireDensity().density)
	}

	companion object
}

private data class SiraqTazuK2fe(private val sak: SiraqSak) : ModifierNodeElement<SiraqTazu>() {
	override fun create() = SiraqTazu(sak)
	override fun update(node: SiraqTazu) {
		node.sak = sak
	}
	override fun InspectorInfo.inspectableProperties() {
		name = "siraq"
	}
}

private fun Modifier.kf2SiraqSefak(sak: SiraqSak): Modifier = graphicsLayer {
	val kantoS2bana = sak.s2bana
	val kantoSak = sak.sak
	if (kantoS2bana == null && kantoSak == null) return@graphicsLayer
	val pal6 = (kantoS2bana?.pal6 ?: 1f) * (kantoSak?.pal6 ?: 1f)
	fun raqa(kanto: Weh2.SiraqKantoPal6?, lha: Float) = if (kanto == null) lha / 2f * (1f - pal6) else kanto.raqa + (kanto.kantoSoza + kanto.kantoLha / 2f) * (kanto.pal6 - pal6)
	transformOrigin = TransformOrigin(0f, 0f)
	scaleX = pal6
	scaleY = pal6
	alpha = pal6
	translationX = raqa(kantoSak, size.width)
	translationY = raqa(kantoS2bana, size.height)
}.then(SiraqTazuK2fe(sak))

@Composable
fun Modifier.kf2SiraqKek(): Modifier = kf2SiraqSefak(remember { SiraqSak(null, "", true) })

@Composable
fun Modifier.kf2SiraqKef(kef: () -> TextLayoutResult?): Modifier {
	val sak = remember { SiraqSak(null, "", true, kef) }
	return kf2SiraqSefak(sak).drawWithContent {
		val siihaba = sak.kefSiihaba
		val kefKek = kef()
		if (siihaba == null || kefKek == null) drawContent() else kf2SiraqKefK2f(kefKek, siihaba[0], siihaba[1])
	}.graphicsLayer()
}

private fun ContentDrawScope.kf2SiraqKefK2f(kef: TextLayoutResult, saxeni: Float, nekant2: Float) {
	if (nekant2 <= 0f || saxeni >= size.height) return
	var sost2Saxeni = Float.NaN
	var sost2Nekant2 = 0f
	for (vesefestaf in kef.getLineForVerticalPosition(saxeni)..kef.getLineForVerticalPosition(nekant2)) {
		val soza = kef.getLineTop(vesefestaf)
		val psaz = kef.getLineBottom(vesefestaf)
		if (!Weh2.SiraqKantoPal6.kf2SaxeK2f(soza, psaz - soza, saxeni, nekant2)) {
			if (sost2Saxeni.isNaN()) sost2Saxeni = soza
			sost2Nekant2 = psaz
			continue
		}
		val kanto = Weh2.SiraqKantoPal6(soza, psaz - soza, saxeni, nekant2, 0f, true, 0f)
		if (kanto.pal6 <= 0f) continue
		drawContext.canvas.saveLayer(Rect(-size.width, soza, size.width * 2f, psaz), Paint().apply { alpha = kanto.pal6 })
		withTransform({
			translate(0f, soza + kanto.raqa - soza * kanto.pal6)
			scale(kanto.pal6, kanto.pal6, Offset(size.width / 2f, 0f))
			clipRect(-size.width, soza, size.width * 2f, psaz)
		}) { this@kf2SiraqKefK2f.drawContent() }
		drawContext.canvas.restore()
	}
	if (!sost2Saxeni.isNaN()) clipRect(-size.width, sost2Saxeni, size.width * 2f, sost2Nekant2) { this@kf2SiraqKefK2f.drawContent() }
}

@Composable
fun Modifier.kf2SiraqTahaq(ksaka: String = "thala"): Modifier = kf2IitbeK2fe(ksaka, kf2Iitbe(ksaka), 0.dp, null, false, true)

@Composable
fun Modifier.kf2Siraq(tapu: Boolean = false): Modifier {
	val sak = remember(tapu) { SiraqSak(tapu, "", false) }
	return this then SiraqTazuK2fe(sak)
}

@Composable
fun Modifier.kf2SiraqCepu(siraqSaxe: ScrollState = rememberScrollState()): Modifier = kf2Siraq().verticalScroll(siraqSaxe)

@Composable
fun CaxemaKanta(modifier: Modifier = Modifier, kanta: @Composable BoxScope.() -> Unit, sozanu: @Composable BoxScope.() -> Unit) {
	val tahaq = rememberGraphicsLayer()
	val caxema = remember(tahaq) { CaxemaSak(tahaq) }
	Box(modifier) {
		Box(
			Modifier.matchParentSize().onGloballyPositioned { caxema.raqa = it.positionInRoot() }.drawWithContent {
				tahaq.record { this@drawWithContent.drawContent() }
				drawLayer(tahaq)
			},
			content = kanta,
		)
		CompositionLocalProvider(CaxemaSaxe provides caxema) { sozanu() }
	}
}

@Composable
private fun Modifier.kf2Ch2ni(): Modifier {
	val caxema = CaxemaSaxe.current
	val weh2 = kf2Weh2("t2l2_w2d2")
	val geles = kf2Weh2("t2l2_geles")
	if (caxema == null || android.os.Build.VERSION.SDK_INT < 31) return drawBehind { drawRect(geles) }
	val ch2ni = rememberGraphicsLayer()
	var raqa by remember { mutableStateOf(Offset.Zero) }
	return onGloballyPositioned { raqa = it.positionInRoot() }.drawBehind {
		val pal6 = 32.dp.toPx()
		ch2ni.renderEffect = BlurEffect(pal6, pal6, TileMode.Clamp)
		ch2ni.record { translate(caxema.raqa.x - raqa.x, caxema.raqa.y - raqa.y) { drawLayer(caxema.tahaq) } }
		drawRect(geles)
		drawLayer(ch2ni)
		drawRect(weh2)
	}
}

@Composable
private fun Modifier.kf2C2xPal6(c2x: Boolean, s2yot2ba: Float = 0.96875f, pse12: String = "pse12_m2m2"): Modifier {
	val pal6 by animateFloatAsState(if (c2x) s2yot2ba else 1f, kf2Pse12(pse12), label = "pal6")
	return graphicsLayer {
		scaleX = pal6
		scaleY = pal6
	}
}

// ⟨ ſɭɔʞ 🔤 ⟩
@Composable
fun Kef(
	k61e: String,
	modifier: Modifier = Modifier,
	ksaka: String = "kef",
	weh2: Color = Color.Unspecified,
	kantaPal6: Int = Int.MAX_VALUE,
) {
	val kefSaxe = remember { arrayOfNulls<TextLayoutResult>(1) }
	Text(
		text = k61e,
		modifier = modifier.kf2SiraqKef { kefSaxe[0] },
		color = weh2.takeIf { it != Color.Unspecified } ?: LocalContentColor.current,
		fontSize = Weh2.KEF_PAL6.getValue(ksaka).sp,
		lineHeight = 1.25.em,
		textAlign = TextAlign.Center,
		overflow = TextOverflow.Ellipsis,
		maxLines = kantaPal6,
		onTextLayout = { kefSaxe[0] = it },
	)
}

@Composable
fun KefHate(k61e: String, k61eSost2: String, modifier: Modifier = Modifier, kantaPal6: Int = 1) {
	Column(modifier, horizontalAlignment = Alignment.CenterHorizontally) {
		Kef(k61e, kantaPal6 = kantaPal6)
		if (k61eSost2.isNotEmpty()) Kef(k61eSost2, ksaka = "niitanu", weh2 = LocalContentColor.current.copy(alpha = 0.75f), kantaPal6 = kantaPal6)
	}
}

@Composable
fun SakKek(modifier: Modifier = Modifier) {
	Box(modifier.size(kf2Qaqun2("qaqun2_puf2") * 2, kf2Qaqun2("qaqun2_m2m2")).kf2Hac0zaniK2fe("sak", kek = true))
}

// ⟨ ſɟᴜ ſᶘɹ }ʃᴜ 🔘 ⟩
@Composable
fun Ca12na(
	pete: (() -> Unit)?,
	modifier: Modifier = Modifier,
	ksaka: String = "ca12na",
	sukfiiq: Boolean = false,
	n2tase: Boolean = false,
	kanta: @Composable RowScope.() -> Unit,
) {
	val hac0zani = Weh2.HAC0ZANI.getValue(ksaka)
	val saxeCsara = remember { MutableInteractionSource() }
	val c2xSaxe by saxeCsara.collectIsPressedAsState()
	val c2x = sukfiiq || c2xSaxe
	Row(
		modifier
			.kf2C2xPal6(c2xSaxe)
			.alpha(if (pete == null) 0.5f else 1f)
			.kf2Hac0zaniK2fe(ksaka, c2x, n2tase, kek = true)
			.selectable(sukfiiq, saxeCsara, null, pete != null, Role.Button) { pete?.invoke() }
			.defaultMinSize(hac0zani.pal6Sak.removeSuffix("px").toFloatOrNull()?.dp ?: Weh2.CA12NA_PAL6.dp, Weh2.CA12NA_PAL6.dp)
			.padding(kf2Hac0zaniQaqun2(ksaka)),
		horizontalArrangement = Arrangement.spacedBy(kf2Qaqun2(hac0zani.qaqun2), Alignment.CenterHorizontally),
		verticalAlignment = Alignment.CenterVertically,
	) {
		CompositionLocalProvider(
			LocalContentColor provides kf2KefWeh2(ksaka, c2x),
			TsijeSak provides (TsijeSak.current != (c2x && hac0zani.kefWeh2C2x.isNotEmpty())),
		) { kanta() }
	}
}

@Composable
fun Ca12na(
	k61e: String,
	pete: (() -> Unit)?,
	modifier: Modifier = Modifier,
	ksaka: String = "ca12na",
	sukfiiq: Boolean = false,
	n2tase: Boolean = false,
) = Ca12na(pete, modifier, ksaka, sukfiiq, n2tase) { Kef(k61e, kantaPal6 = 2) }

@Composable
fun K2feCa12na(
	k2fe: ImageVector,
	k61e: String,
	pete: (() -> Unit)?,
	modifier: Modifier = Modifier,
	ksaka: String = "ca12na",
	sukfiiq: Boolean = false,
	n2tase: Boolean = false,
) = Ca12na(pete, modifier, ksaka, sukfiiq, n2tase) { Icon(k2fe, k61e, Modifier.size(24.dp)) }

@Composable
fun Cat2ba(
	k61e: String,
	saxe: (String) -> Unit,
	modifier: Modifier = Modifier,
	kefSost2: String = "",
	n2tase: Boolean = false,
	saxeCsara: MutableInteractionSource = remember { MutableInteractionSource() },
	kobeHate: KeyboardOptions = KeyboardOptions.Default,
	kobePete: KeyboardActions = KeyboardActions.Default,
) {
	val c2x by saxeCsara.collectIsPressedAsState()
	val kef = kf2KefWeh2("cat2ba")
	BasicTextField(
		value = k61e,
		onValueChange = saxe,
		modifier = modifier.kf2Hac0zaniK2fe("cat2ba", c2x, n2tase, kek = true).defaultMinSize(minHeight = Weh2.CA12NA_PAL6.dp),
		interactionSource = saxeCsara,
		keyboardOptions = kobeHate,
		keyboardActions = kobePete,
		singleLine = true,
		textStyle = LocalTextStyle.current.copy(color = kef, fontSize = Weh2.KEF_PAL6.getValue("kef").sp, textAlign = TextAlign.Center),
		cursorBrush = SolidColor(kef),
		decorationBox = { kanta ->
			Box(Modifier.padding(kf2Hac0zaniQaqun2("cat2ba")), contentAlignment = Alignment.Center) {
				if (k61e.isEmpty()) Kef(kefSost2, Modifier.fillMaxWidth(), weh2 = kf2Weh2("kp6te_sost2"), kantaPal6 = 1)
				kanta()
			}
		},
	)
}

// ⟨ ɭʃᴜ̩ᴜ j͐ʃᴜ 🃏 ⟩
@Composable
fun Thala(
	modifier: Modifier = Modifier,
	ksaka: String = "thala",
	n2tase: Boolean = false,
	sukfiiq: Boolean = false,
	pete: (() -> Unit)? = null,
	kanta: @Composable ColumnScope.() -> Unit,
) {
	val sukfiiqKek = sukfiiq || SukfiiqSak.current
	val thala = if (sukfiiqKek) "sukf2qu_thala" else ksaka
	val iitbe = kf2Iitbe(Weh2.HAC0ZANI.getValue(ksaka).iitbe, Weh2.HAC0ZANI.getValue("sukf2qu_thala").iitbe, sukfiiqKek, "pse12_puf2")
	val saxeCsara = remember { MutableInteractionSource() }
	val c2x by saxeCsara.collectIsPressedAsState()
	Column(
		modifier
			.kf2C2xPal6(c2x)
			.kf2Hac0zaniK2fe(thala, n2tase = n2tase, iitbe = iitbe, pse12 = "pse12_puf2")
			.then(if (pete == null) Modifier else Modifier.selectable(sukfiiq, saxeCsara, null, true, Role.Button, pete))
			.padding(kf2Hac0zaniQaqun2(thala)),
		verticalArrangement = Arrangement.spacedBy(kf2Qaqun2(Weh2.HAC0ZANI.getValue(thala).qaqun2)),
		horizontalAlignment = Alignment.CenterHorizontally,
	) {
		CompositionLocalProvider(LocalContentColor provides kf2KefWeh2(thala), SukfiiqSak provides sukfiiqKek) { kanta() }
	}
}

@Composable
fun Ksaka(modifier: Modifier = Modifier, n2tase: Boolean = false, kanta: @Composable RowScope.() -> Unit) {
	Row(
		modifier.kf2Hac0zaniK2fe("ksaka", n2tase = n2tase).padding(kf2Hac0zaniQaqun2("ksaka")),
		horizontalArrangement = Arrangement.spacedBy(kf2Qaqun2("qaqun2_x2x2q"), Alignment.CenterHorizontally),
		verticalAlignment = Alignment.CenterVertically,
		content = kanta,
	)
}

@Composable
fun CakaxaKek(modifier: Modifier = Modifier, kanta: @Composable RowScope.() -> Unit) {
	Row(modifier.fillMaxWidth(), Arrangement.spacedBy(kf2Qaqun2("qaqun2_x2x2q")), Alignment.CenterVertically, kanta)
}

@Composable
fun SiraqTapu(modifier: Modifier = Modifier, kanta: @Composable RowScope.() -> Unit) {
	Row(modifier.kf2Siraq(true).horizontalScroll(rememberScrollState()), Arrangement.spacedBy(kf2Qaqun2("qaqun2_x2x2q")), Alignment.CenterVertically, kanta)
}

@Composable
fun SiraqKanta(
	modifier: Modifier = Modifier,
	psaz: Boolean = false,
	siraqSaxe: LazyListState = rememberLazyListState(),
	qaqun2: PaddingValues = PaddingValues(),
	kanta: LazyListScope.() -> Unit,
) {
	LazyColumn(
		modifier.kf2Siraq(),
		state = siraqSaxe,
		contentPadding = qaqun2,
		reverseLayout = psaz,
		verticalArrangement = Arrangement.spacedBy(kf2Qaqun2("qaqun2_x2x2q")),
		horizontalAlignment = Alignment.CenterHorizontally,
		content = kanta,
	)
}

// ⟨ }ʃɹ ɭʃᴜ }ʃw 🪟 ⟩
@Composable
fun SozanuK2f(saxe: Boolean, modifier: Modifier = Modifier, kanto: Alignment = Alignment.BottomCenter, kanta: @Composable () -> Unit) {
	val pal6 = remember { Animatable(0f) }
	var kantaSaxe by remember { mutableStateOf(false) }
	LaunchedEffect(saxe) {
		if (saxe) kantaSaxe = true
		withFrameNanos { }
		pal6.animateTo(if (saxe) 1f else 0f, kf2Pse12("pse12_sost2"))
		kantaSaxe = saxe
	}
	if (!saxe && !kantaSaxe) return
	val sefak = kanto.align(IntSize.Zero, IntSize(2, 2), LocalLayoutDirection.current).let { TransformOrigin(it.x / 2f, it.y / 2f) }
	Box(modifier.graphicsLayer {
		transformOrigin = sefak
		scaleX = pal6.value
		scaleY = pal6.value
		alpha = pal6.value
	}) { kanta() }
}

@Composable
fun Sozanu(
	saxe: Boolean,
	qun2: () -> Unit,
	modifier: Modifier = Modifier,
	ksaka: String = "",
	kanto: Alignment = Alignment.BottomCenter,
	kanta: @Composable ColumnScope.() -> Unit,
) {
	SozanuK2f(saxe, kanto = kanto) {
		Box(
			Modifier.fillMaxSize().pointerInput(qun2) { detectTapGestures { qun2() } }.safeDrawingPadding().padding(Weh2.kf2KantoSozanuQaqun2(1f).dp),
			contentAlignment = kanto,
		) {
			Column(
				modifier.widthIn(max = (Weh2.kf2KantoSozanuWelaKek()).dp).fillMaxWidth().pointerInput(Unit) { detectTapGestures { } },
				verticalArrangement = Arrangement.spacedBy(kf2Qaqun2("qaqun2_x2x2q")),
			) {
				if (ksaka.isNotEmpty()) Ksaka(Modifier.fillMaxWidth().defaultMinSize(minHeight = Weh2.CA12NA_PAL6.dp), true) { Kef(ksaka, kantaPal6 = 2) }
				Thala(Modifier.fillMaxWidth().weight(1f, false), "sozanu", true, kanta = kanta)
			}
		}
	}
}

@Composable
fun Flak(k61e: String, modifier: Modifier = Modifier, saxeni: Boolean = false, kanta: @Composable ColumnScope.() -> Unit) {
	var saxe by rememberSaveable { mutableStateOf(saxeni) }
	val saxeCsara = remember { MutableInteractionSource() }
	val c2x by saxeCsara.collectIsPressedAsState()
	val sakWeh2 = animateColorAsState(kf2Weh2(if (c2x || saxe) "tanek_3ohe" else "tanek_sost2"), kf2Pse12("pse12_m2m2"), label = "sak")
	Column(
		modifier
			.kf2Hac0zaniK2fe("flak", iitbe = kf2Iitbe("flak", c2x && !saxe))
			.animateContentSize(kf2Pse12("pse12_sost2"))
			.padding(kf2Hac0zaniQaqun2("flak")),
		verticalArrangement = Arrangement.spacedBy(kf2Qaqun2("qaqun2_x2x2q")),
		horizontalAlignment = Alignment.CenterHorizontally,
	) {
		Box(
			Modifier
				.fillMaxWidth()
				.kf2C2xPal6(c2x, 0.9375f, "pse12_sost2")
				.kf2IitbeK2fe("ca12na", kf2Iitbe("iitbe", "iitbe_c2q", c2x), 2.dp, sakWeh2, true)
				.toggleable(saxe, saxeCsara, null, role = Role.Button) { saxe = it }
				.defaultMinSize(minHeight = kf2Qaqun2("qaqun2_puf2") * 3)
				.padding(kf2Qaqun2("qaqun2_sost2")),
			contentAlignment = Alignment.Center,
		) { Kef(k61e) }
		if (saxe) kanta()
	}
}

@Composable
fun Vem2(pal6: Float, saxe: (Float) -> Unit, modifier: Modifier = Modifier, tlakak: () -> Unit = {}) {
	val saxeK2f by rememberUpdatedState(saxe)
	val tlakakK2f by rememberUpdatedState(tlakak)
	val kef = kf2Weh2("kp6te_sweweh2")
	val geles = kf2Weh2("t2l2_geles")
	val lha = Weh2.kf2Vem2Lha().dp
	var c2x by remember { mutableStateOf(false) }
	val s2yot2ba = animateFloatAsState(if (c2x) 1.25f else 1f, kf2Pse12("pse12_sost2"), label = "s2yot2ba")
	Canvas(
		modifier
			.fillMaxWidth()
			.height(lha)
			.kf2Hac0zaniK2fe("vem2", kek = true)
			.semantics {
				progressBarRangeInfo = ProgressBarRangeInfo(pal6, 0f..1f)
				setProgress { saxeK2f(it.coerceIn(0f, 1f)); tlakakK2f(); true }
			}
			.pointerInput(Unit) {
				detectTapGestures(onPress = { c2x = true; tryAwaitRelease(); c2x = false }) { saxeK2f(kf2Vem2Pal6(it.x, size.width, size.height)); tlakakK2f() }
			}
			.pointerInput(Unit) {
				detectHorizontalDragGestures(onDragStart = { c2x = true }, onDragEnd = { c2x = false; tlakakK2f() }, onDragCancel = { c2x = false }) { pete, _ ->
					c2x = true
					pete.consume()
					saxeK2f(kf2Vem2Pal6(pete.position.x, size.width, size.height))
				}
			},
	) {
		val qaqun2 = kf2Qaqun2("qaqun2_m2m2").toPx() * 1.25f
		val sost2 = size.height / 2
		val iitbe = sost2 - qaqun2
		val raqa = sost2 + pal6.coerceIn(0f, 1f) * (size.width - size.height)
		drawRoundRect(kef, Offset(qaqun2, qaqun2), Size(raqa + iitbe - qaqun2, size.height - qaqun2 * 2), CornerRadius(iitbe))
		drawCircle(geles, 6.dp.toPx() * s2yot2ba.value, Offset(raqa, sost2))
		drawCircle(kef, 4.dp.toPx() * s2yot2ba.value, Offset(raqa, sost2))
	}
}

private fun kf2Vem2Pal6(raqa: Float, sefini: Int, lha: Int): Float = ((raqa - lha / 2f) / (sefini - lha).coerceAtLeast(1)).coerceIn(0f, 1f)

@Composable
fun Cab6tem2(pal6: Float, modifier: Modifier = Modifier) {
	val saxe by animateFloatAsState(pal6.coerceIn(0f, 1f), kf2Pse12("pse12_puf2"), label = "cab6tem2")
	Box(modifier.fillMaxWidth().kf2Hac0zaniK2fe("cab6tem2", kek = true).padding(kf2Hac0zaniQaqun2("cab6tem2"))) {
		Box(Modifier.fillMaxWidth(saxe).height(12.dp).kf2Hac0zaniK2fe("cab6tem2Kek"))
	}
}

// ⟨ ſɟᴜ ſᶘɹ }ʃᴜ j͑ʃᴜ }ʃɜ j͑ʃᴜꞇ 🔷 ⟩
@Composable
fun SukfiiqKek(saxe: Boolean, sukf2q: Boolean = false, modifier: Modifier = Modifier) {
	val iitbe = RoundedCornerShape(kf2Qaqun2("qaqun2_m2m2"))
	val weh2 by animateColorAsState(kf2Weh2(if (saxe) "tanek_3ohe" else "tanek_sost2"), kf2Pse12("pse12_sost2"), label = "weh2")
	val sakWeh2 by animateColorAsState(kf2Weh2(if (saxe) "kp6te_sweweh2" else "tanek_sost2"), kf2Pse12("pse12_sost2"), label = "sak")
	val s2saboni by animateFloatAsState(if (saxe) 90f else 0f, kf2Pse12("pse12_puf2"), label = "s2saboni")
	val pal6 by animateFloatAsState(if (saxe) 1f else 0f, kf2Pse12("pse12_sost2"), label = "pal6")
	val kef = kf2Weh2("kp6te_sweweh2")
	Box(modifier.kf2SiraqKek().padding(5.dp).size(24.dp), contentAlignment = Alignment.Center) {
		Box(Modifier.matchParentSize().rotate(45f).clip(iitbe).drawBehind { drawRect(weh2) }.border(BorderStroke(1.dp, sakWeh2), iitbe))
		if (sukf2q) Box(Modifier.size(8.dp).rotate(45f).clip(RoundedCornerShape(2.dp)).drawBehind { drawRect(kef, alpha = pal6) })
		else Box(Modifier.size(12.dp, 3.dp).rotate(s2saboni).clip(RoundedCornerShape(2.dp)).drawBehind { drawRect(kef) })
	}
}

@Composable
fun AriibaKanta(modifier: Modifier = Modifier, m2m2: Dp = 304.dp, qaqun2Kek: String = "qaqun2_sost2", kanta: @Composable () -> Unit) {
	Layout(kanta, modifier) { csara, sefiniHat ->
		val qaqun2 = kf2Qaqun2(qaqun2Kek).roundToPx()
		val kantaPal6 = ((sefiniHat.maxWidth + qaqun2) / (m2m2.roundToPx() + qaqun2)).coerceIn(1, csara.size.coerceAtLeast(1))
		val wela = (sefiniHat.maxWidth - qaqun2 * (kantaPal6 - 1)) / kantaPal6
		val lhaCsara = IntArray(kantaPal6)
		val raqaCsara = csara.map { kek ->
			val kanta = lhaCsara.indices.minByOrNull { lhaCsara[it] } ?: 0
			val tahaq = kek.measure(Constraints.fixedWidth(wela))
			Triple(tahaq, kanta * (wela + qaqun2), lhaCsara[kanta]).also { lhaCsara[kanta] += tahaq.height + qaqun2 }
		}
		layout(sefiniHat.maxWidth, ((lhaCsara.maxOrNull() ?: 0) - qaqun2).coerceAtLeast(0)) {
			for ((tahaq, ctama, soza) in raqaCsara) tahaq.placeRelative(ctama, soza)
		}
	}
}
