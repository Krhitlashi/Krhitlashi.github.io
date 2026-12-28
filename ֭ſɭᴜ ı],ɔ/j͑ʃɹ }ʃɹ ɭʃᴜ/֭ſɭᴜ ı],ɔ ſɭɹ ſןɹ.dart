// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import 'dart:ui' show ImageFilter;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

enum HaxeC2w2q { horizontalTb, horizontalBt, verticalRl, verticalLr, sidewaysRl, sidewaysLr }
enum HaxeC2w2qS2bana { ltr, rtl }
enum HaxeT2l2 { qun2, tahaq }
enum HaxeT2l2S2yot2ba { t2l2, kek }
enum HaxeKanto { tapu, cepu }
enum HaxeKantoKek { sak, s2bana }
enum HaxeSoza { soza, psaz, ctamasai, ptamasai }
enum HaxeSefak { saxeni, sost2, kimexo }

class HaxeC2w2qFal1iqai {
	const HaxeC2w2qFal1iqai(this.c2w2q, this.sakKanto, this.s2banaKanto, this.soza, this.psaz, this.saxeni, this.kimexo, this.tafkaq);
	final HaxeC2w2q c2w2q;
	final HaxeKanto sakKanto;
	final HaxeKanto s2banaKanto;
	final HaxeSoza soza;
	final HaxeSoza psaz;
	final HaxeSoza saxeni;
	final HaxeSoza kimexo;
	final int tafkaq;
}

class HaxeKantoQo {
	const HaxeKantoQo(this.c2w2q, this.s2bana, this.sakKanto, this.s2banaKanto, this.sakSaxeni, this.sakTlakak, this.s2banaSaxeni, this.s2banaTlakak, this.tafkaq);
	final HaxeC2w2q c2w2q;
	final HaxeC2w2qS2bana s2bana;
	final HaxeKanto sakKanto;
	final HaxeKanto s2banaKanto;
	final HaxeSoza sakSaxeni;
	final HaxeSoza sakTlakak;
	final HaxeSoza s2banaSaxeni;
	final HaxeSoza s2banaTlakak;
	final int tafkaq;
}

class Haxe1el2saiKantoQo {
	const Haxe1el2saiKantoQo({required this.sakSaxeni, required this.sakTlakak, required this.s2banaSaxeni, required this.s2banaTlakak});
	final double sakSaxeni;
	final double sakTlakak;
	final double s2banaSaxeni;
	final double s2banaTlakak;
}

const Map<HaxeC2w2q, HaxeC2w2qFal1iqai> haxeC2w2qFal1iqai = <HaxeC2w2q, HaxeC2w2qFal1iqai>{
	HaxeC2w2q.horizontalTb: HaxeC2w2qFal1iqai(HaxeC2w2q.horizontalTb, HaxeKanto.tapu, HaxeKanto.cepu, HaxeSoza.ctamasai, HaxeSoza.ptamasai, HaxeSoza.soza, HaxeSoza.psaz, 0),
	HaxeC2w2q.horizontalBt: HaxeC2w2qFal1iqai(HaxeC2w2q.horizontalBt, HaxeKanto.tapu, HaxeKanto.cepu, HaxeSoza.psaz, HaxeSoza.soza, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 0),
	HaxeC2w2q.verticalRl: HaxeC2w2qFal1iqai(HaxeC2w2q.verticalRl, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ptamasai, HaxeSoza.ctamasai, 90),
	HaxeC2w2q.verticalLr: HaxeC2w2qFal1iqai(HaxeC2w2q.verticalLr, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 90),
	HaxeC2w2q.sidewaysRl: HaxeC2w2qFal1iqai(HaxeC2w2q.sidewaysRl, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ptamasai, HaxeSoza.ctamasai, 90),
	HaxeC2w2q.sidewaysLr: HaxeC2w2qFal1iqai(HaxeC2w2q.sidewaysLr, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.psaz, HaxeSoza.soza, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 270),
};

class HaxeCatu5ek {
	const HaxeCatu5ek(this.pal6, this.weh2);

	final double pal6;
	final String weh2;
}

abstract class _HaxeSiraqKef extends RenderProxyBox {
	double haxeSaxeni = double.negativeInfinity;
	double haxeKimexo = double.infinity;
	bool haxeTapu = false;
	double kf2HaxeLha(Size haxePal6) => haxeTapu ? haxePal6.width : haxePal6.height;
	double kf2HaxeRaqa(Offset haxeRaqa) => haxeTapu ? haxeRaqa.dx : haxeRaqa.dy;
}

class _HaxeSiraqSakHat extends SingleChildRenderObjectWidget {
	const _HaxeSiraqSakHat({ required this.haxeQaqun2, this.haxeTapu = false, required super.child });
	final EdgeInsets haxeQaqun2;
	final bool haxeTapu;
	@override
	RenderObject createRenderObject(BuildContext context) => _HaxeSiraqSakHatKuba(haxeQaqun2, haxeTapu);
	@override
	void updateRenderObject(BuildContext context, covariant _HaxeSiraqSakHatKuba renderObject) => renderObject.haxeQaqun2 = haxeQaqun2;
}

class _HaxeSiraqSakHatKuba extends _HaxeSiraqKef {
	_HaxeSiraqSakHatKuba(this._haxeQaqun2, bool haxeTapu) {
		this.haxeTapu = haxeTapu;
	}
	EdgeInsets _haxeQaqun2;
	set haxeQaqun2(EdgeInsets haxeSaxe) {
		if (_haxeQaqun2 == haxeSaxe) return;
		_haxeQaqun2 = haxeSaxe;
		markNeedsPaint();
	}
	@override
	void paint(PaintingContext context, Offset offset) {
		final RenderObject? haxeKuba = RenderAbstractViewport.maybeOf(this);
		if (haxeKuba is RenderBox) {
			final double haxeSoza = kf2HaxeRaqa(MatrixUtils.transformPoint(getTransformTo(haxeKuba), Offset.zero));
			haxeSaxeni = (haxeTapu ? _haxeQaqun2.left : _haxeQaqun2.top) - haxeSoza;
			haxeKimexo = kf2HaxeLha(haxeKuba.size) - (haxeTapu ? _haxeQaqun2.right : _haxeQaqun2.bottom) - haxeSoza;
		}
		super.paint(context, offset);
	}
}

class HaxeSiraqKek extends SingleChildRenderObjectWidget {
	const HaxeSiraqKek({ super.key, required super.child }) : _haxeSak = null;
	const HaxeSiraqKek._(this._haxeSak, { required super.child });
	final _HaxeQoKa5ikSak? _haxeSak;
	@override
	RenderObject createRenderObject(BuildContext context) => _HaxeSiraqKekKuba(_haxeSak);
	@override
	void updateRenderObject(BuildContext context, covariant _HaxeSiraqKekKuba renderObject) => renderObject.haxeSak = _haxeSak;
}

class _HaxeSiraqKekKuba extends _HaxeSiraqKef {
	_HaxeSiraqKekKuba(this.haxeSak);
	_HaxeQoKa5ikSak? haxeSak;
	_HaxeSiraqKef? haxeP2sa;

	@override
	void attach(PipelineOwner owner) {
		super.attach(owner);
		RenderObject? haxeKuba = parent;
		while (haxeKuba != null && haxeKuba is! _HaxeSiraqKef) haxeKuba = haxeKuba.parent;
		haxeP2sa = haxeKuba as _HaxeSiraqKef?;
	}

	@override
	void detach() {
		haxeP2sa = null;
		super.detach();
	}

	@override
	void performLayout() {
		super.performLayout();
		final _HaxePal6K2fThaweni? haxeThaweni = haxeSak?.thaweni;
		if (haxeThaweni?.haxePal6 == null || haxeThaweni!.haxePal6 == size) return;
		WidgetsBinding.instance.addPostFrameCallback((_) => haxeThaweni.kf2HaxePal6Saxe());
	}

	double kf2HaxeSoza() {
		double haxeSoza = 0;
		for (RenderObject haxeKuba = this; !identical(haxeKuba, haxeP2sa); haxeKuba = haxeKuba.parent!) {
			final ParentData? haxeSefak = haxeKuba.parentData;
			if (haxeSefak is BoxParentData) haxeSoza += kf2HaxeRaqa(haxeSefak.offset);
		}
		return haxeSoza;
	}

	List<double> kf2HaxeKa5ik(_HaxeQoKa5ikSak haxeSak, double haxeKantoLha, double haxeM2m2, double haxePal6) {
		final double haxePuf2 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 4;
		final double haxePuf2Kek = kf2HaxeLha(size).clamp(0.0, haxePuf2);
		final double haxeWela = haxeTapu ? size.height : size.width;
		final double haxeSost2 = (haxeKantoLha < haxeWela ? haxeKantoLha : haxeWela) / 2;
		final double haxeKa5ikPal6 = (haxePuf2Kek > haxeM2m2 ? (haxePuf2Kek - haxeKantoLha) / (haxePuf2Kek - haxeM2m2) : (1 - haxePal6) * 2).clamp(0.0, 1.0);
		final List<double> haxeCa1ara = haxeSak.kefHaba && haxeSak.k2feKek.length == 4 ? haxeSak.k2feKek : HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(haxeSak.saxeSkexa!, size.width, size.height, haxeRupa: haxeSak.saxeRupa);
		final List<double> haxeKa5ikHat = haxeTapu ? [haxeCa1ara[0] + haxeCa1ara[1], haxeCa1ara[2] + haxeCa1ara[3]] : [haxeCa1ara[0] + haxeCa1ara[3], haxeCa1ara[1] + haxeCa1ara[2]];
		final double haxeKa5ikM2m2 = (haxeKantoLha / (haxeKa5ikHat[0] > haxeKa5ikHat[1] ? haxeKa5ikHat[0] : haxeKa5ikHat[1])).clamp(0.0, 1.0);
		return haxeCa1ara.map((double haxeKa5ik) => haxeKa5ik * haxeKa5ikM2m2 + (haxeSost2 - haxeKa5ik * haxeKa5ikM2m2) * haxeKa5ikPal6 * haxeKa5ikPal6).toList();
	}

	@override
	void paint(PaintingContext context, Offset offset) {
		final _HaxeSiraqKantoC2x? haxeKantoSaxe = _HaxeSiraqKantoC2x.haxeKantoC2x;
		_HaxeSiraqKantoC2x.haxeKantoC2x = null;
		kf2HaxeSiraqKantoK2f(context, offset);
		_HaxeSiraqKantoC2x.haxeKantoC2x = haxeKantoSaxe;
	}

