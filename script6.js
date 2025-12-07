
let alphabet = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]


//saisir un mot
let mot =prompt("Entrez un mot (sans espace)")

 
let motEnMajuscule= mot.toUpperCase();

// console.log(motEnMajuscule)

let nouveauMot = "";
 // pour chaque lettre de mon mot
 for (let i= 0; i < mot.length; i++) {
 
   // je récupère sa position
   const maLettre = (element) => element === motEnMajuscule[i];
   
   const maPosition = alphabet.findIndex(maLettre);

   if(alphabet[maPosition]==="Z"){

    const lettreSuivante = "A";
    nouveauMot = nouveauMot + lettreSuivante;
   }
else{
const lettreSuivante = alphabet[maPosition+1]
  nouveauMot = nouveauMot + lettreSuivante;
 
}



 }

 console.log("Votre mot codé est : " + nouveauMot)
 