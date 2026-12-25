plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Numero di compilazione da GitHub Actions: ogni APK ha una versione più alta,
// così si installa sopra quello vecchio senza perdere i dati.
val runNumber = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()

// Versione del "guscio" Android (codice Kotlin). Si aumenta a mano in android/shell-version.txt
// SOLO quando cambia la parte Android: allora l'app chiede di scaricare il nuovo APK.
// Per tutte le altre modifiche basta l'aggiornamento automatico della parte web.
val shellVersion = rootProject.file("shell-version.txt").readText().trim().toInt()

android {
    namespace = "it.samuele.italiachiamo"
    compileSdk = 34

    defaultConfig {
        applicationId = "it.samuele.italiachiamo"
        minSdk = 24
        targetSdk = 34
        versionCode = runNumber
        versionName = "1.0.$runNumber"
        buildConfigField("int", "SHELL_VERSION", shellVersion.toString())
        buildConfigField("String", "RELEASE_BASE", "\"https://github.com/SamueleBrizi/italia-chiamo/releases/latest/download\"")
        buildConfigField("String", "RELEASE_PAGE", "\"https://github.com/SamueleBrizi/italia-chiamo/releases/latest\"")
    }

    buildFeatures { buildConfig = true }

    // Chiave fissa inclusa nel progetto: gli aggiornamenti dell'APK si installano sopra senza disinstallare.
    signingConfigs {
        create("italiachiamo") {
            storeFile = file("italiachiamo.keystore")
            storePassword = "italiachiamo2026"
            keyAlias = "italiachiamo"
            keyPassword = "italiachiamo2026"
        }
    }
    buildTypes {
        getByName("debug") { signingConfig = signingConfigs.getByName("italiachiamo") }
        getByName("release") {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("italiachiamo")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    lint {
        checkReleaseBuilds = false
        abortOnError = false
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.webkit:webkit:1.11.0")
}