	void kf2HaxeSiraqKantoK2f(PaintingContext context, Offset offset) {
		haxeSaxeni = double.negativeInfinity;
		haxeKimexo = double.infinity;
		final _HaxeSiraqKef? haxeP2sa = this.haxeP2sa;
		haxeTapu = haxeP2sa?.haxeTapu ?? false;
		final double haxeLha = kf2HaxeLha(size);
		if (haxeP2sa == null || haxeLha <= 0 || (haxeP2sa.haxeSaxeni.isInfinite && haxeP2sa.haxeKimexo.isInfinite)) return super.paint(context, offset);
		final double haxeSoza = kf2HaxeSoza();
		final double haxeKantoSaxeni = haxeP2sa.haxeSaxeni - haxeSoza;
		final double haxeKantoKimexo = haxeP2sa.haxeKimexo - haxeSoza;
		final double haxeKekSaxeni = haxeKantoSaxeni > 0 ? haxeKantoSaxeni : 0;
		final double haxeKekKimexo = haxeKantoKimexo < haxeLha ? haxeKantoKimexo : haxeLha;
		final double haxeKekLha = haxeKekKimexo - haxeKekSaxeni;
		if (haxeKekLha >= haxeLha - 0.5) return super.paint(context, offset);
		final _HaxeQoKa5ikSak? haxeSak = this.haxeSak;
		final bool haxeKuba = haxeSak?.saxeSkexa != null;
		if (haxeSak != null && !haxeKuba) {
			haxeSaxeni = haxeKantoSaxeni;
			haxeKimexo = haxeKantoKimexo;
			return super.paint(context, offset);
		}
		if (haxeKekLha <= 0) return;
		final double haxePuf2 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;
		final double haxeM2m2 = !haxeKuba && haxeLha <= haxePuf2 * 12 ? haxeLha : (haxeLha - (haxeSak?.xez ?? false ? HaxeWeh2.haxeQaqun2['qaqun2_sost2']! * 2 : haxeLha)).clamp(haxeLha.clamp(0.0, haxePuf2 * 2), haxeLha);
		final double haxePal6 = (haxeKekLha / haxeM2m2).clamp(0.0, 1.0);
		final double haxeKantoLha = haxeKekLha > haxeM2m2 ? haxeKekLha : haxeM2m2;
		final double haxeSost2 = (haxeKekSaxeni + haxeKekKimexo) / 2;
		final bool haxeXez = haxeSak?.xez ?? false;
		final double haxeKantoSoza = haxeXez ? (haxeLha - haxeKantoLha) / 2 : (haxeSost2 - haxeKantoLha / 2).clamp(0.0, haxeLha - haxeKantoLha);
		if (haxeKuba && !haxeXez) {
			final double haxeQaqun2Kek = HaxeWeh2.haxeQaqun2['qaqun2_sost2']!.clamp(0.0, haxeKekLha / 4);
			if (haxeKantoSaxeni > 0) haxeSaxeni = haxeKekSaxeni + haxeQaqun2Kek;
			if (haxeKantoKimexo < haxeLha) haxeKimexo = haxeKekKimexo - haxeQaqun2Kek;
		}
		final Rect haxeKanto = haxeTapu ? Rect.fromLTWH(haxeKantoSoza, 0, haxeKantoLha, size.height) : Rect.fromLTWH(0, haxeKantoSoza, size.width, haxeKantoLha);
		final List<double>? haxeKa5ik = haxeKuba ? kf2HaxeKa5ik(haxeSak!, haxeKantoLha, haxeM2m2, haxePal6) : null;
		final RRect? haxeKantoKek = haxeKa5ik == null ? null : RRect.fromRectAndCorners(haxeKanto, topLeft: Radius.circular(haxeKa5ik[0]), topRight: Radius.circular(haxeKa5ik[1]), bottomRight: Radius.circular(haxeKa5ik[2]), bottomLeft: Radius.circular(haxeKa5ik[3]));
		_HaxeSiraqKantoC2x.haxeKantoC2x = _HaxeSiraqKantoC2x(size, haxeKantoKek, needsCompositing ? haxePal6 : 1);
		void haxeKekK2f(PaintingContext haxeQo, Offset haxeRaqa) {
			if (haxeKa5ik == null || haxeKantoKek == null) {
				if (haxeKantoLha >= haxeLha) return super.paint(haxeQo, haxeRaqa);
				haxeQo.pushClipRect(needsCompositing, haxeRaqa, haxeKanto, super.paint);
				return;
			}
			haxeQo.pushClipRRect(needsCompositing, haxeRaqa, haxeKanto, haxeKantoKek, super.paint);
		}
		final double haxeRaqaKek = haxeSost2 - (haxeKantoSoza + haxeKantoLha / 2) * haxePal6;
		if (haxePal6 >= 1) return haxeKekK2f(context, haxeTapu ? offset.translate(haxeRaqaKek, 0) : offset.translate(0, haxeRaqaKek));
		final Matrix4 haxeTafkaq = (haxeTapu ? Matrix4.translationValues(haxeRaqaKek, size.height / 2 * (1 - haxePal6), 0) : Matrix4.translationValues(size.width / 2 * (1 - haxePal6), haxeRaqaKek, 0))..scaleByDouble(haxePal6, haxePal6, 1, 1);
		void haxeS2yot2ba(PaintingContext haxeQo, Offset haxeRaqa) => haxeQo.pushTransform(needsCompositing, haxeRaqa, haxeTafkaq, haxeKekK2f);
		if (needsCompositing) return haxeS2yot2ba(context, offset);
		context.canvas.saveLayer(offset & size, Paint()..color = Color.fromRGBO(0, 0, 0, haxePal6));
		haxeS2yot2ba(context, offset);
		context.canvas.restore();
	}
}

class _HaxeSiraqKantoC2x {
	const _HaxeSiraqKantoC2x(this.haxePal6, this.haxeKanto, this.haxeKef);
	static _HaxeSiraqKantoC2x? haxeKantoC2x;
	final Size haxePal6;
	final RRect? haxeKanto;
	final double haxeKef;
}

class _HaxeSiraqT2l2 extends SingleChildRenderObjectWidget {
	const _HaxeSiraqT2l2({ this.haxeKa5ik, required super.child });
	final BorderRadius? haxeKa5ik;
	@override
	RenderObject createRenderObject(BuildContext context) => _HaxeSiraqT2l2Kuba(haxeKa5ik);
	@override
	void updateRenderObject(BuildContext context, covariant _HaxeSiraqT2l2Kuba renderObject) => renderObject.haxeKa5ik = haxeKa5ik;
}

class _HaxeSiraqT2l2Kuba extends RenderProxyBox {
	_HaxeSiraqT2l2Kuba(this._haxeKa5ik);
	BorderRadius? _haxeKa5ik;
	set haxeKa5ik(BorderRadius? haxeSaxe) {
		if (_haxeKa5ik == haxeSaxe) return;
		_haxeKa5ik = haxeSaxe;
		markNeedsPaint();
	}
	@override
	void paint(PaintingContext context, Offset offset) {
		final _HaxeSiraqKantoC2x? haxeKantoC2x = _HaxeSiraqKantoC2x.haxeKantoC2x;
		final BorderRadius? haxeKa5ik = _haxeKa5ik;
		if (haxeKa5ik != null) {
			final Rect haxeKuba = Offset.zero & size;
			context.pushClipRRect(needsCompositing, offset, haxeKuba, (haxeKantoC2x?.haxePal6 == size ? haxeKantoC2x?.haxeKanto : null) ?? haxeKa5ik.toRRect(haxeKuba), super.paint);
		} else if (haxeKantoC2x != null && haxeKantoC2x.haxeKef < 1) {
			context.pushOpacity(offset, (haxeKantoC2x.haxeKef * 255).round(), super.paint);
		} else {
			super.paint(context, offset);
		}
	}
}

class HaxeHaba extends BoxDecoration {
	const HaxeHaba({ super.color, super.border, super.borderRadius });
	@override
	BoxPainter createBoxPainter([VoidCallback? onChanged]) => _HaxeHabaK2f(this, super.createBoxPainter(onChanged));
}

class _HaxeHabaK2f extends BoxPainter {
	_HaxeHabaK2f(this.haxeHaba, this.haxeP6zuk);
	final HaxeHaba haxeHaba;
	final BoxPainter haxeP6zuk;
	@override
	void paint(Canvas canvas, Offset offset, ImageConfiguration configuration) {
		final _HaxeSiraqKantoC2x? haxeKantoC2x = _HaxeSiraqKantoC2x.haxeKantoC2x;
		final RRect? haxeKanto = haxeKantoC2x?.haxePal6 == configuration.size ? haxeKantoC2x?.haxeKanto?.shift(offset) : null;
		if (haxeKanto == null) return haxeP6zuk.paint(canvas, offset, configuration);
		final Color? haxeWeh2 = haxeHaba.color;
		if (haxeWeh2 != null) canvas.drawRRect(haxeKanto, Paint()..color = haxeWeh2);
		final BoxBorder? haxeCatu5ek = haxeHaba.border;
		if (haxeCatu5ek != null) canvas.drawRRect(haxeKanto.deflate(haxeCatu5ek.top.width / 2), haxeCatu5ek.top.toPaint());
	}
	@override
	void dispose() {
		haxeP6zuk.dispose();
		super.dispose();
	}
}

class HaxePal6K2f extends StatefulWidget {
	const HaxePal6K2f({super.key, required this.k2fKek});
	final Widget Function(BuildContext, Size) k2fKek;
	@override
	State<HaxePal6K2f> createState() => _HaxePal6K2fThaweni();
}

class _HaxePal6K2fThaweni extends State<HaxePal6K2f> {
	Size? haxePal6;
	late final _HaxeQoKa5ikSak haxeQoKa5ikSak = _HaxeQoKa5ikSak(this);
	void kf2HaxePal6Saxe() {
		if (mounted) setState(() {});
	}
	@override
	void initState() {
		super.initState();
		HaxeWeh2.haxeQoKa5ikQoCsara.add(haxeQoKa5ikSak);
	}
	@override
	void dispose() {
		HaxeWeh2.haxeQoKa5ikQoCsara.remove(haxeQoKa5ikSak);
		super.dispose();
	}
	@override
	Widget build(BuildContext qaroxema) {
		return HaxeSiraqKek._(haxeQoKa5ikSak, child: Builder(builder: (qaroxema) {
			WidgetsBinding.instance.addPostFrameCallback((_) {
				if (!mounted) return;
				final haxeK2f = qaroxema.findRenderObject();
				if (haxeK2f is RenderBox && haxeK2f.hasSize) {
					haxeQoKa5ikSak.kubaQo = haxeK2f;
					if (haxePal6 != haxeK2f.size) {
						setState(() { haxePal6 = haxeK2f.size; });
					}
				}
				HaxeWeh2.kf2HaxeKa5ikSaxeniK2fe();
			});
			final haxeNetlakii = HaxeWeh2.haxeQoKa5ikKakzik;
			HaxeWeh2.haxeQoKa5ikKakzik = haxeQoKa5ikSak;
			try {
				return widget.k2fKek(qaroxema, haxePal6 ?? Size.zero);
			} finally {
				HaxeWeh2.haxeQoKa5ikKakzik = haxeNetlakii;
			}
		}));
	}
}

class _HaxeQoKa5ikSak {
	_HaxeQoKa5ikSak(this.thaweni);
	final _HaxePal6K2fThaweni thaweni;
	RenderBox? kubaQo;
	String? saxeSkexa;
	bool saxeRupa = false;
	bool xez = false;
	bool kefHaba = false;
	bool kefFal1iqai = false;
	List<double> k2feKek = <double>[];
	List<double>? kakzikTlakak(String ksaka, bool haxeRupa) {
		final bool haxeAla = kefHaba && ksaka == saxeSkexa && haxeRupa == saxeRupa && kefFal1iqai == (HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0) && k2feKek.length == 4;
		return haxeAla ? k2feKek : null;
	}
}
class _HaxeQoKa5ikAraq {
	_HaxeQoKa5ikAraq(this.malaaxema, this.kubaQo, this.raqa, this.bana, this.ciina, this.xekapii, this.k2feKek);
	final _HaxeQoKa5ikSak malaaxema;
	final RenderBox kubaQo;
	final Rect raqa;
	final Rect bana;
	final int ciina;
	final List<double> xekapii;
	final List<double> k2feKek;
}
class HaxeT2l2KubaS2bana extends InheritedWidget {
	const HaxeT2l2KubaS2bana({ super.key, required this.haxeKubaKek, required super.child });
	final bool haxeKubaKek;
	static bool of(BuildContext qaroxema) => qaroxema.dependOnInheritedWidgetOfExactType<HaxeT2l2KubaS2bana>()?.haxeKubaKek ?? false;
	@override
	bool updateShouldNotify(HaxeT2l2KubaS2bana oldWidget) => haxeKubaKek != oldWidget.haxeKubaKek;
}

class HaxeS2banaKek extends MaterialScrollBehavior {
	const HaxeS2banaKek();
	@override
	Widget buildOverscrollIndicator(BuildContext context, Widget child, ScrollableDetails details) => child;
}

class _HaxeT2l2Sefak extends SingleChildRenderObjectWidget {
	const _HaxeT2l2Sefak({ required super.child });
	@override
	RenderObject createRenderObject(BuildContext context) => _HaxeT2l2SefakKuba(_haxeSefakPal6(context));
	@override
	void updateRenderObject(BuildContext context, covariant _HaxeT2l2SefakKuba renderObject) => renderObject.haxePal6 = _haxeSefakPal6(context);
	Size _haxeSefakPal6(BuildContext context) {
		MediaQuery.sizeOf(context);
		return View.of(context).physicalSize / View.of(context).devicePixelRatio;
	}
}

class _HaxeT2l2SefakKuba extends RenderProxyBox {
	_HaxeT2l2SefakKuba(this._haxePal6);
	Size _haxePal6;
	set haxePal6(Size haxeSaxe) {
		if (_haxePal6 == haxeSaxe) return;
		_haxePal6 = haxeSaxe;
		markNeedsLayout();
	}
	@override
	void performLayout() {
		size = constraints.biggest;
		child?.layout(BoxConstraints.tight(_haxePal6));
	}
	@override
	bool hitTest(BoxHitTestResult result, { required Offset position }) => false;
	@override
	void paint(PaintingContext context, Offset offset) {
		final Matrix4? haxeTafkaq = Matrix4.tryInvert(getTransformTo(null));
		if (haxeTafkaq != null) context.pushTransform(needsCompositing, offset, haxeTafkaq, super.paint);
	}
}

class _HaxeT2l2T2l2Kuba extends StatelessWidget {
	const _HaxeT2l2T2l2Kuba({ required this.qo, required this.haxeQoKa5ik, required this.child });
	final String qo;
	final BorderRadiusGeometry? haxeQoKa5ik;
	final Widget child;
	@override
	Widget build(BuildContext qaroxema) {
		if (HaxeT2l2KubaS2bana.of(qaroxema)) return child;
		final bool haxeSozanu = HaxeWeh2.haxeQoSozanuCsara.contains(qo);
		final bool haxeKek = HaxeWeh2.haxeT2l2Saxe == HaxeT2l2.tahaq && HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.kek;
		if (!haxeKek && !haxeSozanu) return child;
		final BorderRadius haxeKakzik = haxeQoKa5ik?.resolve(Directionality.of(qaroxema)) ?? BorderRadius.zero;
		if (haxeSozanu && HaxeWeh2.haxeT2l2Saxe == HaxeT2l2.tahaq && !haxeKek) {
			return HaxeT2l2KubaS2bana(
				haxeKubaKek: true,
				child: _HaxeSiraqT2l2(
					haxeKa5ik: haxeKakzik,
					child: Stack(
						fit: StackFit.passthrough,
						children: <Widget>[
							Positioned.fill(child: _HaxeT2l2Sefak(child: HaxeWeh2.kf2HaxeT2l2Weh2Kuba(haxeT2l2T2l2Sak: HaxeWeh2.haxeT2l2T2l2SakSaxe))),
							child,
						],
					),
				),
			);
		}
		final bool haxeVem2QoKek = qo == 'vem2';
		final Widget haxeQoHunani = haxeVem2QoKek ? const SizedBox.expand() : child;
		final Widget haxeWeh2Kuba = _HaxeSiraqT2l2(child: ColoredBox(color: haxeSozanu ? HaxeWeh2.kf2HaxeSkexa(false)['t2l2_w2d2']! : HaxeWeh2.kf2HaxeKs2buWeh2(false), child: haxeQoHunani));
		final Widget haxeT2l2Kuba = _HaxeSiraqT2l2(
			haxeKa5ik: haxeKakzik,
			child: haxeSozanu
				? BackdropFilter(filter: HaxeWeh2.haxeMahaK2f, child: haxeWeh2Kuba)
				: BackdropFilter.grouped(filter: HaxeWeh2.haxeMahaK2f, child: haxeWeh2Kuba),
		);
		if (!haxeVem2QoKek) return HaxeT2l2KubaS2bana(haxeKubaKek: true, child: haxeT2l2Kuba);
		return HaxeT2l2KubaS2bana(
			haxeKubaKek: true,
			child: Stack(
				fit: StackFit.passthrough,
				children: <Widget>[
					Positioned.fill(child: haxeT2l2Kuba),
					_HaxeSiraqT2l2(child: child),
				],
			),
		);
	}
}
class HaxeWeh2 {
	HaxeWeh2._();

