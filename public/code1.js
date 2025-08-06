let activeFigure;
let mainPhoto;

document.startViewTransition(() => {
	activeFigure?.appendChild(
          mainPhoto.querySelector('img'));
	activeFigure?.appendChild(
          mainPhoto.querySelector('figcaption'));
});
