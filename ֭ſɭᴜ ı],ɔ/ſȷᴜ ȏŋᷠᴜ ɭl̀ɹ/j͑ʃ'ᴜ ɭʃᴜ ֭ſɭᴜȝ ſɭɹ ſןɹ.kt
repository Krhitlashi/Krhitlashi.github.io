package com.example.haxes2bana

// ⟪ j͑ʃ'ᴜ ɭʃᴜ ֭ſɭᴜȝ 📃 ⟫
import android.Manifest
import android.app.Activity
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.app.WallpaperManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Point
import android.graphics.PixelFormat
import android.graphics.drawable.BitmapDrawable
import android.hardware.display.DisplayManager
import android.media.Image
import android.media.ImageReader
import android.media.projection.MediaProjection
import android.media.projection.MediaProjectionConfig
import android.media.projection.MediaProjectionManager
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.view.View
import android.view.WindowManager
import java.io.File

object Vatahaq {
	const val VATAHAQ_N2K = 0x10
	private var tahaqSaxe: Bitmap? = null
	internal var pete: (() -> Unit)? = null

	private fun kf2K6h6(qaroxema: Context): File = File(qaroxema.filesDir, "vatahaq.jpg")

	internal fun kf2T2l2Tabe(qaroxema: Context): Boolean = Build.VERSION.SDK_INT <= 32 && WallpaperManager.getInstance(qaroxema).wallpaperInfo == null

	internal fun kf2Kanit(qaroxema: Context): Boolean = kf2T2l2Tabe(qaroxema) && qaroxema.checkSelfPermission(Manifest.permission.READ_EXTERNAL_STORAGE) == PackageManager.PERMISSION_GRANTED

	@Suppress("MissingPermission")
	fun kf2Tahaq(qaroxema: Context): Bitmap? {
		tahaqSaxe?.let { return it }
		val t2l2Kuba = WallpaperManager.getInstance(qaroxema)
		val tahaqKek = if ( kf2Kanit(qaroxema) ) t2l2Kuba.drawable else null
		tahaqSaxe = ( tahaqKek as? BitmapDrawable )?.bitmap ?: BitmapFactory.decodeFile(kf2K6h6(qaroxema).path) ?: ( t2l2Kuba.wallpaperInfo?.loadThumbnail(qaroxema.packageManager) as? BitmapDrawable )?.bitmap
		return tahaqSaxe
	}

	fun kf2Vatahaq(zegeni: Activity, tset: Boolean): Boolean {
		if ( tset ) tahaqSaxe = null
		if ( kf2Kanit(zegeni) || !tset && kf2K6h6(zegeni).exists() ) return false
		zegeni.startActivityForResult(Intent(zegeni, VatahaqKanta::class.java), VATAHAQ_N2K)
		return true
	}

	internal fun kf2Ve3aq(qaroxema: Context, tahaq: Bitmap?) {
		tahaqSaxe = tahaq
		if ( tahaq != null ) kf2K6h6(qaroxema).outputStream().use { tahaq.compress(Bitmap.CompressFormat.JPEG, 0x60, it) }
	}
}

class VatahaqKanta : Activity() {
	override fun onCreate(savedInstanceState: Bundle?) {
		super.onCreate(savedInstanceState)
		if ( Build.VERSION.SDK_INT >= 28 ) window.attributes = window.attributes.apply { layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES }
		setContentView(View(this))
		if ( savedInstanceState != null ) return
		if ( Vatahaq.kf2T2l2Tabe(this) ) requestPermissions(arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE), Vatahaq.VATAHAQ_N2K)
		else kf2Vetace()
	}

	private fun kf2Vetace() {
		val laqazKuba = getSystemService(MediaProjectionManager::class.java)
		startActivityForResult(if ( Build.VERSION.SDK_INT >= 34 ) laqazKuba.createScreenCaptureIntent(MediaProjectionConfig.createConfigForDefaultDisplay()) else laqazKuba.createScreenCaptureIntent(), Vatahaq.VATAHAQ_N2K)
	}

	private fun kf2Tlakak(ciiwiiq: Int) {
		setResult(ciiwiiq)
		finish()
	}

	override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<String>, grantResults: IntArray) {
		super.onRequestPermissionsResult(requestCode, permissions, grantResults)
		if ( Vatahaq.kf2Kanit(this) ) kf2Tlakak(RESULT_OK) else kf2Vetace()
	}

	@Deprecated("Deprecated in Java")
	override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
		super.onActivityResult(requestCode, resultCode, data)
		if ( resultCode != RESULT_OK || data == null ) return kf2Tlakak(RESULT_CANCELED)
		Vatahaq.pete = { kf2Tlakak(RESULT_OK) }
		startForegroundService(Intent(this, VatahaqGejex::class.java).putExtra("vetace", data))
	}

	@Suppress("DEPRECATION")
	override fun onWindowFocusChanged(hasFocus: Boolean) {
		super.onWindowFocusChanged(hasFocus)
		if ( hasFocus ) window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY or View.SYSTEM_UI_FLAG_FULLSCREEN or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
	}
}

