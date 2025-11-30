function calc() {
    document.getElementById("adat1").innerHTML = 1979;
    document.getElementById("adat2").innerHTML = 140;
    document.getElementById("adat3").innerHTML = 4919;
    document.getElementById("adat4").innerHTML = 71;

    let arft = prompt("Adja meg a repjegy árát dollárban: ");
    let usd = prompt("Adja meg az USD HUF árfolyamot");

    document.getElementById("eredmeny").innerHTML = arft * usd + " HUF";
}