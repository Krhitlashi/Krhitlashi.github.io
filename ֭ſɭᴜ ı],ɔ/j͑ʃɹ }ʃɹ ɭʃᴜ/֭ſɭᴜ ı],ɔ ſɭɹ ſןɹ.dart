// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import 'dart:math' show max, min, sqrt;
import 'dart:ui' show DisplayFeature, DisplayFeatureState, DisplayFeatureType, ImageFilter;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

enum C2w2q { horizontalTb, horizontalBt, verticalRl, verticalLr, sidewaysRl, sidewaysLr }
enum C2w2qS2bana { ltr, rtl }
enum T2l2 { qun2, tahaq, tahaqt2l2sai }
enum T2l2S2yot2ba { t2l2, kek }
enum Kanto { tapu, cepu }
enum KantoKek { sak, s2bana }
enum Soza { soza, psaz, ctamasai, ptamasai }
enum Sefak { saxeni, sost2, tlakak }

class C2w2qSiihaba {
	const C2w2qSiihaba(this.c2w2q, this.sakKanto, this.s2banaKanto, this.soza, this.psaz, this.saxeni, this.tlakak, this.s2saboni);
	final C2w2q c2w2q;
	final Kanto sakKanto;
	final Kanto s2banaKanto;
	final Soza soza;
	final Soza psaz;
	final Soza saxeni;
	final Soza tlakak;
	final int s2saboni;
}

class KantoSiihaba {
	const KantoSiihaba(this.c2w2q, this.s2bana, this.sakKanto, this.s2banaKanto, this.sakSaxeni, this.sakTlakak, this.s2banaSaxeni, this.s2banaTlakak, this.s2saboni);
	final C2w2q c2w2q;
	final C2w2qS2bana s2bana;
	final Kanto sakKanto;
	final Kanto s2banaKanto;
	final Soza sakSaxeni;
	final Soza sakTlakak;
	final Soza s2banaSaxeni;
	final Soza s2banaTlakak;
	final int s2saboni;
}

class Tsel2saiKantoSiihaba {
	const Tsel2saiKantoSiihaba({required this.sakSaxeni, required this.sakTlakak, required this.s2banaSaxeni, required this.s2banaTlakak});
	final double sakSaxeni;
	final double sakTlakak;
	final double s2banaSaxeni;
	final double s2banaTlakak;
}

const Map<C2w2q, C2w2qSiihaba> c2w2qSiihaba = <C2w2q, C2w2qSiihaba>{
	C2w2q.horizontalTb: C2w2qSiihaba(C2w2q.horizontalTb, Kanto.tapu, Kanto.cepu, Soza.ctamasai, Soza.ptamasai, Soza.soza, Soza.psaz, 0),
	C2w2q.horizontalBt: C2w2qSiihaba(C2w2q.horizontalBt, Kanto.tapu, Kanto.cepu, Soza.psaz, Soza.soza, Soza.ctamasai, Soza.ptamasai, 0),
	C2w2q.verticalRl: C2w2qSiihaba(C2w2q.verticalRl, Kanto.cepu, Kanto.tapu, Soza.soza, Soza.psaz, Soza.ptamasai, Soza.ctamasai, 90),
	C2w2q.verticalLr: C2w2qSiihaba(C2w2q.verticalLr, Kanto.cepu, Kanto.tapu, Soza.soza, Soza.psaz, Soza.ctamasai, Soza.ptamasai, 90),
	C2w2q.sidewaysRl: C2w2qSiihaba(C2w2q.sidewaysRl, Kanto.cepu, Kanto.tapu, Soza.soza, Soza.psaz, Soza.ptamasai, Soza.ctamasai, 90),
	C2w2q.sidewaysLr: C2w2qSiihaba(C2w2q.sidewaysLr, Kanto.cepu, Kanto.tapu, Soza.psaz, Soza.soza, Soza.ctamasai, Soza.ptamasai, 270),
};

class Catu5ek {
	const Catu5ek(this.pal6, this.weh2);

	final double pal6;
	final String weh2;
}

abstract class _SiraqKef extends RenderProxyBox {
	double saxeni = double.negativeInfinity;
	double nekant2 = double.infinity;
	bool tapu = false;
	double kf2Lha(Size pal6) => tapu ? pal6.width : pal6.height;
	double kf2Raqa(Offset raqa) => tapu ? raqa.dx : raqa.dy;
}

class _SiraqSakHat extends SingleChildRenderObjectWidget {
	const _SiraqSakHat({ required this.qaqun2, this.tapu = false, this.sozanu = false, required super.child });
	final EdgeInsets qaqun2;
	final bool tapu;
	final bool sozanu;
	@override
	RenderObject createRenderObject(BuildContext context) => _SiraqSakHatKuba(qaqun2, tapu, sozanu);
	@override
	void updateRenderObject(BuildContext context, covariant _SiraqSakHatKuba renderObject) => renderObject.qaqun2 = qaqun2;
}

class _SiraqSakHatKuba extends _SiraqKef {
	_SiraqSakHatKuba(this._qaqun2, bool tapu, this.sozanu) {
		this.tapu = tapu;
	}
	final bool sozanu;
	double kf2SozanuQaqun2(double raqa) {
		if (!sozanu || raqa <= 0) return 0;
		final double qaqun2 = Weh2.qaqun2['qaqun2_x2x2q']!;
		return Weh2.kf2SiraqIitbeQaqun2(Weh2.iitbe['iitbe']![2] * Weh2.qaqun2['qaqun2_puf2']!, qaqun2, raqa) - qaqun2;
	}
	EdgeInsets _qaqun2;
	set qaqun2(EdgeInsets saxe) {
		if (_qaqun2 == saxe) return;
		_qaqun2 = saxe;
		markNeedsPaint();
	}
	@override
	void paint(PaintingContext context, Offset offset) {
		final RenderObject? kuba = RenderAbstractViewport.maybeOf(this);
		if (kuba is RenderBox) {
			final double soza = kf2Raqa(MatrixUtils.transformPoint(getTransformTo(kuba), Offset.zero));
			saxeni = (tapu ? _qaqun2.left : _qaqun2.top) - soza;
			nekant2 = kf2Lha(kuba.size) - (tapu ? _qaqun2.right : _qaqun2.bottom) - soza;
			saxeni += kf2SozanuQaqun2(saxeni);
			nekant2 -= kf2SozanuQaqun2(kf2Lha(size) - nekant2);
		}
		super.paint(context, offset);
	}
}

class SiraqKek extends SingleChildRenderObjectWidget {
	const SiraqKek({ super.key, required super.child }) : _sak = null;
	const SiraqKek._(this._sak, { required super.child });
	final _IitbeSak? _sak;
	@override
	RenderObject createRenderObject(BuildContext context) => _SiraqKekKuba(_sak);
	@override
	void updateRenderObject(BuildContext context, covariant _SiraqKekKuba renderObject) => renderObject.sak = _sak;
}

class _SiraqKekKuba extends _SiraqKef {
	_SiraqKekKuba(this.sak);
	_IitbeSak? sak;
	_SiraqKef? p2sa;

	@override
	void attach(PipelineOwner owner) {
		super.attach(owner);
		RenderObject? kuba = parent;
		while (kuba != null && kuba is! _SiraqKef) kuba = kuba.parent;
		p2sa = kuba as _SiraqKef?;
	}

	@override
	void detach() {
		p2sa = null;
		super.detach();
	}

	@override
	void performLayout() {
		super.performLayout();
		final _Pal6K2fThaweni? thaweni = sak?.thaweni;
		if (thaweni?.pal6 == null || thaweni!.pal6 == size) return;
		WidgetsBinding.instance.addPostFrameCallback((_) => thaweni.kf2Pal6Saxe());
	}

	double kf2Soza() {
		double soza = 0;
		for (RenderObject kuba = this; !identical(kuba, p2sa); kuba = kuba.parent!) {
			final ParentData? sefak = kuba.parentData;
			if (sefak is BoxParentData) soza += kf2Raqa(sefak.offset);
		}
		return soza;
	}

	double kf2Qaqun2(List<double> iitbe, double raqa, bool psaz) {
		final double kek = iitbe[psaz ? (tapu ? 1 : 2) : 0];
		final double kekTol6 = iitbe[psaz ? (tapu ? 2 : 3) : (tapu ? 3 : 1)];
		return Weh2.kf2SiraqIitbeQaqun2(kek > kekTol6 ? kek : kekTol6, Weh2.qaqun2['qaqun2_sost2']!, raqa);
	}

	List<double> kf2Iitbe(_IitbeSak sak, double kantoLha, double m2m2, double pal6) {
		final double puf2 = Weh2.qaqun2['qaqun2_puf2']! * 4;
		final double puf2Kek = kf2Lha(size).clamp(0.0, puf2);
		final double wela = tapu ? size.height : size.width;
		final double sost2 = (kantoLha < wela ? kantoLha : wela) / 2;
		final double iitbePal6 = (puf2Kek > m2m2 ? (puf2Kek - kantoLha) / (puf2Kek - m2m2) : (1 - pal6) * 2).clamp(0.0, 1.0);
		final List<double> csara = sak.kefHaba && sak.k2feKek.length == 4 ? sak.k2feKek : Weh2.kf2IitbeS2bana(sak.saxeSkexa!, size.width, size.height, rupa: sak.saxeRupa);
		final List<double> iitbeHat = tapu ? [csara[0] + csara[1], csara[2] + csara[3]] : [csara[0] + csara[3], csara[1] + csara[2]];
		final double iitbeM2m2 = (kantoLha / (iitbeHat[0] > iitbeHat[1] ? iitbeHat[0] : iitbeHat[1])).clamp(0.0, 1.0);
		return csara.map((double iitbe) => iitbe * iitbeM2m2 + (sost2 - iitbe * iitbeM2m2) * iitbePal6 * iitbePal6).toList();
	}

	@override
	void paint(PaintingContext context, Offset offset) {
		final _SiraqKantoC2x? kantoSaxe = _SiraqKantoC2x.kantoC2x;
		_SiraqKantoC2x.kantoC2x = null;
		kf2SiraqKantoK2f(context, offset);
		_SiraqKantoC2x.kantoC2x = kantoSaxe;
	}

	void kf2SiraqKantoK2f(PaintingContext context, Offset offset) {
		saxeni = double.negativeInfinity;
		nekant2 = double.infinity;
		final _SiraqKef? p2sa = this.p2sa;
		tapu = p2sa?.tapu ?? false;
		final double lha = kf2Lha(size);
		if (p2sa == null || lha <= 0 || (p2sa.saxeni.isInfinite && p2sa.nekant2.isInfinite)) return super.paint(context, offset);
		final double soza = kf2Soza();
		final double kantoSaxeni = p2sa.saxeni - soza;
		final double kantoNekant2 = p2sa.nekant2 - soza;
		final double kekSaxeni = kantoSaxeni > 0 ? kantoSaxeni : 0;
		final double kekNekant2 = kantoNekant2 < lha ? kantoNekant2 : lha;
		final double kekLha = kekNekant2 - kekSaxeni;
		if (kekLha >= lha - 0.5) return super.paint(context, offset);
		final _IitbeSak? sak = this.sak;
		final bool kuba = sak?.saxeSkexa != null;
		if (sak != null && !kuba) {
			saxeni = kantoSaxeni;
			nekant2 = kantoNekant2;
			return super.paint(context, offset);
		}
		if (kekLha <= 0) return;
		final double puf2 = Weh2.qaqun2['qaqun2_puf2']!;
		final double m2m2 = !kuba && lha <= puf2 * 12 ? lha : (lha - (sak?.xez ?? false ? Weh2.qaqun2['qaqun2_sost2']! * 2 : lha)).clamp(lha.clamp(0.0, puf2 * 2), lha);
		final double pal6 = (kekLha / m2m2).clamp(0.0, 1.0);
		final double kantoLha = kekLha > m2m2 ? kekLha : m2m2;
		final double sost2 = (kekSaxeni + kekNekant2) / 2;
		final bool xez = sak?.xez ?? false;
		final double kantoSoza = xez ? (lha - kantoLha) / 2 : (sost2 - kantoLha / 2).clamp(0.0, lha - kantoLha);
		final Rect kanto = tapu ? Rect.fromLTWH(kantoSoza, 0, kantoLha, size.height) : Rect.fromLTWH(0, kantoSoza, size.width, kantoLha);
		final List<double>? iitbe = kuba ? kf2Iitbe(sak!, kantoLha, m2m2, pal6) : null;
		if (iitbe != null && !xez) {
			final double qaqun2Hat = kekLha / 4;
			if (kantoSaxeni > 0) saxeni = kekSaxeni + kf2Qaqun2(iitbe, kantoSaxeni, false).clamp(0.0, qaqun2Hat);
			if (kantoNekant2 < lha) nekant2 = kekNekant2 - kf2Qaqun2(iitbe, lha - kantoNekant2, true).clamp(0.0, qaqun2Hat);
		}
		final RRect? kantoKek = iitbe == null ? null : RRect.fromRectAndCorners(kanto, topLeft: Radius.circular(iitbe[0]), topRight: Radius.circular(iitbe[1]), bottomRight: Radius.circular(iitbe[2]), bottomLeft: Radius.circular(iitbe[3]));
		_SiraqKantoC2x.kantoC2x = _SiraqKantoC2x(size, kantoKek, needsCompositing ? pal6 : 1);
		void kekK2f(PaintingContext hac0zani, Offset raqa) {
			if (iitbe == null || kantoKek == null) {
				if (kantoLha >= lha) return super.paint(hac0zani, raqa);
				hac0zani.pushClipRect(needsCompositing, raqa, kanto, super.paint);
				return;
			}
			hac0zani.pushClipRRect(needsCompositing, raqa, kanto, kantoKek, super.paint);
		}
		final double raqaKek = sost2 - (kantoSoza + kantoLha / 2) * pal6;
		if (pal6 >= 1) return kekK2f(context, tapu ? offset.translate(raqaKek, 0) : offset.translate(0, raqaKek));
		final Matrix4 s2saboni = (tapu ? Matrix4.translationValues(raqaKek, size.height / 2 * (1 - pal6), 0) : Matrix4.translationValues(size.width / 2 * (1 - pal6), raqaKek, 0))..scaleByDouble(pal6, pal6, 1, 1);
		void s2yot2ba(PaintingContext hac0zani, Offset raqa) => hac0zani.pushTransform(needsCompositing, raqa, s2saboni, kekK2f);
		if (needsCompositing) return s2yot2ba(context, offset);
		context.canvas.saveLayer(offset & size, Paint()..color = Color.fromRGBO(0, 0, 0, pal6));
		s2yot2ba(context, offset);
		context.canvas.restore();
	}
}

