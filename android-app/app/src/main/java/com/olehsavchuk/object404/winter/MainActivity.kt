package com.olehsavchuk.object404.winter

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.FileProvider
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import com.android.billingclient.api.AcknowledgePurchaseParams
import com.android.billingclient.api.BillingClient
import com.android.billingclient.api.BillingClientStateListener
import com.android.billingclient.api.BillingFlowParams
import com.android.billingclient.api.BillingResult
import com.android.billingclient.api.PendingPurchasesParams
import com.android.billingclient.api.ProductDetails
import com.android.billingclient.api.Purchase
import com.android.billingclient.api.PurchasesUpdatedListener
import com.android.billingclient.api.QueryProductDetailsParams
import com.android.billingclient.api.QueryPurchasesParams
import com.google.android.gms.games.PlayGames
import com.google.android.gms.games.PlayGamesSdk
import org.json.JSONObject
import java.io.File

class MainActivity : AppCompatActivity(), PurchasesUpdatedListener {

    companion object {
        private const val PREFS_NAME = "object404_native_prefs"
        private const val KEY_FULL_UNLOCKED = "full_campaign_unlocked"
        private const val BACKUP_FILENAME = "object404_dossier_backup.json"
        private const val SKU_FULL_CAMPAIGN = "full_campaign_unlock"
    }

    private lateinit var webView: WebView
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null
    private val backupLock = Any()

    private var billingClient: BillingClient? = null
    private var cachedUnlockProduct: ProductDetails? = null
    @Volatile
    private var cachedPriceLabel: String = "$4.99"
    private var pendingLaunchAfterConnect = false

    private val playGamesLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { }

