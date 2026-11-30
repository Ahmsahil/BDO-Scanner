const API = "http://localhost:5000/api", $ = id => document.getElementById(id);



function makeTable(box, rows) {
    if (!rows.length) return box.textContent = "No data yet. Upload a file first.";
    const cols = Object.keys(rows[0]);
    box.innerHTML = "<table><thead><tr>" + cols.map(c => `<th>${c}</th>`).join("") + "</tr></thead><tbody>" +
        rows.map(r => "<tr>" + cols.map(c => `<td>${r[c] ?? ""}</td>`).join("") + "</tr>").join("") + "</tbody></table>";
}




function load(path, id) {
    const box = $(id);
    if (!box) return;
    return fetch(API + path).then(r => r.ok ? r.json() : Promise.reject())
        .then(rows => makeTable(box, rows))
        .catch(() => box.textContent = "Could not load data.");
}

/*this is only for the test then I can remove this outof the folder 
function load_failed(path, id){
    const not_box = $(id);
    return fetch(API + path).then(r =>  r.ok ? r.choosefile() : Promise.reject())
    .then(rows <= makeTable(box, rows))
    .catch(() => box.textContent ="we can't read your file please retry with  a differnet type of file");
    .catch(() => box.textContent = "this is not the write file to upload retry please");
}

*/


function chooseFile(file) {
    const label = $("file-name");
    if (!file) return;
    const ok = ["image/png", "image/jpeg", "application/pdf"].includes(file.type);
    label.className = ok ? "" : "error";
    label.textContent = ok ? file.name : "Please choose a PNG, JPG, or PDF file.";
    if (!ok) return;
    const form = new FormData();
    form.append("file", file);
    return fetch(API + "/upload", { method: "POST", body: form })
        .then(r => r.ok || Promise.reject())
        .then(() => load("/files", "uploads-container"))
        .catch(() => { label.className = "error"; label.textContent = "Upload failed. Please try again."; });
}

if ($("file-input")) $("file-input").onchange = e => { chooseFile(e.target.files[0]); e.target.value = ""; };
[["graph-btn", "graph.html"], ["summary-btn", "summary.html"]].forEach(([id, page]) => { if ($(id)) $(id).onclick = () => location.href = page; });
load("/files", "uploads-container"); load("/graph", "graph-container"); load("/summary", "summary-container");