class _SiraqKantoC2x {
	const _SiraqKantoC2x(this.pal6, this.kanto, this.kef);
	static _SiraqKantoC2x? kantoC2x;
	final Size pal6;
	final RRect? kanto;
	final double kef;
}

class _SiraqT2l2 extends SingleChildRenderObjectWidget {
	const _SiraqT2l2({ this.iitbe, required super.child });
	final BorderRadius? iitbe;
	@override
	RenderObject createRenderObject(BuildContext context) => _SiraqT2l2Kuba(iitbe);
	@override
	void updateRenderObject(BuildContext context, covariant _SiraqT2l2Kuba renderObject) => renderObject.iitbe = iitbe;
}

class _SiraqT2l2Kuba extends RenderProxyBox {
	_SiraqT2l2Kuba(this._iitbe);
	BorderRadius? _iitbe;
	set iitbe(BorderRadius? saxe) {
		if (_iitbe == saxe) return;
		_iitbe = saxe;
		markNeedsPaint();
	}
	@override
	void paint(PaintingContext context, Offset offset) {
		final _SiraqKantoC2x? kantoC2x = _SiraqKantoC2x.kantoC2x;
		final BorderRadius? iitbe = _iitbe;
		if (iitbe != null) {
			final Rect kuba = Offset.zero & size;
			context.pushClipRRect(needsCompositing, offset, kuba, (kantoC2x?.pal6 == size ? kantoC2x?.kanto : null) ?? iitbe.toRRect(kuba), super.paint);
		} else if (kantoC2x != null && kantoC2x.kef < 1) {
			context.pushOpacity(offset, (kantoC2x.kef * 255).round(), super.paint);
		} else {
			super.paint(context, offset);
		}
	}
}

class Haba extends BoxDecoration {
	const Haba({ super.color, super.border, super.borderRadius });
	@override
	BoxPainter createBoxPainter([VoidCallback? onChanged]) => _HabaK2f(this, super.createBoxPainter(onChanged));
}

class _HabaK2f extends BoxPainter {
	_HabaK2f(this.haba, this.p6zuk);
	final Haba haba;
	final BoxPainter p6zuk;
	@override
	void paint(Canvas canvas, Offset offset, ImageConfiguration configuration) {
		final _SiraqKantoC2x? kantoC2x = _SiraqKantoC2x.kantoC2x;
		final RRect? kanto = kantoC2x?.pal6 == configuration.size ? kantoC2x?.kanto?.shift(offset) : null;
		if (kanto == null) return p6zuk.paint(canvas, offset, configuration);
		final Color? weh2 = haba.color;
		if (weh2 != null) canvas.drawRRect(kanto, Paint()..color = weh2);
		final BoxBorder? catu5ek = haba.border;
		if (catu5ek != null) canvas.drawRRect(kanto.deflate(catu5ek.top.width / 2), catu5ek.top.toPaint());
	}
	@override
	void dispose() {
		p6zuk.dispose();
		super.dispose();
	}
}

class Pal6K2f extends StatefulWidget {
	const Pal6K2f({super.key, required this.k2fKek});
	final Widget Function(BuildContext, Size) k2fKek;
	@override
	State<Pal6K2f> createState() => _Pal6K2fThaweni();
}

class _Pal6K2fThaweni extends State<Pal6K2f> {
	Size? pal6;
	late final _IitbeSak iitbeSak = _IitbeSak(this);
	void kf2Pal6Saxe() {
		if (mounted) setState(() {});
	}
	@override
	void initState() {
		super.initState();
		Weh2.hac0zaniIitbeHac0zaniCsara.add(iitbeSak);
	}
	@override
	void dispose() {
		Weh2.hac0zaniIitbeHac0zaniCsara.remove(iitbeSak);
		super.dispose();
	}
	@override
	Widget build(BuildContext qaroxema) {
		return SiraqKek._(iitbeSak, child: Builder(builder: (qaroxema) {
			WidgetsBinding.instance.addPostFrameCallback((_) {
				if (!mounted) return;
				final k2f = qaroxema.findRenderObject();
				if (k2f is RenderBox && k2f.hasSize) {
					iitbeSak.kubaSiihaba = k2f;
					if (pal6 != k2f.size) {
						setState(() { pal6 = k2f.size; });
					}
				}
				Weh2.kf2IitbeSaxeniK2fe();
			});
			final netlakii = Weh2.iitbeKakzik;
			Weh2.iitbeKakzik = iitbeSak;
			try {
				return widget.k2fKek(qaroxema, pal6 ?? Size.zero);
			} finally {
				Weh2.iitbeKakzik = netlakii;
			}
		}));
	}
}

class _IitbeSak {
	_IitbeSak(this.thaweni);
	final _Pal6K2fThaweni thaweni;
	RenderBox? kubaSiihaba;
	String? saxeSkexa;
	bool saxeRupa = false;
	bool xez = false;
	bool kefHaba = false;
	bool kefSiihaba = false;
	List<double> k2feKek = <double>[];
	List<double>? kakzikTlakak(String ksaka, bool rupa) {
		final bool ala = kefHaba && ksaka == saxeSkexa && rupa == saxeRupa && kefSiihaba == (Weh2.c2w2qSiihabaPal6 != 0) && k2feKek.length == 4;
		return ala ? k2feKek : null;
	}
}
class _IitbeHate {
	_IitbeHate(this.malaaxema, this.kubaSiihaba, this.raqa, this.bana, this.ciina, this.xekapii, this.k2feKek);
	final _IitbeSak malaaxema;
	final RenderBox kubaSiihaba;
	final Rect raqa;
	final Rect bana;
	final int ciina;
	final List<double> xekapii;
	final List<double> k2feKek;
}
class T2l2KubaS2bana extends InheritedWidget {
	const T2l2KubaS2bana({ super.key, required this.kubaKek, required super.child });
	final bool kubaKek;
	static bool of(BuildContext qaroxema) => qaroxema.dependOnInheritedWidgetOfExactType<T2l2KubaS2bana>()?.kubaKek ?? false;
	static bool kf2KubaSai(BuildContext qaroxema) => qaroxema.dependOnInheritedWidgetOfExactType<T2l2KubaS2bana>() != null;
	@override
	bool updateShouldNotify(T2l2KubaS2bana oldWidget) => kubaKek != oldWidget.kubaKek;
}

class S2banaKek extends MaterialScrollBehavior {
	const S2banaKek();
	@override
	Widget buildOverscrollIndicator(BuildContext context, Widget child, ScrollableDetails details) => child;
}

class _T2l2Sefak extends SingleChildRenderObjectWidget {
	const _T2l2Sefak({ required super.child });
	@override
	RenderObject createRenderObject(BuildContext context) => _T2l2SefakKuba(_sefakPal6(context));
	@override
	void updateRenderObject(BuildContext context, covariant _T2l2SefakKuba renderObject) => renderObject.pal6 = _sefakPal6(context);
	Size _sefakPal6(BuildContext context) {
		MediaQuery.sizeOf(context);
		return View.of(context).physicalSize / View.of(context).devicePixelRatio;
	}
}

class _T2l2SefakKuba extends RenderProxyBox {
	_T2l2SefakKuba(this._pal6);
	Size _pal6;
	set pal6(Size saxe) {
		if (_pal6 == saxe) return;
		_pal6 = saxe;
		markNeedsLayout();
	}
	@override
	void performLayout() {
		size = constraints.biggest;
		child?.layout(BoxConstraints.tight(_pal6));
	}
	@override
	bool hitTest(BoxHitTestResult result, { required Offset position }) => false;
	@override
	void paint(PaintingContext context, Offset offset) {
		final Matrix4? s2saboni = Matrix4.tryInvert(getTransformTo(null));
		if (s2saboni != null) context.pushTransform(needsCompositing, offset, s2saboni, super.paint);
	}
}

class _T2l2T2l2Kuba extends StatelessWidget {
	const _T2l2T2l2Kuba({ required this.hac0zani, required this.hac0zaniIitbe, required this.child });
	final String hac0zani;
	final BorderRadiusGeometry? hac0zaniIitbe;
	final Widget child;
	@override
	Widget build(BuildContext qaroxema) {
		if (T2l2KubaS2bana.of(qaroxema)) return child;
		final bool sozanu = Weh2.kantoSozanuCsara.contains(hac0zani);
		final bool kek = Weh2.t2l2Saxe != T2l2.qun2 && Weh2.t2l2S2yot2baSaxe == T2l2S2yot2ba.kek;
		if (!kek && !sozanu) return T2l2KubaS2bana(kubaKek: false, child: child);
		final BorderRadius kakzik = hac0zaniIitbe?.resolve(Directionality.of(qaroxema)) ?? BorderRadius.zero;
		if (sozanu && Weh2.t2l2Saxe != T2l2.qun2 && Weh2.t2l2T2l2SakSaxe != null && !kek) {
			return T2l2KubaS2bana(
				kubaKek: true,
				child: _SiraqT2l2(
					iitbe: kakzik,
					child: Stack(
						fit: StackFit.passthrough,
						children: <Widget>[
							Positioned.fill(child: _T2l2Sefak(child: Weh2.kf2T2l2Weh2Kuba(t2l2T2l2Sak: Weh2.t2l2T2l2SakSaxe))),
							child,
						],
					),
				),
			);
		}
		final bool vem2Hac0zaniKek = hac0zani == 'vem2';
		final Widget hac0zaniHunani = vem2Hac0zaniKek ? const SizedBox.expand() : child;
		final Widget weh2Kuba = _SiraqT2l2(child: ColoredBox(color: sozanu ? Weh2.kf2Skexa(false)['t2l2_w2d2']! : Weh2.kf2Ch2niWeh2(false), child: hac0zaniHunani));
		final Widget t2l2Kuba = _SiraqT2l2(
			iitbe: kakzik,
			child: sozanu
				? BackdropFilter(filter: Weh2.ch2niK2f, child: weh2Kuba)
				: BackdropFilter.grouped(filter: Weh2.ch2niK2f, child: weh2Kuba),
		);
		if (!vem2Hac0zaniKek) return T2l2KubaS2bana(kubaKek: true, child: t2l2Kuba);
		return T2l2KubaS2bana(
			kubaKek: true,
			child: Stack(
				fit: StackFit.passthrough,
				children: <Widget>[
					Positioned.fill(child: t2l2Kuba),
					_SiraqT2l2(child: child),
				],
			),
		);
	}
}
class Weh2 {
	Weh2._();

	static int c2w2qSiihabaPal6 = 0;
	static C2w2q c2w2qSaxe = C2w2q.horizontalTb;
	static String gawe = 'aih';
	static C2w2qS2bana s2banaSaxe = C2w2qS2bana.ltr;
	static T2l2 t2l2Saxe = T2l2.qun2;
	static T2l2S2yot2ba t2l2S2yot2baSaxe = T2l2S2yot2ba.t2l2;
	static ImageProvider? t2l2T2l2SakSaxe;
	static bool rupaK61eCepu = false;
	static bool rupaK61eRtl = false;
	static bool rupaK61ePsaz = false;
	static const Set<String> kantoSozanuCsara = <String>{ 'sozanu', 'thalaN2tase', 'ksakaN2tase' };
	static final ImageFilter ch2niK2f = ImageFilter.blur(sigmaX: ch2niPal6, sigmaY: ch2niPal6);
	static final List<_IitbeSak> hac0zaniIitbeHac0zaniCsara = <_IitbeSak>[];
	static _IitbeSak? iitbeKakzik;
	static bool iitbeSaxeniK2feKek = false;
	static final Map<String, List<double>> iitbeKek = <String, List<double>>{};
	static void Function()? iitbeKekKef;
	static void iitbeKekSaxeniK2feKek() => iitbeKekKef?.call();
	static String kf2IitbeKek(String ksaka, bool rupa) => ksaka + (rupa ? '|r' : '|l') + (c2w2qSiihabaPal6 != 0 ? '|b' : '|t');

	static const Map<String, Color> hunani = <String, Color>{
		't2l2_geles': Color(0xFF000000),
		't2l2_w2d2': Color(0xA0000000),
		'kp6te_sweweh2': Color(0xFFFFFFFF),
		'kp6te_sost2': Color(0xFFC8C8C8),
		'tanek_c2c2he': Color(0x10FFFFFF),
		'tanek_sost2': Color(0x20FFFFFF),
		'tanek_3ohe': Color(0x30FFFFFF),
		'netanek': Color(0x10000000),
	};

	static const Map<String, Color> tsije = <String, Color>{
		't2l2_geles': Color(0xFFFFFFFF),
		't2l2_w2d2': Color(0xA0FFFFFF),
		'kp6te_sweweh2': Color(0xFF000000),
		'kp6te_sost2': Color(0xFF484848),
		'tanek_c2c2he': Color(0x08000000),
		'tanek_sost2': Color(0x10000000),
		'tanek_3ohe': Color(0x20000000),
		'netanek': Color(0x20FFFFFF),
	};

	static const Map<String, List<double>> iitbe = <String, List<double>>{
		'iitbe': <double>[ 0.5, 0.25, 3, 1 ],
		'iitbe_c2q': <double>[ 0.5, 0.5, 6, 6 ],
		'sukf2qu_thala': <double>[ 0.5, 0.5, 3, 3 ],
		'iitbe_flak': <double>[ 0.5, 0.375, 3.5, 1.5 ],
	};

