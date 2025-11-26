//Section tp
let $nbr1 = document.querySelector("#nombre1");
let $nbr2 = document.querySelector("#nombre2");
let $ope = document.querySelector("#operation");
let $button = document.querySelector("#bouton-tp");
let $reponse = document.querySelector("#result");
function setOpe($nbr1, $nbr2, $ope) {
	if ($ope.value == "+") {
		let addition = parseInt($nbr1.value) + parseInt($nbr2.value);
		$reponse.textContent = addition;
	}
	if ($ope.value == "-") {
		let substraction = parseInt($nbr1.value) - parseInt($nbr2.value);
		$reponse.textContent = substraction;
	}
	if ($ope.value == "*") {
		let multiplication = parseInt($nbr1.value) * parseInt($nbr2.value);
		$reponse.textContent = multiplication;
	}
	if ($ope.value == "/") {
		let division = parseInt($nbr1.value) / parseInt($nbr2.value);
		$reponse.textContent = division;
	}
}
$button.addEventListener("click", () => {
	setOpe($nbr1, $nbr2, $ope);
});
//Section calculette
let n1 = document.querySelector("#a");
let n2 = document.querySelector("#b");
let n3 = document.querySelector("#c");
let n4 = document.querySelector("#d");
let n5 = document.querySelector("#e");
let n6 = document.querySelector("#f");
let n7 = document.querySelector("#g");
let n8 = document.querySelector("#h");
let n0 = document.querySelector("#t");
let plus = document.querySelector("#j");
let moins = document.querySelector("#k");
let fois = document.querySelector("#l");
let diviser = document.querySelector("#m");
let resultat = document.querySelector("#n");
let btn = document.querySelector("button");
let text = document.querySelector("#text-ecran");
function calcul(btn) {
	text.textContent = btn;
}
n1.addEventListener("click", () => {
	text.textContent += "1";
});
n2.addEventListener("click", () => {
	text.textContent += "2";
});
n3.addEventListener("click", () => {
	text.textContent += "3";
});
n4.addEventListener("click", () => {
	text.textContent += "4";
});
n5.addEventListener("click", () => {
	text.textContent += "5";
});
n6.addEventListener("click", () => {
	text.textContent += "6";
});
n7.addEventListener("click", () => {
	text.textContent += "7";
});
n8.addEventListener("click", () => {
	text.textContent += "8";
});
n9.addEventListener("click", () => {
	text.textContent += "9";
});