class VatahaqGejex : Service() {
	private var tahaqKek: Image? = null

	override fun onBind(intent: Intent?): IBinder? = null

	@Suppress("DEPRECATION")
	override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
		getSystemService(NotificationManager::class.java).createNotificationChannel(NotificationChannel("vatahaq", "j͑ʃ'ᴜ ɭʃᴜ ֭ſɭᴜȝ", NotificationManager.IMPORTANCE_LOW))
		val k61eKek = Notification.Builder(this, "vatahaq").setSmallIcon(android.R.drawable.ic_menu_gallery).setContentTitle("j͑ʃ'ᴜ ɭʃᴜ ֭ſɭᴜȝ").build()
		if ( Build.VERSION.SDK_INT >= 29 ) startForeground(Vatahaq.VATAHAQ_N2K, k61eKek, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION) else startForeground(Vatahaq.VATAHAQ_N2K, k61eKek)
		val laqaz = intent?.getParcelableExtra<Intent>("vetace")?.let { getSystemService(MediaProjectionManager::class.java).getMediaProjection(Activity.RESULT_OK, it) }
		if ( laqaz == null ) kf2Tlakak() else kf2Vatahaq(laqaz)
		return START_NOT_STICKY
	}

	@Suppress("DEPRECATION")
	private fun kf2Vatahaq(laqaz: MediaProjection) {
		val pal6 = Point().also { getSystemService(WindowManager::class.java).defaultDisplay.getRealSize(it) }
		val tik = Handler(Looper.getMainLooper())
		val vefal = ImageReader.newInstance(pal6.x, pal6.y, PixelFormat.RGBA_8888, 3)
		vefal.setOnImageAvailableListener({ vefalKek ->
			vefalKek.acquireLatestImage()?.let {
				tahaqKek?.close()
				tahaqKek = it
			}
		}, tik)
		laqaz.registerCallback(object : MediaProjection.Callback() {}, tik)
		val laqazKek = laqaz.createVirtualDisplay("vatahaq", pal6.x, pal6.y, resources.displayMetrics.densityDpi, DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, vefal.surface, null, null)
		tik.postDelayed({
			val tahaq = tahaqKek?.let { kf2Tahaq(it, pal6) }
			laqazKek.release()
			laqaz.stop()
			tahaqKek?.close()
			vefal.close()
			Thread {
				Vatahaq.kf2Ve3aq(this, tahaq)
				tik.post { kf2Tlakak() }
			}.start()
		}, 0x400)
	}

	private fun kf2Tahaq(vefalKek: Image, pal6: Point): Bitmap {
		val ciitaCsara = vefalKek.planes[0]
		val tahaqHat = Bitmap.createBitmap(ciitaCsara.rowStride / ciitaCsara.pixelStride, pal6.y, Bitmap.Config.ARGB_8888)
		tahaqHat.copyPixelsFromBuffer(ciitaCsara.buffer)
		return Bitmap.createBitmap(tahaqHat, 0, 0, pal6.x, pal6.y)
	}

	@Suppress("DEPRECATION")
	private fun kf2Tlakak() {
		Vatahaq.pete?.invoke()
		Vatahaq.pete = null
		stopForeground(true)
		stopSelf()
	}
}
