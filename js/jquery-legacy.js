/* Gaya jQuery legacy - bukan modul ES6, digunakan sebagai pembanding */
$(function () {
  console.log("jQuery versi:", $.fn.jquery);

  function muatLegacy() {
    $("#status-legacy")
      .removeClass()
      .addClass("status alert alert-info")
      .attr("data-state", "loading")
      .text("Memuat produk...");

    $.getJSON("data/produk.json")
      .done(function (data) {
        var $grid = $("#grid-legacy").empty();
        $.each(data, function (i, p) {
          var $kartu = $(
            '<div class="col-md-6 col-xl-4"><article class="card h-100 shadow-sm legacy"><div class="card-body"></div></article></div>'
          );
          $kartu.find(".card-body")
            .append($("<h3>").addClass("h5 card-title").text(p.nama))
            .append($("<p>").addClass("card-text small mb-2").text("Rp" + p.harga.toLocaleString("id-ID")))
            .append($("<span>").addClass("badge text-bg-secondary").text(p.kategori));
          $grid.append($kartu);
        });

        $("#status-legacy")
          .removeClass()
          .addClass("status alert alert-success")
          .attr("data-state", "success")
          .text(data.length + " produk berhasil dimuat (jQuery).");
      })
      .fail(function () {
        $("#status-legacy")
          .removeClass()
          .addClass("status alert alert-danger")
          .attr("data-state", "error")
          .text("Gagal memuat data dengan jQuery.");
      });
  }

  $("#btn-muat-legacy").on("click", muatLegacy);
  $("#btn-klasik").on("click", function () {
    $(".legacy").addClass("border-primary").toggleClass("shadow");
  });

  muatLegacy();
});
