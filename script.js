function createMob(name, text, hp, increm, armor, reflex, shield, shieldHp, dc, color, id = crypto.randomUUID()) {
    let stun = 0;
    let bleed = 0;
    let burn = 0;
    let fear = 0;
    let knockdown = false;
    return {name, text, hp, increm, armor, reflex, shield, shieldHp, dc, stun, bleed, burn, fear, knockdown, color, id};
}

(() => {
    let status = ["stun", "bleed", "burn", "fear"];
    
    status.forEach((string) => {
        document.getElementById(`${string}UpdateStatus`).addEventListener("click", () => {
            if(confirm(`Update ${string}?`)) {
                document.querySelectorAll(`.card .${string}`).forEach(input => {
                    if(input.valueAsNumber > 0) input.dispatchEvent(new CustomEvent(`update${string}`));
                });
            }
        });
    });

    document.getElementById("updateStatusBtn").addEventListener("click", () => {
        if(confirm("Update all status?")) {
            status.forEach((string) => {
                document.querySelectorAll(`.card .${string}`).forEach(input => {
                    if(input.valueAsNumber > 0) input.dispatchEvent(new CustomEvent(`update${string}`));
                });
            });
        }
    });
    


})();


const board = (() => {
    
    document.getElementById("clearBtn").addEventListener("click", () => {
        if(confirm("Clear board?")) document.getElementById("board").replaceChildren();
    });
    
    const printCard = (mob) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.id = mob.id;

        const name = document.createElement("textarea");
        name.classList.add("name");
        name.textContent = mob.name;
        card.appendChild(name);
        
        const text = document.createElement("textarea");
        text.classList.add("text");
        text.textContent = mob.text;
        card.appendChild(text);

        function createInput(string) {
            const container = document.createElement("div");
            container.classList.add("inputContainer");
            
            const name = document.createElement("h6");
            name.textContent = string.toUpperCase();
            container.appendChild(name);

            const input = document.createElement("input");
            input.type = "number";
            input.min = 0;
            input.classList.add("mobInput");
            input.classList.add(string);
            input.value = mob[string];
            container.appendChild(input);
            
            const extra = document.createElement("p");
            extra.textContent = `/${mob[string]}`;
            container.appendChild(extra);

            card.appendChild(container);
        }

        const delBtn = document.createElement("button");
        delBtn.classList.add("delBtn");
        delBtn.textContent = "X";
        delBtn.addEventListener("click", () => {
            if(confirm("Delete?")) card.remove();
        })

        for(let i = 2; i <= 8; i++) {
            createInput(Object.keys(mob)[i]);
            if(i === 2) {
                card.appendChild(delBtn);
            }
        }

        function createNumberStatus(string) {
            const container = document.createElement("div");
            container.classList.add("inputContainer");
            
            const image = document.createElement("img");
            image.src = `./images/${string}.png`;
            container.appendChild(image);

            const input = document.createElement("input");
            input.type = "number";
            input.classList.add("mobInput");
            input.classList.add(string);
            input.value = mob[string];
            container.appendChild(input);

            image.addEventListener("click", () => {
                if(input.valueAsNumber > 0) {
                    if(confirm(`Update ${string}?`)) {
                        input.dispatchEvent(new CustomEvent(`update${string}`));
                    }
                }
            });

            input.addEventListener(`update${string}`, () => {
                if(string === "stun" || string === "fear") input.closest(".card").querySelector(".increm").valueAsNumber = input.closest(".card").querySelector(".increm").valueAsNumber - input.valueAsNumber;
                if(string === "bleed" || string === "burn") input.closest(".card").querySelector(".hp").valueAsNumber = input.closest(".card").querySelector(".hp").valueAsNumber - input.valueAsNumber;

                if(string === "stun" || string === "bleed") {
                    if(input.valueAsNumber < 2) input.valueAsNumber = 0;
                    else input.valueAsNumber = input.valueAsNumber - 2;
                }
                if(string === "burn") {
                    if(input.valueAsNumber >= 1 && input.valueAsNumber < 5) input.valueAsNumber++;
                    else if(input.valueAsNumber >= 5) input.valueAsNumber = input.valueAsNumber + 3;
                }
            })

            card.appendChild(container);
        }

        for(let i = 9; i <= 12; i++) {
            createNumberStatus(Object.keys(mob)[i]);
        }

        (() => {
            const container = document.createElement("div");
            container.classList.add("inputContainer");
            
            const image = document.createElement("img");
            image.src = `./images/knockdown.png`;
            container.appendChild(image);

            const btn = document.createElement("button");
            btn.textContent = "PRONE";
            btn.classList.add("mobBtn");
            btn.addEventListener("click", () => {
                if(btn.classList.contains("active")) {
                    if(btn.closest(".card").querySelector(".increm").valueAsNumber >= 2) {
                        if(confirm("Spend 2 increments to get up?")) {
                            btn.closest(".card").querySelector(".increm").valueAsNumber = btn.closest(".card").querySelector(".increm").valueAsNumber - 2;
                            btn.classList.toggle("active");
                        }
                    }
                    else alert("Not enough increments to get up");
                }
                else btn.classList.toggle("active");
            });
            container.appendChild(btn);

            card.appendChild(container);
        })();

        card.classList.add(mob.color);

        document.getElementById("board").appendChild(card);
    };


    return {printCard};
})();


