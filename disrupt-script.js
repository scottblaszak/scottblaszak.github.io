// Scale the trope ad to fit its column (it's laid out at 1080 wide, like the original ad).
(function () {
  var frame = document.getElementById('trope-frame');
  var stage = document.getElementById('trope-stage');
  function fit() {
    var w = frame.clientWidth;
    if (w) stage.style.transform = 'scale(' + (w / 1080) + ')';
  }
  fit();
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

// Free chapters form.
// If no newsletter URL has been set in index.html yet, skip the newsletter and hand over the PDF.
(function () {
  var form = document.getElementById('signup');
  var done = document.getElementById('signup-done');
  form.addEventListener('submit', function (e) {
    var noNewsletter = form.getAttribute('action').indexOf('YOUR-') === 0;
    if (noNewsletter) e.preventDefault();
    done.hidden = false;
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
