import "../css/resume.css";

function Resume() {

    const downloadResume = () => {

        const link = document.createElement("a");

        link.href = "/Starosa_CV.pdf";

        link.download = "Starosa_CV.pdf";

        link.click();

    };

    return (

        <section className="resume" id="resume">

            <h2>Resume</h2>

            <p>
                Download my latest resume to learn more
                about my education, skills, and experience.
            </p>

            <button onClick={downloadResume}>
                Download Resume
            </button>

        </section>

    );

}

export default Resume;