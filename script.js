document.getElementById("home-link").addEventListener("click", displayHome);
document.getElementById("dna-link").addEventListener("click", displayDNA);
document.getElementById("simulator-link").addEventListener("click", displaySimulator);
document.getElementById("giraffe-link").addEventListener("click", displayGiraffe);
document.getElementById("dna-link2").addEventListener("click", displayDNA);
document.getElementById("simulator-link2").addEventListener("click", displaySimulator);
document.getElementById("giraffe-link2").addEventListener("click", displayGiraffe);

function displayHome() {
    clearActive();
    hideAllSections();
    document.getElementById("home").style.display = "block";
    document.getElementById("home-link").classList.add("active");
    document.getElementsByTagName("html")[0].style.background = "rgb(36,36,36)"
}

function displayDNA() {
    clearActive();
    hideAllSections();
    document.getElementById("dna").style.display = "block";
    document.getElementById("dna-link").classList.add("active");
    document.getElementsByTagName("html")[0].style.background = "rgb(27,27,27)"
}

function displaySimulator() {
    clearActive();
    hideAllSections();
    document.getElementById("simulator").style.display = "block";
    document.getElementById("simulator-link").classList.add("active");
    document.getElementsByTagName("html")[0].style.background = "rgb(18,18,18)"
}

function displayGiraffe() {
    clearActive();
    hideAllSections();
    document.getElementById("giraffe").style.display = "block";
    document.getElementById("giraffe-link").classList.add("active");
    document.getElementsByTagName("html")[0].style.background = "rgb(9,9,9)"
    document.getElementById("giraffe-model").contentWindow.getElementByTagName("body").focus();
}

function hideAllSections() {
    document.getElementById("home").style.display = "none";
    document.getElementById("dna").style.display = "none";
    document.getElementById("simulator").style.display = "none";
    document.getElementById("giraffe").style.display = "none";
}

function clearActive() {
    document.getElementById("home-link").classList.remove("active");
    document.getElementById("dna-link").classList.remove("active");
    document.getElementById("simulator-link").classList.remove("active");
    document.getElementById("giraffe-link").classList.remove("active");
}

document.addEventListener("DOMContentLoaded", (event) => {
    displayHome();
});