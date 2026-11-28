import { moyenne, creerEtudiant, nombresPremier } from "./calculs.js"
// import { etudiants, admis, nomsComplets, moyenneClasse } from "./liste.js"

let formulaire = document.getElementById("monFormulaire")
let bouton = document.querySelector("#Bouton")
let resultat = document.getElementById("resultat")

formulaire.addEventListener("submit", (event) => {
    event.preventDefault()

    let nom = document.querySelector("#nom").value
    let prenom = document.getElementById("prenom").value
   let val1 = Number(document.getElementById("valeur1").value)
    let val2 = Number(document.getElementById("valeur2").value)
    let val3 = Number(document.getElementById("valeur3").value)
    let val4 = Number(document.getElementById("valeur4").value)
    let val5 = Number(document.getElementById("valeur5").value)

    let etudiant = creerEtudiant(nom, prenom, val1, val2, val3, val4, val5)
    console.log(etudiant)
    let moy = moyenne(etudiant.notes)
    let premiers = nombresPremier(etudiant.notes)

    resultat.innerHTML = `
    <h3>Résultats</h3>
    <p>Nom : ${etudiant.nom}</p>
    <p>Prénom : ${etudiant.prenom}</p>
    <p>Notes : ${etudiant.notes}</p>
    <p>Moyenne : ${moy}</p>
    <p>Nombres premiers : ${premiers}</p>
`
})

