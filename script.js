<script>
(function(){
  var KEY="todo-tasks", tasks=[];
  var list=document.getElementById("list"), empty=document.getElementById("empty"),
      input=document.getElementById("in"), msg=document.getElementById("msg"),
      count=document.getElementById("count"), clearBtn=document.getElementById("clear");

  try{ var saved=JSON.parse(localStorage.getItem(KEY)||"[]"); if(Array.isArray(saved)) tasks=saved.filter(function(t){return typeof t==="string"}); }catch(e){}

  function save(){ try{ localStorage.setItem(KEY,JSON.stringify(tasks)); }catch(e){} }
  function say(t){ msg.textContent=t; }

  function render(){
    list.innerHTML="";
    tasks.forEach(function(t,i){
      var li=document.createElement("li");
      var s=document.createElement("span"); s.textContent=t;
      var b=document.createElement("button"); b.className="rm"; b.type="button"; b.textContent="Remove";
      b.setAttribute("aria-label","Remove task "+(i+1)+": "+t);
      b.addEventListener("click",function(){
        var removed=tasks.splice(i,1)[0]; save(); render(); say("Removed: "+removed);
      });
      li.appendChild(s); li.appendChild(b); list.appendChild(li);
    });
    empty.style.display=tasks.length?"none":"block";
    clearBtn.style.display=tasks.length?"inline":"none";
    count.textContent=tasks.length+(tasks.length===1?" task":" tasks");
  }

  document.getElementById("f").addEventListener("submit",function(e){
    e.preventDefault();
    var v=input.value.trim();
    if(!v){ say("Enter a task before adding."); input.focus(); return; }
    tasks.push(v); save(); render(); say("Added: "+v);
    input.value=""; input.focus();
  });

  var armed=false;
  clearBtn.addEventListener("click",function(){
    if(!armed){ armed=true; clearBtn.textContent="Click again to remove all"; setTimeout(function(){armed=false; clearBtn.textContent="Remove all";},3000); return; }
    tasks=[]; save(); render(); say("All tasks removed."); armed=false; clearBtn.textContent="Remove all";
  });

  render();
})();
</script>