	static const Map<String, double> qaqun2 = <String, double>{
		'qaqun2_puf2': 16,
		'qaqun2_sost2': 12,
		'qaqun2_x2x2q': 8,
		'qaqun2_m2m2': 4,
	};

	static const Map<String, double> pse12 = <String, double>{
		'pse12_sost2': 0.2336092320164805,
		'pse12_puf2': 0.467218464032961,
		'pse12_m2m2': 0.11680461600824026,
	};

	static const Map<String, Catu5ek> catu5ek = <String, Catu5ek>{
		'catu5ek_xaqa': Catu5ek(1, 'tanek_sost2'),
		'catu5ek_p2sa': Catu5ek(1, 'tanek_3ohe'),
		'catu5ek_netanek': Catu5ek(1, 'netanek'),
		'catu5ek_w2d2': Catu5ek(1, 't2l2_w2d2'),
	};

	static const Map<String, bool> hac0zaniT2l2 = <String, bool>{ 'thala': true, 'sukf2qu_thala': true, 'ca12na': true, 'ca12naNetanek': true, 'cat2ba': true, 'ksaka': true, 'ksakaKek': true, 'ksakaN2tase': true, 'sak': false, 'flak': true, 'sozanu': true, 'cakaxa': true, 'vem2': true, 'sukf2qani': true, 'weh2': true, 'cab6tem2': true, 'cab6tem2Kek': false, 'c2w2qkuba': true, 'thalaN2tase': true };
	static const double ch2niPal6 = 32;
	static const double ch2niS2yot2ba = 1.125;
	static const double can2kW2d2 = 0.4375;
	static const double can2kSefini = 7;
	static const double can2kL6da = 2;
	static const double can2kPet = 2;
	static const double can2kIitbe = 1;
	static const double ca12naPal6 = 56;
	static const Map<String, double> kefPal6 = <String, double>{ 'ksaka': 48, 'kp6te': 40, 'ksakap2sa': 30, 'ksakat2xa': 21, 'kef': 16, 'niitanu': 12 };
	static const double saxeS2yot2ba = 0.875;
	static const Cubic k2fIitbe = Cubic(0.25, 0.1, 0.25, 1);

	static Duration kf2Pse12(String ksaka) => Duration(microseconds: (Weh2.pse12[ksaka]! * Duration.microsecondsPerSecond).round());

	static Map<String, Color> kf2Skexa(bool tsijesai) => tsijesai ? Weh2.tsije : Weh2.hunani;

