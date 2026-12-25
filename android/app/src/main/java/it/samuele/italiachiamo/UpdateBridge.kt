package it.samuele.italiachiamo

import android.content.Intent
import android.net.Uri
import android.webkit.JavascriptInterface
import android.webkit.WebView
import org.json.JSONObject

/**
 * Funzioni che la pagina web può chiamare (window.ItaliaChiamoAndroid).
 * Le risposte tornano alla pagina come evento "ic-native" (vedi src/app/native/bridge.ts).
 */
class UpdateBridge(
    private val activity: MainActivity,
    private val web: WebView,
    private val updater: Updater,
) {
    @Volatile private var pending: Updater.Remote? = null
    @Volatile private var busy = false

    @JavascriptInterface
    fun getVersionInfo(): String = JSONObject()
        .put("webVersion", updater.currentVersion())
        .put("shellVersion", BuildConfig.SHELL_VERSION)
        .put("apkVersion", BuildConfig.VERSION_CODE)
        .toString()

    @JavascriptInterface
    fun checkForUpdate() {
        if (busy) return
        Thread {
            try {
                val r = updater.fetchRemote()
                val needsApk = r.shell > BuildConfig.SHELL_VERSION
                if (r.web > updater.currentVersion() || needsApk) {
                    pending = r
                    send(JSONObject()
                        .put("type", "update-available")
                        .put("webVersion", r.web)
                        .put("notes", r.notes)
                        .put("needsNewApk", needsApk)
                        .put("apkUrl", BuildConfig.RELEASE_PAGE))
                } else send(JSONObject().put("type", "up-to-date"))
            } catch (e: Exception) {
                // Offline: nessun messaggio invadente, si riprova al prossimo avvio
                send(JSONObject().put("type", "update-error").put("message", "connessione non disponibile"))
            }
        }.start()
    }

    @JavascriptInterface
    fun installUpdate() {
        val r = pending ?: return
        if (busy) return
        busy = true
        Thread {
            try {
                updater.install(r.web) { p -> send(JSONObject().put("type", "update-progress").put("percent", p)) }
                pending = null
                activity.runOnUiThread { activity.reloadApp(updated = true) }
            } catch (e: Exception) {
                send(JSONObject().put("type", "update-error").put("message", e.message ?: "errore"))
            } finally { busy = false }
        }.start()
    }

    @JavascriptInterface
    fun openExternal(url: String) {
        if (!url.startsWith("https://")) return
        activity.runOnUiThread { activity.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
    }

    private fun send(msg: JSONObject) {
        val js = "window.dispatchEvent(new CustomEvent('ic-native',{detail:$msg}))"
        web.post { web.evaluateJavascript(js, null) }
    }
}
