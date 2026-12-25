package it.samuele.italiachiamo

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.webkit.WebViewAssetLoader

/**
 * Schermata unica: l'app ITALIA CHIAMÒ (HTML/JS in assets/web) dentro una WebView.
 * - Funziona anche offline: l'app è dentro l'APK.
 * - Aggiornamenti: la pagina mostra "Aggiorna" quando su GitHub c'è una versione nuova
 *   (vedi UpdateBridge e Updater). Dopo l'aggiornamento si usa la copia scaricata.
 * - I dati (localStorage) restano tra una versione e l'altra: stesso indirizzo interno.
 */
class MainActivity : Activity() {

    private lateinit var web: WebView
    private lateinit var updater: Updater
    private var fileCallback: ValueCallback<Array<Uri>>? = null

    @SuppressLint("SetJavaScriptEnabled", "AddJavascriptInterface")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        updater = Updater(this)
        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .addPathHandler("/ota/", WebViewAssetLoader.InternalStoragePathHandler(this, updater.rootDir))
            .build()

        web = WebView(this)
        web.setBackgroundColor(Color.parseColor("#FAF9F6"))
        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true // voti, profilo, proposte (localStorage)
            allowFileAccess = false
            mediaPlaybackRequiresUserGesture = true
        }
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (request.url.host == "appassets.androidplatform.net") return false
                // Link esterni (es. siti delle aziende) nel browser del telefono
                return try { startActivity(Intent(Intent.ACTION_VIEW, request.url)); true } catch (e: Exception) { true }
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            // Caricamento foto dei prodotti (area aziende)
            override fun onShowFileChooser(view: WebView, cb: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                fileCallback?.onReceiveValue(null)
                fileCallback = cb
                return try { startActivityForResult(params.createIntent(), REQ_FILE); true } catch (e: Exception) { fileCallback = null; false }
            }
        }
        web.addJavascriptInterface(UpdateBridge(this, web, updater), "ItaliaChiamoAndroid")
        setContentView(web)
        web.loadUrl(startUrl())
    }

    /** Usa la versione scaricata se più recente di quella dentro l'APK. */
    private fun startUrl() = "https://appassets.androidplatform.net/" +
        (if (updater.useDownloaded()) "ota/web/index.html" else "assets/web/index.html")

    /** Ricarica l'app (dopo un aggiornamento). */
    fun reloadApp(updated: Boolean) {
        web.clearCache(false)
        web.loadUrl(startUrl())
        if (updated) Toast.makeText(this, "Italia Chiamò aggiornata", Toast.LENGTH_SHORT).show()
    }

    override fun onResume() {
        super.onResume()
        web.onResume()
        // Al ritorno nell'app controlla di nuovo gli aggiornamenti (la pagina mostra il banner)
        web.evaluateJavascript("window.ItaliaChiamoAndroid && window.ItaliaChiamoAndroid.checkForUpdate()", null)
    }

    override fun onPause() { web.onPause(); super.onPause() }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == REQ_FILE) {
            fileCallback?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data))
            fileCallback = null
        } else super.onActivityResult(requestCode, resultCode, data)
    }

    @Deprecated("Gestito a mano per compatibilità con tutte le versioni di Android")
    override fun onBackPressed() {
        // Indietro = schermata precedente dell'app; dalla prima schermata l'app va in secondo piano
        if (web.canGoBack()) web.goBack() else moveTaskToBack(true)
    }

    companion object { private const val REQ_FILE = 1001 }
}