	static Color kf2Ch2niWeh2(bool tsijesai) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Color.alphaBlend(skexa['tanek_c2c2he']!, skexa['t2l2_w2d2']!);
	}

	static C2w2qSiihaba kf2C2w2qSiihaba(C2w2q c2w2q) => c2w2qSiihaba[c2w2q]!;

	static KantoSiihaba kf2KantoSiihabaC2x() => Weh2.kf2KantoSiihaba(Weh2.c2w2qSaxe, Weh2.s2banaSaxe);

	static double kf2KantoSozanuQaqun2() => Weh2.qaqun2['qaqun2_puf2']!;
	static double kf2KantoSozanuWelaKek() => Weh2.qaqun2['qaqun2_puf2']! * 32;

	static Widget kf2SozanuKek(List<Widget> csara) {
		final Widget siraq = NotificationListener<OverscrollIndicatorNotification>(
			onNotification: (OverscrollIndicatorNotification notification) {
				notification.disallowIndicator();
				return true;
			},
			child: Weh2.kf2Siraq(sozanu: true, kek: Weh2.kf2Kanta(csara)),
		);
		return Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) {
			final BoxDecoration haba = Weh2.kf2ThalaN2taseHaba(false, pal6.width, pal6.height);
			return Weh2.kf2T2l2Kuba(
				hac0zani: 'thalaN2tase',
				haba: haba,
				child: Container(
					decoration: haba,
					padding: Weh2.kf2Hac0zaniQaqun2Hat(Weh2.kf2KantoSiihabaC2x(), 8, 8, 8, 8),
					child: siraq,
				),
			);
		});
	}

	static Widget kf2KantoSozanuKuba({ required List<Widget> csara, Key? key, bool saxeni = true, VoidCallback? tlakak }) {
		return Weh2.kf2ThaweniK2f(key: key, saxeni: saxeni, tlakak: tlakak, kek: Weh2.kf2SozanuKek(csara));
	}

	static Widget kf2Er2ha(String k61e, { required VoidCallback pete, required List<Widget> csara, bool saxeni = true, VoidCallback? tlakak }) {
		return Weh2.kf2ThaweniK2f(saxeni: saxeni, tlakak: tlakak, kek: Weh2.kf2Kanta(<Widget>[
			Weh2.kf2Ksaka(hac0zani: 'ksakaN2tase', kek: Weh2.kf2KantaTapu(<Widget>[
				ConstrainedBox(constraints: const BoxConstraints(minWidth: Weh2.ca12naPal6), child: Weh2.kf2Ca12na('ɔ', hac0zani: 'ksakaKek', pete: pete)),
				Expanded(child: Weh2.kf2K61e(k61e)),
			])),
			Expanded(child: Weh2.kf2SozanuKek(csara)),
		]));
	}

	static const List<String> kantoCsara = <String>['soza', 'ptama', 'psaz', 'ctama'];

	static Widget kf2KantoSozanuSozaKek(String kanto, Widget hac0zaniKek) {
		final bool rtl = Weh2.s2banaSaxe == C2w2qS2bana.rtl;
		return Weh2.kf2RupaKantoSozanuSozaKek(!rtl ? kanto : (kanto == 'ctama' ? 'ptama' : (kanto == 'ptama' ? 'ctama' : kanto)), hac0zaniKek);
	}

	static Widget kf2RupaKantoSozanuSozaKek(String kanto, Widget hac0zaniKek) {
		final int n2k = kantoCsara.indexOf(kanto);
		final String kantoKek = n2k < 0 ? kanto : kantoCsara[(n2k - Weh2.c2w2qSiihabaPal6) % 4];
		final (Alignment sefak, double? sefini, double? lha) = switch (kantoKek) {
			'soza' => (Alignment.topCenter, double.infinity, null),
			'psaz' => (Alignment.bottomCenter, double.infinity, null),
			'ctama' => (Alignment.centerLeft, null, double.infinity),
			'ptama' => (Alignment.centerRight, null, double.infinity),
			'er2ha' => (Alignment.center, double.infinity, double.infinity),
			_ => (Alignment.center, null, null),
		};
		final Widget kuba = SizedBox(width: sefini, height: lha, child: hac0zaniKek);
		return Padding(padding: EdgeInsets.all(Weh2.kf2KantoSozanuQaqun2()), child: Align(alignment: sefak, child: sefini == null ? IntrinsicWidth(child: kuba) : kuba));
	}

	static Widget kf2Hac0zaniS2banaSozanuKuba(BuildContext qaroxema, Widget kantoSozanu) {
		final Size pal6 = MediaQuery.sizeOf(qaroxema);
		final bool cepu = (pal6.width <= pal6.height) == Weh2.c2w2qSiihabaPal6.isEven;
		return Weh2.kf2RupaKantoSozanuSozaKek(pal6.shortestSide > Weh2.kf2KantoSozanuWelaKek() ? 'sost2' : (cepu ? 'psaz' : 'ctama'), kantoSozanu);
	}

	static Widget kf2KantoSozanuCafas(BuildContext qaroxema, { required Widget kek, required VoidCallback pete, bool er2ha = false }) {
		return RotatedBox(quarterTurns: Weh2.c2w2qSiihabaPal6, child: Padding(
			padding: er2ha ? MediaQuery.viewPaddingOf(qaroxema) : MediaQuery.paddingOf(qaroxema),
			child: Stack(fit: StackFit.expand, children: <Widget>[
				GestureDetector(behavior: HitTestBehavior.opaque, onTap: pete),
				kek,
			]),
		));
	}
	static KantoSiihaba kf2KantoSiihaba(C2w2q c2w2q, [C2w2qS2bana s2bana = C2w2qS2bana.ltr]) {
		final siihaba = Weh2.kf2C2w2qSiihaba(c2w2q);
		Soza vfok(Soza soza) {
			if (!Weh2.kf2C2w2qS2banaK2f(c2w2q, s2bana)) {
				return soza;
			}
			switch (soza) {
				case Soza.ctamasai:
					return Soza.ptamasai;
				case Soza.ptamasai:
					return Soza.ctamasai;
				case Soza.soza:
					return Soza.psaz;
				case Soza.psaz:
					return Soza.soza;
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
		);
	}

	static Soza kf2KantoSiihabaKek(KantoSiihaba kantoSiihaba, KantoKek kanto, Sefak saxeni) {
		if (kanto == KantoKek.sak) {
			return saxeni == Sefak.saxeni ? kantoSiihaba.sakSaxeni : kantoSiihaba.sakTlakak;
		}
		return saxeni == Sefak.saxeni ? kantoSiihaba.s2banaSaxeni : kantoSiihaba.s2banaTlakak;
	}

	static Size kf2Pal6(KantoSiihaba kantoSiihaba, double sakPal6, double s2banaPal6) {
		if (kantoSiihaba.sakKanto == Kanto.tapu) {
			return Size(sakPal6, s2banaPal6);
		}
		return Size(s2banaPal6, sakPal6);
	}

	static Map<Soza, double> kf2Hac0zaniSoza(KantoSiihaba kantoSiihaba, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		final qaqun2 = <Soza, double>{ Soza.soza: 0, Soza.psaz: 0, Soza.ctamasai: 0, Soza.ptamasai: 0 };
		qaqun2[kantoSiihaba.sakSaxeni] = sakSaxeni;
		qaqun2[kantoSiihaba.sakTlakak] = sakTlakak;
		qaqun2[kantoSiihaba.s2banaSaxeni] = s2banaSaxeni;
		qaqun2[kantoSiihaba.s2banaTlakak] = s2banaTlakak;
		return qaqun2;
	}

	static EdgeInsets kf2Hac0zaniQaqun2Hat(KantoSiihaba kantoSiihaba, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		final hac0zaniQaqun2Hat = Weh2.kf2Hac0zaniSoza(kantoSiihaba, sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak);
		return EdgeInsets.fromLTRB(hac0zaniQaqun2Hat[Soza.ctamasai]!, hac0zaniQaqun2Hat[Soza.soza]!, hac0zaniQaqun2Hat[Soza.ptamasai]!, hac0zaniQaqun2Hat[Soza.psaz]!);
	}

	static EdgeInsets kf2Qaqun2(KantoSiihaba kantoSiihaba, double sakQaqun2, double s2banaQaqun2) {
		return Weh2.kf2Hac0zaniQaqun2Hat(kantoSiihaba, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2);
	}

	static EdgeInsets kf2FlakQaqun2Kek(KantoSiihaba kantoSiihaba) {
		return Weh2.kf2Hac0zaniQaqun2Hat(kantoSiihaba, 8, 8, 8, 8);
	}

	static EdgeInsets kf2FlakKefKekQaqun2Kek(KantoSiihaba kantoSiihaba) {
		return Weh2.kf2Hac0zaniQaqun2Hat(kantoSiihaba, 12, 12, 12, 12);
	}

	static EdgeInsetsDirectional kf2Hac0zaniQaqun2HatKanto(double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		return EdgeInsetsDirectional.fromSTEB(sakSaxeni, s2banaSaxeni, sakTlakak, s2banaTlakak);
	}

	static Alignment kf2Sefak(KantoSiihaba kantoSiihaba, Sefak sakSefak, Sefak s2banaSefak) {
		double wela = 0;
		double lha = 0;
		void kf2Kanto(Kanto kanto, Sefak sefak, Soza saxeni, Soza tlakak) {
			if (sefak == Sefak.sost2) {
				return;
			}
			final soza = sefak == Sefak.saxeni ? saxeni : tlakak;
			final pal6 = soza == Soza.ctamasai ? -1.0 : (soza == Soza.ptamasai ? 1.0 : 0.0);
			if (kanto == Kanto.tapu) {
				wela = pal6;
			} else {
				lha = pal6;
			}
		}
		kf2Kanto(kantoSiihaba.sakKanto, sakSefak, kantoSiihaba.sakSaxeni, kantoSiihaba.sakTlakak);
		kf2Kanto(kantoSiihaba.s2banaKanto, s2banaSefak, kantoSiihaba.s2banaSaxeni, kantoSiihaba.s2banaTlakak);
		return Alignment(wela, lha);
	}

	static Tsel2saiKantoSiihaba kf2Tsel2saiKantoSiihaba(KantoSiihaba kantoSiihaba, EdgeInsets qaqun2Kek) {
		final tsel2sai = <Soza, double>{
			Soza.soza: qaqun2Kek.top,
			Soza.psaz: qaqun2Kek.bottom,
			Soza.ctamasai: qaqun2Kek.left,
			Soza.ptamasai: qaqun2Kek.right,
		};
		return Tsel2saiKantoSiihaba(
			sakSaxeni: tsel2sai[kantoSiihaba.sakSaxeni]!,
			sakTlakak: tsel2sai[kantoSiihaba.sakTlakak]!,
			s2banaSaxeni: tsel2sai[kantoSiihaba.s2banaSaxeni]!,
			s2banaTlakak: tsel2sai[kantoSiihaba.s2banaTlakak]!,
		);
	}

	static Tsel2saiKantoSiihaba kf2Tsel2saiSoza(BuildContext qaroxema, KantoSiihaba kantoSiihaba) {
		return Weh2.kf2Tsel2saiKantoSiihaba(kantoSiihaba, MediaQuery.paddingOf(qaroxema));
	}

	static EdgeInsets kf2Tsel2saiQaqun2(BuildContext qaroxema) {
		final qaqun2Kek = MediaQuery.paddingOf(qaroxema);
		return EdgeInsets.fromLTRB(qaqun2Kek.left, qaqun2Kek.top, qaqun2Kek.right, qaqun2Kek.bottom);
	}

	static Widget kf2K2fC2w2q({required Widget kek, required C2w2q c2w2q, C2w2qS2bana s2bana = C2w2qS2bana.ltr}) {
		final siihaba = Weh2.kf2C2w2qSiihaba(c2w2q);
		final s2saboniKekKuba = RotatedBox(quarterTurns: siihaba.s2saboni ~/ 90, child: kek);
		return Directionality(textDirection: Weh2.kf2C2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr, child: s2saboniKekKuba);
	}

	static final RegExp qun2K61e = RegExp(r'\s+');

	static List<String> kf2XezCsara(String k61e) => k61e.split(qun2K61e).where((String xez) => xez.isNotEmpty).toList();

	static List<String> kf2Vacepu(String k61e) => Weh2.kf2XezCsara(Weh2.kf2Tbo(k61e));

	static final Map<(String, TextStyle, TextScaler, double), Size> k61ePal6Csara = <(String, TextStyle, TextScaler, double), Size>{};

	static Size kf2K61ePal6(String k61e, TextStyle katakano, {TextScaler s2yot2ba = TextScaler.noScaling, double sefini = double.infinity}) {
		final (String, TextStyle, TextScaler, double) ksaka = (k61e, katakano, s2yot2ba, sefini);
		final Size? kekSiihaba = k61ePal6Csara[ksaka];
		if (kekSiihaba != null) return kekSiihaba;
		final TextPainter k2feWeh2Kek = TextPainter(text: TextSpan(text: k61e, style: katakano), textAlign: TextAlign.center, textDirection: TextDirection.ltr, textScaler: s2yot2ba)..layout(maxWidth: sefini);
		final Size pal6 = k2feWeh2Kek.size;
		k2feWeh2Kek.dispose();
		if (k61ePal6Csara.length >= 1024) k61ePal6Csara.clear();
		return k61ePal6Csara[ksaka] = pal6;
	}
	static bool kf2C2w2qCepu(C2w2q c2w2q) => c2w2q != C2w2q.horizontalTb && c2w2q != C2w2q.horizontalBt;

	static bool kf2C2w2qRl(C2w2q c2w2q) => c2w2q == C2w2q.verticalRl || c2w2q == C2w2q.sidewaysRl;

	static bool kf2C2w2qPsaz(C2w2q c2w2q) => c2w2q == C2w2q.sidewaysRl || c2w2q == C2w2q.sidewaysLr || c2w2q == C2w2q.horizontalBt;

	static bool kf2C2w2qS2banaK2f(C2w2q c2w2q, C2w2qS2bana s2bana) => Weh2.kf2C2w2qCepu(c2w2q) ? Weh2.kf2C2w2qRl(c2w2q) : s2bana == C2w2qS2bana.rtl;

	static String kf2C2w2qVacepuK2f(String k61e, C2w2q c2w2q, C2w2qS2bana s2bana) {
		final List<String> csara = Weh2.kf2Vacepu(k61e);
		final List<String> kekCsara = Weh2.kf2C2w2qS2banaK2f(c2w2q, s2bana) ? csara.reversed.toList() : csara;
		return kekCsara.join(Weh2.kf2C2w2qCepu(c2w2q) ? '\n' : ' ');
	}

	static Widget kf2C2w2qKantoSiihaba({required Widget kek, required C2w2q c2w2q, required C2w2qS2bana s2bana}) {
		final int siihabaPal6 = c2w2q == C2w2q.sidewaysLr ? 3 : (Weh2.kf2C2w2qCepu(c2w2q) ? 1 : 0);
		Weh2.c2w2qSiihabaPal6 = siihabaPal6;
		Weh2.c2w2qSaxe = c2w2q;
		s2bana = Weh2.kf2C2w2qS2banaK2f(c2w2q, s2bana) ? C2w2qS2bana.rtl : C2w2qS2bana.ltr;
		Weh2.s2banaSaxe = s2bana;
		final TextDirection ciiwiiq = Weh2.kf2C2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr;
		if (siihabaPal6 == 0) {
			return BackdropGroup(child: Directionality(textDirection: ciiwiiq, child: kek));
		}
		return LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final MediaQueryData qaxem2 = MediaQuery.of(qaroxema);
			EdgeInsets kf2S2saboni(EdgeInsets qaqunii) => siihabaPal6 == 1
				? EdgeInsets.fromLTRB(qaqunii.top, qaqunii.right, qaqunii.bottom, qaqunii.left)
				: EdgeInsets.fromLTRB(qaqunii.bottom, qaqunii.left, qaqunii.top, qaqunii.right);
			return RotatedBox(
				quarterTurns: siihabaPal6,
				child: MediaQuery(
					data: qaxem2.copyWith(
						size: Size(pal6Sefak.maxHeight, pal6Sefak.maxWidth),
						padding: kf2S2saboni(qaxem2.padding),
						viewPadding: kf2S2saboni(qaxem2.viewPadding),
						viewInsets: kf2S2saboni(qaxem2.viewInsets),
					),
					child: BackdropGroup(child: Directionality(textDirection: ciiwiiq, child: kek)),
				),
			);
		});
	}

	static Widget kf2K61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool rupa = false, bool kekSiihaba = false}) {
		final String k61eTbo = Weh2.kf2Tbo(k61e);
		final int siihabaPal6 = rupa ? 0 : Weh2.c2w2qSiihabaPal6;
		final bool rtl = Weh2.rupaK61eRtl;
		final int hagaSiihaba = (4 - siihabaPal6) % 4;
		final bool qun2 = !rtl && (kekSiihaba || siihabaPal6 == 0);
		final List<String> kekS2banaSiihaba = qun2 ? const <String>[] : Weh2.kf2XezCsara(k61eTbo);
		if (kekS2banaSiihaba.isEmpty) {
			return SiraqKek(child: _K61eTahaq(k61eTbo, key: key, style: katakano, textAlign: textAlign ?? TextAlign.center, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor));
		}
		final List<String> csara = rtl ? kekS2banaSiihaba.reversed.toList() : kekS2banaSiihaba;
		final TextAlign hac0zaniSefak = textAlign ?? TextAlign.center;
		final MainAxisAlignment tcii = hac0zaniSefak == TextAlign.center ? MainAxisAlignment.center : ((hac0zaniSefak == TextAlign.right || hac0zaniSefak == TextAlign.end) ? MainAxisAlignment.end : MainAxisAlignment.start);
		final AlignmentGeometry kubaSefak = hac0zaniSefak == TextAlign.center ? Alignment.center : ((hac0zaniSefak == TextAlign.right || hac0zaniSefak == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);
		final double hagaHac0zaniPal6 = katakano?.fontSize ?? Weh2.kefPal6['kef']!;
		final double k61eKek = hagaHac0zaniPal6 * 1.55;
		final double qaqun2Pal6 = hagaHac0zaniPal6 * 0.25;
		if (siihabaPal6 == 0) {
			return SiraqKek(child: Wrap(spacing: qaqun2Pal6, textDirection: TextDirection.rtl, alignment: hac0zaniSefak == TextAlign.center ? WrapAlignment.center : WrapAlignment.start, crossAxisAlignment: WrapCrossAlignment.center, children: <Widget>[
				for (final String xez in kekS2banaSiihaba) FittedBox(fit: BoxFit.scaleDown, child: Transform.flip(flipX: true, child: _K61eTahaq(xez, style: katakano, textDirection: TextDirection.ltr, softWrap: false, maxLines: 1, textScaler: textScaler))),
			]));
		}
		final List<Widget> k61eCsara = <Widget>[];
		for (int n2k = 0; n2k < csara.length; n2k++) {
			if (n2k > 0) k61eCsara.add(SizedBox(width: qaqun2Pal6));
			final Widget k61eKekSiihaba = SizedBox(height: k61eKek, child: Center(child: _K61eTahaq(csara[n2k], style: katakano, textDirection: TextDirection.ltr, textAlign: TextAlign.center, softWrap: false, maxLines: 1, overflow: TextOverflow.visible, textScaler: textScaler)));
			k61eCsara.add(RotatedBox(quarterTurns: hagaSiihaba, child: Transform.flip(flipX: rtl, child: k61eKekSiihaba)));
		}
		final Widget kantoKek = Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: tcii, textDirection: TextDirection.ltr, crossAxisAlignment: CrossAxisAlignment.center, children: k61eCsara);
		return SiraqKek(child: FittedBox(fit: BoxFit.scaleDown, alignment: kubaSefak, child: kantoKek));
	}

	static Widget kf2RupaK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool? cepu}) {
		if (cepu ?? Weh2.rupaK61eCepu) {
			return SiraqKek(child: Weh2.kf2RupaCepuK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, textScaler: textScaler));
		}
		return kf2K61e(k61e, key: key, katakano: katakano, textAlign: textAlign, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor, rupa: true);
	}

	static double kf2RupaCepuLha([double hagaHac0zaniPal6 = 16]) => hagaHac0zaniPal6 * 1.75 * 2;

	static Widget kf2RupaCepuK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, TextScaler? textScaler}) {
		final List<String> csara = Weh2.kf2Vacepu(k61e);
		if (csara.isEmpty) return const SizedBox.shrink();
		return LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final TextStyle k61eKekHac0zaniSiihaba = DefaultTextStyle.of(qaroxema).style.merge(katakano);
			final double hagaHac0zaniPal6 = k61eKekHac0zaniSiihaba.fontSize ?? Weh2.kefPal6['kef']!;
			final double kutsuq = hagaHac0zaniPal6 * 1.75;
			final double hac0zaniQaqun2 = hagaHac0zaniPal6 * 0.25;
			final TextScaler pal6KekHat = textScaler ?? TextScaler.noScaling;
			final List<double> welaHat = csara.map((String k61eKekSiihaba) => Weh2.kf2K61ePal6(k61eKekSiihaba, k61eKekHac0zaniSiihaba, s2yot2ba: pal6KekHat).width).toList();
			final double puf2Lha = pal6Sefak.hasBoundedHeight ? pal6Sefak.maxHeight : kutsuq * 3.0;
			final int puf2KantoPal6 = (puf2Lha / kutsuq).floor().clamp(csara.length < 2 ? 1 : 2, csara.length);
			final int kantoKekPal6 = (csara.length / puf2KantoPal6).ceil().clamp(1, csara.length);
			final int kantoPal6 = (csara.length / kantoKekPal6).ceil();
			final List<Widget> kantoCsara = <Widget>[];
			final List<double> kantoKekWela = <double>[];
			int n2kKek = 0;
			for (int kantoN2k = 0; kantoN2k < kantoKekPal6 && n2kKek < csara.length; kantoN2k++) {
				final int kekTlakak = csara.length - n2kKek;
				final int kantoTlakak = kantoKekPal6 - kantoN2k;
				final int pal6Kek = (kekTlakak / kantoTlakak).ceil();
				double kantoKekSefini = 0.0;
				final List<Widget> kutsuqCsara = <Widget>[];
				for (int kekN2k = 0; kekN2k < pal6Kek && n2kKek < csara.length; kekN2k++) {
					final String k61eKekSiihaba = csara[n2kKek];
					final double k61eKekSefini = welaHat[n2kKek];
					if (kantoKekSefini < k61eKekSefini) kantoKekSefini = k61eKekSefini;
					kutsuqCsara.add(SizedBox(height: kutsuq, child: Center(child: Transform.flip(flipX: Weh2.rupaK61eRtl, child: _K61eTahaq(k61eKekSiihaba, style: k61eKekHac0zaniSiihaba, textDirection: TextDirection.ltr, textAlign: TextAlign.center, softWrap: false, maxLines: 1, textScaler: textScaler)))));
					n2kKek++;
				}
				kantoKekWela.add(kantoKekSefini);
				kantoCsara.add(SizedBox(width: kantoKekSefini, child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.center, children: kutsuqCsara)));
			}
			final List<Widget> kantoTsiizo = <Widget>[];
			double hac0zaniPal6HatSefini = 0.0;
			for (int tona = 0; tona < kantoCsara.length; tona++) {
				final int kantoN2k = Weh2.rupaK61eRtl ? kantoCsara.length - 1 - tona : tona;
				if (tona > 0) { kantoTsiizo.add(SizedBox(width: hac0zaniQaqun2)); hac0zaniPal6HatSefini += hac0zaniQaqun2; }
				final double kantoKekSefini = kantoKekWela[kantoN2k];
				hac0zaniPal6HatSefini += kantoKekSefini;
				kantoTsiizo.add(kantoCsara[kantoN2k]);
			}
			final double hac0zaniPal6HatLha = kantoPal6 * kutsuq;
			final AlignmentGeometry hac0zaniSefak = (textAlign == null || textAlign == TextAlign.center) ? Alignment.center : ((textAlign == TextAlign.right || textAlign == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);
			final Widget hac0zaniK61eKuba = SizedBox(width: hac0zaniPal6HatSefini, height: hac0zaniPal6HatLha, child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: kantoTsiizo));
			if (!pal6Sefak.hasBoundedWidth && !pal6Sefak.hasBoundedHeight) return hac0zaniK61eKuba;
			return FittedBox(fit: BoxFit.scaleDown, alignment: hac0zaniSefak, child: hac0zaniK61eKuba);
		});
	}

	static List<double> kf2IitbeS2bana(String ksaka, double sefini, double l6da, {bool rupa = false}) {
		final pal6 = Weh2.iitbe[ksaka]!;
		final puf2 = Weh2.qaqun2['qaqun2_puf2']!;
		final bool sefiniAla = sefini.isFinite && sefini > 0;
		final bool l6daAla = l6da.isFinite && l6da > 0;
		final double hac0zaniHat = sefiniAla && l6daAla
			? (sefini < l6da ? sefini : l6da)
			: (sefiniAla ? sefini : (l6daAla ? l6da : 0.0));
		final double wela = (pal6[0] * hac0zaniHat).clamp(0.0, puf2 * pal6[2]);
		final double lha = (pal6[1] * hac0zaniHat).clamp(0.0, puf2 * pal6[3]);
		final bool xesaka = !rupa && Weh2.c2w2qSiihabaPal6 != 0;
		return xesaka
			? <double>[lha, wela, lha, wela]
			: <double>[wela, lha, wela, lha];
	}

	static bool kf2IitbeKantiistif(List<double> saxeni, List<double> tlakak) {
		if (saxeni.length != tlakak.length) return false;
		for (int n2k = 0; n2k < saxeni.length; n2k++) {
			if ((saxeni[n2k] - tlakak[n2k]).abs() >= 0.01) return false;
		}
		return true;
	}

	static void kf2IitbeSaxeniK2fe() {
		if (Weh2.iitbeSaxeniK2feKek) return;
		Weh2.iitbeSaxeniK2feKek = true;
		Future<void>.microtask(() {
			Weh2.iitbeSaxeniK2feKek = false;
			Weh2.kf2IitbeXekapii();
		});
	}
	static EdgeInsets kf2IitbeQaqun2Kek(RenderObject tsef, Set<RenderObject> moto) {
		RenderObject cutluKek = tsef;
		for (int hac0zaniT2l2Kek = 0; hac0zaniT2l2Kek < 8; hac0zaniT2l2Kek++) {
			final List<RenderObject> tsiizoCsara = <RenderObject>[];
			cutluKek.visitChildren((RenderObject hac0zaniKek) {
				tsiizoCsara.add(hac0zaniKek);
			});
			if (tsiizoCsara.length != 1) return EdgeInsets.zero;
			cutluKek = tsiizoCsara[0];
			if (moto.contains(cutluKek)) return EdgeInsets.zero;
			if (cutluKek is RenderPadding) {
				return cutluKek.padding.resolve(cutluKek.textDirection ?? TextDirection.ltr);
			}
		}
		return EdgeInsets.zero;
	}

	static RenderObject kf2Hac0zaniIitbeQaqun2Pal6(RenderBox kuba) {
		RenderObject qaqun2Pal6 = kuba;
		RenderObject cutluKek = kuba;
		final Matrix4 s2saboniKek = Matrix4.identity();
		while (cutluKek.parent != null) {
			final RenderObject kubaP6zuk = cutluKek.parent!;
			s2saboniKek.setIdentity();
			kubaP6zuk.applyPaintTransform(cutluKek, s2saboniKek);
			if ((s2saboniKek.storage[0] - 1).abs() > 1e-6 || s2saboniKek.storage[1].abs() > 1e-6 || s2saboniKek.storage[4].abs() > 1e-6 || (s2saboniKek.storage[5] - 1).abs() > 1e-6) break;
			cutluKek = kubaP6zuk;
			qaqun2Pal6 = cutluKek;
		}
		return qaqun2Pal6;
	}

	static void kf2IitbeXekapii() {
		final Set<RenderObject> moto = <RenderObject>{};
		for (final _IitbeSak sak in Weh2.hac0zaniIitbeHac0zaniCsara) {
			if (sak.kubaSiihaba != null) moto.add(sak.kubaSiihaba!);
		}
		final List<_IitbeHate> hateHat = <_IitbeHate>[];
		for (final _IitbeSak sak in Weh2.hac0zaniIitbeHac0zaniCsara) {
			if (!sak.thaweni.mounted) continue;
			final RenderBox? kuba = sak.kubaSiihaba;
			final String? ruva = sak.saxeSkexa;
			if (kuba == null || ruva == null || !kuba.attached || !kuba.hasSize) continue;
			final RenderObject qaqun2Pal6 = Weh2.kf2Hac0zaniIitbeQaqun2Pal6(kuba);
			final Matrix4 caxo = kuba.getTransformTo(qaqun2Pal6);
			final Offset saksiq = MatrixUtils.transformPoint(caxo, Offset.zero);
			final Rect welaLha = saksiq & kuba.size;
			if (welaLha.width <= 0 || welaLha.height <= 0) continue;
			final EdgeInsets qaqunii = Weh2.kf2IitbeQaqun2Kek(kuba, moto);
			final Rect hac0zaniHunani = qaqunii.deflateRect(welaLha);
			final List<double> hac0zaniHat = Weh2.kf2IitbeS2bana(ruva, kuba.size.width, kuba.size.height, rupa: sak.saxeRupa);
			hateHat.add(_IitbeHate(sak, kuba, welaLha, hac0zaniHunani, kuba.depth, hac0zaniHat, List<double>.from(hac0zaniHat)));
		}
		if (hateHat.isEmpty) return;
		hateHat.sort((_IitbeHate saxeni, _IitbeHate tlakak) => tlakak.ciina.compareTo(saxeni.ciina));
		final Map<RenderObject, _IitbeHate> hateK2fKuba = <RenderObject, _IitbeHate>{};
		for (final _IitbeHate hate in hateHat) {
			hateK2fKuba[hate.kubaSiihaba] = hate;
		}
		final Map<RenderObject, List<_IitbeHate>> piica = <RenderObject, List<_IitbeHate>>{};
		bool kf2Ala(List<double> iitbeCsara) => iitbeCsara.any((double iitbeWela) => iitbeWela > 0);
		for (final _IitbeHate hate in hateHat) {
			if (!kf2Ala(hate.k2feKek)) continue;
			RenderObject? putse = hate.kubaSiihaba.parent;
			while (putse != null) {
				final RenderObject kubaP6zukKuba = putse;
				if (hateK2fKuba.containsKey(kubaP6zukKuba)) piica.putIfAbsent(kubaP6zukKuba, () => <_IitbeHate>[]).add(hate);
				putse = kubaP6zukKuba.parent;
			}
		}
		const double xekuxa = 2.0;
		for (final _IitbeHate hate in hateHat) {
			final List<double> k2feCsara = hate.k2feKek;
			final List<_IitbeHate>? iitbeTsiizo = piica[hate.kubaSiihaba];
			if (iitbeTsiizo == null || !kf2Ala(k2feCsara)) continue;
			final List<double> tlakakHat = <double>[-1, -1, -1, -1];
			for (final _IitbeHate alaKek in iitbeTsiizo) {
				if (!kf2Ala(alaKek.k2feKek)) continue;
				final Rect alaRaqa = alaKek.raqa;
				for (int iitbeKek = 0; iitbeKek < 4; iitbeKek++) {
					final bool ctama = iitbeKek == 0 || iitbeKek == 3;
					final bool hac0zaniSoza = iitbeKek < 2;
					double kf2Tapu(Rect kubaKek) => ctama ? alaRaqa.left - kubaKek.left : kubaKek.right - alaRaqa.right;
					double kf2Cepu(Rect kubaKek) => hac0zaniSoza ? alaRaqa.top - kubaKek.top : kubaKek.bottom - alaRaqa.bottom;
					if (kf2Tapu(hate.bana).abs() > xekuxa || kf2Cepu(hate.bana).abs() > xekuxa) continue;
					final double tapu = kf2Tapu(hate.raqa);
					final double cepu = kf2Cepu(hate.raqa);
					final double tlakak = alaKek.k2feKek[iitbeKek] + (tapu < cepu ? tapu : cepu);
					if (tlakak > tlakakHat[iitbeKek]) tlakakHat[iitbeKek] = tlakak;
				}
			}
			for (int iitbeKek = 0; iitbeKek < 4; iitbeKek++) {
				if (tlakakHat[iitbeKek] >= 0 && tlakakHat[iitbeKek] < k2feCsara[iitbeKek]) {
					k2feCsara[iitbeKek] = tlakakHat[iitbeKek];
				}
			}
		}
		for (final _IitbeHate hate in hateHat) {
			final _IitbeSak sak = hate.malaaxema;
			final bool kekHac0zaniHat = !Weh2.kf2IitbeKantiistif(hate.k2feKek, hate.xekapii);
			final bool siihabaKek = kekHac0zaniHat && sak.kefSiihaba != (Weh2.c2w2qSiihabaPal6 != 0);
			if (kekHac0zaniHat != sak.kefHaba || siihabaKek || (kekHac0zaniHat && !Weh2.kf2IitbeKantiistif(hate.k2feKek, sak.k2feKek))) {
				sak.k2feKek = List<double>.from(hate.k2feKek);
				sak.kefHaba = kekHac0zaniHat;
				sak.kefSiihaba = Weh2.c2w2qSiihabaPal6 != 0;
				if (sak.thaweni.mounted) sak.thaweni.setState(() {});
			}
			final String? saxeniKsaka = sak.saxeSkexa;
			if (saxeniKsaka != null) {
				final List<double> iitbeSaxeni = Weh2.kf2IitbeS2bana(saxeniKsaka, hate.kubaSiihaba.size.width, hate.kubaSiihaba.size.height, rupa: sak.saxeRupa);
				if (kf2Ala(iitbeSaxeni)) {
					final String kekSiihaba = Weh2.kf2IitbeKek(saxeniKsaka, sak.saxeRupa);
					final List<double>? kekS2bana = Weh2.iitbeKek[kekSiihaba];
					if (kekS2bana == null || !Weh2.kf2IitbeKantiistif(kekS2bana, iitbeSaxeni)) {
						Weh2.iitbeKek[kekSiihaba] = List<double>.from(iitbeSaxeni);
						Weh2.iitbeKekSaxeniK2feKek();
					}
				}
			}
		}
	}

	static BorderRadius kf2IitbeCatu5ek(String ksaka, double sefini, double l6da, {bool rupa = false}) {
		final sak = Weh2.iitbeKakzik;
		if (sak != null && sak.saxeSkexa == null) {
			sak.saxeSkexa = ksaka;
			sak.saxeRupa = rupa;
		}
		final bool sefiniAla = sefini.isFinite && sefini > 0;
		final bool l6daAla = l6da.isFinite && l6da > 0;
		List<double>? kekS2bana = sak?.kakzikTlakak(ksaka, rupa);
		if (kekS2bana == null && !sefiniAla && !l6daAla) {
			kekS2bana = Weh2.iitbeKek[Weh2.kf2IitbeKek(ksaka, rupa)];
		}
		final List<double> iitbeSaxeni = kekS2bana ?? Weh2.kf2IitbeS2bana(ksaka, sefini, l6da, rupa: rupa);
		return BorderRadius.only(
			topLeft: Radius.circular(iitbeSaxeni[0]),
			topRight: Radius.circular(iitbeSaxeni[1]),
			bottomRight: Radius.circular(iitbeSaxeni[2]),
			bottomLeft: Radius.circular(iitbeSaxeni[3]),
		);
	}

	static BorderRadius kf2RupaIitbeCatu5ek(String ksaka, double sefini, double l6da) {
		return Weh2.kf2IitbeCatu5ek(ksaka, sefini, l6da, rupa: true);
	}

	static BorderRadius kf2Cat2baIitbe(double sefini, double l6da) {
		return Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da);
	}

	static BorderRadius kf2Ca12naIitbe(double sefini, double l6da, {bool rupa = false}) {
		return Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa);
	}

	static BorderRadius kf2Vem2Iitbe(double sefini, double l6da, {bool rupa = false}) {
		return Weh2.kf2IitbeCatu5ek('iitbe_c2q', sefini, l6da, rupa: rupa);
	}

	static BorderSide kf2Catu5ekKek(String ksaka, bool tsijesai) {
		final catu5ek = Weh2.catu5ek[ksaka]!;
		final skexa = Weh2.kf2Skexa(tsijesai);
		return BorderSide(width: catu5ek.pal6, color: skexa[catu5ek.weh2]!);
	}

	static BoxDecoration kf2ThalaHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa),
		);
	}
	static BoxDecoration kf2Sukf2quThalaHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_3ohe'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('sukf2qu_thala', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2Ca12naHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false, bool c2x = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_sost2'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek(c2x ? 'iitbe_c2q' : 'iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2FlakHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false, bool c2x = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek(c2x ? 'iitbe_c2q' : 'iitbe_flak', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2FlakKefHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false, bool saxeni = false, bool c2x = false}) {
		Weh2.iitbeKakzik?.xez = true;
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: const Color(0x00000000),
			border: Border.all(color: skexa[saxeni ? 'tanek_3ohe' : 'tanek_sost2']!, width: 2),
			borderRadius: Weh2.kf2IitbeCatu5ek(c2x ? 'iitbe_c2q' : 'iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2SozanuHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2CakaxaHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2KsakaHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe_c2q', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2C2w2qkubaHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2SakHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['kp6te_sost2'],
			border: Border.all(color: skexa['t2l2_w2d2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe_c2q', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2Vem2Haba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_sost2'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe_c2q', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2Weh2Haba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_sost2'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2Cab6tem2Haba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_sost2'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe_c2q', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2Cab6tem2KekHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['kp6te_sweweh2'],
			border: Border.all(color: skexa['t2l2_w2d2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe_c2q', sefini, l6da, rupa: rupa),
		);
	}

	static BoxDecoration kf2ThalaN2taseHaba(bool tsijesai, double sefini, double l6da, {bool rupa = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: skexa['tanek_c2c2he'],
			border: Border.all(color: skexa['tanek_sost2']!, width: 1),
			borderRadius: Weh2.kf2IitbeCatu5ek('iitbe', sefini, l6da, rupa: rupa),
		);
	}

	static ButtonStyle kf2Hac0zaniCa12naSiihaba(bool tsijesai, double sefini, double l6da, {required bool rupa, required bool sukfiiq, required String weh2, required String saxeni, required String c2x, required String kef, required String kefC2x, required String catu5ek, required String catu5ekC2x, required String iitbe, required String iitbeC2x, required EdgeInsetsGeometry qaqun2Kek, required Size m2m2}) {
		Weh2.iitbeKakzik?.xez = true;
		final skexa = Weh2.kf2Skexa(tsijesai);
		bool kf2C2x(Set<WidgetState> sefak) => sukfiiq || sefak.contains(WidgetState.pressed);
		return ButtonStyle(
			backgroundColor: WidgetStateProperty.resolveWith<Color>((Set<WidgetState> sefak) {
				if (kf2C2x(sefak)) return skexa[c2x]!;
				return skexa[sefak.contains(WidgetState.hovered) || sefak.contains(WidgetState.focused) ? saxeni : weh2]!;
			}),
			foregroundColor: WidgetStateProperty.resolveWith<Color>((Set<WidgetState> sefak) => skexa[kf2C2x(sefak) ? kefC2x : kef]!),
			textStyle: WidgetStatePropertyAll<TextStyle>(Weh2.kf2KefSiihaba()),
			side: WidgetStateProperty.resolveWith<BorderSide>((Set<WidgetState> sefak) => Weh2.kf2Catu5ekKek(kf2C2x(sefak) ? catu5ekC2x : catu5ek, tsijesai)),
			shape: WidgetStateProperty.resolveWith<OutlinedBorder>((Set<WidgetState> sefak) {
				return RoundedRectangleBorder(borderRadius: Weh2.kf2IitbeCatu5ek(kf2C2x(sefak) ? iitbeC2x : iitbe, sefini, l6da, rupa: rupa));
			}),
			padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(qaqun2Kek),
			minimumSize: WidgetStatePropertyAll<Size>(m2m2),
			tapTargetSize: MaterialTapTargetSize.shrinkWrap,
			overlayColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			surfaceTintColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			shadowColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			elevation: const WidgetStatePropertyAll<double>(0),
			animationDuration: Weh2.kf2Pse12('pse12_m2m2'),
		);
	}

	static InputDecoration kf2Hac0zaniCat2baHaba(bool tsijesai, double sefini, double l6da, {required String weh2, required String kefSost2, required String catu5ek, required String iitbe, required EdgeInsetsGeometry qaqun2Kek}) {
		Weh2.iitbeKakzik?.xez = true;
		final skexa = Weh2.kf2Skexa(tsijesai);
		final OutlineInputBorder catu5ekKek = OutlineInputBorder(borderRadius: Weh2.kf2IitbeCatu5ek(iitbe, sefini, l6da), borderSide: Weh2.kf2Catu5ekKek(catu5ek, tsijesai));
		return InputDecoration(
			filled: true,
			fillColor: skexa[weh2],
			hintStyle: TextStyle(color: skexa[kefSost2]),
			contentPadding: qaqun2Kek,
			border: catu5ekKek,
			enabledBorder: catu5ekKek,
			focusedBorder: catu5ekKek,
		);
	}

	static ButtonStyle kf2Ca12naSiihaba(bool tsijesai, double sefini, double l6da, {bool rupa = false, bool sukfiiq = false}) {
		return Weh2.kf2Hac0zaniCa12naSiihaba(tsijesai, sefini, l6da, rupa: rupa, sukfiiq: sukfiiq, weh2: 'tanek_sost2', saxeni: 'tanek_3ohe', c2x: 'tanek_3ohe', kef: 'kp6te_sweweh2', kefC2x: 'kp6te_sweweh2', catu5ek: 'catu5ek_xaqa', catu5ekC2x: 'catu5ek_xaqa', iitbe: 'iitbe', iitbeC2x: 'iitbe_c2q', qaqun2Kek: const EdgeInsetsDirectional.fromSTEB(12, 12, 12, 12), m2m2: const Size(0, 56));
	}

	static ButtonStyle kf2Ca12naNetanekSiihaba(bool tsijesai, double sefini, double l6da, {bool rupa = false, bool sukfiiq = false}) {
		return Weh2.kf2Hac0zaniCa12naSiihaba(tsijesai, sefini, l6da, rupa: rupa, sukfiiq: sukfiiq, weh2: 'tanek_sost2', saxeni: 'tanek_3ohe', c2x: 'kp6te_sweweh2', kef: 'kp6te_sweweh2', kefC2x: 't2l2_geles', catu5ek: 'catu5ek_xaqa', catu5ekC2x: 'catu5ek_netanek', iitbe: 'iitbe', iitbeC2x: 'iitbe_c2q', qaqun2Kek: const EdgeInsetsDirectional.fromSTEB(12, 12, 12, 12), m2m2: const Size(0, 56));
	}

	static ButtonStyle kf2RupaCa12na(bool tsijesai, double sefini, double l6da) {
		return Weh2.kf2Ca12naSiihaba(tsijesai, sefini, l6da, rupa: true).copyWith(minimumSize: WidgetStatePropertyAll<Size>(Size.zero), padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(EdgeInsets.zero));
	}

	static ButtonStyle kf2KsakaKek(bool tsijesai, double sefini, double l6da, {bool rupa = false, bool sukfiiq = false}) {
		return Weh2.kf2Hac0zaniCa12naSiihaba(tsijesai, sefini, l6da, rupa: rupa, sukfiiq: sukfiiq, weh2: 'tanek_sost2', saxeni: 'tanek_3ohe', c2x: 'tanek_3ohe', kef: 'kp6te_sweweh2', kefC2x: 'kp6te_sweweh2', catu5ek: 'catu5ek_xaqa', catu5ekC2x: 'catu5ek_xaqa', iitbe: 'iitbe', iitbeC2x: 'iitbe_c2q', qaqun2Kek: const EdgeInsetsDirectional.fromSTEB(8, 8, 8, 8), m2m2: const Size(32, 56));
	}

	static InputDecoration kf2Cat2baHaba(bool tsijesai, double sefini, double l6da) {
		return Weh2.kf2Hac0zaniCat2baHaba(tsijesai, sefini, l6da, weh2: 'tanek_sost2', kefSost2: 'kp6te_sost2', catu5ek: 'catu5ek_xaqa', iitbe: 'iitbe', qaqun2Kek: const EdgeInsetsDirectional.fromSTEB(16, 16, 16, 16));
	}

	static InputDecoration kf2Hac0zaniS2banaHaba(bool tsijesai, double sefini, double l6da) {
		return Weh2.kf2Hac0zaniCat2baHaba(tsijesai, sefini, l6da, weh2: 'tanek_sost2', kefSost2: 'kp6te_sost2', catu5ek: 'catu5ek_xaqa', iitbe: 'iitbe', qaqun2Kek: const EdgeInsetsDirectional.fromSTEB(8, 8, 8, 8));
	}

	static BoxDecoration kf2K2feS2banaKekHaba(bool tsijesai, bool sukfiiq, double sefini, double l6da) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(
			color: sukfiiq ? skexa['tanek_3ohe'] : skexa['tanek_sost2'],
			border: Border.all(color: sukfiiq ? skexa['kp6te_sweweh2']! : skexa['tanek_sost2']!, width: 1),
			borderRadius: BorderRadius.circular(Weh2.qaqun2['qaqun2_m2m2']!),
		);
	}

	static BoxDecoration kf2N2kHaba(bool tsijesai) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(color: skexa['kp6te_sweweh2'], borderRadius: BorderRadius.circular(Weh2.qaqun2['qaqun2_m2m2']! / 2));
	}

	static double kf2SiraqIitbeQaqun2(double iitbe, double qaqun2, double raqa) {
		if (qaqun2 <= 0 || iitbe <= qaqun2) return qaqun2;
		return (iitbe - sqrt(iitbe * iitbe - (iitbe - qaqun2) * (iitbe - qaqun2))).clamp(qaqun2, qaqun2 + (raqa > 0 ? raqa : 0) / 2);
	}

	static double kf2Vem2Lha() => Weh2.qaqun2['qaqun2_puf2']! + Weh2.qaqun2['qaqun2_x2x2q']! + Weh2.qaqun2['qaqun2_m2m2']! / 2;

	static BoxDecoration kf2SkakefaniHaba(bool tsijesai) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		final Catu5ek catu5ek = Weh2.catu5ek['catu5ek_xaqa']!;
		return Haba(
			color: skexa['kp6te_sweweh2'],
			border: Border.all(color: skexa[catu5ek.weh2]!, width: catu5ek.pal6),
			borderRadius: BorderRadius.circular(Weh2.qaqun2['qaqun2_m2m2']!),
		);
	}

	static BoxDecoration kf2Can2kKantoKubaHaba(bool tsijesai) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Haba(color: skexa['kp6te_sweweh2'], borderRadius: BorderRadius.circular(Weh2.can2kIitbe));
	}

	static Widget kf2Can2kKantoKuba(bool tsijesai, double sefini, double l6da) {
		return Container(width: sefini, height: l6da, decoration: Weh2.kf2Can2kKantoKubaHaba(tsijesai));
	}

	static SliderThemeData kf2Vem2Tom6nu(bool tsijesai) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return SliderThemeData(
			trackHeight: Weh2.kf2Vem2Lha(),
			activeTrackColor: skexa['tanek_sost2'],
			inactiveTrackColor: skexa['tanek_sost2'],
			thumbColor: skexa['kp6te_sweweh2'],
			overlayColor: Colors.transparent,
			overlayShape: RoundSliderOverlayShape(overlayRadius: Weh2.kf2Vem2Lha() / 2),
			showValueIndicator: ShowValueIndicator.never,
			thumbShape: Vem2KekKuba(tsijesai: tsijesai),
			trackShape: Vem2Kuba(tsijesai: tsijesai),
		);
	}

	static Widget kf2Cab6tem2({required double vem2Kek, bool tsijesai = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		return Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) {
			final BoxDecoration haba = Weh2.kf2Cab6tem2Haba(tsijesai, pal6.width, pal6.height);
			final Catu5ek cab6tem2KekCatu5ek = Weh2.catu5ek['catu5ek_w2d2']!;
			final double cab6tem2KekLha = 12 + 4 + 4 + cab6tem2KekCatu5ek.pal6 * 2;
			return Weh2.kf2T2l2Kuba(
				hac0zani: 'cab6tem2',
				haba: haba,
				child: Container(
					decoration: haba,
					padding: EdgeInsetsDirectional.fromSTEB(4, 4, 4, 4),
					child: SizedBox(
						height: cab6tem2KekLha,
						child: FractionallySizedBox(
							alignment: AlignmentDirectional.centerStart,
							widthFactor: vem2Kek.clamp(0.0, 1.0),
							child: DecoratedBox(
								decoration: BoxDecoration(
									color: skexa['kp6te_sweweh2'],
									border: Border.all(color: skexa[cab6tem2KekCatu5ek.weh2]!, width: cab6tem2KekCatu5ek.pal6),
									borderRadius: BorderRadius.circular(cab6tem2KekLha / 2),
								),
							),
						),
					),
				),
			);
		});
	}

	static bool get kantoK2f => Weh2.c2w2qSaxe == C2w2q.verticalLr || Weh2.c2w2qSaxe == C2w2q.horizontalBt;

	static Widget kf2Kanta(List<Widget> csara) {
		return Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, verticalDirection: Weh2.kantoK2f ? VerticalDirection.up : VerticalDirection.down, spacing: Weh2.qaqun2['qaqun2_x2x2q']!, children: csara);
	}

	static Widget kf2KantaTapu(List<Widget> csara) {
		return Row(mainAxisAlignment: MainAxisAlignment.center, spacing: Weh2.qaqun2['qaqun2_x2x2q']!, children: csara);
	}

	static Widget kf2Siraq({ required Widget kek, EdgeInsets qaqun2 = EdgeInsets.zero, EdgeInsets qaqun2Sost2 = EdgeInsets.zero, bool sozanu = false }) {
		return SingleChildScrollView(reverse: Weh2.kantoK2f, padding: qaqun2 + qaqun2Sost2, child: _SiraqSakHat(qaqun2: qaqun2, sozanu: sozanu, child: kek));
	}

	static Widget kf2SiraqTapu(List<Widget> csara) {
		return SiraqKek(child: SingleChildScrollView(scrollDirection: Axis.horizontal, child: _SiraqSakHat(qaqun2: EdgeInsets.zero, tapu: true, child: Weh2.kf2KantaTapu(csara))));
	}

	static Widget kf2SiraqKanta(BuildContext qaroxema, { required List<Widget> csara }) {
		final EdgeInsets sakHat = MediaQuery.viewPaddingOf(qaroxema);
		final EdgeInsets sakHatKek = MediaQuery.paddingOf(qaroxema);
		return Weh2.kf2Siraq(
			qaqun2: sakHat + EdgeInsets.all(Weh2.qaqun2['qaqun2_sost2']!),
			qaqun2Sost2: sakHatKek - sakHat,
			kek: Weh2.kf2Kanta(csara),
		);
	}
	static Widget kf2Kef(String k61e, [String ksaka = 'kef']) => Weh2.kf2K61e(k61e, textAlign: TextAlign.center, katakano: TextStyle(fontSize: Weh2.kefPal6[ksaka]));

	static Widget kf2Thala(List<Widget> csara, { bool tsijesai = false }) {
		return Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) {
			final BoxDecoration haba = Weh2.kf2ThalaHaba(tsijesai, pal6.width, pal6.height);
			return Weh2.kf2T2l2Kuba(
				hac0zani: 'thala',
				haba: haba,
				child: Container(decoration: haba, padding: EdgeInsets.all(Weh2.qaqun2['qaqun2_sost2']!), child: Weh2.kf2Kanta(csara)),
			);
		});
	}

	static Widget kf2ThalaHate(List<Widget> csara) {
		return IntrinsicHeight(child: Row(
			crossAxisAlignment: CrossAxisAlignment.stretch,
			spacing: Weh2.qaqun2['qaqun2_x2x2q']!,
			children: <Widget>[for (final Widget kek in csara) Expanded(child: kek)],
		));
	}

	static Widget kf2ThaweniK2f({ Key? key, bool saxeni = true, double saxe = 0, VoidCallback? tlakak, required Widget kek }) {
		return TweenAnimationBuilder<double>(
			key: key,
			tween: Tween<double>(begin: saxe, end: saxeni ? 1 : 0),
			duration: Weh2.kf2Pse12('pse12_sost2'),
			curve: Weh2.k2fIitbe,
			onEnd: saxeni ? null : tlakak,
			builder: (BuildContext qaroxema, double vem2, Widget? kek) => Opacity(opacity: vem2, child: Transform.scale(scale: vem2, child: kek)),
			child: kek,
		);
	}

	static Widget kf2FlakHate({ required bool saxeni, required Widget kek }) {
		final double qaqun2 = Weh2.qaqun2['qaqun2_x2x2q']!;
		return TweenAnimationBuilder<double>(
			tween: Tween<double>(end: saxeni ? 1 : 0),
			duration: Weh2.kf2Pse12('pse12_sost2'),
			curve: Weh2.k2fIitbe,
			builder: (BuildContext qaroxema, double vem2, Widget? kek) => vem2 == 0 ? const SizedBox.shrink() : ClipRect(child: Align(
				alignment: Weh2.kantoK2f ? Alignment.bottomCenter : Alignment.topCenter,
				heightFactor: vem2,
				child: Opacity(opacity: vem2, child: kek),
			)),
			child: Padding(padding: Weh2.kantoK2f ? EdgeInsets.only(bottom: qaqun2) : EdgeInsets.only(top: qaqun2), child: kek),
		);
	}

	static const Map<String, ButtonStyle Function(bool, double, double, { bool rupa, bool sukfiiq })> ca12naSiihaba = <String, ButtonStyle Function(bool, double, double, { bool rupa, bool sukfiiq })>{
		'ca12na': kf2Ca12naSiihaba,
		'ca12naNetanek': kf2Ca12naNetanekSiihaba,
		'ksakaKek': kf2KsakaKek,
	};

	static Widget kf2Ca12na(String k61e, { required VoidCallback? pete, Key? ksaka, String hac0zani = 'ca12na', bool sukfiiq = false, bool rupa = false, bool tsijesai = false }) {
		return C2xK2f(kek: Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) => Weh2.kf2T2l2T2l2Kuba(
			hac0zani: hac0zani,
			hac0zaniIitbe: Weh2.kf2IitbeCatu5ek(sukfiiq ? 'iitbe_c2q' : 'iitbe', pal6.width, pal6.height),
			child: FilledButton(
				key: ksaka,
				style: Weh2.ca12naSiihaba[hac0zani]!(tsijesai, pal6.width, pal6.height, sukfiiq: sukfiiq),
				onPressed: pete,
				child: rupa ? Weh2.kf2RupaK61e(k61e, textAlign: TextAlign.center) : Weh2.kf2K61e(k61e, textAlign: TextAlign.center),
			),
		)));
	}

	static Widget kf2Cat2ba(String k61e, { bool tsijesai = false }) {
		return Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) => Weh2.kf2T2l2T2l2Kuba(
			hac0zani: 'cat2ba',
			hac0zaniIitbe: Weh2.kf2Cat2baIitbe(pal6.width, pal6.height),
			child: TextField(
				textAlign: TextAlign.center,
				textAlignVertical: TextAlignVertical.center,
				style: Weh2.kf2KefSiihaba(weh2: Weh2.kf2Skexa(tsijesai)['kp6te_sweweh2']),
				decoration: Weh2.kf2Cat2baHaba(tsijesai, pal6.width, pal6.height).copyWith(hint: Weh2.kf2K61e(k61e, katakano: TextStyle(color: Weh2.kf2Skexa(tsijesai)['kp6te_sost2']))),
			),
		));
	}
	static Widget kf2Ksaka({required Widget kek, bool tsijesai = false, bool rupa = false, String hac0zani = 'ksaka'}) {
		return Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) {
			final BoxDecoration haba = Weh2.kf2KsakaHaba(tsijesai, pal6.width, pal6.height, rupa: rupa);
			return Weh2.kf2T2l2Kuba(
				hac0zani: hac0zani,
				haba: haba,
				child: Container(
					padding: EdgeInsetsDirectional.fromSTEB(16, 8, 16, 8),
					decoration: haba,
					child: kek,
				),
			);
		});
	}

	static ScrollBehavior kf2S2banaKek() => const S2banaKek();

	static Widget kf2T2l2Weh2Kuba({ ImageProvider? t2l2T2l2Sak }) {
		Weh2.t2l2T2l2SakSaxe = t2l2T2l2Sak;
		final Color geles = Weh2.kf2Skexa(false)['t2l2_geles']!;
		if (Weh2.t2l2Saxe == T2l2.qun2) return ColoredBox(color: geles);
		final Widget t2l2Kek = ColoredBox(color: geles);
		if (t2l2T2l2Sak == null) return t2l2Kek;
		final Widget t2l2Sak = Image(image: t2l2T2l2Sak, fit: BoxFit.cover, gaplessPlayback: true, errorBuilder: (BuildContext qaroxema, Object error, StackTrace? stackTrace) => t2l2Kek);
		if (Weh2.t2l2S2yot2baSaxe == T2l2S2yot2ba.t2l2) {
			return ClipRect(child: Stack(fit: StackFit.expand, children: <Widget>[
				RepaintBoundary(child: ImageFiltered(imageFilter: Weh2.ch2niK2f, child: Transform.scale(scale: Weh2.ch2niS2yot2ba, child: t2l2Sak))),
				ColoredBox(color: Weh2.kf2Ch2niWeh2(false)),
			]));
		}
		return Stack(fit: StackFit.expand, children: <Widget>[t2l2Sak]);
	}

	static Widget kf2T2l2T2l2Kuba({ required String hac0zani, required BorderRadiusGeometry? hac0zaniIitbe, required Widget child }) {
		if (Weh2.hac0zaniT2l2[hac0zani] != true) return child;
		return _T2l2T2l2Kuba(hac0zani: hac0zani, hac0zaniIitbe: hac0zaniIitbe, child: child);
	}

	static Widget kf2T2l2Kuba({ required String hac0zani, required BoxDecoration haba, required Widget child }) {
		return Weh2.kf2T2l2T2l2Kuba(hac0zani: hac0zani, hac0zaniIitbe: haba.borderRadius, child: child);
	}

	static const String kefHaga = 'Gawekiif';

	static const List<String> kefHagaKek = <String>['GawekiifKekA', 'GawekiifKekB'];

	static TextStyle kf2KefSiihaba({Color? weh2, String ksaka = 'kef'}) => TextStyle(fontSize: Weh2.kefPal6[ksaka], color: weh2, fontFamily: kefHaga, fontFamilyFallback: kefHagaKek);

	static const Map<String, String> tbo = <String, String>{
		'ſן': 'ſꞁ',
		'֭ſɭ': 'ſͅɭ',
		'ͷ̗': 'ᴎ̗',
		'ⰱ': 'w̮',
		'ⱷ̮̀': 'ɛ̀',
		'п́': 'ń',
		'э': 'ꜿ',
		'ц': '𝼐',
		'ԏ͕': 'ɿ͕',
		'ⲝ': 'ᵶ',
	};

	static final List<String> tboKsaka = tbo.keys.toList()..sort((kek, kekTol6) => kekTol6.length.compareTo(kek.length));

	static Map<String, String> skakefani = const <String, String>{};

	static void kf2SkakefaniSaxeni(Map<String, String> csara) {
		skakefani = csara;
		tboCsara.clear();
	}

	static String kf2Skakefani(String k61e) => gawe == 'en' ? skakefani[k61e] ?? k61e : k61e;

	static final Map<(String, String), String> tboCsara = <(String, String), String>{};

	static String kf2Tbo(String k61e) {
		final (String, String) ksakaKek = (gawe, k61e);
		final String? kekSiihaba = tboCsara[ksakaKek];
		if (kekSiihaba != null) return kekSiihaba;
		var k61eKek = kf2Skakefani(k61e);
		for (final ksaka in tboKsaka) {
			k61eKek = k61eKek.replaceAll(ksaka, tbo[ksaka]!);
		}
		if (tboCsara.length >= 1024) tboCsara.clear();
		return tboCsara[ksakaKek] = k61eKek;
	}
	static ThemeData kf2Tom6nu({bool tsijesai = false}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		final ColorScheme weh2Tomaanu = ColorScheme.fromSeed(seedColor: skexa['tanek_3ohe']!, brightness: tsijesai ? Brightness.light : Brightness.dark).copyWith(primary: skexa['tanek_3ohe'], onPrimary: skexa['kp6te_sweweh2'], secondary: skexa['tanek_3ohe'], onSecondary: skexa['kp6te_sweweh2'], surface: skexa['t2l2_geles'], onSurface: skexa['kp6te_sweweh2'], outline: skexa['tanek_sost2']);
		final TextStyle kefSiihaba = Weh2.kf2KefSiihaba(weh2: skexa['kp6te_sweweh2']);
		final double kubaPal6 = Weh2.qaqun2['qaqun2_puf2']! * 3 + Weh2.qaqun2['qaqun2_m2m2']!;
		final ButtonStyle ca12naSiihaba = Weh2.kf2Ca12naSiihaba(tsijesai, kubaPal6, kubaPal6);
		final InputDecoration cat2baHaba = Weh2.kf2Cat2baHaba(tsijesai, kubaPal6, kubaPal6);
		return ThemeData(
			brightness: tsijesai ? Brightness.light : Brightness.dark,
			colorScheme: weh2Tomaanu,
			splashFactory: NoSplash.splashFactory,
			splashColor: Colors.transparent,
			highlightColor: Colors.transparent,
			hoverColor: Colors.transparent,
			focusColor: Colors.transparent,
			scaffoldBackgroundColor: skexa['t2l2_geles'],
			textTheme: TextTheme(bodyMedium: kefSiihaba, bodyLarge: kefSiihaba, labelLarge: kefSiihaba),
			filledButtonTheme: FilledButtonThemeData(style: ca12naSiihaba),
			outlinedButtonTheme: OutlinedButtonThemeData(style: ca12naSiihaba),
			textButtonTheme: TextButtonThemeData(style: ca12naSiihaba),
			inputDecorationTheme: InputDecorationThemeData(filled: cat2baHaba.filled!, fillColor: cat2baHaba.fillColor, hintStyle: cat2baHaba.hintStyle, border: cat2baHaba.border),
		);
	}
}

