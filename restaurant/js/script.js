// ----- Mode sombre (fil pages el kol) -----
const btnTheme = document.getElementById("btnTheme");  // na7iw bih el bouton mta3 el mode sombre (b id mte3ou) w n7otouh fi variable

function appliquerTheme(theme) {  // fonction tbaddel el theme (light wala dark)
  document.documentElement.setAttribute("data-bs-theme", theme);  // n7otou el theme 3al balise <html> bech Bootstrap ybaddel el alwen
  btnTheme.textContent = theme === "dark" ? "Mode clair" : "Mode sombre";  // ken el theme dark el bouton yektb "Mode clair", sinon "Mode sombre"
}  // toufa el fonction

// ----- nesta3mlou el ikhtiyar el msajel -----
appliquerTheme(localStorage.getItem("theme") || "light");  // n9raw el theme el msajel fil navigateur (ken ma famech n5dmou b light) w ntab9ouh

btnTheme.addEventListener("click", function () {  // ki yenzel 3al bouton, el code hedha yet5dem
  const actuel = document.documentElement.getAttribute("data-bs-theme");  // nchoufou chnowa el theme tawa
  const nouveau = actuel === "dark" ? "light" : "dark";  // ken tawa dark nwaliw light, w el 3aks
  localStorage.setItem("theme", nouveau);  // nsajlou el ikhtiyar bech yo93od 7atta ba3d ma tsaker el page
  appliquerTheme(nouveau);  // ntab9ou el theme el jdid
});  // toufa el evenement click

// ----- Filtre mta3 el menu -----
const boutons = document.querySelectorAll(".btn-filtre");  // njibou el boutons el kol mta3 el filtre
const plats = document.querySelectorAll(".plat");  // njibou el plats el kol

boutons.forEach(function (bouton) {  // n3addiw 3la kol bouton wa7ed wa7ed
  bouton.addEventListener("click", function () {  // ki yenzel 3al bouton hedha
    const filtre = bouton.dataset.filtre;  // n9raw el categorie mta3ou men data-filtre

    // ----- nlawnou el bouton el mkhtar -----
    boutons.forEach(function (b) {  // n3addiw 3al boutons el kol
      b.classList.remove("active");  // nna7iw el classe active (ma 3adech mlawen)
    });  // toufa el boucle
    bouton.classList.add("active");  // nlawnou ken el bouton el mnzoul 3lih

    // ----- nkhabbiw el plats mta3 el categories lokhrin -----
    plats.forEach(function (plat) {  // n3addiw 3al plats el kol
      const visible = filtre === "tous" || plat.dataset.categorie === filtre;  // el plat yban ken el filtre "tous" wala nafs el categorie mte3ou
      plat.classList.toggle("d-none", !visible);  // ken moch visible nzidou d-none (classe Bootstrap tkhabbi)
    });  // toufa el boucle mta3 el plats
  });  // toufa el evenement click
});  // toufa el boucle mta3 el boutons

// ----- Tkabbir el taswira (galerie) -----
document.querySelectorAll(".photo").forEach(function (photo) {  // n3addiw 3la kol taswira fil galerie
  photo.addEventListener("click", function () {  // ki yenzel 3al taswira
    document.getElementById("grandePhoto").src = photo.src;  // n7otou nafs el taswira fil fenetre el kbira
    document.getElementById("grandePhoto").alt = photo.alt;  // n7otou nafs el description (alt) lel taswira el kbira
    document.getElementById("titrePhoto").textContent = photo.alt;  // n7otou esm el taswira fi titre el fenetre
  });  // toufa el evenement click
});  // toufa el boucle

// ----- Reservation -----
const formReservation = document.getElementById("formReservation");  // njibou el formulaire mta3 el reservation

