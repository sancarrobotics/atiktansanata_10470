// Modal (Pencere) elementlerini seçelim
var modal = document.getElementById("imageModal");
var modalImg = document.getElementById("img01");
var captionText = document.getElementById("caption");

// Galerideki tüm resimleri seçelim
var images = document.querySelectorAll(".gallery-item img");

// Her bir resme tıklanma özelliği ekleyelim
images.forEach(function(img) {
    img.onclick = function(){
        modal.style.display = "block";
        modalImg.src = this.src; // Tıklanan resmin kaynağını modala ver
        // Resmin altındaki açıklamayı (h4 ve p) alıp modala yazdıralım
        var description = this.nextElementSibling.innerHTML; 
        captionText.innerHTML = description;
    }
});

// Kapatma düğmesi (x) işlemleri
var span = document.getElementsByClassName("close")[0];

span.onclick = function() { 
  modal.style.display = "none";
}

// Resmin dışına tıklayınca da kapansın
modal.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
}