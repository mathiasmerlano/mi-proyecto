import { useState, useEffect } from 'react';
import img0 from '../assets/images/628374a0e3443.jpeg';
import img1 from '../assets/images/arboles.jpg';
import img2 from '../assets/images/barco.jpg';
import img3 from '../assets/images/elefante.jpg';
import img4 from '../assets/images/flores.jpg';
import img5 from '../assets/images/images.jpg';
import img6 from '../assets/images/media_1b623f583cce04dfdac563b5971e491a884471e44.png';
import img7 from '../assets/images/Nano-Banana-2-el-nuevo-estandar-de-imagen-768x419.jpg';
import img8 from '../assets/images/sol viviente.jpg';
import img9 from '../assets/images/torres.jpg';

const slides = [
  { image: img0, title: "Galaxia", description: "Descubre paisajes montañosos que se elevan entre las nubes y ofrecen vistas inolvidables de la galaxia." },
  { image: img1, title: "Arboles", description: "Explora montañas, valles verdes y senderos rodeados de naturaleza." },
  { image: img2, title: "Lago", description: "Contempla las aguas tranquilas de un lago." },
  { image: img3, title: "Elefante magestruoso", description: "Un elefante espectacular y escenarios naturales." },
  { image: img4, title: "flores", description: "Conoce paisajes de alta montaña y la riqueza natural de las flores." },
  { image: img5, title: "Arbolito", description: "Admira las formaciones rocosas y los lagos." },
  { image: img6, title: "Santuario", description: "Disfruta del santuario, lagos y biodiversidad colombiano." },
  { image: img7, title: "Banana", description: "Banana hacker." },
  { image: img8, title: "sol natural", description: "Contempla un sol entre todo el paisaje." },
  { image: img9, title: "torre", description: "Torres unicas." }
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentSlide = slides[currentIndex];

  const previousImage = () => {
    setCurrentIndex((previous) =>
      previous === 0 ? slides.length - 1 : previous - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((previous) => (previous + 1) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="container my-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Conoce nuestro mundo tecnológico</h2>
        <p className="text-secondary">
          Innovación, conocimiento y soluciones para el futuro.
        </p>
      </div>

      <div className="carousel-container">
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="carousel-image"
        />

        <div className="carousel-caption-custom">
          <h3>{currentSlide.title}</h3>
          <p>{currentSlide.description}</p>
          <span>Imagen {currentIndex + 1} de {slides.length}</span>
        </div>

        <button
          type="button"
          className="carousel-control previous"
          onClick={previousImage}
          aria-label="Imagen anterior"
        >
          &#10094;
        </button>

        <button
          type="button"
          className="carousel-control next"
          onClick={nextImage}
          aria-label="Imagen siguiente"
        >
          &#10095;
        </button>
      </div>

      <div className="carousel-indicators-custom">
        {slides.map((slide, index) => (
          <button
            key={slide.title + index}
            type="button"
            className={`indicator ${currentIndex === index ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Mostrar imagen ${index + 1}`}
            aria-current={currentIndex === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default Carousel;