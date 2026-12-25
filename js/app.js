const grid = document.getElementById("grid");
const dialog = document.getElementById("detail");
const fmt = (c, v) => c.id === "weight" || c.id === "sleep" ? v.toFixed(2) : v.toLocaleString("en-US");
const HEART = "0,8 13,8 25,17 37,5 49,31 61,39 73,25 85,20 97,32 109,40 121,37 133,24 145,31 157,20 169,30 181,35 193,35 205,49 217,51 229,43 241,34 253,56 265,64 280,77";

function visual(c, i) {
  if (c.type === "bars") return `<span class="track"><i class="bg" style="height:100%;background:#e4e4e6"></i><i style="height:${c.fill[i]}%;background:var(--c)"></i></span>`;
  if (c.type === "stack") { const h = c.fill[i];
    return `<span class="track">${[[h,"#dbeafe"],[h*.72,"#60a5fa"],[h*.38,"#2563eb"]].map(([v,col]) => `<i style="height:${v}%;background:${col}"></i>`).join("")}</span>`; }
  if (c.type === "range") { const [b,h] = c.fill[i];
    return `<span class="track" style="width:8px"><i class="bg" style="height:100%;background:#e9d5ff"></i><i style="bottom:${b}%;height:${h}%;background:var(--c);box-shadow:0 0 0 3px #fafafa"></i></span>`; }
  if (c.type === "rings") return `<span class="mark ${c.ok[i]?"ok":""}">${c.ok[i]?"✓":"✕"}</span>
    <svg class="ring" viewBox="0 0 36 36" fill="none" stroke-width="4"><circle cx="18" cy="18" r="15" stroke="#e4e4e6"/><circle class="arc" cx="18" cy="18" r="15" pathLength="100" stroke="#4b3fe0" stroke-dasharray="${c.fill[i]*100} 100"/></svg>`;
  if (c.type === "dots") return [...c.fill[i]].map((on,r) => `<span class="dot" style="${on==="1"?"background:"+["#bef264","#65a30d","#3f6212"][r]:""}"></span>`).join("");
  return "";
}

CARDS.forEach(c => {
  const el = document.createElement("article");
  el.className = "card replay";
  el.style.setProperty("--c", c.color);
  const line = c.type !== "line" ? "" : `<svg class="plot" viewBox="0 0 280 80" aria-hidden="true">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f23d5c" stop-opacity=".3"/><stop offset="1" stop-color="#f23d5c" stop-opacity="0"/></linearGradient></defs>
    <polygon class="area" fill="url(#g)" points="${HEART} 280,80 0,80"/>
    <polyline class="line" pathLength="1" fill="none" stroke="#f23d5c" stroke-width="3" stroke-linejoin="round" points="${HEART}"/></svg>`;
  el.innerHTML = `<header><svg viewBox="0 0 24 24" aria-hidden="true">${c.icon}</svg><h3>${c.title}</h3>
    <button class="today" aria-label="${c.title} weekly details">Today<span>❯</span></button></header>
    <div class="body"><div aria-live="polite"><p class="num"><b>${fmt(c,c.values[6])}</b><small>${c.unit}</small></p><p class="note">${c.note}</p></div>
    <div class="chart">${line}${DAYS.map((d,i) => `<button class="day" data-i="${i}" aria-pressed="${i===6}" aria-label="Day ${i+1}: ${c.values[i]} ${c.unit}">${visual(c,i)}<span>${d}</span></button>`).join("")}</div></div>`;
  grid.append(el);

  el.addEventListener("click", e => {
    document.querySelectorAll(".card").forEach(x => x.classList.toggle("active", x === el));
    const day = e.target.closest(".day");
    if (day) {
      const i = +day.dataset.i;
      el.querySelectorAll(".day").forEach(x => x.setAttribute("aria-pressed", x === day));
      el.querySelector(".num b").textContent = fmt(c, c.values[i]);
      el.querySelector(".today").firstChild.textContent = i === 6 ? "Today" : ["Mon","Tue","Wed","Thu","Fri","Sat"][i];
    } else {
      el.classList.remove("replay", "beat");
      void el.offsetWidth; // restart the animations
      el.classList.add("replay", "beat");
    }
    if (e.target.closest(".today")) showDetail(c);
  });
});

function showDetail(c) {
  let rows;
  if (c.id === "bp") rows = [["Today", c.values[6]], ["Monday", c.values[0]]];
  else {
    const avg = c.values.reduce((a,b) => a+b) / 7;
    rows = [["Today", c.values[6]], ["Weekly average", Math.round(avg*100)/100], ["Lowest", Math.min(...c.values)], ["Highest", Math.max(...c.values)]];
  }
  document.getElementById("dTitle").textContent = c.title + " this week";
  document.getElementById("dStats").innerHTML = rows.map(([k,v]) => `<dt>${k}</dt><dd>${fmt(c,v)} ${c.unit}</dd>`).join("");
  dialog.showModal();
}
document.getElementById("close").onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
