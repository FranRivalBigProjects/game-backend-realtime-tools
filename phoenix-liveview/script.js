const res=document.getElementById('res');
function run(){
  const txt=document.getElementById('input').value||'';
  const ev=parseFloat(document.getElementById('events').value||'0');
  const lines = txt ? txt.split('\n').length : 0;
  const load = (lines + ev).toFixed(2);
  res.innerText = 'Events: ' + load;
}