	static int haxeC2w2qFal1iqaiPal6 = 0;
	static HaxeC2w2q haxeC2w2qSaxe = HaxeC2w2q.horizontalTb;
	static String haxeGawe = 'aih';
	static HaxeC2w2qS2bana haxeS2banaSaxe = HaxeC2w2qS2bana.ltr;
	static HaxeT2l2 haxeT2l2Saxe = HaxeT2l2.qun2;
	static HaxeT2l2S2yot2ba haxeT2l2S2yot2baSaxe = HaxeT2l2S2yot2ba.t2l2;
	static ImageProvider? haxeT2l2T2l2SakSaxe;
	static bool haxeRupaQoK61eCepu = false;
	static bool haxeRupaQoK61eRtl = false;
	static bool haxeRupaQoK61ePsaz = false;
	static const Set<String> haxeQoSozanuCsara = <String>{ 'sozanu', 'thalaN2tase' };
	static final ImageFilter haxeMahaK2f = ImageFilter.blur(sigmaX: haxeMahaPal6, sigmaY: haxeMahaPal6);
	static final List<_HaxeQoKa5ikSak> haxeQoKa5ikQoCsara = <_HaxeQoKa5ikSak>[];
	static _HaxeQoKa5ikSak? haxeQoKa5ikKakzik;
	static bool haxeQoKa5ikSaxeniK2feKek = false;
	static final Map<String, List<double>> haxeKa5ikKek = <String, List<double>>{};
	static void Function()? haxeKa5ikKekKef;
	static void haxeKa5ikKekSaxeniK2feKek() => haxeKa5ikKekKef?.call();
	static String kf2HaxeKa5ikKekQo(String ksaka, bool haxeRupa) => ksaka + (haxeRupa ? '|r' : '|l') + (haxeC2w2qFal1iqaiPal6 != 0 ? '|b' : '|t');

	static const Map<String, Color> haxeHunani = <String, Color>{
		't2l2_geles': Color(0xFF000000),
		't2l2_w2d2': Color(0xA0000000),
		'kef_geles': Color(0xFFFFFFFF),
		'kef_sost2': Color(0xFFC8C8C8),
		'tanek_c2c2he': Color(0x10FFFFFF),
		'tanek_sost2': Color(0x20FFFFFF),
		'tanek_3ohe': Color(0x30FFFFFF),
		'tanek_hunani': Color(0x20000000),
	};

	static const Map<String, Color> haxe1ije = <String, Color>{
		't2l2_geles': Color(0xFFFFFFFF),
		't2l2_w2d2': Color(0xA0FFFFFF),
		'kef_geles': Color(0xFF000000),
		'kef_sost2': Color(0xFF484848),
		'tanek_c2c2he': Color(0x08000000),
		'tanek_sost2': Color(0x10000000),
		'tanek_3ohe': Color(0x20000000),
		'tanek_hunani': Color(0x18FFFFFF),
	};

	static const Map<String, List<double>> haxeKa5ik = <String, List<double>>{
		'ka5ik': <double>[ 0.5, 0.25, 3, 1 ],
		'c2q': <double>[ 0.5, 0.5, 6, 6 ],
		'sukf2quthala': <double>[ 0.5, 0.5, 3, 3 ],
	};

	static const Map<String, double> haxeQaqun2 = <String, double>{
		'qaqun2_puf2': 16,
		'qaqun2_sost2': 12,
		'qaqun2_x2x2q': 8,
		'qaqun2_m2m2': 4,
	};

	static const Map<String, double> haxePse12 = <String, double>{
		'pse12_sost2': 0.2336092320164805,
		'pse12_puf2': 0.467218464032961,
		'pse12_m2m2': 0.11680461600824026,
	};

	static const Map<String, HaxeCatu5ek> haxeCatu5ek = <String, HaxeCatu5ek>{
		'catu5ek_1': HaxeCatu5ek(1, 'tanek_sost2'),
		'catu5ek_2': HaxeCatu5ek(1, 'tanek_3ohe'),
		'catu5ek_hunani': HaxeCatu5ek(1, 'tanek_hunani'),
	};

	static const Map<String, bool> haxeQoT2l2 = <String, bool>{ 'thala': true, 'sukf2quthala': true, 'ca12na': true, 'cat2ba': true, 'ksaka': true, 'ksakaKek': true, 'sak': false, 'flak': true, 'sozanu': true, 'cakaxa': true, 'vem2': true, 'sukf2qani': true, 'weh2': true, 'cab6tem2': true, 'cab6tem2Kek': false, 'c2w2qkuba': true, 'thalaN2tase': true };
	static const double haxeMahaPal6 = 32;
	static const double haxeMahaS2yot2ba = 1.125;
	static const double haxeCan2kW2d2 = 0.4375;
	static const double haxeCan2kSefini = 7;
	static const double haxeCan2kL6da = 2;
	static const double haxeCan2kPet = 2;
	static const double haxeCan2kKa5ik = 1;
	static const Map<String, double> haxeKefPal6 = <String, double>{ 'ksaka': 48, 'kp6te': 40, 'ksakap2sa': 30, 'ksakat2xa': 21, 'kef': 16, 'niitanu': 12 };
	static const double haxeSaxeS2yot2ba = 0.875;
	static const Cubic haxeK2fKa5ik = Cubic(0.25, 0.1, 0.25, 1);

	static Duration kf2HaxePse12(String ksaka) => Duration(microseconds: (HaxeWeh2.haxePse12[ksaka]! * Duration.microsecondsPerSecond).round());

	static Map<String, Color> kf2HaxeSkexa(bool haxe1ijesai) => haxe1ijesai ? HaxeWeh2.haxe1ije : HaxeWeh2.haxeHunani;

	static Color kf2HaxeKs2buWeh2(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return Color.alphaBlend(haxeSkexa['tanek_c2c2he']!, haxeSkexa['t2l2_w2d2']!);
	}

	static HaxeC2w2qFal1iqai kf2HaxeC2w2qFal1iqai(HaxeC2w2q c2w2q) => haxeC2w2qFal1iqai[c2w2q]!;

	static HaxeKantoQo kf2HaxeKantoQoC2x() => HaxeWeh2.kf2HaxeKantoQo(HaxeWeh2.haxeC2w2qSaxe, HaxeWeh2.haxeS2banaSaxe);

	static double kf2HaxeQoSozanuQoQaqun2() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;
	static double kf2HaxeQoSozanuWelaKek() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 32;
	static String kf2HaxeQoSozanuQo(String kanto) => kanto == 'soza' ? 'cakaxa' : (kanto == 'psaz' ? 'ksaka' : 'sozanu');

