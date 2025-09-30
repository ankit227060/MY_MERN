let data = JSON.parse(localStorage.getItem("notes")) || [];

function displayNote() {
    document.getElementById("allNote").innerHTML = "";
    data.forEach((singleNote) => {
        addNote(singleNote);
    });
}

displayNote();

document.getElementById("btn").addEventListener("click", () => {
    let newNote = {
        id: Date.now(), // unique id
        val: "",
        date: new Date().toLocaleString()
    };
    data.push(newNote);
    localStorage.setItem("notes", JSON.stringify(data));
    displayNote();
});

function addNote(note) {
    let divEle = document.createElement("div");
    divEle.setAttribute("class", "singleNote");

    divEle.innerHTML = `
    <div>
        <span class='index'>${data.indexOf(note) + 1}</span>
        <button class="editBtn">
            <span class='add ${note.val ? "" : "hidden"}'>Add</span>
            <span class='save ${note.val ? "hidden" : ""}'>Save</span>
        </button>
        <button class="removeBtn">Remove</button>
    </div>
    <div>
        <div class="note ${note.val ? "" : "hidden"}" id="div"></div>
        <textarea class="note ${note.val ? "hidden" : ""}" id="txtA"></textarea>
    </div>
    <div class="date">${note.date}</div>
    `;

    let editBtn = divEle.querySelector(".editBtn");
    let txtA = divEle.querySelector("#txtA");
    let div = divEle.querySelector("#div");
    let removeBtn = divEle.querySelector(".removeBtn");
    let add = divEle.querySelector(".add");
    let save = divEle.querySelector(".save");

    txtA.value = note.val || "";
    div.innerHTML = marked(note.val || "");

    // Edit / Save toggle
    editBtn.addEventListener("click", () => {
        if (txtA.classList.contains("hidden")) {
            // switch to edit mode
            txtA.classList.remove("hidden");
            div.classList.add("hidden");
            save.classList.remove("hidden");
            add.classList.add("hidden");
        } else {
            // save changes
            div.innerHTML = marked(txtA.value);
            txtA.classList.add("hidden");
            div.classList.remove("hidden");
            save.classList.add("hidden");
            add.classList.remove("hidden");

            // ✅ update only this note by id
            let idx = data.findIndex((n) => n.id === note.id);
            data[idx].val = txtA.value;
            localStorage.setItem("notes", JSON.stringify(data));
        }
    });

    // Remove
    removeBtn.addEventListener("click", () => {
        data = data.filter((n) => n.id !== note.id); // ✅ remove only this note
        localStorage.setItem("notes", JSON.stringify(data));
        displayNote(); // re-render
    });

    // Live typing updates
    txtA.addEventListener("input", () => {
        let idx = data.findIndex((n) => n.id === note.id);
        data[idx].val = txtA.value;
        localStorage.setItem("notes", JSON.stringify(data));
    });

    document.getElementById("allNote").append(divEle);
}
