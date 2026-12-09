(function(){
var B=/[?&]wind=b/i.test(location.search);
var file=B?'3690-wind-pressure.liambeam':'3690.liambeam', id=B?'web-3690b':'web-3690';
try{var x=new XMLHttpRequest();x.open('GET',file+'?v='+Date.now(),false);x.send();
if(x.status===200){localStorage.setItem('liambeam:autosave:'+id,x.responseText);localStorage.setItem('liambeam:last',id);}}catch(e){}
function bar(){
var d=document.createElement('div');
d.style.cssText='position:fixed;right:12px;bottom:34px;z-index:99999;display:flex;font:14px "Segoe UI",Arial,sans-serif;border:1px solid #9bb7d4;border-radius:4px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.15)';
function btn(t,on,href,tip){var a=document.createElement('a');a.textContent=t;a.title=tip;a.href=href;
a.style.cssText='padding:5px 12px;text-decoration:none;'+(on?'background:#2b579a;color:#fff;':'background:#fff;color:#2b579a;');d.appendChild(a);}
var s=document.createElement('span');s.textContent='Wind';s.style.cssText='padding:5px 10px;background:#e8eef6;color:#333;';d.appendChild(s);
btn('Internal suction',!B,'./','cpi -0.30: governs every member. Pressure on the upwind slope, nothing on the downwind slope.');
btn('Internal pressure',B,'./?wind=B','cpi +0.20: suction on the downwind slope. Used for uplift and fixings.');
document.body.appendChild(d);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
})();
