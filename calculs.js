// nombre premiere
export const estPremier = (n) => {
    return n > 0
}
console.log(estPremier(3));

// la moyenne des notes
let notes = [5, 7, 10]
export const moyenne = (notes) => {
    let moy
    const som = notes.reduce((acc, e) =>
        acc + e, 0
    )
    return moy = notes.length >0 ? som/notes.length : 0
}
console.log(moyenne(notes));

// Creer un etudiant
export const creerEtudiant = (nom, prenom, ...notes) => {
    return {
        nom: nom,
        prenom: prenom,
        notes: notes,
        moyenne: moyenne
    }

}

// Les nombres premieres
export const nombresPremier = (notes) => {
    return notes.filter(e=>{
        if(e<2)  {
            return false
        } 
        for (let i=2;i<e;i++)  {
            if(e%i===0){
                return false
            }
        }  
        return true
    })    
}
    
console.log(nombresPremier(notes));