	static EdgeInsets kf2HaxeQoSozanuQaqun2Kek(String katakano) {
		final HaxeKantoQo kantoQo = HaxeWeh2.kf2HaxeKantoQoC2x();
		if (katakano == 'cakaxa') return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 8, 8, 8, 8);
		if (katakano == 'ksaka') return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 16, 16, 8, 8);
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 8, 8, 8, 8);
	}

	static Widget kf2HaxeQoSozanuKuba({ required String kanto, required List<Widget> haxeCa1ara, Key? key, bool haxeSaxeni = true, VoidCallback? haxeTlakak }) {
		return HaxeWeh2.kf2HaxeThaweniK2f(key: key, haxeSaxeni: haxeSaxeni, haxeTlakak: haxeTlakak, haxeKek: HaxePal6K2f(k2fKek: (BuildContext qaroxema, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeThalaN2taseHaba(false, haxePal6.width, haxePal6.height);
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'thalaN2tase',
				haxeHaba: haxeHaba,
				child: Container(
					decoration: haxeHaba,
					padding: HaxeWeh2.kf2HaxeQoSozanuQaqun2Kek(HaxeWeh2.kf2HaxeQoSozanuQo(kanto)),
					child: NotificationListener<OverscrollIndicatorNotification>(
						onNotification: (OverscrollIndicatorNotification notification) {
							notification.disallowIndicator();
							return true;
						},
						child: HaxeWeh2.kf2HaxeSiraq(haxeKek: HaxeWeh2.kf2HaxeKanta(haxeCa1ara)),
					),
				),
			);
		}));
	}

	static const List<String> haxeKantoCsara = <String>['soza', 'ptama', 'psaz', 'ctama'];

	static Widget kf2HaxeQoSozanuSozaKek(String kanto, Widget haxeQoKek) {
		final bool haxeRtl = HaxeWeh2.haxeS2banaSaxe == HaxeC2w2qS2bana.rtl;
		return HaxeWeh2.kf2HaxeRupaQoSozanuSozaKek(!haxeRtl ? kanto : (kanto == 'ctama' ? 'ptama' : (kanto == 'ptama' ? 'ctama' : kanto)), haxeQoKek);
	}

	static Widget kf2HaxeRupaQoSozanuSozaKek(String kanto, Widget haxeQoKek) {
		final int haxeN2k = haxeKantoCsara.indexOf(kanto);
		final String haxeKanto = haxeN2k < 0 ? kanto : haxeKantoCsara[(haxeN2k - HaxeWeh2.haxeC2w2qFal1iqaiPal6) % 4];
		final (Alignment haxeSefak, double? haxeSefini, double? haxeLha) = switch (haxeKanto) {
			'soza' => (Alignment.topCenter, double.infinity, null),
			'psaz' => (Alignment.bottomCenter, double.infinity, null),
			'ctama' => (Alignment.centerLeft, null, double.infinity),
			'ptama' => (Alignment.centerRight, null, double.infinity),
			_ => (Alignment.center, null, null),
		};
		final Widget haxeKuba = SizedBox(width: haxeSefini, height: haxeLha, child: haxeQoKek);
		return Padding(padding: EdgeInsets.all(HaxeWeh2.kf2HaxeQoSozanuQoQaqun2()), child: Align(alignment: haxeSefak, child: haxeSefini == null ? IntrinsicWidth(child: haxeKuba) : haxeKuba));
	}

	static Widget kf2HaxeQoS2banaSozanuKuba(BuildContext qaroxema, Widget haxeQoSozanu) {
		final Size haxePal6 = MediaQuery.sizeOf(qaroxema);
		final bool haxeCepu = (haxePal6.width <= haxePal6.height) == HaxeWeh2.haxeC2w2qFal1iqaiPal6.isEven;
		return HaxeWeh2.kf2HaxeRupaQoSozanuSozaKek(haxePal6.shortestSide > HaxeWeh2.kf2HaxeQoSozanuWelaKek() ? 'sost2' : (haxeCepu ? 'psaz' : 'ctama'), haxeQoSozanu);
	}

	static Widget kf2HaxeQoSozanuCafas(BuildContext qaroxema, { required Widget haxeKek, required VoidCallback haxePete }) {
		return RotatedBox(quarterTurns: HaxeWeh2.haxeC2w2qFal1iqaiPal6, child: Padding(
			padding: MediaQuery.paddingOf(qaroxema),
			child: Stack(fit: StackFit.expand, children: <Widget>[
				GestureDetector(behavior: HitTestBehavior.opaque, onTap: haxePete),
				haxeKek,
			]),
		));
	}
	static HaxeKantoQo kf2HaxeKantoQo(HaxeC2w2q c2w2q, [HaxeC2w2qS2bana s2bana = HaxeC2w2qS2bana.ltr]) {
		final haxeFal1iqai = HaxeWeh2.kf2HaxeC2w2qFal1iqai(c2w2q);
		HaxeSoza vfok(HaxeSoza haxeSoza) {
			if (!HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) {
				return haxeSoza;
			}
			switch (haxeSoza) {
				case HaxeSoza.ctamasai:
					return HaxeSoza.ptamasai;
				case HaxeSoza.ptamasai:
					return HaxeSoza.ctamasai;
				case HaxeSoza.soza:
					return HaxeSoza.psaz;
				case HaxeSoza.psaz:
					return HaxeSoza.soza;
			}
		}
		return HaxeKantoQo(
			c2w2q,
			s2bana,
			haxeFal1iqai.sakKanto,
			haxeFal1iqai.s2banaKanto,
			vfok(haxeFal1iqai.soza),
			vfok(haxeFal1iqai.psaz),
			haxeFal1iqai.saxeni,
			haxeFal1iqai.kimexo,
			haxeFal1iqai.tafkaq,
		);
	}

	static HaxeSoza kf2HaxeKantoQoKek(HaxeKantoQo kantoQo, HaxeKantoKek kanto, HaxeSefak saxeni) {
		if (kanto == HaxeKantoKek.sak) {
			return saxeni == HaxeSefak.saxeni ? kantoQo.sakSaxeni : kantoQo.sakTlakak;
		}
		return saxeni == HaxeSefak.saxeni ? kantoQo.s2banaSaxeni : kantoQo.s2banaTlakak;
	}

	static Size kf2HaxePal6(HaxeKantoQo kantoQo, double sakPal6, double s2banaPal6) {
		if (kantoQo.sakKanto == HaxeKanto.tapu) {
			return Size(sakPal6, s2banaPal6);
		}
		return Size(s2banaPal6, sakPal6);
	}

	static Map<HaxeSoza, double> kf2HaxeQoSoza(HaxeKantoQo kantoQo, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		final haxeQaqun2 = <HaxeSoza, double>{ HaxeSoza.soza: 0, HaxeSoza.psaz: 0, HaxeSoza.ctamasai: 0, HaxeSoza.ptamasai: 0 };
		haxeQaqun2[kantoQo.sakSaxeni] = sakSaxeni;
		haxeQaqun2[kantoQo.sakTlakak] = sakTlakak;
		haxeQaqun2[kantoQo.s2banaSaxeni] = s2banaSaxeni;
		haxeQaqun2[kantoQo.s2banaTlakak] = s2banaTlakak;
		return haxeQaqun2;
	}

	static EdgeInsets kf2HaxeQoQaqun2Hat(HaxeKantoQo kantoQo, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		final haxeQoQaqun2Hat = HaxeWeh2.kf2HaxeQoSoza(kantoQo, sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak);
		return EdgeInsets.fromLTRB(haxeQoQaqun2Hat[HaxeSoza.ctamasai]!, haxeQoQaqun2Hat[HaxeSoza.soza]!, haxeQoQaqun2Hat[HaxeSoza.ptamasai]!, haxeQoQaqun2Hat[HaxeSoza.psaz]!);
	}

	static EdgeInsets kf2HaxeQaqun2(HaxeKantoQo kantoQo, double sakQaqun2, double s2banaQaqun2) {
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2);
	}

	static EdgeInsets kf2HaxeFlakQaqun2Kek(HaxeKantoQo kantoQo) {
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 8, 8, 8, 8);
	}

	static EdgeInsets kf2HaxeFlakKefKekQaqun2Kek(HaxeKantoQo kantoQo) {
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 12, 12, 12, 12);
	}

	static EdgeInsetsDirectional kf2HaxeQoQaqun2HatKanto(double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		return EdgeInsetsDirectional.fromSTEB(sakSaxeni, s2banaSaxeni, sakTlakak, s2banaTlakak);
	}

	static Alignment kf2HaxeSefak(HaxeKantoQo kantoQo, HaxeSefak sakSefak, HaxeSefak s2banaSefak) {
		double haxeWela = 0;
		double haxeLha = 0;
		void kf2Kanto(HaxeKanto kanto, HaxeSefak sefak, HaxeSoza saxeni, HaxeSoza kimexo) {
			if (sefak == HaxeSefak.sost2) {
				return;
			}
			final haxeSoza = sefak == HaxeSefak.saxeni ? saxeni : kimexo;
			final haxePal6 = haxeSoza == HaxeSoza.ctamasai ? -1.0 : (haxeSoza == HaxeSoza.ptamasai ? 1.0 : 0.0);
			if (kanto == HaxeKanto.tapu) {
				haxeWela = haxePal6;
			} else {
				haxeLha = haxePal6;
			}
		}
		kf2Kanto(kantoQo.sakKanto, sakSefak, kantoQo.sakSaxeni, kantoQo.sakTlakak);
		kf2Kanto(kantoQo.s2banaKanto, s2banaSefak, kantoQo.s2banaSaxeni, kantoQo.s2banaTlakak);
		return Alignment(haxeWela, haxeLha);
	}

	static Haxe1el2saiKantoQo kf2Haxe1el2saiKantoQo(HaxeKantoQo kantoQo, EdgeInsets haxeQaqun2Kek) {
		final haxe1el2sai = <HaxeSoza, double>{
			HaxeSoza.soza: haxeQaqun2Kek.top,
			HaxeSoza.psaz: haxeQaqun2Kek.bottom,
			HaxeSoza.ctamasai: haxeQaqun2Kek.left,
			HaxeSoza.ptamasai: haxeQaqun2Kek.right,
		};
		return Haxe1el2saiKantoQo(
			sakSaxeni: haxe1el2sai[kantoQo.sakSaxeni]!,
			sakTlakak: haxe1el2sai[kantoQo.sakTlakak]!,
			s2banaSaxeni: haxe1el2sai[kantoQo.s2banaSaxeni]!,
			s2banaTlakak: haxe1el2sai[kantoQo.s2banaTlakak]!,
		);
	}

	static Haxe1el2saiKantoQo kf2Haxe1el2saiSoza(BuildContext qaroxema, HaxeKantoQo kantoQo) {
		return HaxeWeh2.kf2Haxe1el2saiKantoQo(kantoQo, MediaQuery.paddingOf(qaroxema));
	}

	static EdgeInsets kf2Haxe1el2saiQaqun2(BuildContext qaroxema) {
		final haxeQaqun2Kek = MediaQuery.paddingOf(qaroxema);
		return EdgeInsets.fromLTRB(haxeQaqun2Kek.left, haxeQaqun2Kek.top, haxeQaqun2Kek.right, haxeQaqun2Kek.bottom);
	}

	static Widget kf2HaxeK2fC2w2q({required Widget haxeKek, required HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana = HaxeC2w2qS2bana.ltr}) {
		final haxeFal1iqai = HaxeWeh2.kf2HaxeC2w2qFal1iqai(c2w2q);
		final haxeTafkaqKekKuba = RotatedBox(quarterTurns: haxeFal1iqai.tafkaq ~/ 90, child: haxeKek);
		return Directionality(textDirection: HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr, child: haxeTafkaqKekKuba);
	}

	static final RegExp haxeQun2K61e = RegExp(r'\s+');

	static List<String> kf2HaxeXezCa1ara(String haxeK61e) => haxeK61e.split(haxeQun2K61e).where((String haxeXez) => haxeXez.isNotEmpty).toList();

	static List<String> kf2HaxeVacepu(String k61e) => HaxeWeh2.kf2HaxeXezCa1ara(HaxeWeh2.kf2HaxeTbo(k61e));

	static final Map<(String, TextStyle, TextScaler, double), Size> haxeK61ePal6Csara = <(String, TextStyle, TextScaler, double), Size>{};

	static Size kf2HaxeK61ePal6(String k61e, TextStyle katakano, {TextScaler haxeS2yot2ba = TextScaler.noScaling, double haxeSefini = double.infinity}) {
		final (String, TextStyle, TextScaler, double) haxeKsaka = (k61e, katakano, haxeS2yot2ba, haxeSefini);
		final Size? haxeKekQo = haxeK61ePal6Csara[haxeKsaka];
		if (haxeKekQo != null) return haxeKekQo;
		final TextPainter haxeK2feWeh2Kek = TextPainter(text: TextSpan(text: k61e, style: katakano), textAlign: TextAlign.center, textDirection: TextDirection.ltr, textScaler: haxeS2yot2ba)..layout(maxWidth: haxeSefini);
		final Size haxePal6 = haxeK2feWeh2Kek.size;
		haxeK2feWeh2Kek.dispose();
		if (haxeK61ePal6Csara.length >= 1024) haxeK61ePal6Csara.clear();
		return haxeK61ePal6Csara[haxeKsaka] = haxePal6;
	}
	static bool kf2HaxeC2w2qCepu(HaxeC2w2q c2w2q) => c2w2q != HaxeC2w2q.horizontalTb && c2w2q != HaxeC2w2q.horizontalBt;

	static bool kf2HaxeC2w2qRl(HaxeC2w2q c2w2q) => c2w2q == HaxeC2w2q.verticalRl || c2w2q == HaxeC2w2q.sidewaysRl;

	static bool kf2HaxeC2w2qPsaz(HaxeC2w2q c2w2q) => c2w2q == HaxeC2w2q.sidewaysRl || c2w2q == HaxeC2w2q.sidewaysLr || c2w2q == HaxeC2w2q.horizontalBt;

	static bool kf2HaxeC2w2qS2banaK2f(HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana) => HaxeWeh2.kf2HaxeC2w2qCepu(c2w2q) ? HaxeWeh2.kf2HaxeC2w2qRl(c2w2q) : s2bana == HaxeC2w2qS2bana.rtl;

	static String kf2HaxeC2w2qVacepuK2f(String k61e, HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana) {
		final List<String> haxeCa1ara = HaxeWeh2.kf2HaxeVacepu(k61e);
		final List<String> haxeKekCa1ara = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? haxeCa1ara.reversed.toList() : haxeCa1ara;
		return haxeKekCa1ara.join(HaxeWeh2.kf2HaxeC2w2qCepu(c2w2q) ? '\n' : ' ');
	}

	static Widget kf2HaxeC2w2qKantoQo({required Widget haxeKek, required HaxeC2w2q c2w2q, required HaxeC2w2qS2bana s2bana}) {
		final int haxeFal1iqaiPal6 = c2w2q == HaxeC2w2q.sidewaysLr ? 3 : (HaxeWeh2.kf2HaxeC2w2qCepu(c2w2q) ? 1 : 0);
		HaxeWeh2.haxeC2w2qFal1iqaiPal6 = haxeFal1iqaiPal6;
		HaxeWeh2.haxeC2w2qSaxe = c2w2q;
		s2bana = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? HaxeC2w2qS2bana.rtl : HaxeC2w2qS2bana.ltr;
		HaxeWeh2.haxeS2banaSaxe = s2bana;
		final TextDirection haxeCiiwiiq = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr;
		if (haxeFal1iqaiPal6 == 0) {
			return BackdropGroup(child: Directionality(textDirection: haxeCiiwiiq, child: haxeKek));
		}
		return LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final MediaQueryData haxeQaxem2Qo = MediaQuery.of(qaroxema);
			EdgeInsets kf2HaxeTafkaq(EdgeInsets haxeQaqunii) => haxeFal1iqaiPal6 == 1
				? EdgeInsets.fromLTRB(haxeQaqunii.top, haxeQaqunii.right, haxeQaqunii.bottom, haxeQaqunii.left)
				: EdgeInsets.fromLTRB(haxeQaqunii.bottom, haxeQaqunii.left, haxeQaqunii.top, haxeQaqunii.right);
			return RotatedBox(
				quarterTurns: haxeFal1iqaiPal6,
				child: MediaQuery(
					data: haxeQaxem2Qo.copyWith(
						size: Size(pal6Sefak.maxHeight, pal6Sefak.maxWidth),
						padding: kf2HaxeTafkaq(haxeQaxem2Qo.padding),
						viewPadding: kf2HaxeTafkaq(haxeQaxem2Qo.viewPadding),
						viewInsets: kf2HaxeTafkaq(haxeQaxem2Qo.viewInsets),
					),
					child: BackdropGroup(child: Directionality(textDirection: haxeCiiwiiq, child: haxeKek)),
				),
			);
		});
	}

	static Widget kf2HaxeQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool haxeRupa = false, bool haxeKekQo = false}) {
		final String haxeK61eTbo = HaxeWeh2.kf2HaxeTbo(k61e);
		final int haxeFal1iqaiPal6 = haxeRupa ? 0 : HaxeWeh2.haxeC2w2qFal1iqaiPal6;
		final bool haxeRtl = HaxeWeh2.haxeRupaQoK61eRtl;
		final int haxeHagaFal1iqai = (4 - haxeFal1iqaiPal6) % 4;
		final bool haxeQun2 = !haxeRtl && (haxeKekQo || haxeFal1iqaiPal6 == 0);
		final List<String> haxeKekS2banaQo = haxeQun2 ? const <String>[] : HaxeWeh2.kf2HaxeXezCa1ara(haxeK61eTbo);
		if (haxeKekS2banaQo.isEmpty) {
			return HaxeSiraqKek(child: Text(haxeK61eTbo, key: key, style: katakano, textAlign: textAlign ?? TextAlign.center, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor));
		}
		final List<String> haxeCa1ara = haxeRtl ? haxeKekS2banaQo.reversed.toList() : haxeKekS2banaQo;
		final TextAlign haxeQoSefak = textAlign ?? TextAlign.center;
		final MainAxisAlignment haxeTcii = haxeQoSefak == TextAlign.center ? MainAxisAlignment.center : ((haxeQoSefak == TextAlign.right || haxeQoSefak == TextAlign.end) ? MainAxisAlignment.end : MainAxisAlignment.start);
		final AlignmentGeometry haxeKubaQoSefak = haxeQoSefak == TextAlign.center ? Alignment.center : ((haxeQoSefak == TextAlign.right || haxeQoSefak == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);
		final double haxeHagaQoPal6 = katakano?.fontSize ?? HaxeWeh2.haxeKefPal6['kef']!;
		final double haxeK61eKek = haxeHagaQoPal6 * 1.55;
		final double haxeQaqun2Pal6 = haxeHagaQoPal6 * 0.25;
		if (haxeFal1iqaiPal6 == 0) {
			return HaxeSiraqKek(child: Wrap(spacing: haxeQaqun2Pal6, textDirection: TextDirection.rtl, alignment: haxeQoSefak == TextAlign.center ? WrapAlignment.center : WrapAlignment.start, crossAxisAlignment: WrapCrossAlignment.center, children: <Widget>[
				for (final String haxeXez in haxeKekS2banaQo) FittedBox(fit: BoxFit.scaleDown, child: Transform.flip(flipX: true, child: Text(haxeXez, style: katakano, textDirection: TextDirection.ltr, softWrap: false, maxLines: 1, textScaler: textScaler))),
			]));
		}
		final List<Widget> haxeK61eCsara = <Widget>[];
		for (int haxeN2k = 0; haxeN2k < haxeCa1ara.length; haxeN2k++) {
			if (haxeN2k > 0) haxeK61eCsara.add(SizedBox(width: haxeQaqun2Pal6));
			final Widget haxeK61eKekQo = SizedBox(height: haxeK61eKek, child: Center(child: Text(haxeCa1ara[haxeN2k], style: katakano, textDirection: TextDirection.ltr, textAlign: TextAlign.center, softWrap: false, maxLines: 1, overflow: TextOverflow.visible, textScaler: textScaler)));
			haxeK61eCsara.add(RotatedBox(quarterTurns: haxeHagaFal1iqai, child: Transform.flip(flipX: haxeRtl, child: haxeK61eKekQo)));
		}
		final Widget haxeKantoKek = Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: haxeTcii, textDirection: TextDirection.ltr, crossAxisAlignment: CrossAxisAlignment.center, children: haxeK61eCsara);
		return HaxeSiraqKek(child: FittedBox(fit: BoxFit.scaleDown, alignment: haxeKubaQoSefak, child: haxeKantoKek));
	}

	static Widget kf2HaxeRupaQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool? haxeCepu}) {
		if (haxeCepu ?? HaxeWeh2.haxeRupaQoK61eCepu) {
			return HaxeSiraqKek(child: HaxeWeh2.kf2HaxeRupaCepuQoK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, textScaler: textScaler));
		}
		return kf2HaxeQoK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor, haxeRupa: true);
	}

	static double kf2HaxeRupaCepuQoLha([double haxeHagaQoPal6 = 16]) => haxeHagaQoPal6 * 1.75 * 2;

	static Widget kf2HaxeRupaCepuQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, TextScaler? textScaler}) {
		final List<String> haxeCa1ara = HaxeWeh2.kf2HaxeVacepu(k61e);
		if (haxeCa1ara.isEmpty) return const SizedBox.shrink();
		return LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final TextStyle haxeK61eKekQoQo = DefaultTextStyle.of(qaroxema).style.merge(katakano);
			final double haxeHagaQoPal6 = haxeK61eKekQoQo.fontSize ?? HaxeWeh2.haxeKefPal6['kef']!;
			final double haxeKutsuq = haxeHagaQoPal6 * 1.75;
			final double haxeQoQaqun2 = haxeHagaQoPal6 * 0.25;
			final TextScaler haxePal6KekQoHat = textScaler ?? TextScaler.noScaling;
			final List<double> haxeWelaHat = haxeCa1ara.map((String haxeK61eKekQo) => HaxeWeh2.kf2HaxeK61ePal6(haxeK61eKekQo, haxeK61eKekQoQo, haxeS2yot2ba: haxePal6KekQoHat).width).toList();
			final double haxePuf2Lha = pal6Sefak.hasBoundedHeight ? pal6Sefak.maxHeight : haxeKutsuq * 3.0;
			final int haxePuf2KantoPal6 = (haxePuf2Lha / haxeKutsuq).floor().clamp(haxeCa1ara.length < 2 ? 1 : 2, haxeCa1ara.length);
			final int haxeKantoKekPal6 = (haxeCa1ara.length / haxePuf2KantoPal6).ceil().clamp(1, haxeCa1ara.length);
			final int haxeKantoPal6 = (haxeCa1ara.length / haxeKantoKekPal6).ceil();
			final List<Widget> haxeKantoCsara = <Widget>[];
			final List<double> haxeKantoKekWela = <double>[];
			int haxeN2kKek = 0;
			for (int haxeKantoN2k = 0; haxeKantoN2k < haxeKantoKekPal6 && haxeN2kKek < haxeCa1ara.length; haxeKantoN2k++) {
				final int haxeKekTlakak = haxeCa1ara.length - haxeN2kKek;
				final int haxeKantoTlakak = haxeKantoKekPal6 - haxeKantoN2k;
				final int haxePal6Kek = (haxeKekTlakak / haxeKantoTlakak).ceil();
				double haxeKantoKekSefini = 0.0;
				final List<Widget> haxeKutsuqCsara = <Widget>[];
				for (int haxeKekN2k = 0; haxeKekN2k < haxePal6Kek && haxeN2kKek < haxeCa1ara.length; haxeKekN2k++) {
					final String haxeK61eKekQo = haxeCa1ara[haxeN2kKek];
					final double haxeK61eKekQoSefini = haxeWelaHat[haxeN2kKek];
					if (haxeKantoKekSefini < haxeK61eKekQoSefini) haxeKantoKekSefini = haxeK61eKekQoSefini;
					haxeKutsuqCsara.add(SizedBox(height: haxeKutsuq, child: Center(child: Transform.flip(flipX: HaxeWeh2.haxeRupaQoK61eRtl, child: Text(haxeK61eKekQo, style: haxeK61eKekQoQo, textDirection: TextDirection.ltr, textAlign: TextAlign.center, softWrap: false, maxLines: 1, textScaler: textScaler)))));
					haxeN2kKek++;
				}
				haxeKantoKekWela.add(haxeKantoKekSefini);
				haxeKantoCsara.add(SizedBox(width: haxeKantoKekSefini, child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.center, children: haxeKutsuqCsara)));
			}
			final List<Widget> haxeKantoTsiizo = <Widget>[];
			double haxeQoPal6HatSefini = 0.0;
			for (int haxeTona = 0; haxeTona < haxeKantoCsara.length; haxeTona++) {
				final int haxeKantoN2k = HaxeWeh2.haxeRupaQoK61eRtl ? haxeKantoCsara.length - 1 - haxeTona : haxeTona;
				if (haxeTona > 0) { haxeKantoTsiizo.add(SizedBox(width: haxeQoQaqun2)); haxeQoPal6HatSefini += haxeQoQaqun2; }
				final double haxeKantoKekSefini = haxeKantoKekWela[haxeKantoN2k];
				haxeQoPal6HatSefini += haxeKantoKekSefini;
				haxeKantoTsiizo.add(haxeKantoCsara[haxeKantoN2k]);
			}
			final double haxeQoPal6HatLha = haxeKantoPal6 * haxeKutsuq;
			final AlignmentGeometry haxeQoSefak = (textAlign == null || textAlign == TextAlign.center) ? Alignment.center : ((textAlign == TextAlign.right || textAlign == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);
			final Widget haxeQoK61eKuba = SizedBox(width: haxeQoPal6HatSefini, height: haxeQoPal6HatLha, child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: haxeKantoTsiizo));
			if (!pal6Sefak.hasBoundedWidth && !pal6Sefak.hasBoundedHeight) return haxeQoK61eKuba;
			return FittedBox(fit: BoxFit.scaleDown, alignment: haxeQoSefak, child: haxeQoK61eKuba);
		});
	}

	static List<double> kf2HaxeKa5ikQoKa5ikS2banaQo(String ksaka, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxePal6 = HaxeWeh2.haxeKa5ik[ksaka]!;
		final haxePuf2 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;
		final bool haxeSefiniAla = haxeSefini.isFinite && haxeSefini > 0;
		final bool haxeL6daAla = haxeL6da.isFinite && haxeL6da > 0;
		final double haxeQoHat = haxeSefiniAla && haxeL6daAla
			? (haxeSefini < haxeL6da ? haxeSefini : haxeL6da)
			: (haxeSefiniAla ? haxeSefini : (haxeL6daAla ? haxeL6da : 0.0));
		final double haxeWela = (haxePal6[0] * haxeQoHat).clamp(0.0, haxePuf2 * haxePal6[2]);
		final double haxeLha = (haxePal6[1] * haxeQoHat).clamp(0.0, haxePuf2 * haxePal6[3]);
		final bool haxeXesaka = !haxeRupa && HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0;
		return haxeXesaka
			? <double>[haxeLha, haxeWela, haxeLha, haxeWela]
			: <double>[haxeWela, haxeLha, haxeWela, haxeLha];
	}

	static bool kf2HaxeQoKa5ikKantiistif(List<double> haxeSaxeni, List<double> haxeTlakak) {
		if (haxeSaxeni.length != haxeTlakak.length) return false;
		for (int haxeN2k = 0; haxeN2k < haxeSaxeni.length; haxeN2k++) {
			if ((haxeSaxeni[haxeN2k] - haxeTlakak[haxeN2k]).abs() >= 0.01) return false;
		}
		return true;
	}

	static void kf2HaxeKa5ikSaxeniK2fe() {
		if (HaxeWeh2.haxeQoKa5ikSaxeniK2feKek) return;
		HaxeWeh2.haxeQoKa5ikSaxeniK2feKek = true;
		Future<void>.microtask(() {
			HaxeWeh2.haxeQoKa5ikSaxeniK2feKek = false;
			HaxeWeh2.kf2HaxeKa5ikQoXekapii();
		});
	}
	static EdgeInsets kf2HaxeQoKa5ikQaqun2Kek(RenderObject haxeQoSakHat, Set<RenderObject> haxeMoto) {
		RenderObject haxeCutluKek = haxeQoSakHat;
		for (int haxeQoT2l2Kek = 0; haxeQoT2l2Kek < 8; haxeQoT2l2Kek++) {
			final List<RenderObject> haxeTsiizoCsara = <RenderObject>[];
			haxeCutluKek.visitChildren((RenderObject haxeQoKek) {
				haxeTsiizoCsara.add(haxeQoKek);
			});
			if (haxeTsiizoCsara.length != 1) return EdgeInsets.zero;
			haxeCutluKek = haxeTsiizoCsara[0];
			if (haxeMoto.contains(haxeCutluKek)) return EdgeInsets.zero;
			if (haxeCutluKek is RenderPadding) {
				return haxeCutluKek.padding.resolve(haxeCutluKek.textDirection ?? TextDirection.ltr);
			}
		}
		return EdgeInsets.zero;
	}

	static RenderObject kf2HaxeQoKa5ikQaqun2Pal6(RenderBox haxeKuba) {
		RenderObject haxeQaqun2Pal6 = haxeKuba;
		RenderObject haxeCutluKek = haxeKuba;
		final Matrix4 haxeTafkaqKek = Matrix4.identity();
		while (haxeCutluKek.parent != null) {
			final RenderObject haxeKubaP6zuk = haxeCutluKek.parent!;
			haxeTafkaqKek.setIdentity();
			haxeKubaP6zuk.applyPaintTransform(haxeCutluKek, haxeTafkaqKek);
			if ((haxeTafkaqKek.storage[0] - 1).abs() > 1e-6 || haxeTafkaqKek.storage[1].abs() > 1e-6 || haxeTafkaqKek.storage[4].abs() > 1e-6 || (haxeTafkaqKek.storage[5] - 1).abs() > 1e-6) break;
			haxeCutluKek = haxeKubaP6zuk;
			haxeQaqun2Pal6 = haxeCutluKek;
		}
		return haxeQaqun2Pal6;
	}

	static void kf2HaxeKa5ikQoXekapii() {
		final Set<RenderObject> haxeMoto = <RenderObject>{};
		for (final _HaxeQoKa5ikSak haxeSak in HaxeWeh2.haxeQoKa5ikQoCsara) {
			if (haxeSak.kubaQo != null) haxeMoto.add(haxeSak.kubaQo!);
		}
		final List<_HaxeQoKa5ikAraq> haxeAraqHat = <_HaxeQoKa5ikAraq>[];
		for (final _HaxeQoKa5ikSak haxeSak in HaxeWeh2.haxeQoKa5ikQoCsara) {
			if (!haxeSak.thaweni.mounted) continue;
			final RenderBox? haxeKuba = haxeSak.kubaQo;
			final String? haxeRuva = haxeSak.saxeSkexa;
			if (haxeKuba == null || haxeRuva == null || !haxeKuba.attached || !haxeKuba.hasSize) continue;
			final RenderObject haxeQaqun2Pal6 = HaxeWeh2.kf2HaxeQoKa5ikQaqun2Pal6(haxeKuba);
			final Matrix4 haxeCaxo = haxeKuba.getTransformTo(haxeQaqun2Pal6);
			final Offset haxeSaksiq = MatrixUtils.transformPoint(haxeCaxo, Offset.zero);
			final Rect haxeWelaLha = haxeSaksiq & haxeKuba.size;
			if (haxeWelaLha.width <= 0 || haxeWelaLha.height <= 0) continue;
			final EdgeInsets haxeQaqunii = HaxeWeh2.kf2HaxeQoKa5ikQaqun2Kek(haxeKuba, haxeMoto);
			final Rect haxeQoHunani = haxeQaqunii.deflateRect(haxeWelaLha);
			final List<double> haxeQoHat = HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(haxeRuva, haxeKuba.size.width, haxeKuba.size.height, haxeRupa: haxeSak.saxeRupa);
			haxeAraqHat.add(_HaxeQoKa5ikAraq(haxeSak, haxeKuba, haxeWelaLha, haxeQoHunani, haxeKuba.depth, haxeQoHat, List<double>.from(haxeQoHat)));
		}
		if (haxeAraqHat.isEmpty) return;
		haxeAraqHat.sort((_HaxeQoKa5ikAraq haxeSaxeni, _HaxeQoKa5ikAraq haxeTlakak) => haxeTlakak.ciina.compareTo(haxeSaxeni.ciina));
		final Map<RenderObject, _HaxeQoKa5ikAraq> haxeAraqK2fQoKuba = <RenderObject, _HaxeQoKa5ikAraq>{};
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			haxeAraqK2fQoKuba[haxeAraq.kubaQo] = haxeAraq;
		}
		final Map<RenderObject, List<_HaxeQoKa5ikAraq>> haxePiica = <RenderObject, List<_HaxeQoKa5ikAraq>>{};
		bool kf2HaxeAla(List<double> haxeKa5ikCa1ara) => haxeKa5ikCa1ara.any((double haxeKa5ikWela) => haxeKa5ikWela > 0);
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			if (!kf2HaxeAla(haxeAraq.k2feKek)) continue;
			RenderObject? haxePutse = haxeAraq.kubaQo.parent;
			while (haxePutse != null) {
				final RenderObject haxeKubaP6zukKuba = haxePutse;
				if (haxeAraqK2fQoKuba.containsKey(haxeKubaP6zukKuba)) haxePiica.putIfAbsent(haxeKubaP6zukKuba, () => <_HaxeQoKa5ikAraq>[]).add(haxeAraq);
				haxePutse = haxeKubaP6zukKuba.parent;
			}
		}
		const double haxeXekuxa = 2.0;
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			final List<double> haxeK2feCsara = haxeAraq.k2feKek;
			final List<_HaxeQoKa5ikAraq>? haxeQoKa5ikTsiizo = haxePiica[haxeAraq.kubaQo];
			if (haxeQoKa5ikTsiizo == null || !kf2HaxeAla(haxeK2feCsara)) continue;
			final List<double> haxeTlakakHat = <double>[-1, -1, -1, -1];
			for (final _HaxeQoKa5ikAraq haxeAlaKek in haxeQoKa5ikTsiizo) {
				if (!kf2HaxeAla(haxeAlaKek.k2feKek)) continue;
				final Rect haxeAlaRaqa = haxeAlaKek.raqa;
				for (int haxeKa5ikKek = 0; haxeKa5ikKek < 4; haxeKa5ikKek++) {
					final bool haxeCtama = haxeKa5ikKek == 0 || haxeKa5ikKek == 3;
					final bool haxeQoSoza = haxeKa5ikKek < 2;
					double kf2HaxeTapu(Rect haxeKubaKek) => haxeCtama ? haxeAlaRaqa.left - haxeKubaKek.left : haxeKubaKek.right - haxeAlaRaqa.right;
					double kf2HaxeCepu(Rect haxeKubaKek) => haxeQoSoza ? haxeAlaRaqa.top - haxeKubaKek.top : haxeKubaKek.bottom - haxeAlaRaqa.bottom;
					if (kf2HaxeTapu(haxeAraq.bana).abs() > haxeXekuxa || kf2HaxeCepu(haxeAraq.bana).abs() > haxeXekuxa) continue;
					final double haxeTapu = kf2HaxeTapu(haxeAraq.raqa);
					final double haxeCepu = kf2HaxeCepu(haxeAraq.raqa);
					final double haxeTlakak = haxeAlaKek.k2feKek[haxeKa5ikKek] + (haxeTapu < haxeCepu ? haxeTapu : haxeCepu);
					if (haxeTlakak > haxeTlakakHat[haxeKa5ikKek]) haxeTlakakHat[haxeKa5ikKek] = haxeTlakak;
				}
			}
			for (int haxeKa5ikKek = 0; haxeKa5ikKek < 4; haxeKa5ikKek++) {
				if (haxeTlakakHat[haxeKa5ikKek] >= 0 && haxeTlakakHat[haxeKa5ikKek] < haxeK2feCsara[haxeKa5ikKek]) {
					haxeK2feCsara[haxeKa5ikKek] = haxeTlakakHat[haxeKa5ikKek];
				}
			}
		}
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			final _HaxeQoKa5ikSak haxeSak = haxeAraq.malaaxema;
			final bool haxeKekQoHat = !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeAraq.k2feKek, haxeAraq.xekapii);
			final bool haxeFal1iqaiKek = haxeKekQoHat && haxeSak.kefFal1iqai != (HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0);
			if (haxeKekQoHat != haxeSak.kefHaba || haxeFal1iqaiKek || (haxeKekQoHat && !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeAraq.k2feKek, haxeSak.k2feKek))) {
				haxeSak.k2feKek = List<double>.from(haxeAraq.k2feKek);
				haxeSak.kefHaba = haxeKekQoHat;
				haxeSak.kefFal1iqai = HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0;
				if (haxeSak.thaweni.mounted) haxeSak.thaweni.setState(() {});
			}
			final String? haxeSaxeniKsaka = haxeSak.saxeSkexa;
			if (haxeSaxeniKsaka != null) {
				final List<double> haxeKa5ikSaxeni = HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(haxeSaxeniKsaka, haxeAraq.kubaQo.size.width, haxeAraq.kubaQo.size.height, haxeRupa: haxeSak.saxeRupa);
				if (kf2HaxeAla(haxeKa5ikSaxeni)) {
					final String haxeKekQo = HaxeWeh2.kf2HaxeKa5ikKekQo(haxeSaxeniKsaka, haxeSak.saxeRupa);
					final List<double>? haxeKekS2bana = HaxeWeh2.haxeKa5ikKek[haxeKekQo];
					if (haxeKekS2bana == null || !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeKekS2bana, haxeKa5ikSaxeni)) {
						HaxeWeh2.haxeKa5ikKek[haxeKekQo] = List<double>.from(haxeKa5ikSaxeni);
						HaxeWeh2.haxeKa5ikKekSaxeniK2feKek();
					}
				}
			}
		}
	}

	static BorderRadius kf2HaxeKa5ikCatu5ek(String ksaka, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSak = HaxeWeh2.haxeQoKa5ikKakzik;
		if (haxeSak != null && haxeSak.saxeSkexa == null) {
			haxeSak.saxeSkexa = ksaka;
			haxeSak.saxeRupa = haxeRupa;
		}
		final bool haxeSefiniAla = haxeSefini.isFinite && haxeSefini > 0;
		final bool haxeL6daAla = haxeL6da.isFinite && haxeL6da > 0;
		List<double>? haxeKekS2bana = haxeSak?.kakzikTlakak(ksaka, haxeRupa);
		if (haxeKekS2bana == null && !haxeSefiniAla && !haxeL6daAla) {
			haxeKekS2bana = HaxeWeh2.haxeKa5ikKek[HaxeWeh2.kf2HaxeKa5ikKekQo(ksaka, haxeRupa)];
		}
		final List<double> haxeKa5ikSaxeni = haxeKekS2bana ?? HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(ksaka, haxeSefini, haxeL6da, haxeRupa: haxeRupa);
		return BorderRadius.only(
			topLeft: Radius.circular(haxeKa5ikSaxeni[0]),
			topRight: Radius.circular(haxeKa5ikSaxeni[1]),
			bottomRight: Radius.circular(haxeKa5ikSaxeni[2]),
			bottomLeft: Radius.circular(haxeKa5ikSaxeni[3]),
		);
	}

	static BorderRadius kf2HaxeRupaKa5ikCatu5ek(String ksaka, double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek(ksaka, haxeSefini, haxeL6da, haxeRupa: true);
	}

	static BorderRadius kf2HaxeCat2baQoKa5ik(double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da);
	}

	static BorderRadius kf2HaxeCa12naQoKa5ik(double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa);
	}

	static BorderRadius kf2HaxeVem2QoQoKa5ik(double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa);
	}

	static BorderSide kf2HaxeCatu5ekQoCatu5ek(String ksaka, bool haxe1ijesai) {
		final haxeCatu5ek = HaxeWeh2.haxeCatu5ek[ksaka]!;
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BorderSide(width: haxeCatu5ek.pal6, color: haxeSkexa[haxeCatu5ek.weh2]!);
	}

	static BoxDecoration kf2HaxeThalaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}
	static BoxDecoration kf2HaxeSukf2quthalaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_3ohe'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('sukf2quthala', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCa12naHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeFlakHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeFlakKefHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false, bool haxeSaxeni = false}) {
		HaxeWeh2.haxeQoKa5ikKakzik?.xez = true;
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: const Color(0x00000000),
			border: Border.all(color: haxeSkexa[haxeSaxeni ? 'tanek_3ohe' : 'tanek_sost2']!, width: 2),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeSozanuHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCakaxaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeKsakaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeC2w2qkubaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeSakHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['kef_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeVem2Haba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeWeh2Haba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCab6tem2Haba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCab6tem2KekHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['kef_geles'],
			border: Border.all(color: haxeSkexa['tanek_hunani']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeThalaN2taseHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static ButtonStyle kf2HaxeQoCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da, {required bool haxeRupa, required String weh2, required String saxeni, required String c2x, required String kef, required String catu5ek, required String ka5ik, required String ka5ikC2x, required EdgeInsetsGeometry haxeQaqun2Kek, required Size haxeM2m2}) {
		HaxeWeh2.haxeQoKa5ikKakzik?.xez = true;
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return ButtonStyle(
			backgroundColor: WidgetStateProperty.resolveWith<Color>((Set<WidgetState> haxeSefak) {
				if (haxeSefak.contains(WidgetState.pressed)) return haxeSkexa[c2x]!;
				return haxeSkexa[haxeSefak.contains(WidgetState.hovered) || haxeSefak.contains(WidgetState.focused) ? saxeni : weh2]!;
			}),
			foregroundColor: WidgetStatePropertyAll<Color>(haxeSkexa[kef]!),
			textStyle: WidgetStatePropertyAll<TextStyle>(HaxeWeh2.kf2HaxeKefQo()),
			side: WidgetStatePropertyAll<BorderSide>(HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek(catu5ek, haxe1ijesai)),
			shape: WidgetStateProperty.resolveWith<OutlinedBorder>((Set<WidgetState> haxeSefak) {
				return RoundedRectangleBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek(haxeSefak.contains(WidgetState.pressed) ? ka5ikC2x : ka5ik, haxeSefini, haxeL6da, haxeRupa: haxeRupa));
			}),
			padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(haxeQaqun2Kek),
			minimumSize: WidgetStatePropertyAll<Size>(haxeM2m2),
			tapTargetSize: MaterialTapTargetSize.shrinkWrap,
			overlayColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			surfaceTintColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			shadowColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			elevation: const WidgetStatePropertyAll<double>(0),
			animationDuration: HaxeWeh2.kf2HaxePse12('pse12_m2m2'),
		);
	}

	static InputDecoration kf2HaxeQoCat2baHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {required String weh2, required String kefSost2, required String catu5ek, required String ka5ik, required EdgeInsetsGeometry haxeQaqun2Kek}) {
		HaxeWeh2.haxeQoKa5ikKakzik?.xez = true;
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final OutlineInputBorder haxeCatu5ek = OutlineInputBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek(ka5ik, haxeSefini, haxeL6da), borderSide: HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek(catu5ek, haxe1ijesai));
		return InputDecoration(
			filled: true,
			fillColor: haxeSkexa[weh2],
			hintStyle: TextStyle(color: haxeSkexa[kefSost2]),
			contentPadding: haxeQaqun2Kek,
			border: haxeCatu5ek,
			enabledBorder: haxeCatu5ek,
			focusedBorder: haxeCatu5ek,
		);
	}

	static ButtonStyle kf2HaxeCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		return HaxeWeh2.kf2HaxeQoCa12naQo(haxe1ijesai, haxeSefini, haxeL6da, haxeRupa: haxeRupa, weh2: 'tanek_sost2', saxeni: 'tanek_3ohe', c2x: 'tanek_3ohe', kef: 'kef_geles', catu5ek: 'catu5ek_1', ka5ik: 'ka5ik', ka5ikC2x: 'c2q', haxeQaqun2Kek: const EdgeInsetsDirectional.fromSTEB(12, 12, 12, 12), haxeM2m2: const Size(0, 56));
	}

	static ButtonStyle kf2HaxeRupaCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, haxeSefini, haxeL6da, haxeRupa: true).copyWith(minimumSize: WidgetStatePropertyAll<Size>(Size.zero), padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(EdgeInsets.zero));
	}

	static ButtonStyle kf2HaxeKsakaKekQo(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		return HaxeWeh2.kf2HaxeQoCa12naQo(haxe1ijesai, haxeSefini, haxeL6da, haxeRupa: haxeRupa, weh2: 'tanek_sost2', saxeni: 'tanek_3ohe', c2x: 'tanek_3ohe', kef: 'kef_geles', catu5ek: 'catu5ek_1', ka5ik: 'ka5ik', ka5ikC2x: 'c2q', haxeQaqun2Kek: const EdgeInsetsDirectional.fromSTEB(8, 8, 8, 8), haxeM2m2: const Size(32, 56));
	}

	static InputDecoration kf2HaxeCat2baHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeQoCat2baHaba(haxe1ijesai, haxeSefini, haxeL6da, weh2: 'tanek_sost2', kefSost2: 'kef_sost2', catu5ek: 'catu5ek_1', ka5ik: 'ka5ik', haxeQaqun2Kek: const EdgeInsetsDirectional.fromSTEB(16, 16, 16, 16));
	}

	static InputDecoration kf2HaxeQoS2banaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeQoCat2baHaba(haxe1ijesai, haxeSefini, haxeL6da, weh2: 'tanek_sost2', kefSost2: 'kef_sost2', catu5ek: 'catu5ek_1', ka5ik: 'ka5ik', haxeQaqun2Kek: const EdgeInsetsDirectional.fromSTEB(8, 8, 8, 8));
	}

	static BoxDecoration kf2HaxeK2feS2banaKekHaba(bool haxe1ijesai, bool sukfiiq, double haxeSefini, double haxeL6da) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(
			color: sukfiiq ? haxeSkexa['tanek_3ohe'] : haxeSkexa['tanek_sost2'],
			border: Border.all(color: sukfiiq ? haxeSkexa['kef_geles']! : haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!),
		);
	}

	static BoxDecoration kf2HaxeQoN2kHaba(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(color: haxeSkexa['kef_geles'], borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2));
	}

	static double kf2HaxeVem2QoLha() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! + HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']! + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2;

	static BoxDecoration kf2HaxeSkakefaniHaba(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final HaxeCatu5ek haxeCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_1']!;
		return HaxeHaba(
			color: haxeSkexa['kef_geles'],
			border: Border.all(color: haxeSkexa[haxeCatu5ek.weh2]!, width: haxeCatu5ek.pal6),
			borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!),
		);
	}

	static BoxDecoration kf2HaxeCan2kKantoKubaHaba(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxeHaba(color: haxeSkexa['kef_geles'], borderRadius: BorderRadius.circular(HaxeWeh2.haxeCan2kKa5ik));
	}

	static Widget kf2HaxeCan2kKantoKuba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		return Container(width: haxeSefini, height: haxeL6da, decoration: HaxeWeh2.kf2HaxeCan2kKantoKubaHaba(haxe1ijesai));
	}

	static SliderThemeData kf2HaxeVem2Tom6nu(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return SliderThemeData(
			trackHeight: HaxeWeh2.kf2HaxeVem2QoLha(),
			activeTrackColor: haxeSkexa['tanek_sost2'],
			inactiveTrackColor: haxeSkexa['tanek_sost2'],
			thumbColor: haxeSkexa['kef_geles'],
			overlayColor: Colors.transparent,
			overlayShape: RoundSliderOverlayShape(overlayRadius: HaxeWeh2.kf2HaxeVem2QoLha() / 2),
			showValueIndicator: ShowValueIndicator.never,
			thumbShape: HaxeVem2QoVem2KekKubaQo(haxe1ijesai: haxe1ijesai),
			trackShape: HaxeVem2KubaQo(haxe1ijesai: haxe1ijesai),
		);
	}

	static Widget kf2HaxeCab6tem2({required double haxeVem2Kek, bool haxe1ijesai = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeCab6tem2Haba(haxe1ijesai, haxePal6.width, haxePal6.height);
			final HaxeCatu5ek haxeCab6tem2KekCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_hunani']!;
			final double haxeCab6tem2KekLha = 12 + 4 + 4 + haxeCab6tem2KekCatu5ek.pal6 * 2;
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'cab6tem2',
				haxeHaba: haxeHaba,
				child: Container(
					decoration: haxeHaba,
					padding: EdgeInsetsDirectional.fromSTEB(4, 4, 4, 4),
					child: SizedBox(
						height: haxeCab6tem2KekLha,
						child: FractionallySizedBox(
							alignment: AlignmentDirectional.centerStart,
							widthFactor: haxeVem2Kek.clamp(0.0, 1.0),
							child: DecoratedBox(
								decoration: BoxDecoration(
									color: haxeSkexa['kef_geles'],
									border: Border.all(color: haxeSkexa[haxeCab6tem2KekCatu5ek.weh2]!, width: haxeCab6tem2KekCatu5ek.pal6),
									borderRadius: BorderRadius.circular(haxeCab6tem2KekLha / 2),
								),
							),
						),
					),
				),
			);
		});
	}

	static bool get haxeKantoK2f => HaxeWeh2.haxeC2w2qSaxe == HaxeC2w2q.verticalLr || HaxeWeh2.haxeC2w2qSaxe == HaxeC2w2q.horizontalBt;

	static Widget kf2HaxeKanta(List<Widget> haxeCa1ara) {
		return Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, verticalDirection: HaxeWeh2.haxeKantoK2f ? VerticalDirection.up : VerticalDirection.down, spacing: HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!, children: haxeCa1ara);
	}

	static Widget kf2HaxeKantaTapu(List<Widget> haxeCa1ara) {
		return Row(mainAxisAlignment: MainAxisAlignment.center, spacing: HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!, children: haxeCa1ara);
	}

	static Widget kf2HaxeSiraq({ required Widget haxeKek, EdgeInsets haxeQaqun2 = EdgeInsets.zero, EdgeInsets haxeQaqun2Sost2 = EdgeInsets.zero }) {
		return SingleChildScrollView(reverse: HaxeWeh2.haxeKantoK2f, padding: haxeQaqun2 + haxeQaqun2Sost2, child: _HaxeSiraqSakHat(haxeQaqun2: haxeQaqun2, child: haxeKek));
	}

	static Widget kf2HaxeSiraqTapu(List<Widget> haxeCa1ara) {
		return HaxeSiraqKek(child: SingleChildScrollView(scrollDirection: Axis.horizontal, child: _HaxeSiraqSakHat(haxeQaqun2: EdgeInsets.zero, haxeTapu: true, child: HaxeWeh2.kf2HaxeKantaTapu(haxeCa1ara))));
	}

	static Widget kf2HaxeSiraqKanta(BuildContext qaroxema, { required List<Widget> haxeCa1ara }) {
		final EdgeInsets haxeSakHat = MediaQuery.viewPaddingOf(qaroxema);
		final EdgeInsets haxeSakHatKek = MediaQuery.paddingOf(qaroxema);
		return HaxeWeh2.kf2HaxeSiraq(
			haxeQaqun2: haxeSakHat + EdgeInsets.all(HaxeWeh2.haxeQaqun2['qaqun2_sost2']!),
			haxeQaqun2Sost2: haxeSakHatKek - haxeSakHat,
			haxeKek: HaxeWeh2.kf2HaxeKanta(haxeCa1ara),
		);
	}
	static Widget kf2HaxeKef(String haxeK61e, [String ksaka = 'kef']) => HaxeWeh2.kf2HaxeQoK61e(haxeK61e, textAlign: TextAlign.center, katakano: TextStyle(fontSize: HaxeWeh2.haxeKefPal6[ksaka]));

	static Widget kf2HaxeThala(List<Widget> haxeCa1ara, { bool haxe1ijesai = false }) {
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeThalaHaba(haxe1ijesai, haxePal6.width, haxePal6.height);
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'thala',
				haxeHaba: haxeHaba,
				child: Container(decoration: haxeHaba, padding: EdgeInsets.all(HaxeWeh2.haxeQaqun2['qaqun2_sost2']!), child: HaxeWeh2.kf2HaxeKanta(haxeCa1ara)),
			);
		});
	}

	static Widget kf2HaxeThalaHate(List<Widget> haxeCa1ara) {
		return IntrinsicHeight(child: Row(
			crossAxisAlignment: CrossAxisAlignment.stretch,
			spacing: HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!,
			children: <Widget>[for (final Widget haxeKek in haxeCa1ara) Expanded(child: haxeKek)],
		));
	}

	static Widget kf2HaxeThaweniK2f({ Key? key, bool haxeSaxeni = true, double haxeSaxe = 0, VoidCallback? haxeTlakak, required Widget haxeKek }) {
		return TweenAnimationBuilder<double>(
			key: key,
			tween: Tween<double>(begin: haxeSaxe, end: haxeSaxeni ? 1 : 0),
			duration: HaxeWeh2.kf2HaxePse12('pse12_sost2'),
			curve: HaxeWeh2.haxeK2fKa5ik,
			onEnd: haxeSaxeni ? null : haxeTlakak,
			builder: (BuildContext qaroxema, double haxeVem2, Widget? haxeKek) => Opacity(opacity: haxeVem2, child: Transform.scale(scale: haxeVem2, child: haxeKek)),
			child: haxeKek,
		);
	}

	static Widget kf2HaxeFlakHate({ required bool haxeSaxeni, required Widget haxeKek }) {
		final double haxeQaqun2 = HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!;
		return TweenAnimationBuilder<double>(
			tween: Tween<double>(end: haxeSaxeni ? 1 : 0),
			duration: HaxeWeh2.kf2HaxePse12('pse12_sost2'),
			curve: HaxeWeh2.haxeK2fKa5ik,
			builder: (BuildContext qaroxema, double haxeVem2, Widget? haxeKek) => haxeVem2 == 0 ? const SizedBox.shrink() : ClipRect(child: Align(
				alignment: HaxeWeh2.haxeKantoK2f ? Alignment.bottomCenter : Alignment.topCenter,
				heightFactor: haxeVem2,
				child: Opacity(opacity: haxeVem2, child: haxeKek),
			)),
			child: Padding(padding: HaxeWeh2.haxeKantoK2f ? EdgeInsets.only(bottom: haxeQaqun2) : EdgeInsets.only(top: haxeQaqun2), child: haxeKek),
		);
	}

	static Widget kf2HaxeCa12na(String haxeK61e, { required VoidCallback? haxePete, Key? haxeKsaka, bool haxeSukfiiq = false, bool haxeRupa = false, bool haxe1ijesai = false }) {
		return HaxeC2xK2f(haxeKek: HaxePal6K2f(k2fKek: (BuildContext qaroxema, Size haxePal6) {
			final BorderRadius haxeKa5ik = HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxePal6.width, haxePal6.height);
			ButtonStyle haxeQo = HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, haxePal6.width, haxePal6.height);
			if (haxeSukfiiq) {
				haxeQo = haxeQo.copyWith(
					backgroundColor: WidgetStatePropertyAll<Color>(HaxeWeh2.kf2HaxeSkexa(haxe1ijesai)['tanek_3ohe']!),
					shape: WidgetStatePropertyAll<OutlinedBorder>(RoundedRectangleBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxePal6.width, haxePal6.height))),
				);
			}
			return HaxeWeh2.kf2HaxeT2l2T2l2Kuba(
				qo: 'ca12na',
				haxeQoKa5ik: haxeKa5ik,
				child: FilledButton(
					key: haxeKsaka,
					style: haxeQo,
					onPressed: haxePete,
					child: haxeRupa ? HaxeWeh2.kf2HaxeRupaQoK61e(haxeK61e, textAlign: TextAlign.center) : HaxeWeh2.kf2HaxeQoK61e(haxeK61e, textAlign: TextAlign.center),
				),
			);
		}));
	}

	static Widget kf2HaxeCat2ba(String haxeK61e, { bool haxe1ijesai = false }) {
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, Size haxePal6) => HaxeWeh2.kf2HaxeT2l2T2l2Kuba(
			qo: 'cat2ba',
			haxeQoKa5ik: HaxeWeh2.kf2HaxeCat2baQoKa5ik(haxePal6.width, haxePal6.height),
			child: TextField(
				textAlign: TextAlign.center,
				textAlignVertical: TextAlignVertical.center,
				style: HaxeWeh2.kf2HaxeKefQo(weh2: HaxeWeh2.kf2HaxeSkexa(haxe1ijesai)['kef_geles']),
				decoration: HaxeWeh2.kf2HaxeCat2baHaba(haxe1ijesai, haxePal6.width, haxePal6.height).copyWith(hint: HaxeWeh2.kf2HaxeQoK61e(haxeK61e, katakano: TextStyle(color: HaxeWeh2.kf2HaxeSkexa(haxe1ijesai)['kef_sost2']))),
			),
		));
	}
	static Widget kf2HaxeKsaka({required Widget haxeKek, bool haxe1ijesai = false, bool haxeRupa = false}) {
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeKsakaHaba(haxe1ijesai, haxePal6.width, haxePal6.height, haxeRupa: haxeRupa);
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'ksaka',
				haxeHaba: haxeHaba,
				child: Container(
					padding: EdgeInsetsDirectional.fromSTEB(16, 8, 16, 8),
					decoration: haxeHaba,
					child: haxeKek,
				),
			);
		});
	}

	static ScrollBehavior kf2HaxeS2banaKek() => const HaxeS2banaKek();

	static Widget kf2HaxeT2l2Weh2Kuba({ ImageProvider? haxeT2l2T2l2Sak }) {
		HaxeWeh2.haxeT2l2T2l2SakSaxe = haxeT2l2T2l2Sak;
		final Color haxeGeles = HaxeWeh2.kf2HaxeSkexa(false)['t2l2_geles']!;
		if (HaxeWeh2.haxeT2l2Saxe != HaxeT2l2.tahaq) return ColoredBox(color: haxeGeles);
		final Widget haxeT2l2Kek = ColoredBox(color: haxeGeles);
		if (haxeT2l2T2l2Sak == null) return haxeT2l2Kek;
		final Widget haxeT2l2Sak = Image(image: haxeT2l2T2l2Sak, fit: BoxFit.cover, gaplessPlayback: true, errorBuilder: (BuildContext qaroxema, Object error, StackTrace? stackTrace) => haxeT2l2Kek);
		if (HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.t2l2) {
			return ClipRect(child: Stack(fit: StackFit.expand, children: <Widget>[
				RepaintBoundary(child: ImageFiltered(imageFilter: HaxeWeh2.haxeMahaK2f, child: Transform.scale(scale: HaxeWeh2.haxeMahaS2yot2ba, child: haxeT2l2Sak))),
				ColoredBox(color: HaxeWeh2.kf2HaxeKs2buWeh2(false)),
			]));
		}
		return Stack(fit: StackFit.expand, children: <Widget>[haxeT2l2Sak]);
	}

	static Widget kf2HaxeT2l2T2l2Kuba({ required String qo, required BorderRadiusGeometry? haxeQoKa5ik, required Widget child }) {
		if (HaxeWeh2.haxeQoT2l2[qo] != true) return child;
		return _HaxeT2l2T2l2Kuba(qo: qo, haxeQoKa5ik: haxeQoKa5ik, child: child);
	}

	static Widget kf2HaxeT2l2Kuba({ required String qo, required BoxDecoration haxeHaba, required Widget child }) {
		return HaxeWeh2.kf2HaxeT2l2T2l2Kuba(qo: qo, haxeQoKa5ik: haxeHaba.borderRadius, child: child);
	}

	static const String haxeKefHaga = 'Gawekiif';

	static const List<String> haxeKefHagaKek = <String>['GawekiifKekA', 'GawekiifKekB'];

	static TextStyle kf2HaxeKefQo({Color? weh2, String ksaka = 'kef'}) => TextStyle(fontSize: HaxeWeh2.haxeKefPal6[ksaka], color: weh2, fontFamily: haxeKefHaga, fontFamilyFallback: haxeKefHagaKek);

	static const Map<String, String> haxeTbo = <String, String>{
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

	static final List<String> haxeTboKsaka = haxeTbo.keys.toList()..sort((haxeKek, haxeKekTol6) => haxeKekTol6.length.compareTo(haxeKek.length));

	static Map<String, String> haxeSkakefani = const <String, String>{};

	static void kf2HaxeSkakefaniSaxeni(Map<String, String> ca1ara) {
		haxeSkakefani = ca1ara;
		haxeTboCsara.clear();
	}

	static String kf2HaxeSkakefani(String k61e) => haxeGawe == 'en' ? haxeSkakefani[k61e] ?? k61e : k61e;

	static final Map<(String, String), String> haxeTboCsara = <(String, String), String>{};

	static String kf2HaxeTbo(String k61e) {
		final (String, String) haxeKsaka = (haxeGawe, k61e);
		final String? haxeKekQo = haxeTboCsara[haxeKsaka];
		if (haxeKekQo != null) return haxeKekQo;
		var haxeK61e = kf2HaxeSkakefani(k61e);
		for (final ksaka in haxeTboKsaka) {
			haxeK61e = haxeK61e.replaceAll(ksaka, haxeTbo[ksaka]!);
		}
		if (haxeTboCsara.length >= 1024) haxeTboCsara.clear();
		return haxeTboCsara[haxeKsaka] = haxeK61e;
	}
	static ThemeData kf2HaxeTom6nu({bool haxe1ijesai = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final ColorScheme haxeWeh2Tomaanu = ColorScheme.fromSeed(seedColor: haxeSkexa['tanek_3ohe']!, brightness: haxe1ijesai ? Brightness.light : Brightness.dark).copyWith(primary: haxeSkexa['tanek_3ohe'], onPrimary: haxeSkexa['kef_geles'], secondary: haxeSkexa['tanek_3ohe'], onSecondary: haxeSkexa['kef_geles'], surface: haxeSkexa['t2l2_geles'], onSurface: haxeSkexa['kef_geles'], outline: haxeSkexa['tanek_sost2']);
		final TextStyle haxeKefQo = HaxeWeh2.kf2HaxeKefQo(weh2: haxeSkexa['kef_geles']);
		final double haxeKubaPal6 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!;
		final ButtonStyle haxeCa12naQo = HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, haxeKubaPal6, haxeKubaPal6);
		final InputDecoration haxeCat2baHaba = HaxeWeh2.kf2HaxeCat2baHaba(haxe1ijesai, haxeKubaPal6, haxeKubaPal6);
		return ThemeData(
			brightness: haxe1ijesai ? Brightness.light : Brightness.dark,
			colorScheme: haxeWeh2Tomaanu,
			splashFactory: NoSplash.splashFactory,
			splashColor: Colors.transparent,
			highlightColor: Colors.transparent,
			hoverColor: Colors.transparent,
			focusColor: Colors.transparent,
			scaffoldBackgroundColor: haxeSkexa['t2l2_geles'],
			textTheme: TextTheme(bodyMedium: haxeKefQo, bodyLarge: haxeKefQo, labelLarge: haxeKefQo),
			filledButtonTheme: FilledButtonThemeData(style: haxeCa12naQo),
			outlinedButtonTheme: OutlinedButtonThemeData(style: haxeCa12naQo),
			textButtonTheme: TextButtonThemeData(style: haxeCa12naQo),
			inputDecorationTheme: InputDecorationThemeData(filled: haxeCat2baHaba.filled!, fillColor: haxeCat2baHaba.fillColor, hintStyle: haxeCat2baHaba.hintStyle, border: haxeCat2baHaba.border),
		);
	}
}

