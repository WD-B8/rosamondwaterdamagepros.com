(function(){
  var hd=document.getElementById("top"),b=document.getElementById("burger");
  if(!hd||!b)return;
  function set(open){hd.classList.toggle("nav-open",open);b.setAttribute("aria-expanded",open?"true":"false");b.setAttribute("aria-label",open?"Close menu":"Open menu");}
  b.addEventListener("click",function(){set(!hd.classList.contains("nav-open"));});
  document.getElementById("mobile-menu").addEventListener("click",function(e){if(e.target.closest("a"))set(false);});
  var mq=window.matchMedia("(min-width:1001px)");
  function chk(){if(mq.matches)set(false);}
  if(mq.addEventListener)mq.addEventListener("change",chk);else mq.addListener(chk);
})();
