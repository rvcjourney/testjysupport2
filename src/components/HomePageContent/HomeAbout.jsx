import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "about";

export default function HomeAbout() {

  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin";

  const [content, setContent] = useState(null);

  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", "home")
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, []);

  if (!content) return null;

  async function updateField(field, value) {
    const updated = { ...content, [field]: value };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "home")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);

    const updated = { ...content, image: url };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "home")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  return (
    <section id="about" className="about-wrapper">
      <Container>

        {/* Eyebrow */}
        <p
          className="about-eyebrow"
          contentEditable={isAdmin}
          suppressContentEditableWarning
          onBlur={e => updateField("eyebrow", e.target.innerText)}
        >
          {content.eyebrow}
        </p>

        {/* Title */}
        <h2
          className="about-title-homeabout"
          contentEditable={isAdmin}
          suppressContentEditableWarning
          onBlur={e => updateField("title", e.target.innerText)}
        >
          {content.title}
        </h2>

        <div className="about-underline-homeabout" />

        <Row className="about-details align-items-center mt-5">

          {/* LEFT TEXT */}
          <Col lg={6} className="mb-4 mb-lg-0">

            <p
              className="about-body text-justify"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e => updateField("para1", e.target.innerText)}
            >
              {content.para1}
            </p>

            <div className="about-icon-title">
              <div className="about-icon">🤝</div>

              <h3
                className="about-subtitle "
                contentEditable={isAdmin}
                suppressContentEditableWarning
                onBlur={e => updateField("subtitle", e.target.innerText)}
              >
                {content.subtitle}
              </h3>
            </div>

            <p
              className="about-body mt-3 text-justify"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e => updateField("para2", e.target.innerText)}
            >
              {content.para2}
            </p>
          </Col>

          {/* RIGHT IMAGE */}
          <Col lg={6} className="about-image-col">
            <div className="about-image-wrapper">
              <img
                src={content.image}
                alt="About section"
                className="about-image"
              />

              {isAdmin && (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    id="aboutUpload"
                    hidden
                    onChange={handleImageUpload}
                  />

                  {/* <label htmlFor="aboutUpload" className="upload-btn-homeabout mt-2"> */}
                  <label htmlFor="aboutUpload" className="btn btn-dark px-4 py-2 rounded-pill my-2">
                    Replace Image
                  </label>
                </>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
