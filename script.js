function addRecommendation() {
    const input = document.getElementById("new-recommendation");
    const text = input.value.trim();

    if (text !== "") {
        const list = document.getElementById("recommendation-list");
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);

        input.value = "";
        showPopup();
    }
}

function showPopup() {
    const popup = document.getElementById("popup");
    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 2000);
}
