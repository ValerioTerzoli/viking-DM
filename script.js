function createMob(name, text, hp, increm, armor, reflex, shield, shieldHp, dc, color) {
    let stun = 0;
    let bleed = 0;
    let burn = 0;
    let fear = 0;
    let knockdown = false;
    return {name, text, hp, increm, armor, reflex, shield, shieldHp, dc, stun, bleed, burn, fear, knockdown, color};
}

const board = (() => {
    const printCard = (mob) => {
        const card = document.createElement("div");
        card.classList.add("card");
        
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
            input.value = mob[string];
            container.appendChild(input);
            
            const extra = document.createElement("p");
            extra.textContent = `/${mob[string]}`;
            container.appendChild(extra);

            card.appendChild(container);
        }

        for(let i = 2; i <= 8; i++) {
            createInput(Object.keys(mob)[i]);
            if(i === 2) {
                const delBtn = document.createElement("button");
                delBtn.classList.add("delBtn");
                delBtn.textContent = "X";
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
            input.min = 0;
            input.classList.add("mobInput");
            const key = Object.keys(mob).find(key => mob[key] === string);
            input.value = mob.key;
            container.appendChild(input);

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
            container.appendChild(btn);

            card.appendChild(container);
        })();

        card.classList.add(mob.color);

        document.getElementById("board").appendChild(card);
    };



    return {printCard};
})();


const knight = createMob("Fort", "Nite", 1, 1, 1, 1, 1, 1, 1, "red");

board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);
board.printCard(knight);

