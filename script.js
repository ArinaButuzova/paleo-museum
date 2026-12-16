
document.addEventListener('DOMContentLoaded', function() {
  
  document.body.style.cursor = "url('assets/paw.svg') 16 16, auto";
  
  var interactive = document.querySelectorAll('a, button');
  interactive.forEach(function(element) {
    element.style.cursor = "url('assets/paw.svg') 16 16, pointer";
  });
  
});