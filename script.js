const links=document.querySelector('#links');
links.addEventListener('click',e=>{if(e.target.closest('a') && links.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(links,{toggle:false}).hide();});
const form=document.querySelector('#order-form'),quantity=document.querySelector('#quantity'),price=document.querySelector('#price'),discount=document.querySelector('#discount'),defect=document.querySelector('#defect'),total=document.querySelector('#order-total'),result=document.querySelector('#result');
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
function values(){return [quantity.valueAsNumber,price.valueAsNumber,discount.valueAsNumber];}
function valid(){const [q,p,d]=values();return [quantity,price,discount].every(el=>el.validity.valid)&&Number.isSafeInteger(q)&&q>0&&Number.isFinite(p)&&p>0&&Number.isFinite(d)&&d>=0&&d<=100&&Number.isFinite(q*p);}
function displayed(){const [q,p,d]=values();return Math.round(q*p*(defect.checked?1:1-d/100)*100)/100;}
function refresh(){total.textContent=valid()?money(displayed()):'—';result.className='';result.textContent='Ready for validation.';}
form.addEventListener('input',refresh);
form.addEventListener('submit',e=>{e.preventDefault();if(!valid()){result.className='fail';result.textContent='FAIL — enter a positive whole quantity, positive price in cents, and a discount from 0 to 100.';return;}const [q,p,d]=values();const expected=Math.round((q*p-q*p*d/100)*100)/100;const actual=displayed();const pass=Math.abs(expected-actual)<0.005;result.className=pass?'pass':'fail';result.textContent=`${pass?'PASS':'FAIL'} — Expected ${money(expected)} | Actual ${money(actual)}`;});
form.addEventListener('reset',()=>requestAnimationFrame(refresh));refresh();
