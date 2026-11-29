const initialTasks = [
{id:1,title:"Finalize Q4 marketing strategy",description:"Review campaign performance and prepare the strategy document for the next quarter.",date:"2026-11-30",priority:"High",category:"Work",done:false},
{id:2,title:"Complete user research report",description:"Summarize interview findings and key product insights.",date:"2026-12-01",priority:"High",category:"Work",done:false},
{id:3,title:"Prepare database assignment",description:"Finish SQL queries and document the outputs for submission.",date:"2026-11-29",priority:"Medium",category:"Study",done:false},
{id:4,title:"Schedule dentist appointment",description:"Call the clinic and confirm an appointment slot.",date:"2026-12-03",priority:"Low",category:"Personal",done:false},
{id:5,title:"Review monthly expenses",description:"Check subscriptions, bills and savings for November.",date:"2026-11-27",priority:"Medium",category:"Finance",done:true},
{id:6,title:"Morning workout routine",description:"Complete a 30-minute walk and stretching session.",date:"2026-11-29",priority:"Low",category:"Health",done:true},
{id:7,title:"Send project update to team",description:"Share current progress, blockers and next steps.",date:"2026-12-02",priority:"Medium",category:"Work",done:false},
{id:8,title:"Read chapter 4 of AI textbook",description:"Make notes on supervised learning algorithms.",date:"2026-12-05",priority:"Low",category:"Study",done:false}
];
let tasks = JSON.parse(localStorage.getItem("taskflow_tasks") || "null") || initialTasks;
let activeFilter="all", statusFilter="all", editingId=null;
const $=id=>document.getElementById(id);
const today=new Date(); today.setHours(0,0,0,0);
function save(){localStorage.setItem("taskflow_tasks",JSON.stringify(tasks));}
function fmt(date){return new Date(date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"});}
function isToday(d){return d===today.toISOString().slice(0,10);}
function showToast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200);}
function render(){
 const total=tasks.length, done=tasks.filter(t=>t.done).length, active=total-done, overdue=tasks.filter(t=>!t.done&&new Date(t.date+"T00:00:00")<today).length;
 $("totalCount").textContent=total;$("progressCount").textContent=active;$("completedCount").textContent=done;$("overdueCount").textContent=overdue;$("navAll").textContent=total;
 const rate=total?Math.round(done/total*100):0;$("completionRate").textContent=rate+"%";$("progressBar").style.width=rate+"%";$("progressDetail").textContent=done+" of "+total+" tasks";
 let filtered=tasks.filter(t=>{if(activeFilter==="today")return isToday(t.date);if(activeFilter==="upcoming")return !t.done&&new Date(t.date+"T00:00:00")>today;if(activeFilter==="completed")return t.done;return true;});
 if(statusFilter==="active")filtered=filtered.filter(t=>!t.done);if(statusFilter==="completed")filtered=filtered.filter(t=>t.done);
 const q=$("searchInput").value.toLowerCase();filtered=filtered.filter(t=>(t.title+" "+t.description+" "+t.category).toLowerCase().includes(q));
 const sort=$("sortSelect").value;filtered.sort((a,b)=>sort==="priority"?({High:0,Medium:1,Low:2}[a.priority]-{High:0,Medium:1,Low:2}[b.priority]):sort==="name"?a.title.localeCompare(b.title):a.date.localeCompare(b.date));
 $("taskList").innerHTML=filtered.length?filtered.map(t=>`<div class="task-row ${t.done?'is-done':''}"><button class="check ${t.done?'done':''}" onclick="toggleTask(${t.id})" aria-label="Mark complete">${t.done?'✓':''}</button><div class="task-info"><b>${escapeHTML(t.title)}</b><p>${escapeHTML(t.description||"No description added")}</p></div><div class="task-meta"><span class="tag">${escapeHTML(t.category)}</span><span class="priority ${t.priority}">${t.priority}</span><span class="due">${fmt(t.date)}</span><div class="actions"><button onclick="editTask(${t.id})" title="Edit">✎</button><button onclick="deleteTask(${t.id})" title="Delete">⌫</button></div></div></div>`).join(""):'<div class="empty"><b>No tasks found</b>Try changing your filters or create a new task.</div>';
 $("showingText").textContent=`Showing ${filtered.length} of ${total} tasks`;
 const focus=tasks.filter(t=>!t.done).sort((a,b)=>({High:0,Medium:1,Low:2}[a.priority]-{High:0,Medium:1,Low:2}[b.priority])).slice(0,3);
 $("priorityList").innerHTML=focus.length?focus.map(t=>`<div class="focus-item"><div class="focus-icon">⚑</div><div class="focus-text"><b>${escapeHTML(t.title)}</b><small>Due ${fmt(t.date)} · ${t.category}</small></div><span>${t.priority}</span></div>`).join(""):'<div class="empty">All caught up. Nice work!</div>';
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toggleTask(id){const t=tasks.find(x=>x.id===id);t.done=!t.done;save();render();showToast(t.done?"Task marked as completed":"Task moved back to active");}
function deleteTask(id){if(!confirm("Delete this task? This action cannot be undone."))return;tasks=tasks.filter(t=>t.id!==id);save();render();showToast("Task deleted");}
function openModal(task=null){editingId=task?task.id:null;$("modalTitle").textContent=task?"Edit task":"Create a new task";$("saveTaskBtn").textContent=task?"Save changes":"Create task";$("taskName").value=task?.title||"";$("taskDescription").value=task?.description||"";$("taskDate").value=task?.date||today.toISOString().slice(0,10);$("taskPriority").value=task?.priority||"Medium";$("taskCategory").value=task?.category||"Work";$("modalBackdrop").classList.add("open");$("taskName").focus();}
function editTask(id){openModal(tasks.find(t=>t.id===id));}
function closeModal(){$("modalBackdrop").classList.remove("open");}
$("taskForm").addEventListener("submit",e=>{e.preventDefault();const data={title:$("taskName").value.trim(),description:$("taskDescription").value.trim(),date:$("taskDate").value,priority:$("taskPriority").value,category:$("taskCategory").value};if(!data.title||!data.date)return;if(editingId){Object.assign(tasks.find(t=>t.id===editingId),data);showToast("Task updated successfully");}else{tasks.unshift({id:Date.now(),...data,done:false});showToast("New task created");}save();render();closeModal();});
$("addTaskBtn").onclick=()=>openModal();$("closeModal").onclick=closeModal;$("cancelModal").onclick=closeModal;$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal();});
document.querySelectorAll(".nav[data-filter]").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".nav").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter;const title={all:"Overview",today:"My Day",upcoming:"Upcoming",completed:"Completed"}[activeFilter];$("crumbTitle").textContent=title;$("pageTitle").innerHTML=title==="Overview"?'Good evening, Jordan <span>✦</span>':title;$("listTitle").textContent=title==="all"?"My tasks":title+" tasks";$("listSubtitle").textContent=title==="Overview"?"Manage and track your daily activities":"Tasks filtered for "+title.toLowerCase();statusFilter="all";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.status==="all"));render();});
document.querySelectorAll(".filter").forEach(btn=>btn.onclick=()=>{statusFilter=btn.dataset.status;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));render();});
$("searchInput").oninput=render;$("sortSelect").onchange=render;
$("categoriesBtn").onclick=()=>{showToast("Categories: Work · Personal · Study · Health · Finance");};
$("focusBtn").onclick=()=>alert("Focus tip: Choose one important task, work on it for 25 minutes, then take a 5-minute break.");
$("todayDate").textContent=today.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
render();
