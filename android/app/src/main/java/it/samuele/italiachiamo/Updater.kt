package it.samuele.italiachiamo

import android.content.Context
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.util.zip.ZipInputStream

/**
 * Aggiornamento dell'app SENZA reinstallare l'APK.
 * Ogni compilazione su GitHub pubblica nella Release "latest":
 *   - version.json -> {"web": N, "shell": S, "notes": "..."}
 *   - web.zip      -> tutta l'app (HTML/JS/CSS)
 * Se N è più alto della versione in uso, l'utente vede "Aggiorna": il pacchetto viene
 * scaricato in filesDir/ota/web e l'app si ricarica. I dati (localStorage) restano.
 * Se S è più alto del guscio installato, serve un nuovo APK (cambiata la parte Android).
 */
class Updater(private val ctx: Context) {
    data class Remote(val web: Int, val shell: Int, val notes: String)

    private val root = File(ctx.filesDir, "ota").also { it.mkdirs() }
    private val live = File(root, "web")
    val rootDir: File get() = root

    /** Versione dell'app web dentro l'APK. */
    fun bundledVersion(): Int = readVersion { ctx.assets.open("web/version.json").bufferedReader().use { r -> r.readText() } }

    /** Versione scaricata con un aggiornamento (0 se nessuna). */
    private fun otaVersion(): Int = readVersion { File(live, "version.json").readText() }

    /** Versione web attualmente in uso. */
    fun currentVersion(): Int = if (useDownloaded()) otaVersion() else bundledVersion()

    /** True se c'è una copia scaricata valida e più recente di quella dentro l'APK. */
    fun useDownloaded(): Boolean {
        val ok = otaVersion() > bundledVersion() && File(live, "index.html").exists()
        if (!ok && live.exists()) live.deleteRecursively() // APK più nuovo: la copia vecchia non serve
        return ok
    }

    /** Legge version.json online. Lancia un'eccezione se offline. */
    fun fetchRemote(): Remote {
        val j = JSONObject(httpText("${BuildConfig.RELEASE_BASE}/version.json"))
        return Remote(j.getInt("web"), j.optInt("shell", 1), j.optString("notes", ""))
    }

    /** Scarica e installa la versione [expected]. [progress] riceve 0..100. */
    fun install(expected: Int, progress: (Int) -> Unit) {
        val tmp = File(root, "tmp"); tmp.deleteRecursively(); tmp.mkdirs()
        val zip = File(ctx.cacheDir, "web.zip")
        try {
            download("${BuildConfig.RELEASE_BASE}/web.zip", zip, progress)
            unzip(zip, tmp)
            val newVer = readVersion { File(tmp, "version.json").readText() }
            check(File(tmp, "index.html").exists() && newVer == expected) { "pacchetto non valido" }
            live.deleteRecursively()
            check(tmp.renameTo(live)) { "impossibile installare" }
        } finally {
            zip.delete(); tmp.deleteRecursively()
        }
    }

    private fun readVersion(read: () -> String): Int =
        try { JSONObject(read()).getInt("web") } catch (e: Exception) { 0 }

    private fun open(url: String): HttpURLConnection =
        (URL(url).openConnection() as HttpURLConnection).apply {
            connectTimeout = 10_000; readTimeout = 30_000; instanceFollowRedirects = true
            setRequestProperty("Cache-Control", "no-cache")
        }

    private fun httpText(url: String): String {
        val c = open(url)
        try {
            check(c.responseCode == 200) { "HTTP ${c.responseCode}" }
            return c.inputStream.bufferedReader().use { it.readText() }
        } finally { c.disconnect() }
    }

    private fun download(url: String, to: File, progress: (Int) -> Unit) {
        val c = open(url)
        try {
            check(c.responseCode == 200) { "HTTP ${c.responseCode}" }
            val total = c.contentLengthLong
            var done = 0L
            var last = -1
            c.inputStream.use { input ->
                to.outputStream().use { out ->
                    val buf = ByteArray(32 * 1024)
                    while (true) {
                        val n = input.read(buf)
                        if (n < 0) break
                        out.write(buf, 0, n)
                        done += n
                        if (total > 0) {
                            val p = (done * 100 / total).toInt()
                            if (p != last) { last = p; progress(p) }
                        }
                    }
                }
            }
        } finally { c.disconnect() }
    }

    private fun unzip(zip: File, dest: File) {
        val base = dest.canonicalPath + File.separator
        ZipInputStream(zip.inputStream().buffered()).use { z ->
            var e = z.nextEntry
            while (e != null) {
                val out = File(dest, e.name)
                require(out.canonicalPath.startsWith(base)) { "percorso non valido" } // protezione "zip slip"
                if (e.isDirectory) out.mkdirs() else { out.parentFile?.mkdirs(); out.outputStream().use { z.copyTo(it) } }
                e = z.nextEntry
            }
        }
    }
}
