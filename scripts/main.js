// Animations
// - anchorPlacement valid ('top-left' nu există în AOS → secțiunile de la finalul paginii rămâneau invizibile)
// - offset mic + once: textul apare imediat ce intră în ecran și nu mai dispare
// - refresh după încărcarea pozelor (lazy) și după schimbarea limbii, care mută pozițiile
// - la capătul paginii (sau dacă AOS lipsește) tot ce a rămas ascuns se afișează
(function () {
  if (typeof AOS === 'undefined') {
    document.querySelectorAll('[data-aos]').forEach(function (el) { el.removeAttribute('data-aos'); });
    return;
  }
  AOS.init({ anchorPlacement: 'top-bottom', offset: 40, duration: 600, once: true });

  var pending = false;
  function refresh() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; AOS.refresh(); });
  }
  function revealAtBottom() {
    var bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (!bottom) return;
    document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach(function (el) { el.classList.add('aos-animate'); });
  }
  window.addEventListener('load', refresh);
  window.addEventListener('scroll', revealAtBottom, { passive: true });
  window.addEventListener('resize', revealAtBottom);
  Array.prototype.forEach.call(document.images, function (img) {
    if (!img.complete) img.addEventListener('load', refresh, { once: true });
  });
  // textul tradus are altă lungime → pozițiile se schimbă
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

window.addEventListener("DOMContentLoaded", function () {
  // get the form elements defined in your form HTML above

  var form = document.getElementById("my-form");
  // var button = document.getElementById("my-form-button");
  var status = document.getElementById("status");

  // Success and Error functions for after the form is submitted

  function success() {
    form.reset();
    status.classList.add("success");
    status.innerHTML = "Thanks!";
  }

  function error() {
    status.classList.add("error");
    status.innerHTML = "Oops! There was a problem.";
  }

  // handle the form submission event

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    ajax(form.method, form.action, data, success, error);
  });
});

// helper function for sending an AJAX request

function ajax(method, url, data, success, error) {
  var xhr = new XMLHttpRequest();
  xhr.open(method, url);
  xhr.setRequestHeader("Accept", "application/json");
  xhr.onreadystatechange = function () {
    if (xhr.readyState !== XMLHttpRequest.DONE) return;
    if (xhr.status === 200) {
      success(xhr.response, xhr.responseType);
    } else {
      error(xhr.status, xhr.response, xhr.responseType);
    }
  };
  xhr.send(data);
}


function generatePDF() {
  // Initialize jsPDF
  var doc = new jsPDF();

  // Get HTML content
  var html = $('#container').html();

  // Convert HTML to PDF
  doc.fromHTML(html, 15, 15, {
    'width': 1500
  });

  // Save PDF
  doc.save('example.pdf');
}