class _K61eTahaq extends StatelessWidget {
	const _K61eTahaq(this.k61e, { super.key, this.style, this.textAlign, this.softWrap, this.overflow, this.maxLines, this.textScaler, this.locale, this.strutStyle, this.textWidthBasis, this.textHeightBehavior, this.textDirection, this.selectionColor });
	final String k61e;
	final TextStyle? style;
	final TextAlign? textAlign;
	final bool? softWrap;
	final TextOverflow? overflow;
	final int? maxLines;
	final TextScaler? textScaler;
	final Locale? locale;
	final StrutStyle? strutStyle;
	final TextWidthBasis? textWidthBasis;
	final TextHeightBehavior? textHeightBehavior;
	final TextDirection? textDirection;
	final Color? selectionColor;
	Text _kf2K61e(TextStyle? katakano) => Text(k61e, style: katakano, textAlign: textAlign, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor);
	@override
	Widget build(BuildContext context) {
		if (Weh2.t2l2Saxe == T2l2.qun2 || T2l2KubaS2bana.kf2KubaSai(context)) return _kf2K61e(style);
		final TextStyle katakano = DefaultTextStyle.of(context).style.merge(style);
		final Paint catu5ek = Paint()
			..style = PaintingStyle.stroke
			..strokeJoin = StrokeJoin.round
			..strokeWidth = 3
			..color = Weh2.hunani['t2l2_w2d2']!;
		return Stack(fit: StackFit.passthrough, children: <Widget>[
			ExcludeSemantics(child: _kf2K61e(katakano.copyWith(foreground: catu5ek))),
			_kf2K61e(style),
		]);
	}
}

