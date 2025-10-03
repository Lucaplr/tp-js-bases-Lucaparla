const nom = "Luca"; 
let age = 17;        

age = 18;
console.log("Nouvel âge :", age);



if (age < 13) {
	console.log("Accès interdit aux moins de 13 ans.");
} else if (age < 18) {
	console.log("Vous pouvez accéder à la section ado.");
} else {
	console.log("Bienvenue dans l'espace adulte.");
}



for (let i = 1; i <= 10; i++) {
	console.log("7 x " + i + " = " + (7 * i));
}


const saluer = (prenom) => {
	return "Bonjour, "+ prenom + " ! Comment vas-tu ?";
};

console.log(saluer("Luca"));