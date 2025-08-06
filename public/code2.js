let activeFigure;
let mainPhoto;

const f = async () => {
const trans = document.startViewTransition(() => {
	activeFigure?.appendChild(
          mainPhoto.querySelector('img'));
	activeFigure?.appendChild(
          mainPhoto.querySelector('figcaption'));
});

await trans.finished;
};