class _AriibaSak extends ContainerBoxParentData<RenderBox> {}

class Ariiba extends MultiChildRenderObjectWidget {
	const Ariiba({ super.key, required super.children });
	List<Rect> _flakai(BuildContext qaroxema) => <Rect>[
		for (final DisplayFeature kek in MediaQuery.displayFeaturesOf(qaroxema))
			if (kek.type != DisplayFeatureType.cutout && (kek.bounds.shortestSide > 0 || kek.state == DisplayFeatureState.postureHalfOpened)) kek.bounds,
	];
	@override
	RenderObject createRenderObject(BuildContext context) => _AriibaKuba(_flakai(context), Directionality.of(context) == TextDirection.rtl, Weh2.kantoK2f);
	@override
	void updateRenderObject(BuildContext context, covariant _AriibaKuba renderObject) => renderObject.kf2Saxe(_flakai(context), Directionality.of(context) == TextDirection.rtl, Weh2.kantoK2f);
}

class _AriibaKuba extends RenderBox with ContainerRenderObjectMixin<RenderBox, _AriibaSak>, RenderBoxContainerDefaultsMixin<RenderBox, _AriibaSak> {
	_AriibaKuba(this._flakai, this._rtl, this._kantoK2f);
	static const double m2m2 = 304;
	static final double qaqun2 = Weh2.qaqun2['qaqun2_sost2']!;
	List<Rect> _flakai;
	bool _rtl;
	bool _kantoK2f;
	(double, double)? _flakaiKek;
	List<int> _kantaCsaraKek = <int>[];
	(double, int) _kantaHate = (0, 0);

