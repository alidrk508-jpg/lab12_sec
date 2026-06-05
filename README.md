# LAB 12 - Bypass de la Détection de Root Android avec Medusa

## Objectif
Ce TP présente une technique simple de contournement de la détection de root sur Android en utilisant un script Frida/Medusa. Le but est de faire croire à l'application que le périphérique n'est pas rooté.

## Description
Le fichier `bypass_root.js` modifie dynamiquement le comportement de la JVM Android pour :

- forcer `android.os.Build.TAGS` à renvoyer `release-keys`
- intercepter `java.io.File.exists()` et masquer la présence de chemins contenant `su` ou `busybox`

Ces modifications visent à contourner les vérifications standards de root utilisées par de nombreuses applications Android.

## Fichiers du TP
- `bypass_root.js` : script Frida/Medusa pour bypasser la détection de root
- `1.png`, `2.png`, `3.png`, `4.png`, `5.png` : captures d’écran démontrant le process et les résultats

## Utilisation
1. Installer Frida et Medusa sur l’ordinateur.
2. Lancer le serveur Frida sur l’appareil Android rooté ou émulateur.
3. Injecter le script `bypass_root.js` dans l’application ciblée avec Medusa.
4. Vérifier que les contrôles de root passent grâce aux captures d’écran et logs.

## Exemple de script
```js
Java.perform(function() {
    // Bypass Build.TAGS
    var Build = Java.use("android.os.Build");
    Build.TAGS.value = "release-keys";

    // Bypass File.exists() pour les chemins su
    var File = Java.use("java.io.File");
    File.exists.implementation = function() {
        var path = this.getAbsolutePath();
        if (path.indexOf("su") !== -1 || path.indexOf("busybox") !== -1) {
            return false;
        }
        return this.exists();
    };

    console.log("[*] Root bypass actif !");
});
```

## Captures d’écran
Les fichiers `1.png` à `5.png` illustrent les différentes étapes du TP :

1. `1.png` – affichage des processus/applications disponibles via `frida-ps -Uai`.

![Capture 1](1.png)

2. `2.png` – lancement de Medusa, sélection de l’appareil `emulator-5554` et affichage des propriétés de l’appareil.

![Capture 2](2.png)

3. `3.png` – affichage des applications installées, sélection du module `root_detection/universal_root_detection_bypass` et lancement de l’application cible.

![Capture 3](3.png)

4. `4.png` – injection du script `bypass_root.js` dans l’application `jakhar.aseem.diva` via Frida.

![Capture 4](4.png)

5. `5.png` – contenu du script `bypass_root.js` montrant les contournements appliqués.

![Capture 5](5.png)


## Conclusion
Ce TP montre une méthode de contournement simple de la détection de root Android. L’approche peut être enrichie pour cacher d’autres indicateurs de root, comme les processus suspects, les packages installés ou les fichiers de configuration.
