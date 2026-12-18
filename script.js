
(function(){
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-chip]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.prod'));
  function applyFilter(cat){
    chips.forEach(function(c){ c.setAttribute('aria-pressed', c.getAttribute('data-chip') === cat ? 'true' : 'false'); });
    var shown = 0;
    cards.forEach(function(card){
      var show = (cat === 'todos' || card.getAttribute('data-cat') === cat);
      card.hidden = !show;
      card.classList.remove('pop');
      if(show){
        card.classList.add('in');
        card.style.setProperty('--d', (shown * 80) + 'ms');
        void card.offsetWidth;
        card.classList.add('pop');
        shown++;
      }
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

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(
    '.sec-head, .cat, .filters, .prod, .aviso, .bene, .testi, .testi-note, .step, .cta-box'
  ));
  if(reduceMotion || !('IntersectionObserver' in window)){
    revealEls.forEach(function(el){ el.classList.add('in'); });
  } else {
    revealEls.forEach(function(el, i){
      var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : i;
      el.style.setProperty('--d', ((siblings % 3) * 90) + 'ms');
    });
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          var el = entry.target;
          el.classList.add('in');
          el.classList.add('enter');
          observer.unobserve(el);
          window.setTimeout(function(){
            el.classList.remove('enter');
            el.style.removeProperty('--d');
          }, 1250);
        }
      });
    }, {threshold: 0.01, rootMargin: '0px 0px 14% 0px'});
    revealEls.forEach(function(el){ observer.observe(el); });
  }

  /* ---- trilhinha dos 3 passos: ponto dourado viajando em loop ---- */
  var trailBox = document.getElementById('stepsTrail');
  if(trailBox){
    var trailSteps = Array.prototype.slice.call(trailBox.querySelectorAll('.step'));
    var trailSvg = trailBox.querySelector('.trail-svg');
    var trailBase = trailBox.querySelector('.trail-base');
    var trailFill = trailBox.querySelector('.trail-fill');
    var trailDot = trailBox.querySelector('.trail-dot');
    var points = [], segLens = [], totalLen = 0;

    function layoutTrail(){
      var box = trailBox.getBoundingClientRect();
      points = trailSteps.map(function(step){
        var n = step.querySelector('.step-num').getBoundingClientRect();
        return { x: n.left + n.width / 2 - box.left, y: n.top + n.height / 2 - box.top };
      });
      segLens = []; totalLen = 0;
      for(var i = 0; i < points.length - 1; i++){
        var dx = points[i + 1].x - points[i].x, dy = points[i + 1].y - points[i].y;
        var len = Math.sqrt(dx * dx + dy * dy);
        segLens.push(len); totalLen += len;
      }
      var d = points.map(function(p, i){
        return (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ' ' + p.y.toFixed(1);
      }).join(' ');
      trailSvg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
      trailSvg.setAttribute('width', box.width);
      trailSvg.setAttribute('height', box.height);
      trailBase.setAttribute('d', d);
      trailFill.setAttribute('d', d);
      trailFill.style.strokeDasharray = totalLen;
    }

    function paintTrail(pos, traveled, activeIdx, doneCount, dotOpacity){
      trailDot.style.transform =
        'translate(' + pos.x.toFixed(1) + 'px,' + pos.y.toFixed(1) + 'px) translate(-50%,-50%)';
      trailDot.style.opacity = dotOpacity;
      trailFill.style.strokeDashoffset = Math.max(0, totalLen - traveled);
      trailFill.style.opacity = dotOpacity === 0 && traveled === 0 ? 0 : 1;
      trailSteps.forEach(function(step, i){
        step.classList.toggle('active', i === activeIdx);
        step.classList.toggle('done', i < doneCount && i !== activeIdx);
      });
    }

    layoutTrail();

    if(reduceMotion){
      /* sem movimento: trilha completa e os 3 passos acesos, parados */
      paintTrail(points[points.length - 1], totalLen, -1, trailSteps.length, 0);
      trailFill.style.opacity = 1;
    } else {
      var DWELL = 1500, TRAVEL = 1150, RESET = 750;
      var CYCLE = DWELL * 3 + TRAVEL * 2 + RESET;
      var elapsed = 0, lastTs = null, onScreen = false;

      function easeInOut(t){ return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
      function lerp(a, b, t){ return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }; }

      function frame(ts){
        if(lastTs !== null && onScreen) elapsed += ts - lastTs;
        lastTs = ts;
        var t = elapsed % CYCLE;
        var segStart = 0, traveledBefore = 0, painted = false;
        for(var i = 0; i < 3 && !painted; i++){
          if(t < segStart + DWELL){
            /* chegou: o ponto entra no numero e o passo fica aceso */
            var dwellT = t - segStart;
            var absorbed = dwellT < 300 ? 1 - dwellT / 300 : 0;
            paintTrail(points[i], traveledBefore, i, i, i === 0 && t < 300 ? 0 : absorbed);
            painted = true;
          } else if(i < 2 && t < segStart + DWELL + TRAVEL){
            /* viajando do passo i para o i+1 */
            var rawK = (t - segStart - DWELL) / TRAVEL;
            var k = easeInOut(rawK);
            paintTrail(lerp(points[i], points[i + 1], k),
              traveledBefore + segLens[i] * k, -1, i + 1,
              rawK < .16 ? rawK / .16 : 1);
            painted = true;
          }
          segStart += DWELL + (i < 2 ? TRAVEL : 0);
          if(i < 2) traveledBefore += segLens[i];
        }
        if(!painted){
          /* fim do ciclo: o ponto apaga no passo 3 e recomeça no 1 */
          var r = (t - (CYCLE - RESET)) / RESET;
          paintTrail(points[2], totalLen, r < .55 ? 2 : -1, 3, 0);
          if(r >= .55) trailFill.style.opacity = String(1 - (r - .55) / .45);
        }
        window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);

      if('IntersectionObserver' in window){
        new IntersectionObserver(function(entries){
          onScreen = entries[0].isIntersecting;
        }, {threshold: 0.12}).observe(trailBox);
      } else {
        onScreen = true;
      }

      /* tocar num passo leva o ponto até ele e o ciclo segue dali */
      trailSteps.forEach(function(step, i){
        step.addEventListener('click', function(e){
          if(e.target.closest && e.target.closest('a')) return;
          elapsed = i * (DWELL + TRAVEL);
        });
      });

      var resizeTimer = null;
      window.addEventListener('resize', function(){
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(layoutTrail, 120);
      });
      if('ResizeObserver' in window) new ResizeObserver(layoutTrail).observe(trailBox);
      window.addEventListener('load', layoutTrail);
    }
  }
})();