	void kf2Saxe(List<Rect> flakai, bool rtl, bool kantoK2f) {
		_flakai = flakai;
		_rtl = rtl;
		_kantoK2f = kantoK2f;
		markNeedsLayout();
	}

	List<(double, double)> _sefakCsara(double saxeni, double sefini) {
		final int kantaPal6 = ((sefini + qaqun2) / (m2m2 + qaqun2)).floor().clamp(1, childCount < 1 ? 1 : childCount);
		final double wela = (sefini - qaqun2 * (kantaPal6 - 1)) / kantaPal6;
		return <(double, double)>[for (int n2k = 0; n2k < kantaPal6; n2k++) (saxeni + n2k * (wela + qaqun2), wela)];
	}

	List<(double, double)> _kantaCsara(double sefini) {
		final (double, double)? flakai = _flakaiKek;
		if (flakai == null || flakai.$2 > sefini - m2m2 / 2) return _sefakCsara(0, sefini);
		return <(double, double)>[..._sefakCsara(0, flakai.$1 - qaqun2), ..._sefakCsara(flakai.$2 + qaqun2, sefini - flakai.$2 - qaqun2)];
	}

	(double, double)? _flakaiSiihaba() {
		if (!attached || !hasSize || _flakai.isEmpty) return null;
		final Matrix4? s2saboni = Matrix4.tryInvert(getTransformTo(null));
		if (s2saboni == null) return null;
		for (final Rect kek in _flakai) {
			final Rect sefak = MatrixUtils.transformRect(s2saboni, kek);
			if (sefak.height > sefak.width && sefak.left > m2m2 / 2 && sefak.right < size.width - m2m2 / 2) return _rtl ? (size.width - sefak.right, size.width - sefak.left) : (sefak.left, sefak.right);
		}
		return null;
	}