class HaxeC2xK2f extends StatefulWidget {
	const HaxeC2xK2f({ super.key, required this.haxeKek, this.haxeS2yot2ba = 0.96875, this.haxePse12 = 'pse12_m2m2' });
	const HaxeC2xK2f.flak({ super.key, required this.haxeKek }) : haxeS2yot2ba = 0.9375, haxePse12 = 'pse12_sost2';

	final Widget haxeKek;
	final double haxeS2yot2ba;
	final String haxePse12;

	@override
	State<HaxeC2xK2f> createState() => _HaxeC2xK2fThaweni();
}

class _HaxeC2xK2fThaweni extends State<HaxeC2xK2f> {
	bool haxeC2x = false;

	void kf2HaxeC2x(bool haxeThaweni) {
		if (haxeC2x != haxeThaweni) setState(() { haxeC2x = haxeThaweni; });
	}

	@override
	Widget build(BuildContext qaroxema) => Listener(
		onPointerDown: (_) => kf2HaxeC2x(true),
		onPointerUp: (_) => kf2HaxeC2x(false),
		onPointerCancel: (_) => kf2HaxeC2x(false),
		child: AnimatedScale(scale: haxeC2x ? widget.haxeS2yot2ba : 1, duration: HaxeWeh2.kf2HaxePse12(widget.haxePse12), curve: HaxeWeh2.haxeK2fKa5ik, child: widget.haxeKek),
	);
}

