
(function(){
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-chip]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.prod'));
  function applyFilter(cat){
    chips.forEach(function(c){ c.setAttribute('aria-pressed', c.getAttribute('data-chip') === cat ? 'true' : 'false'); });
    cards.forEach(function(card){
      card.hidden = !(cat === 'todos' || card.getAttribute('data-cat') === cat);
    });
  }
  chips.forEach(function(c){
    c.addEventListener('click', function(){ applyFilter(c.getAttribute('data-chip')); });
  });
  document.querySelectorAll('[data-filter]').forEach(function(tile){
    tile.addEventListener('click', function(){
      applyFilter(tile.getAttribute('data-filter'));
      document.getElementById('destaques').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
})();
