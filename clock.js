(function(){
  var el=document.getElementById('clock');if(!el)return;
  var total=50*3600*1000,start=Date.now();
  function p(n,l){n=String(n);while(n.length<l)n='0'+n;return n}
  function tick(){
    var left=total-((Date.now()-start)%total);
    var h=Math.floor(left/3600000),m=Math.floor(left%3600000/60000),s=Math.floor(left%60000/1000),f=Math.floor(left%1000/1000*25);
    el.textContent=p(h,2)+':'+p(m,2)+':'+p(s,2)+':'+p(f,2);
    requestAnimationFrame(tick);
  }
  tick();
})();
