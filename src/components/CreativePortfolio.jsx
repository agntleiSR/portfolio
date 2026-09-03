import { useState } from "react";
import "../css/CreativePortfolio.css";

const creativeProjects = [
  {
    title: "ARTiCUT Research Poster",
    category: "Academic Poster",
    type: "image",
    preview: "/creative/canva/articut-poster.png",
    file: "/creative/canva/articut-poster.png",
  },
  {
    title: "Numerical Methods Brochure",
    category: "Brochure Design",
    type: "pdf",
    file: "/creative/canva/NM-BROCHURE.pdf",
  },
  {
    title: "Numerical Methods Presentation",
    category: "Presentation Design",
    type: "pdf",
    file: "/creative/canva/NM-powerpoint.pdf",
  },
  {
    title: "Creative Poster Design",
    category: "Poster Design",
    type: "image",
    preview: "/creative/canva/poster-project.png",
    file: "/creative/canva/poster-project.png",
  },
  {
    title: "RPA ACT Project",
    category: "Creative Design",
    type: "image",
    preview: "/creative/canva/rpa-act.png",
    file: "/creative/canva/rpa-act.png",
  },
];

const photography = [
  {
    title: "UP Diliman",
    image: "/creative/photography/UP1.jpg",
  },
  {
    title: "Mama and Papa",
    image: "/creative/photography/mama-and-papa.jpg",
  },
  {
    title: "Classic Car",
    image: "/creative/photography/car.jpg",
  },
  {
    title: "George Point",
    image: "/creative/photography/georgepoint.jpg",
  },
  {
    title: "Oreo",
    image: "/creative/photography/oreo.jpg",
  },
  {
    title: "Javien",
    image: "/creative/photography/javien.jpg",
  },
  {
    title: "Museum",
    image: "/creative/photography/museum.jpg",
  },
  {
    title: "Pabalat in San Miguel",
    image: "/creative/photography/pabalat_in_sanmiguel.jpg",
  },
  {
    title: "Bowling with Friends",
    image: "/creative/photography/bowling_with_friends.jpg",
  },
  {
    title: "Swimming",
    image: "/creative/photography/swimming.jpg",
  },
  {
    title: "Flower",
    image: "/creative/photography/flower.jpg",
  },
  {
    title: "UP 2",
    image: "/creative/photography/up2.jpg",
  },
  {
    title: "UP 3",
    image: "/creative/photography/up3.jpg",
  },
  {
    title: "UP",
    image: "/creative/photography/up.jpg",
  },
];

function CreativePortfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openImage = (image, title) => {
    setSelectedImage({
      image,
      title,
    });

    document.body.style.overflow = "hidden";
  };

  const closeImage = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  return (
    <section className="creative-portfolio" id="creative">
      <span className="section-subtitle">CREATIVE WORK</span>

      <h2 className="section-title">Creative Portfolio</h2>

      <p className="creative-description">
        A collection of creative work showcasing my experience
        in graphic design, academic materials, presentations,
        poster design, and photography.
      </p>

      <div className="creative-section">
        <div className="creative-heading">
          <span className="creative-label">DESIGN & EDITING</span>

          <h3>Canva & Design Projects</h3>

          <p className="section-description">
            Selected posters, brochures, presentations, and other
            creative materials designed and edited by me.
          </p>
        </div>

        <div className="creative-grid">
          {creativeProjects.map((project, index) => (
            <div className="creative-card" key={index}>
              {project.type === "image" && (
                <div
                  className="creative-preview"
                  onClick={() =>
                    openImage(project.preview, project.title)
                  }
                >
                  <img
                    src={project.preview}
                    alt={project.title}
                  />

                  <div className="preview-overlay">
                    <span>CLICK TO VIEW FULL IMAGE</span>
                  </div>
                </div>
              )}

              {project.type === "pdf" && (
                <div className="pdf-preview">
                  <div className="pdf-icon">PDF</div>
                  <span>PDF PROJECT</span>
                </div>
              )}

              <div className="creative-content">
                <span className="creative-category">
                  {project.category}
                </span>

                <h4>{project.title}</h4>

                <a
                  href={project.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-project"
                >
                  View Project
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="creative-section photography-section">
        <div className="creative-heading">
          <span className="creative-label">PHOTOGRAPHY</span>

          <h3>Photography & Shoots</h3>

          <p className="section-description">
            A collection of photographs captured and edited by me,
            featuring places, people, moments, and everyday scenes.
          </p>
        </div>

        <div className="photography-grid">
          {photography.map((photo, index) => (
            <div
              className="photo-card"
              key={index}
              onClick={() =>
                openImage(photo.image, photo.title)
              }
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
              />

              <div className="photo-overlay">
                <span>CLICK TO VIEW</span>
                <h4>{photo.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="image-modal"
          onClick={closeImage}
        >
          <button
            className="image-modal-close"
            onClick={closeImage}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="image-modal-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
}

export default CreativePortfolio;