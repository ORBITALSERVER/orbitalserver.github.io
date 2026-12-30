// Tema otomatis menurut jam di perangkat pengunjung:
// pagi 06.00-10.59 (hijau), siang 11.00-14.59 (oranye), sore 15.00-21.59 (kuning senja), malam 22.00-05.59 (hitam abu-abu).
// Tombol di header memutar: Auto, Pagi, Siang, Sore, Malam. Pilihan disimpan di browser.
(function () {
  var MODE = ["auto", "pagi", "siang", "sore", "malam"];
  var LABEL = { auto: "Auto", pagi: "Pagi", siang: "Siang", sore: "Sore", malam: "Malam" };
  var mode = "auto";
  try { var s = localStorage.getItem("tema-mode"); if (MODE.indexOf(s) > -1) mode = s; } catch (e) {}
  function tema() {
    if (mode !== "auto") return mode;
    var j = new Date().getHours();
    if (j >= 22 || j < 6) return "malam";
    if (j < 11) return "pagi";
    if (j < 15) return "siang";
    return "sore";
  }
  function pasang() {
    document.documentElement.setAttribute("data-tema", tema());
    var b = document.getElementById("tema-btn");
    if (b) b.textContent = LABEL[mode];
  }
  pasang();
  document.addEventListener("DOMContentLoaded", function () {
    pasang();
    var b = document.getElementById("tema-btn");
    if (b) b.addEventListener("click", function () {
      mode = MODE[(MODE.indexOf(mode) + 1) % MODE.length];
      try { localStorage.setItem("tema-mode", mode); } catch (e) {}
      pasang();
    });
  });
  setInterval(pasang, 60000);
})();

// Warna bar browser mengikuti tema
(function () {
  var WARNA = { pagi: "#0e1d15", siang: "#1f1208", sore: "#1c1709", malam: "#08080a" };
  var root = document.documentElement;
  var meta = document.createElement("meta");
  meta.name = "theme-color";
  document.head.appendChild(meta);
  function ikut() { meta.content = WARNA[root.getAttribute("data-tema")] || WARNA.pagi; }
  new MutationObserver(ikut).observe(root, { attributes: true, attributeFilter: ["data-tema"] });
  ikut();
})();
