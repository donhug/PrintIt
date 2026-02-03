const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]


const left = document.querySelector('.arrow_left');
const right = document.querySelector('.arrow_right');
const dots = document.querySelectorAll('.dot');
const imgCarrousel = document.querySelector('.banner-img');
const imgText = document.querySelector('#banner p');
let index = 0;
r = 0;
l = 0;

dots[index].classList.add('dot_selected');
right.addEventListener('click',() =>{
	r++
	l--
	console.log("droite : " + r);
	console.log("gauche : " + l);

	dots[index].classList.remove('dot_selected');
	index++;
	if (index >= dots.length){
		index = 0;
	}
	dots[index].classList.add('dot_selected');
	updateSlide();

});

left.addEventListener('click',() =>{
	l++
	r--
	console.log("gauche : " + l);
	console.log("droite : " + r);

	dots[index].classList.remove('dot_selected');
	index--;
	if (index <0 ){
		index = dots.length - 1;
	}
	dots[index].classList.add('dot_selected');
	updateSlide();
});

/**
 * Met à jour le contenu du carrousel.
 *
 * Cette fonction change l'image affichée et le texte associé
 * dans le carrousel en fonction de l'index actuel.
 *
 * @function
 * @returns {void}
 *
 * @example
 * // Met à jour le carrousel avec l'image et le texte du slide courant
 * updateSlide();
 */
function updateSlide(){
    imgCarrousel.src = `./assets/images/slideshow/${slides[index].image}`;
    imgText.innerHTML = slides[index].tagLine;
}


setInterval(() => {
	dots[index].classList.remove('dot_selected');
	index++;
	if (index >= dots.length){
		index = 0;
	}
	dots[index].classList.add('dot_selected');
	updateSlide(index);
}, 3000);