    private val filePickerLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = fileChooserCallback
        fileChooserCallback = null
        val uris = WebChromeClient.FileChooserParams.parseResult(result.resultCode, result.data)
        callback?.onReceiveValue(uris)
    }

    private val achievementResMap = mapOf(
        "ACH_ZUBOV_PUMPKIN" to R.string.ach_zubov_pumpkin,
        "ACH_SAMOVAR_DEBATE" to R.string.ach_samovar_debate,
        "ACH_SVIATYI_VECHIR" to R.string.ach_sviatyi_vechir,
        "ACH_KRUTOV_AUDIT" to R.string.ach_krutov_audit,
        "ACH_SOVA_REDEEMED" to R.string.ach_sova_redeemed,
        "ACH_GENA_MATH" to R.string.ach_gena_math,
        "ACH_BIMBA_99" to R.string.ach_bimba_99,
        "ACH_KLAVA_RADIO" to R.string.ach_klava_radio,
        "ACH_MAX_LOVE" to R.string.ach_max_love,
        "ACH_ENDING_ANY" to R.string.ach_ending_any,
        "ACH_SYNDICATE" to R.string.ach_syndicate,
        "ACH_CODEX_8" to R.string.ach_codex_8,
        "ACH_NO_INTERROGATION" to R.string.ach_no_interrogation,
        "ACH_NOIR_NATIONAL_DRESS" to R.string.ach_noir_national_dress,
        "ACH_KRUTOV_HUMILIATED" to R.string.ach_krutov_humiliated,
        "ACH_ENSEMBLE_CHAINS" to R.string.ach_ensemble_chains
    )

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            window.attributes = window.attributes.apply {
                layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            }
        }
        applyImmersiveMode()

        if (isPlayGamesConfigured()) {
            try {
                PlayGamesSdk.initialize(this)
            } catch (_: Exception) {
            }
        }

        if (BuildConfig.IS_FREEMIUM) {
            initPlayBilling()
        }

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = WebView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(Color.parseColor("#0E0D12"))
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false

            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                mediaPlaybackRequiresUserGesture = false
                allowFileAccess = false
                allowContentAccess = true
                cacheMode = WebSettings.LOAD_DEFAULT
                textZoom = 100
                setSupportZoom(false)
                builtInZoomControls = false
                displayZoomControls = false
            }

            addJavascriptInterface(AndroidJsBridge(), "ANDROID_BRIDGE")

            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest
                ): WebResourceResponse? {
                    return assetLoader.shouldInterceptRequest(request.url)
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean {
                    val url = request.url
                    if (url.host == "appassets.androidplatform.net") {
                        return false
                    }
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, url))
                    } catch (_: Exception) {
                    }
                    return true
                }
            }

            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(
                    webView: WebView?,
                    filePathCallback: ValueCallback<Array<Uri>>?,
                    fileChooserParams: FileChooserParams?
                ): Boolean {
                    fileChooserCallback?.onReceiveValue(null)
                    fileChooserCallback = filePathCallback
                    return try {
                        val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                            addCategory(Intent.CATEGORY_OPENABLE)
                            type = "*/*"
                            putExtra(
                                Intent.EXTRA_MIME_TYPES,
                                arrayOf("application/json", "text/plain", "application/octet-stream")
                            )
                        }
                        filePickerLauncher.launch(
                            Intent.createChooser(intent, "Import OBJECT-404 Save (.json)")
                        )
                        true
                    } catch (_: Exception) {
                        fileChooserCallback = null
                        false
                    }
                }
            }
        }

        setContentView(webView)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    "(window.triggerAndroidBack && window.triggerAndroidBack()) || 'exit'"
                ) { rawResult ->
                    val cleaned = rawResult?.trim()?.removeSurrounding("\"") ?: "exit"
                    if (cleaned == "exit") {
                        finish()
                    }
                }
            }
        })

        val entryUrl = if (BuildConfig.IS_DEMO) {
            "https://appassets.androidplatform.net/assets/index.html?demo=1"
        } else {
            "https://appassets.androidplatform.net/assets/index.html"
        }
        webView.loadUrl(entryUrl)
    }

    private fun isPlayGamesConfigured(): Boolean {
        return try {
            val id = getString(R.string.game_services_project_id).trim()
            id.isNotEmpty() && id != "000000000000" && id.all { it.isDigit() }
        } catch (_: Exception) {
            false
        }
    }

    private fun isCampaignUnlockedLocally(): Boolean {
        if (!BuildConfig.IS_FREEMIUM) return !BuildConfig.IS_DEMO
        return getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .getBoolean(KEY_FULL_UNLOCKED, false)
    }

    private fun persistFullCampaignUnlock(silentJsNotify: Boolean) {
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_FULL_UNLOCKED, true)
            .apply()
        runOnUiThread {
            if (::webView.isInitialized) {
                val silentArg = if (silentJsNotify) "true" else "false"
                webView.evaluateJavascript(
                    "window.onAndroidFullUnlock && window.onAndroidFullUnlock($silentArg);",
                    null
                )
            }
        }
    }

    private fun notifyJsIapToast(ukMsg: String, enMsg: String, color: String = "#ffd166") {
        runOnUiThread {
            if (::webView.isInitialized) {
                val ukEsc = JSONObject.quote(ukMsg)
                val enEsc = JSONObject.quote(enMsg)
                val colEsc = JSONObject.quote(color)
                webView.evaluateJavascript(
                    "window.onAndroidIapMessage && window.onAndroidIapMessage($ukEsc, $enEsc, $colEsc);",
                    null
                )
            }
        }
    }

    private fun initPlayBilling() {
        try {
            val pendingParams = PendingPurchasesParams.newBuilder()
                .enableOneTimeProducts()
                .build()
            val client = BillingClient.newBuilder(this)
                .setListener(this)
                .enablePendingPurchases(pendingParams)
                .build()
            billingClient = client
            connectPlayBilling()
        } catch (_: Exception) {
        }
    }

    private fun connectPlayBilling() {
        val client = billingClient ?: return
        if (client.isReady) return
        try {
            client.startConnection(object : BillingClientStateListener {
                override fun onBillingSetupFinished(result: BillingResult) {
                    if (result.responseCode == BillingClient.BillingResponseCode.OK) {
                        queryUnlockProductDetails()
                        checkExistingPurchases(showFeedbackIfNone = false)
                    } else if (pendingLaunchAfterConnect) {
                        pendingLaunchAfterConnect = false
                        notifyJsIapToast(
                            "⚠️ Google Play Маркет недоступний на цьому пристрої.",
                            "⚠️ Google Play Billing is unavailable on this device.",
                            "#ff9f43"
                        )
                    }
                }

                override fun onBillingServiceDisconnected() {
                    // Reconnects automatically on next purchase or restore tap
                }
            })
        } catch (_: Exception) {
        }
    }

    private fun queryUnlockProductDetails() {
        val client = billingClient ?: return
        val productList = listOf(
            QueryProductDetailsParams.Product.newBuilder()
                .setProductId(SKU_FULL_CAMPAIGN)
                .setProductType(BillingClient.ProductType.INAPP)
                .build()
        )
        val params = QueryProductDetailsParams.newBuilder()
            .setProductList(productList)
            .build()
        client.queryProductDetailsAsync(params) { billingResult, detailsList ->
            if (billingResult.responseCode == BillingClient.BillingResponseCode.OK && detailsList.isNotEmpty()) {
                val prod = detailsList.first()
                cachedUnlockProduct = prod
                prod.oneTimePurchaseOfferDetails?.formattedPrice?.takeIf { it.isNotBlank() }?.let {
                    cachedPriceLabel = it
                }
                if (pendingLaunchAfterConnect) {
                    pendingLaunchAfterConnect = false
                    runOnUiThread { launchUnlockBillingSheet(prod) }
                }
            } else if (pendingLaunchAfterConnect) {
                pendingLaunchAfterConnect = false
                notifyJsIapToast(
                    "⚠️ Товар full_campaign_unlock ще не опубліковано у Google Play Console.",
                    "⚠️ Product 'full_campaign_unlock' is not yet active in Google Play Console.",
                    "#ff9f43"
                )
            }
        }
    }

    private fun launchUnlockBillingSheet(product: ProductDetails) {
        val client = billingClient ?: return
        val productParams = BillingFlowParams.ProductDetailsParams.newBuilder()
            .setProductDetails(product)
            .build()
        val flowParams = BillingFlowParams.newBuilder()
            .setProductDetailsParamsList(listOf(productParams))
            .build()
        client.launchBillingFlow(this, flowParams)
    }

    private fun checkExistingPurchases(showFeedbackIfNone: Boolean) {
        val client = billingClient
        if (client == null || !client.isReady) {
            if (showFeedbackIfNone) {
                connectPlayBilling()
                notifyJsIapToast(
                    "🔄 Підключення до Google Play для перевірки покупок...",
                    "🔄 Connecting to Google Play to check purchases...",
                    "#38d9f5"
                )
            }
            return
        }
        val params = QueryPurchasesParams.newBuilder()
            .setProductType(BillingClient.ProductType.INAPP)
            .build()
        client.queryPurchasesAsync(params) { billingResult, purchases ->
            if (billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
                var unlockedAny = false
                for (purchase in purchases) {
                    if (purchase.products.contains(SKU_FULL_CAMPAIGN) &&
                        purchase.purchaseState == Purchase.PurchaseState.PURCHASED
                    ) {
                        unlockedAny = true
                        handleVerifiedPurchase(purchase, silentJsNotify = !showFeedbackIfNone)
                    }
                }
                if (!unlockedAny && showFeedbackIfNone) {
                    notifyJsIapToast(
                        "ℹ️ Активної покупки повної версії на цьому акаунті Google Play не знайдено.",
                        "ℹ️ No existing full-campaign purchase found on this Google Play account.",
                        "#ff9f43"
                    )
                }
            } else if (showFeedbackIfNone) {
                notifyJsIapToast(
                    "⚠️ Не вдалося перевірити покупки у Google Play.",
                    "⚠️ Could not query purchases from Google Play.",
                    "#e63946"
                )
            }
        }
    }

    private fun handleVerifiedPurchase(purchase: Purchase, silentJsNotify: Boolean) {
        if (!purchase.isAcknowledged) {
            val ackParams = AcknowledgePurchaseParams.newBuilder()
                .setPurchaseToken(purchase.purchaseToken)
                .build()
            billingClient?.acknowledgePurchase(ackParams) { }
        }
        persistFullCampaignUnlock(silentJsNotify = silentJsNotify)
    }

    override fun onPurchasesUpdated(billingResult: BillingResult, purchases: MutableList<Purchase>?) {
        when (billingResult.responseCode) {
            BillingClient.BillingResponseCode.OK -> {
                purchases?.forEach { purchase ->
                    if (purchase.products.contains(SKU_FULL_CAMPAIGN)) {
                        when (purchase.purchaseState) {
                            Purchase.PurchaseState.PURCHASED -> {
                                handleVerifiedPurchase(purchase, silentJsNotify = false)
                            }
                            Purchase.PurchaseState.PENDING -> {
                                notifyJsIapToast(
                                    "⏳ Оплата обробляється Google Play — кампанія відкриється автоматично!",
                                    "⏳ Payment pending in Google Play — campaign will unlock automatically!",
                                    "#ffd166"
                                )
                            }
                        }
                    }
                }
            }
            BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED -> {
                persistFullCampaignUnlock(silentJsNotify = false)
            }
            BillingClient.BillingResponseCode.USER_CANCELED -> {
                // Player closed Play sheet without buying; no error toast needed
            }
            else -> {
                notifyJsIapToast(
                    "⚠️ Помилка Google Play Billing (код ${billingResult.responseCode}).",
                    "⚠️ Google Play Billing error (code ${billingResult.responseCode}).",
                    "#e63946"
                )
            }
        }
    }

    private fun writeBackupFileAtomic(jsonContent: String) {
        if (jsonContent.isBlank()) return
        synchronized(backupLock) {
            try {
                val targetFile = File(filesDir, BACKUP_FILENAME)
                val tmpFile = File(filesDir, "$BACKUP_FILENAME.tmp")
                tmpFile.writeText(jsonContent, Charsets.UTF_8)
                if (!tmpFile.renameTo(targetFile)) {
                    tmpFile.copyTo(targetFile, overwrite = true)
                    tmpFile.delete()
                }
            } catch (_: Exception) {
            }
        }
    }

    private fun readBackupFileSafe(): String {
        synchronized(backupLock) {
            return try {
                val targetFile = File(filesDir, BACKUP_FILENAME)
                if (targetFile.exists() && targetFile.length() > 2L) {
                    targetFile.readText(Charsets.UTF_8)
                } else {
                    ""
                }
            } catch (_: Exception) {
                ""
            }
        }
    }

    private fun applyImmersiveMode() {
        WindowCompat.setDecorFitsSystemWindows(window, false)
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.hide(WindowInsetsCompat.Type.systemBars())
        controller.systemBarsBehavior =
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) applyImmersiveMode()
    }

    override fun onPause() {
        if (::webView.isInitialized) {
            webView.evaluateJavascript(
                "window.syncNativeAndroidBackup && window.syncNativeAndroidBackup(true);",
                null
            )
            webView.onPause()
            webView.pauseTimers()
        }
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized) {
            webView.onResume()
            webView.resumeTimers()
        }
        applyImmersiveMode()
        if (BuildConfig.IS_FREEMIUM && !isCampaignUnlockedLocally()) {
            checkExistingPurchases(showFeedbackIfNone = false)
        }
    }

    override fun onDestroy() {
        try {
            billingClient?.endConnection()
        } catch (_: Exception) {
        }
        if (::webView.isInitialized) {
            webView.destroy()
        }
        super.onDestroy()
    }

    inner class AndroidJsBridge {
        @JavascriptInterface
        fun isDemo(): Boolean = BuildConfig.IS_DEMO

        @JavascriptInterface
        fun isFreemium(): Boolean = BuildConfig.IS_FREEMIUM

        @JavascriptInterface
        fun isFullUnlocked(): Boolean = isCampaignUnlockedLocally()

        @JavascriptInterface
        fun getFullUnlockPrice(): String = cachedPriceLabel

        @JavascriptInterface
        fun purchaseFullUnlock() {
            if (!BuildConfig.IS_FREEMIUM) return
            if (isCampaignUnlockedLocally()) {
                persistFullCampaignUnlock(silentJsNotify = false)
                return
            }
            runOnUiThread {
                val client = billingClient
                val prod = cachedUnlockProduct
                if (client != null && client.isReady && prod != null) {
                    launchUnlockBillingSheet(prod)
                } else if (client != null && client.isReady) {
                    pendingLaunchAfterConnect = true
                    queryUnlockProductDetails()
                } else {
                    pendingLaunchAfterConnect = true
                    connectPlayBilling()
                }
            }
        }

        @JavascriptInterface
        fun restorePurchases() {
            if (!BuildConfig.IS_FREEMIUM) return
            if (isCampaignUnlockedLocally()) {
                persistFullCampaignUnlock(silentJsNotify = false)
                return
            }
            runOnUiThread {
                checkExistingPurchases(showFeedbackIfNone = true)
            }
        }

        @JavascriptInterface
        fun writeNativeBackup(jsonContent: String) {
            writeBackupFileAtomic(jsonContent)
        }

        @JavascriptInterface
        fun readNativeBackup(): String {
            return readBackupFileSafe()
        }

        @JavascriptInterface
        fun unlockAchievement(achKey: String) {
            if (!isPlayGamesConfigured()) return
            val resId = achievementResMap[achKey] ?: return
            val playAchId = try {
                getString(resId).trim()
            } catch (_: Exception) {
                ""
            }
            if (playAchId.isBlank() || playAchId.startsWith("REPLACE_")) return
            runOnUiThread {
                try {
                    PlayGames.getAchievementsClient(this@MainActivity).unlock(playAchId)
                } catch (_: Exception) {
                }
            }
        }

        @JavascriptInterface
        fun showAchievementsUI() {
            if (!isPlayGamesConfigured()) {
                notifyJsIapToast(
                    "🏆 Усі 16 досягнень зберігаються локально (вставте ID із Play Console у games-ids.xml для хмарного профілю Play Ігор).",
                    "🏆 All 16 achievements are tracked locally below (paste Play Console IDs into games-ids.xml to enable Play Games cloud overlay).",
                    "#38d9f5"
                )
                return
            }
            runOnUiThread {
                try {
                    PlayGames.getAchievementsClient(this@MainActivity)
                        .achievementsIntent
                        .addOnSuccessListener { intent ->
                            playGamesLauncher.launch(intent)
                        }
                        .addOnFailureListener {
                            notifyJsIapToast(
                                "⚠️ Увійдіть у додаток Google Play Ігри на пристрої.",
                                "⚠️ Please sign in to the Google Play Games app on your device.",
                                "#ff9f43"
                            )
                        }
                } catch (_: Exception) {
                }
            }
        }

        @JavascriptInterface
        fun toggleImmersive() {
            runOnUiThread { applyImmersiveMode() }
        }

        @JavascriptInterface
        fun vibrate(durationMs: Long) {
            val clamped = durationMs.coerceIn(5L, 80L)
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    val vm = getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager
                    vm?.defaultVibrator?.vibrate(
                        VibrationEffect.createOneShot(clamped, VibrationEffect.DEFAULT_AMPLITUDE)
                    )
                } else {
                    @Suppress("DEPRECATION")
                    val vib = getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        vib?.vibrate(
                            VibrationEffect.createOneShot(clamped, VibrationEffect.DEFAULT_AMPLITUDE)
                        )
                    } else {
                        @Suppress("DEPRECATION")
                        vib?.vibrate(clamped)
                    }
                }
            } catch (_: Exception) {
            }
        }

        @JavascriptInterface
        fun exportSaveJson(filename: String, jsonContent: String) {
            runOnUiThread {
                try {
                    val safeName = File(filename).name
                        .replace(Regex("[^A-Za-z0-9._-]"), "_")
                        .ifBlank { "object404_save.json" }
                    val exportDir = File(cacheDir, "exports").apply { mkdirs() }
                    val outFile = File(exportDir, safeName)
                    outFile.writeText(jsonContent, Charsets.UTF_8)

                    val uri = FileProvider.getUriForFile(
                        this@MainActivity,
                        "${BuildConfig.APPLICATION_ID}.fileprovider",
                        outFile
                    )
                    val sendIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "application/json"
                        putExtra(Intent.EXTRA_STREAM, uri)
                        putExtra(Intent.EXTRA_SUBJECT, safeName)
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    }
                    startActivity(
                        Intent.createChooser(sendIntent, "Save / Share OBJECT-404 Dossier (.json)")
                    )
                } catch (_: Exception) {
                }
            }
        }
    }
}
