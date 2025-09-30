const btn = document.getElementById("genPass");
const newPass = document.getElementById("newPass");
const slider = document.getElementById("range");
const rangeVal = document.getElementById("rangeVal");
const upprCase = document.getElementById("capLet");
const lowerCase = document.getElementById("samLet");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");
const copyBtn = document.getElementById("copyBtn");
const tooltip = document.getElementById("tooltipText");

rangeVal.innerText = slider.value;

slider.addEventListener("input", (e) => {
    rangeVal.innerText = e.target.value;
});

btn.addEventListener("click", () => {
    let capitalLetter = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let smallLetter = "abcdefghijklmnopqrstuvwxyz";
    let numberStr = "0123456789";
    let symbolsStr = "!@#$%^&*()-_=+[]{}|;:,.<>?/`~";
    let finalStr = "";

    if (upprCase.checked) {
        finalStr += capitalLetter;
    }

    if (lowerCase.checked) {
        finalStr += smallLetter;
    }

    if (number.checked) {
        finalStr += numberStr;
    }

    if (symbol.checked) {
        finalStr += symbolsStr;
    }

    if (finalStr === "") {
        alert("Please Select at least one option");
        return;
    }

    let latestPass = "";

    for (let i = 0; i < slider.value; i++) {
        let randNum = Math.floor(Math.random() * finalStr.length);
        latestPass += finalStr.charAt(randNum);
    }

    newPass.innerText = `${latestPass}`;
});

// not working in mobile phones
// copyBtn.addEventListener("click", () => {
//     if (!newPass.innerText) return;

//     window.navigator.clipboard.writeText(newPass.innerText).then(() => {
//         tooltip.classList.add("show");

//         setTimeout(() => {
//             tooltip.classList.remove("show");
//         }, 1500); // Hide tooltip after 1.5s
//     });
// });

// working in mobile phones
copyBtn.addEventListener("click", () => {
    if (!newPass.innerText) return;

    const showTooltip = () => {
        tooltip.classList.add("show");
        setTimeout(() => tooltip.classList.remove("show"), 1500);
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(newPass.innerText).then(showTooltip);
    } else {
        const textarea = document.createElement("textarea");
        textarea.value = newPass.innerText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showTooltip();
    }
});