	@override
	void setupParentData(RenderBox child) {
		if (child.parentData is! _AriibaSak) child.parentData = _AriibaSak();
	}

	double _sefiniHat(double Function(RenderBox) k2f) {
		double hat = 0;
		for (RenderBox? kek = firstChild; kek != null; kek = childAfter(kek)) {
			final double sefini = k2f(kek);
			if (sefini > hat) hat = sefini;
		}
		return hat;
	}

	(List<int>, List<double>, double) _raqaCsara(double sefini, List<(double, double)> kantaCsara, double Function(RenderBox, double) lhaK2f) {
		final bool ceme = _kantaCsaraKek.length == childCount && _kantaHate == (sefini, kantaCsara.length);
		final List<double> lhaCsara = List<double>.filled(kantaCsara.length, 0);
		final List<int> kantaCsaraKek = <int>[];
		final List<double> raqaCsara = <double>[];
		for (RenderBox? kek = firstChild; kek != null; kek = childAfter(kek)) {
			final int kanta = ceme ? _kantaCsaraKek[raqaCsara.length] : lhaCsara.indexOf(lhaCsara.reduce(min));
			kantaCsaraKek.add(kanta);
			raqaCsara.add(lhaCsara[kanta]);
			lhaCsara[kanta] += lhaK2f(kek, kantaCsara[kanta].$2) + qaqun2;
		}
		return (kantaCsaraKek, raqaCsara, childCount == 0 ? 0 : lhaCsara.reduce(max) - qaqun2);
	}

	double _lhaHat(double sefini) {
		final double wela = sefini.isFinite ? sefini : computeMaxIntrinsicWidth(double.infinity);
		return _raqaCsara(wela, _kantaCsara(wela), (RenderBox kek, double welaKek) => kek.getMaxIntrinsicHeight(welaKek)).$3;
	}
	@override
	double computeMinIntrinsicWidth(double height) => _sefiniHat((RenderBox kek) => kek.getMinIntrinsicWidth(double.infinity));
	@override
	double computeMaxIntrinsicWidth(double height) => _sefiniHat((RenderBox kek) => kek.getMaxIntrinsicWidth(double.infinity));
	@override
	double computeMinIntrinsicHeight(double width) => _lhaHat(width);
	@override
	double computeMaxIntrinsicHeight(double width) => _lhaHat(width);

	@override
	void performLayout() {
		final double sefini = constraints.hasBoundedWidth ? constraints.maxWidth : computeMaxIntrinsicWidth(double.infinity);
		final List<(double, double)> kantaCsara = _kantaCsara(sefini);
		final List<RenderBox> csara = getChildrenAsList();
		final (List<int> kantaCsaraKek, List<double> raqaCsara, double hat) = _raqaCsara(sefini, kantaCsara, (RenderBox kek, double wela) {
			kek.layout(BoxConstraints.tightFor(width: wela), parentUsesSize: true);
			return kek.size.height;
		});
		_kantaCsaraKek = kantaCsaraKek;
		_kantaHate = (sefini, kantaCsara.length);
		size = constraints.constrain(Size(sefini, hat));
		for (int n2k = 0; n2k < csara.length; n2k++) {
			final (double sefak, double wela) = kantaCsara[kantaCsaraKek[n2k]];
			(csara[n2k].parentData! as _AriibaSak).offset = Offset(_rtl ? sefini - sefak - wela : sefak, _kantoK2f ? hat - raqaCsara[n2k] - csara[n2k].size.height : raqaCsara[n2k]);
		}
		if (_flakai.isNotEmpty || _flakaiKek != null) {
			WidgetsBinding.instance.addPostFrameCallback((_) {
				final (double, double)? flakai = _flakaiSiihaba();
				if (attached && flakai != _flakaiKek) {
					_flakaiKek = flakai;
					markNeedsLayout();
				}
			});
		}
	}

	@override
	void paint(PaintingContext context, Offset offset) => defaultPaint(context, offset);
	@override
	bool hitTestChildren(BoxHitTestResult result, { required Offset position }) => defaultHitTestChildren(result, position: position);
}

class C2xK2f extends StatefulWidget {
	const C2xK2f({ super.key, required this.kek, this.s2yot2ba = 0.96875, this.pse12 = 'pse12_m2m2', this.saxe });
	const C2xK2f.flak({ super.key, required this.kek, this.saxe }) : s2yot2ba = 0.9375, pse12 = 'pse12_sost2';

	final Widget kek;
	final double s2yot2ba;
	final String pse12;
	final ValueChanged<bool>? saxe;

	@override
	State<C2xK2f> createState() => _C2xK2fThaweni();
}

class _C2xK2fThaweni extends State<C2xK2f> {
	bool c2x = false;

	void kf2C2x(bool thaweni) {
		if (c2x == thaweni) return;
		setState(() { c2x = thaweni; });
		widget.saxe?.call(thaweni);
	}

	@override
	Widget build(BuildContext qaroxema) => Listener(
		onPointerDown: (_) => kf2C2x(true),
		onPointerUp: (_) => kf2C2x(false),
		onPointerCancel: (_) => kf2C2x(false),
		child: AnimatedScale(scale: c2x ? widget.s2yot2ba : 1, duration: Weh2.kf2Pse12(widget.pse12), curve: Weh2.k2fIitbe, child: widget.kek),
	);
}

class Flak extends StatefulWidget {
	const Flak({ super.key, required this.k61e, required this.csara, this.tsijesai = false });
	final String k61e;
	final List<Widget> csara;
	final bool tsijesai;
	@override
	State<Flak> createState() => _FlakThaweni();
}

class _FlakThaweni extends State<Flak> {
	bool saxeni = false;
	bool vasaxe = false;
	bool c2x = false;

	Widget kf2Kef(BuildContext qaroxema, Size pal6) => GestureDetector(
		behavior: HitTestBehavior.opaque,
		onTap: () => setState(() { saxeni = !saxeni; }),
		child: AnimatedContainer(
			duration: Weh2.kf2Pse12('pse12_m2m2'),
			constraints: BoxConstraints(minHeight: Weh2.qaqun2['qaqun2_puf2']! * 3),
			alignment: Alignment.center,
			decoration: Weh2.kf2FlakKefHaba(widget.tsijesai, pal6.width, pal6.height, saxeni: saxeni || vasaxe || c2x, c2x: c2x),
			padding: Weh2.kf2FlakKefKekQaqun2Kek(Weh2.kf2KantoSiihabaC2x()),
			child: Weh2.kf2K61e(widget.k61e),
		),
	);

	@override
	Widget build(BuildContext qaroxema) => Pal6K2f(k2fKek: (BuildContext qaroxema, Size pal6) {
		final BoxDecoration haba = Weh2.kf2FlakHaba(widget.tsijesai, pal6.width, pal6.height, c2x: c2x && !saxeni);
		return Weh2.kf2T2l2Kuba(hac0zani: 'flak', haba: haba, child: MouseRegion(
			onEnter: (_) => setState(() { vasaxe = true; }),
			onExit: (_) => setState(() { vasaxe = false; }),
			child: AnimatedContainer(
				duration: Weh2.kf2Pse12('pse12_m2m2'),
				decoration: haba,
				padding: Weh2.kf2FlakQaqun2Kek(Weh2.kf2KantoSiihabaC2x()),
				child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, verticalDirection: Weh2.kantoK2f ? VerticalDirection.up : VerticalDirection.down, children: <Widget>[
					C2xK2f.flak(saxe: (bool thaweni) => setState(() { c2x = thaweni; }), kek: Pal6K2f(k2fKek: kf2Kef)),
					Weh2.kf2FlakHate(saxeni: saxeni, kek: Weh2.kf2Thala(widget.csara, tsijesai: widget.tsijesai)),
				]),
			),
		));
	});
}

class Vem2Kuba extends RoundedRectSliderTrackShape {
	const Vem2Kuba({this.tsijesai = false});

	final bool tsijesai;

	bool get isRounded => false;

	@override
	Rect getPreferredRect({required RenderBox parentBox, Offset offset = Offset.zero, required SliderThemeData sliderTheme, bool isEnabled = false, bool isDiscrete = false}) {
		final double vem2KantoLha = sliderTheme.trackHeight ?? Weh2.kf2Vem2Lha();
		final double vem2KekIitbe = Weh2.kf2Vem2Lha() / 2;
		final double vem2KekZa = parentBox.size.width > vem2KekIitbe * 2 ? parentBox.size.width - vem2KekIitbe * 2 : 0.0;
		return Rect.fromLTWH(offset.dx + vem2KekIitbe, offset.dy + (parentBox.size.height - vem2KantoLha) / 2, vem2KekZa, vem2KantoLha);
	}

	@override
	void paint(PaintingContext qaroxema, Offset offset, {double additionalActiveTrackHeight = 0, required Animation<double> enableAnimation, bool isDiscrete = false, bool isEnabled = false, required RenderBox parentBox, Offset? secondaryOffset, required SliderThemeData sliderTheme, required TextDirection textDirection, required Offset thumbCenter}) {
		final double vem2KantoLha = sliderTheme.trackHeight ?? Weh2.kf2Vem2Lha();
		final welaLha = Rect.fromLTWH(offset.dx, offset.dy + (parentBox.size.height - vem2KantoLha) / 2, parentBox.size.width, vem2KantoLha);
		final RRect vem2Kanto = RRect.fromRectAndRadius(welaLha, Radius.circular(welaLha.height / 2));
		final Paint p6zuk = Paint()
			..style = PaintingStyle.fill
			..color = sliderTheme.inactiveTrackColor ?? const Color(0x20FFFFFF);
		qaroxema.canvas.drawRRect(vem2Kanto, p6zuk);
		final skexa = Weh2.kf2Skexa(tsijesai);
		final Catu5ek catu5ek = Weh2.catu5ek['catu5ek_xaqa']!;
		final double vem2Iitbe = catu5ek.pal6 + Weh2.qaqun2['qaqun2_m2m2']!;
		final Rect vem2Kek = welaLha.deflate(vem2Iitbe);
		final double p6zukLha = vem2Kek.height;
		final bool vem2KekK2f = textDirection == TextDirection.rtl;
		final double p6zukSoza = vem2KekK2f ? (thumbCenter.dx - p6zukLha / 2).clamp(vem2Kek.left, vem2Kek.right) : vem2Kek.left;
		final double p6zukTlakak = vem2KekK2f ? vem2Kek.right : (thumbCenter.dx + p6zukLha / 2).clamp(vem2Kek.left, vem2Kek.right);
		if (p6zukTlakak > p6zukSoza) {
			final RRect c2x = RRect.fromRectAndRadius(Rect.fromLTRB(p6zukSoza, vem2Kek.top, p6zukTlakak, vem2Kek.bottom), Radius.circular(p6zukLha / 2));
			final Paint c2xK2feWeh2 = Paint()
				..style = PaintingStyle.fill
				..color = skexa['kp6te_sweweh2']!;
			qaroxema.canvas.drawRRect(c2x, c2xK2feWeh2);
		}
		final Paint hac0zaniCatu5ek = Paint()
			..style = PaintingStyle.stroke
			..strokeWidth = catu5ek.pal6
			..color = skexa[catu5ek.weh2]!;
		qaroxema.canvas.drawRRect(RRect.fromRectAndRadius(welaLha.deflate(catu5ek.pal6 / 2), Radius.circular(welaLha.height / 2 - catu5ek.pal6 / 2)), hac0zaniCatu5ek);
	}
}

class Vem2KekKuba extends SliderComponentShape {
	const Vem2KekKuba({this.tsijesai = false});

	final bool tsijesai;

	@override
	Size getPreferredSize(bool isEnabled, bool isDiscrete) => Size(Weh2.qaqun2['qaqun2_puf2']!, Weh2.qaqun2['qaqun2_puf2']!);

	@override
	void paint(PaintingContext qaroxema, Offset center, {required Animation<double> activationAnimation, required Animation<double> enableAnimation, required bool isDiscrete, required TextPainter labelPainter, required RenderBox parentBox, required SliderThemeData sliderTheme, required TextDirection textDirection, required double value, required double textScaleFactor, required Size sizeWithOverflow}) {
		final skexa = Weh2.kf2Skexa(tsijesai);
		final double s2yot2ba = 1 + 0.25 * Weh2.k2fIitbe.transform(activationAnimation.value);
		final double p6zukIitbe = (Weh2.qaqun2['qaqun2_puf2']! - Weh2.qaqun2['qaqun2_m2m2']!) / 2 * s2yot2ba;
		final double tiiqiiWela = Weh2.qaqun2['qaqun2_m2m2']! / 2 * s2yot2ba;
		final p6zuk = Paint()
			..style = PaintingStyle.fill
			..color = sliderTheme.thumbColor ?? skexa['kp6te_sweweh2']!;
		qaroxema.canvas.drawCircle(center, p6zukIitbe, p6zuk);
		final tiiqii = Paint()
			..style = PaintingStyle.stroke
			..strokeWidth = tiiqiiWela
			..color = skexa['t2l2_geles']!;
		qaroxema.canvas.drawCircle(center, p6zukIitbe - tiiqiiWela / 2, tiiqii);
	}
}
