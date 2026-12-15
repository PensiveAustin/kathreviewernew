/* Final exam schedule: [time, course code, room, subject id if it has a reviewer] */
const EXAMS=[
[["08:00 - 09:15","PURCOM","201B","purcom"],["09:30 - 10:45","EUTH1","201B","euth"]],
[["09:30 - 10:45","COPRO1","201B","comprog"],["11:00 - 12:15","WORLD","201B"]],
[["08:00 - 09:15","SELF","201B"]],
[["08:00 - 09:15","WORLD","201B"]]];
{const box=document.getElementById('exams');
box.innerHTML=`<h2 class="bh">Final Exam Schedule</h2><p class="hint">AY 2026-2027, First Term &middot; Section IS101A</p>
<div class="xtabs">${EXAMS.map((_,i)=>`<button type="button" class="xtab" data-d="${i}">Day ${i+1}</button>`).join('')}</div><div id="xlist"></div>`;
const show=d=>{box.querySelectorAll('.xtab').forEach((b,i)=>{b.classList.toggle('on',i===d);b.setAttribute('aria-pressed',i===d)});
document.getElementById('xlist').innerHTML=EXAMS[d].map(([t,c,r,s])=>`<div class="xrow"><div><b>${c}</b><small>${t} &middot; Room ${r}</small></div>${s?`<a class="btn gold" href="subject.html?s=${s}">Review</a>`:''}</div>`).join('')};
box.querySelectorAll('.xtab').forEach(b=>b.onclick=()=>show(+b.dataset.d));show(0)}