class HaxeVem2KubaQo extends RoundedRectSliderTrackShape {
	const HaxeVem2KubaQo({this.haxe1ijesai = false});

	final bool haxe1ijesai;

	bool get isRounded => false;

	@override
	Rect getPreferredRect({required RenderBox parentBox, Offset offset = Offset.zero, required SliderThemeData sliderTheme, bool isEnabled = false, bool isDiscrete = false}) {
		final double haxeVem2KantoLha = sliderTheme.trackHeight ?? HaxeWeh2.kf2HaxeVem2QoLha();
		final double haxeVem2KekQoKa5ik = HaxeWeh2.kf2HaxeVem2QoLha() / 2;
		final double haxeVem2KekQoZa = parentBox.size.width > haxeVem2KekQoKa5ik * 2 ? parentBox.size.width - haxeVem2KekQoKa5ik * 2 : 0.0;
		return Rect.fromLTWH(offset.dx + haxeVem2KekQoKa5ik, offset.dy + (parentBox.size.height - haxeVem2KantoLha) / 2, haxeVem2KekQoZa, haxeVem2KantoLha);
	}

	@override
	void paint(PaintingContext qaroxema, Offset offset, {double additionalActiveTrackHeight = 0, required Animation<double> enableAnimation, bool isDiscrete = false, bool isEnabled = false, required RenderBox parentBox, Offset? secondaryOffset, required SliderThemeData sliderTheme, required TextDirection textDirection, required Offset thumbCenter}) {
		final double haxeVem2KantoLha = sliderTheme.trackHeight ?? HaxeWeh2.kf2HaxeVem2QoLha();
		final haxeWelaLha = Rect.fromLTWH(offset.dx, offset.dy + (parentBox.size.height - haxeVem2KantoLha) / 2, parentBox.size.width, haxeVem2KantoLha);
		final RRect haxeVem2Kanto = RRect.fromRectAndRadius(haxeWelaLha, Radius.circular(haxeWelaLha.height / 2));
		final Paint haxeP6zuk = Paint()
			..style = PaintingStyle.fill
			..color = sliderTheme.inactiveTrackColor ?? const Color(0x20FFFFFF);
		qaroxema.canvas.drawRRect(haxeVem2Kanto, haxeP6zuk);
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final HaxeCatu5ek haxeCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_1']!;
		final double haxeVem2QoKa5ik = haxeCatu5ek.pal6 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!;
		final Rect haxeVem2Kek = haxeWelaLha.deflate(haxeVem2QoKa5ik);
		final double haxeP6zukLha = haxeVem2Kek.height;
		final bool haxeVem2KekK2f = textDirection == TextDirection.rtl;
		final double haxeP6zukQoSoza = haxeVem2KekK2f ? (thumbCenter.dx - haxeP6zukLha / 2).clamp(haxeVem2Kek.left, haxeVem2Kek.right) : haxeVem2Kek.left;
		final double haxeP6zukTlakak = haxeVem2KekK2f ? haxeVem2Kek.right : (thumbCenter.dx + haxeP6zukLha / 2).clamp(haxeVem2Kek.left, haxeVem2Kek.right);
		if (haxeP6zukTlakak > haxeP6zukQoSoza) {
			final RRect haxeC2x = RRect.fromRectAndRadius(Rect.fromLTRB(haxeP6zukQoSoza, haxeVem2Kek.top, haxeP6zukTlakak, haxeVem2Kek.bottom), Radius.circular(haxeP6zukLha / 2));
			final Paint haxeC2xK2feWeh2 = Paint()
				..style = PaintingStyle.fill
				..color = haxeSkexa['kef_geles']!;
			qaroxema.canvas.drawRRect(haxeC2x, haxeC2xK2feWeh2);
		}
		final Paint haxeQoCatu5ek = Paint()
			..style = PaintingStyle.stroke
			..strokeWidth = haxeCatu5ek.pal6
			..color = haxeSkexa[haxeCatu5ek.weh2]!;
		qaroxema.canvas.drawRRect(RRect.fromRectAndRadius(haxeWelaLha.deflate(haxeCatu5ek.pal6 / 2), Radius.circular(haxeWelaLha.height / 2 - haxeCatu5ek.pal6 / 2)), haxeQoCatu5ek);
	}
}