function createFolder(name) {
    let mobs = [];

    const getMobs = () => mobs;
    const addMob = (mob) => mobs.push(mob);

    return {name, getMobs, addMob};
}

const menu = (() => {
    let editMob = null;
    let pendingMob = null;

    document.getElementById("addToBoardDialog").addEventListener("close", (e) => {
        if (e.target.returnValue === "cancel") return;
        for (let i = 0; i < document.getElementById("nToBoard").valueAsNumber; i++) board.printCard(pendingMob);
        pendingMob = null;
    });

    const printMobs = (folder, appendTarget) => {
        appendTarget.replaceChildren();
        folder.getMobs().forEach((mob) => {
            const liMob = document.createElement("li");
            liMob.textContent = mob.name;
            liMob.classList.add("liMob");
            liMob.classList.add(`${mob.color}`);
            
            const btnContainer = document.createElement("div");
            btnContainer.classList.add("menuBtnContainer");
            const edit = document.createElement("button");
            edit.textContent = "E";
            edit.addEventListener("click", () => {
                currentFolder = folder;
                currentMobList = appendTarget;
                document.getElementById("mobName").value = mob.name;
                document.getElementById("hp").value = mob.hp;
                document.getElementById("increm").value = mob.increm;
                document.getElementById("armor").value = mob.armor;
                document.getElementById("reflex").value = mob.reflex;
                document.getElementById("shield").value = mob.shield;
                document.getElementById("shieldHp").value = mob.shieldHp;
                document.getElementById("dc").value = mob.dc;
                document.getElementById("color").value = mob.color;
                document.getElementById("mobText").value = mob.text;
                dialog.updateSelectColor();
                newMobDialog.showModal();
                editMob = mob;
            });
            btnContainer.appendChild(edit);

            const addToBoard = document.createElement("button");
            addToBoard.textContent = "+";
            btnContainer.appendChild(addToBoard);
            addToBoard.addEventListener("click", () => {
                pendingMob = mob;
                addToBoardDialog.showModal();
            });
            
            const delBtn = document.createElement("button");
            delBtn.textContent = "X";
            delBtn.addEventListener("click", () => {
                if(confirm("Delete Mob?")){
                    folder.getMobs().splice(folder.getMobs().findIndex(m => m === mob), 1);
                    liMob.remove();
                }
            });
            btnContainer.appendChild(delBtn);
            

            liMob.appendChild(btnContainer);
            appendTarget.appendChild(liMob);
        });
    };
    
    ///dialog
    let currentFolder = null;
    let currentMobList = null;

    const dialog = (() => {
        const colorPicker = document.getElementById('color');
        const updateSelectColor = () => {
            colorPicker.className = colorPicker.options[colorPicker.selectedIndex].className;
        }
        updateSelectColor();
        colorPicker.addEventListener('change', updateSelectColor);

        document.getElementById("submit").addEventListener("click", (e) => {
            if(e.target.returnValue === "cancel") return;  // cancelled
            const data = {
                name: document.getElementById("mobName").value,
                hp: +document.getElementById("hp").value,
                increm: +document.getElementById("increm").value,
                armor: +document.getElementById("armor").value,
                reflex: +document.getElementById("reflex").value,
                shield: +document.getElementById("shield").value,
                shieldHp: +document.getElementById("shieldHp").value,
                dc: +document.getElementById("dc").value,
                color: document.getElementById("color").value,
                text: document.getElementById("mobText").value,
            };
            if (editMob) {
                Object.assign(editMob, data);
                editMob = null;
            } else {
                currentFolder.addMob(createMob(
                    data.name, data.text, data.hp, data.increm,
                    data.armor, data.reflex, data.shield,
                    data.shieldHp, data.dc, data.color
                ));
            }
            printMobs(currentFolder, currentMobList);
        });

        return {updateSelectColor};
    })();


    const addFolder = (folder) => {
        folderArr.push(folder);

        const li = document.createElement("li");
        
        const detail = document.createElement("details");
        
        const summary = document.createElement("summary");
        const nameSpan = document.createElement("span");
        nameSpan.textContent = folder.name;
        summary.appendChild(nameSpan);
        detail.appendChild(summary);

        const btnContainer = document.createElement("div");
        btnContainer.classList.add("menuBtnContainer");
        const edit = document.createElement("button");
        edit.textContent = "E";
        edit.addEventListener("click", () => {
            nameSpan.style.display = "none";
            btnContainer.style.display = "none";

            const nameInput = document.createElement("input");
            nameInput.type = "text";
            nameInput.value = folder.name;
            nameInput.addEventListener("keydown", (e) => {
                if(e.key === "Enter") {
                    if(nameInput.value === "") nameInput.remove();
                    else {
                        folder.name = nameInput.value;
                        nameSpan.textContent = nameInput.value; 
                        nameInput.remove();
                    }
                    nameSpan.style.display = "";
                    btnContainer.style.display = "";
                }
                if(e.key === "Escape") {
                    nameInput.remove();
                    nameSpan.style.display = "";
                    btnContainer.style.display = "";
                }
                
            });
            li.prepend(nameInput);
            nameInput.focus();
            nameInput.select()
        });
        btnContainer.appendChild(edit);

        const newMobBtn = document.createElement("button");
        newMobBtn.textContent = "+";
        newMobBtn.addEventListener("click", () => {
            currentFolder = folder;
            currentMobList = mobList;
            document.getElementById("mobName").value = "";
            document.getElementById("hp").value = 0;
            document.getElementById("increm").value = 0;
            document.getElementById("armor").value = 0;
            document.getElementById("reflex").value = 0;
            document.getElementById("shield").value = 0;
            document.getElementById("shieldHp").value = 0;
            document.getElementById("dc").value = 0;
            document.getElementById("color").value = "red";
            document.getElementById("mobText").value = "";
            dialog.updateSelectColor();
            newMobDialog.showModal();
        });

        btnContainer.appendChild(newMobBtn);

        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.addEventListener("click", () => {
            if(confirm("Delete Folder?")){
                folderArr.splice(folderArr.findIndex(f => f === folder), 1);
                li.remove();
            }
        });
        btnContainer.appendChild(delBtn);

        summary.appendChild(btnContainer);

        const mobList = document.createElement("ul");
        mobList.classList.add("ulMobs");
        printMobs(folder, mobList);
        detail.appendChild(mobList);
        

        li.appendChild(detail);
        document.getElementById("ulFolder").appendChild(li);

    }    

    let folderArr = [];

    document.getElementById("newFolder").addEventListener("click", () => {
        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.addEventListener("keydown", (e) => {
            if(e.key === "Enter") {
                if(nameInput.value === "") nameInput.remove();
                else {
                    menu.addFolder(createFolder(nameInput.value));
                    nameInput.remove();
                }
            }
            if(e.key === "Escape") nameInput.remove();
        });
        document.getElementById("menu").appendChild(nameInput);
        nameInput.focus();
    });

    return {addFolder, getFolderArr: () => folderArr};
})();