if (formReservation) {  // el code yet5dem ken fil page elli fiha el formulaire
  formReservation.addEventListener("submit", function (event) {  // ki el user yab3ath el formulaire
    event.preventDefault();  // nmna3ou el page bech ma tet3awedch tet7al

    const nom = document.getElementById("nom").value.trim();  // n9raw el esm w nna7iw el espaces el zeydin
    const date = document.getElementById("date").value;  // n9raw el date
    const heure = document.getElementById("heure").value;  // n9raw el wa9t
    const personnes = document.getElementById("personnes").value;  // n9raw 3adad el ashkhas
    const zone = document.getElementById("messageReservation");  // el blasa elli bech nwarriw fiha el message

    const jour = new Date(date + "T00:00:00");  // n7awlou el date l objet Date (noss ellil bel wa9t el ma7alli)
    const aujourdhui = new Date();  // date w wa9t tawa
    aujourdhui.setHours(0, 0, 0, 0);  // nrodou el sa3a 00:00 bech n9arnou el ayamet barka

    // ----- reservation lyoum : el wa9t lezem ma ykounch fet -----
    const moment = new Date(date + "T" + heure);  // date w heure el reservation m3a b3adhom

    zone.classList.remove("d-none", "alert-success", "alert-danger");  // nwarriw el zone w nna7iw el alwen el 9dom

    if (nom === "") {  // ken el esm fera8
      zone.textContent = "Veuillez saisir votre nom.";  // message ghalta
      zone.classList.add("alert-danger");  // bel loun el a7mer
    } else if (jour < aujourdhui || moment < new Date()) {  // ken el date wala el wa9t fetou
      zone.textContent = "La date et l'heure choisies sont déjà passées.";  // message ghalta
      zone.classList.add("alert-danger");  // bel loun el a7mer
    } else if (jour.getDay() === 1) {  // ken el nhar ethnin (getDay : 0 = a7ad, 1 = ethnin)
      zone.textContent = "Le restaurant est fermé le lundi.";  // message elli el restaurant msakker
      zone.classList.add("alert-danger");  // bel loun el a7mer
    } else {  // sinon kol chay s7i7
      zone.textContent = "Merci " + nom + " ! Table pour " + personnes +  // nabdaw nrakbou message el chokr (esm + 3adad el ashkhas)
        " personne(s) le " + jour.toLocaleDateString("fr-FR") + " à " + heure +  // nzidou el date bel format el francais w el wa9t
        " (démonstration : aucune donnée n'est envoyée).";  // nkamlou el message
      zone.classList.add("alert-success");  // bel loun el akhdhar
      formReservation.reset();  // nfarghou el formulaire
    }  // toufa el conditions
  });  // toufa el evenement submit
}  // toufa el if mta3 el formulaire

// ----- Formulaire de contact -----
const formContact = document.getElementById("formContact");  // njibou el formulaire mta3 el contact

if (formContact) {  // el code yet5dem ken fil page contact
  const message = document.getElementById("message");  // el zone elli yekteb fiha el message
  const compteur = document.getElementById("compteur");  // el blasa elli fiha 3adad el 7orouf

  // ----- n7asbou el 7orouf wa9t el ktiba -----
  message.addEventListener("input", function () {  // kol ma yetbaddel el texte
    compteur.textContent = message.value.length;  // nwarriw 9addeh men 7arf tketeb
  });  // toufa el evenement input

  formContact.addEventListener("submit", function (event) {  // ki yab3ath el formulaire
    event.preventDefault();  // nmna3ou el page bech ma tet3awedch tet7al
    const zone = document.getElementById("messageContact");  // el blasa mta3 el message
    const nom = document.getElementById("nomContact").value;  // n9raw el esm
    zone.textContent = "Merci " + nom + ", votre message est validé (démonstration : il n'est pas envoyé).";  // nrakbou message el chokr
    zone.classList.remove("d-none");  // nwarriw el message (nna7iw d-none)
    formContact.reset();  // nfarghou el formulaire
    compteur.textContent = 0;  // nrajj3ou el compteur l 0
  });  // toufa el evenement submit
}  // toufa el if
