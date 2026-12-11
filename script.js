function createMob(name, hp, armor, shield, reflex, increments, text) {
    let stun = 0;
    let knockdown = false;
    let bleed = 0;
    let burn = 0;
    return {name, hp, armor, shield, reflex, increments, text, stun, knockdown, bleed, burn};
}

const board = (() => {
    const printCard = (mob) => {
        const card = document.createElement("div");
        card.classList.add("card");
        const 
    };

})();