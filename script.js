

function rechnen(){
    let kilometer = document.getElementById("kilometer").value;
    let spritmenge = document.getElementById("sprit").value;
    let verbrauch = ((spritmenge / kilometer) * 100).toFixed(2);
    if (spritmenge, kilometer<0) {
      ergebnis.innerHTML = "Bitte geben Sie <b>NUR</b> positiven Zahlen";
    } else {
        ergebnis.innerHTML = 'Durchschnittlichter Verbrauch auf 100km: ' + verbrauch + ' Liter';
    }
}