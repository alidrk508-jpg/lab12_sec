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