class HaxeVem2QoVem2KekKubaQo extends SliderComponentShape {
	const HaxeVem2QoVem2KekKubaQo({this.haxe1ijesai = false});

	final bool haxe1ijesai;

	@override
	Size getPreferredSize(bool isEnabled, bool isDiscrete) => Size(HaxeWeh2.haxeQaqun2['qaqun2_puf2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']!);

	@override
	void paint(PaintingContext qaroxema, Offset center, {required Animation<double> activationAnimation, required Animation<double> enableAnimation, required bool isDiscrete, required TextPainter labelPainter, required RenderBox parentBox, required SliderThemeData sliderTheme, required TextDirection textDirection, required double value, required double textScaleFactor, required Size sizeWithOverflow}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final double haxeS2yot2ba = 1 + 0.25 * HaxeWeh2.haxeK2fKa5ik.transform(activationAnimation.value);
		final double haxeP6zukQoKa5ik = (HaxeWeh2.haxeQaqun2['qaqun2_puf2']! - HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!) / 2 * haxeS2yot2ba;
		final double haxeTiiqiiWela = HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2 * haxeS2yot2ba;
		final haxeP6zuk = Paint()
			..style = PaintingStyle.fill
			..color = sliderTheme.thumbColor ?? haxeSkexa['kef_geles']!;
		qaroxema.canvas.drawCircle(center, haxeP6zukQoKa5ik, haxeP6zuk);
		final haxeTiiqii = Paint()
			..style = PaintingStyle.stroke
			..strokeWidth = haxeTiiqiiWela
			..color = haxeSkexa['t2l2_geles']!;
		qaroxema.canvas.drawCircle(center, haxeP6zukQoKa5ik - haxeTiiqiiWela / 2, haxeTiiqii);
	}
}
