document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('leadForm');
 const container=document.getElementById('leadsContainer');
 const errorDiv=document.getElementById('formError');
 function loadLeads(){
  const stored=localStorage.getItem('leads');
  if(stored){
   const arr=JSON.parse(stored);
   arr.forEach(renderLead);
  }
 }
 function saveLeads(leads){ localStorage.setItem('leads',JSON.stringify(leads)); }
 function renderLead(lead){
  const div=document.createElement('div');
  div.className='lead-card';
  div.innerHTML=`<strong>${lead.name}</strong><br>
   Телефон: ${lead.phone}<br>
   Источник: ${lead.source}<br>
   Ответственный: ${lead.owner}<br>
   Этап: ${lead.stage}<br>
   Запрошено ТЗ: ${lead.requestQuote?'Да':'Нет'}`;
  container.appendChild(div);
 }
 form.addEventListener('submit',e=>{e.preventDefault();errorDiv.textContent='';
  const name=form.querySelector('#name').value.trim();
  const phone=form.querySelector('#phone').value.trim();
  if(!name||!phone){ errorDiv.textContent='Имя и телефон обязательны.'; return; }
  const source=form.querySelector('input[name="source"]:checked').value;
  const owner=form.querySelector('input[name="owner"]:checked').value;
  const stage=document.getElementById('stage').value;
  const requestQuote=document.getElementById('requestQuote').checked;
  const lead={name,phone,source,owner,stage,requestQuote};
  const stored=localStorage.getItem('leads');
  const arr=stored?JSON.parse(stored):[]; arr.push(lead); saveLeads(arr);
  renderLead(lead); form.reset(); });
 loadLeads();});