const save = (() => {
    const KEY = "battleTracker";

    const saveAll = () => {
        // --- Folders & mobs ---
        const folders = menu.getFolderArr().map(f => ({
            name: f.name,
            mobs: f.getMobs().map(m => ({ ...m }))
        }));

        // --- Board state (current values on each card) ---
        const cards = [...document.querySelectorAll("#board .card")].map(card => {
            const getVal = (cls) => {
                const el = card.querySelector(`.${cls}`);
                return el ? el.value : null;
            };
            return {
                id: card.dataset.id,
                name: getVal("name"),
                text: getVal("text"),
                hp: getVal("hp"),
                increm: getVal("increm"),
                armor: getVal("armor"),
                reflex: getVal("reflex"),
                shield: getVal("shield"),
                shieldHp: getVal("shieldHp"),
                dc: getVal("dc"),
                stun: getVal("stun"),
                bleed: getVal("bleed"),
                burn: getVal("burn"),
                fear: getVal("fear"),
                knockdown: card.querySelector(".mobBtn")?.classList.contains("active") || false,
                color: [...card.classList].find(c => c !== "card") || "red"
            };
        });

        localStorage.setItem(KEY, JSON.stringify({ folders, cards }));
    };

    const loadAll = () => {
        const raw = localStorage.getItem(KEY);
        if (!raw) return;
        const { folders, cards } = JSON.parse(raw);

        // Rebuild folders
        folders.forEach(f => {
            const folder = createFolder(f.name);
            f.mobs.forEach(m => folder.addMob(createMob(
                m.name, m.text, m.hp, m.increm, m.armor,
                m.reflex, m.shield, m.shieldHp, m.dc, m.color, m.id
            )));
            menu.addFolder(folder);
        });

        // Rebuild board
        document.getElementById("board").replaceChildren();
        cards.forEach(c => {
            // Find the matching mob from folders
            let mob = null;
            for (const f of folders) {
                mob = f.mobs.find(m => m.id === c.id);
                if (mob) break;
            }
            if (!mob) return;

            // Print the card, then override with saved values
            board.printCard(mob);
            const card = document.querySelector("#board .card:last-child");

            const setVal = (cls, val) => {
                const el = card.querySelector(`.${cls}`);
                if (el && val !== null) el.value = val;
            };
            setVal("name", c.name);
            setVal("text", c.text);
            setVal("hp", c.hp);
            setVal("increm", c.increm);
            setVal("armor", c.armor);
            setVal("reflex", c.reflex);
            setVal("shield", c.shield);
            setVal("shieldHp", c.shieldHp);
            setVal("dc", c.dc);
            setVal("stun", c.stun);
            setVal("bleed", c.bleed);
            setVal("burn", c.burn);
            setVal("fear", c.fear);
            if (c.knockdown) card.querySelector(".mobBtn").classList.add("active");
        });
    };

    // Auto-save on any input change (debounced)
    let timer;

    const scheduleSave = () => {
        clearTimeout(timer);
        timer = setTimeout(saveAll, 500);
    };

    const flushSave = () => {
        clearTimeout(timer);
        saveAll();
    };

    document.addEventListener("input", scheduleSave);
    document.addEventListener("click", scheduleSave);

    // Last reliable chance to save before the page is gone
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushSave();
    });

    // Catches edge cases where visibilitychange doesn't fire
    window.addEventListener("pagehide", flushSave);

    return { saveAll, loadAll };
})();   

save.loadAll();


