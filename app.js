(() => {
  const cfg = window.SAPIN_CONFIG || {};
  const trees = window.SAPINS || [];
  const ready = cfg.supabaseUrl && cfg.supabaseAnonKey &&
    !cfg.supabaseUrl.includes("COLLE_ICI") && !cfg.supabaseAnonKey.includes("COLLE_ICI");
  const voterKey = "sapin-or-voter-v1";
  let voterId = localStorage.getItem(voterKey);
  if (!voterId) {
    voterId = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
    localStorage.setItem(voterKey, voterId);
  }
  let client = null;
  let ratings = {};
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function toast(msg) {
    const t = el("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove("show"), 2800);
  }
  function averageFor(id) {
    const list = ratings[id] || [];
    return list.length ? (list.reduce((a,b)=>a+b.score,0)/list.length).toFixed(1).replace(".",",") : "—";
  }
  function renderCards() {
    el("tree-count").textContent = `${trees.length} sapin${trees.length>1?"s":""}`;
    el("trees").innerHTML = trees.map(tree => {
      const my = (ratings[tree.id] || []).find(v => v.voter_id === voterId);
      const n = (ratings[tree.id] || []).length;
      return `<article class="tree-card">
        <img class="tree-photo" src="${esc(tree.photo)}" alt="${esc(tree.name)}" onerror="this.style.display='none'">
        <div class="tree-body">
          <div class="tree-top"><h3 class="tree-name">${esc(tree.name)}</h3><span class="average">★ ${averageFor(tree.id)}/10</span></div>
          <p class="votes">${n} note${n>1?"s":""} reçue${n>1?"s":""}</p>
          <span class="rate-label">Ta note :</span>
          <div class="score-row" role="group" aria-label="Noter ${esc(tree.name)} sur 10">
            ${Array.from({length:10},(_,i)=>i+1).map(score=>`<button class="score ${my?.score===score?"selected":""}" data-tree="${esc(tree.id)}" data-score="${score}" aria-pressed="${my?.score===score?"true":"false"}">${score}</button>`).join("")}
          </div>
          <div class="card-foot"><span class="saved">${my ? "Ta note est enregistrée" : "Choisis une note de 1 à 10"}</span><span class="save-status" id="status-${esc(tree.id)}"></span></div>
        </div></article>`;
    }).join("");
    document.querySelectorAll(".score").forEach(btn => btn.addEventListener("click", () => vote(btn.dataset.tree, Number(btn.dataset.score))));
  }
  function renderRanking() {
    if (!cfg.showResults) {
      el("results").style.display = "none";
      return;
    }
    el("results").style.display = "block";
    const sorted = trees.map(t => ({...t, count:(ratings[t.id]||[]).length, avg: (ratings[t.id]||[]).length ? (ratings[t.id].reduce((a,b)=>a+b.score,0)/(ratings[t.id]||[]).length) : 0}))
      .sort((a,b)=>b.avg-a.avg || b.count-a.count);
    el("ranking").innerHTML = sorted.map((t,i)=>`<div class="rank-row"><span class="rank-number">${["🥇","🥈","🥉"][i] || (i+1)+ "e"}</span><span class="rank-name">${esc(t.name)} <small class="muted">· ${t.count} vote${t.count>1?"s":""}</small></span><span class="rank-score">${t.count?t.avg.toFixed(1).replace(".",",")+"/10":"—"} <small>/10</small></span></div>`).join("");
  }
  async function load() {
    if (!ready || !window.supabase) {
      el("trees").innerHTML = `<div class="loading">Le site est prêt à être configuré.<br><br>Il faut renseigner les identifiants Supabase dans <strong>config.js</strong> pour activer les votes partagés.</div>`;
      el("ranking").innerHTML = `<p class="muted">Le classement apparaîtra une fois la base de données connectée.</p>`;
      return;
    }
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    const {data,error} = await client.from("ratings").select("tree_id,voter_id,score");
    if (error) { console.error(error); toast("Impossible de charger les votes. Vérifie la configuration Supabase."); return; }
    data.forEach(r => (ratings[r.tree_id] ||= []).push({voter_id:r.voter_id,score:r.score}));
    renderCards(); renderRanking();
    // Mise à jour en direct quand un autre membre vote.
    client.channel("ratings-live").on("postgres_changes",{event:"*",schema:"public",table:"ratings"},payload=>{
      const r = payload.new || payload.old;
      if (!r) return;
      if (payload.eventType === "DELETE") ratings[r.tree_id] = (ratings[r.tree_id]||[]).filter(x=>x.voter_id!==r.voter_id);
      else {
        ratings[r.tree_id] ||= [];
        const idx=ratings[r.tree_id].findIndex(x=>x.voter_id===r.voter_id);
        if(idx>=0) ratings[r.tree_id][idx].score=r.score; else ratings[r.tree_id].push({voter_id:r.voter_id,score:r.score});
      }
      renderCards(); renderRanking();
    }).subscribe();
  }
  async function vote(treeId, score) {
    if (!client) return;
    const status = el(`status-${treeId}`); if(status) status.textContent = "Enregistrement…";
    const {error} = await client.from("ratings").upsert(
      {tree_id:treeId,voter_id:voterId,score},
      {onConflict:"tree_id,voter_id"}
    );
    if(error){console.error(error); if(status)status.textContent=""; toast("Le vote n’a pas pu être enregistré.");return;}
    const arr=ratings[treeId]||[]; const old=arr.find(x=>x.voter_id===voterId);
    if(old) old.score=score; else arr.push({voter_id:voterId,score});
    renderCards(); renderRanking(); toast("Ta note a bien été prise en compte !");
  }
  renderCards(); renderRanking(); load();
})();