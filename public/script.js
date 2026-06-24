const all    = document.querySelector(".all");
const info   = document.querySelector(".info");
const upDate = document.querySelector(".upDate");

async function fet_fetch(){
    const resultat = await fetch("/api/horinac", { cache : "no-store" });

    if(!resultat.ok) { // Եթե Կա fetch()_ի հետ խնդիր;
        throw new Error("Չկա Տվյալններ, JavaScript_ում Կա խնդիր");
    }

    const all = await resultat.json();

    for_all(all);
}

function for_all(all) {
    // console.log(all);
    console.log(all.image);

    const imgr = document.createElement("img");

    imgr.src = all.image;
    imgr.setAttribute("alt", all.image);
    info.append(imgr);

    const p = document.createElement("p");
    p.textContent = all.text;
    info.append(p);
    
    const span = document.createElement("span");
    span.textContent = all.author;
    info.append(span);
    
    const i = document.createElement("i");
    i.textContent = all.birthday;
    info.append(i);
    
}

fet_fetch(); // F5 Սեխմելուց;

upDate.addEventListener("click", () => { // Կոճակին Սեխմելուց;
    fet_fetch();
    info.innerHTML = "";
});
