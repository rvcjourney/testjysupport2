// import { Container, Row, Col } from "react-bootstrap";

// const AboutTwo = () => {
//   return (
//     <section className="about-section py-5">
//       <Container>
//         <Row className="align-items-center">
          
//           {/* LEFT IMAGE */}
//           <Col lg={6} className="mb-4 mb-lg-0">
//             <img
//               src="https://jysupport.com.au/wp-content/uploads/2025/05/plan-mi.jpeg"
//               alt="NDIS Plan Management"
//               className="about-image"
//             />
//           </Col>

//           {/* RIGHT CONTENT */}
//           <Col lg={6}>
//             <p className="about-eyebrow">
//               ABOUT JY SUPPORT SERVICE
//             </p>

//             <h2 className="about-heading">
//               Expert NDIS Plan Management With Financial Excellence
//             </h2>

//             <div className="about-underline"></div>

//             <p className="about-text">  At JY Support Services, we specialise in trusted NDIS plan management, ensuring transparency, simplicity, and financial confidence. With over 20 years of expertise in financial management and client services, backed by qualifications in Accounting, Taxation, and NDIS Plan Management, we are dedicated specialists in budget tracking, seamless invoice processing, and compliance support.       </p>

//             <p className="about-text">
//               Our goal is to help participants manage their NDIS funding with clarity and reliability, ensuring smooth financial operations every step of the way.</p>
//             <p className="about-text">
//               Our commitment to inclusive community engagement allows us to provide personalised programs that encourage skill-building, social connection, and independence. Through accessible travel and transport services, we empower individuals to connect with their communities, access essential services, and enjoy meaningful experiences. </p>
//           </Col>

//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default AboutTwo;

import { Container, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "about_two";

export default function AboutTwo() {
  const { pathname } = useLocation();
  const isAdmin = pathname.endsWith("/admin");

  const page =
    pathname.replace("/admin", "").replace("/", "") || "home";

  const [content, setContent] = useState(null);

  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", page)
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, [page]);

  async function updateField(field, value) {
    const updated = { ...content, [field]: value };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "about")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  async function updateParagraph(index, value) {
    const updated = {
      ...content,
      paragraphs: content.paragraphs.map((p, i) =>
        i === index ? value : p
      )
    };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "about")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);
    updateField("image", url);
  }

  if (!content) return null;

  return (
    <section className="about-section py-5">
      <Container>
        <Row className="align-items-center">

          {/* LEFT IMAGE */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <img
              src={content.image}
              alt="About"
              className="about-image"
            />

            {isAdmin && (
              <>
                <input
                  type="file"
                  hidden
                  id="aboutTwoImg"
                  onChange={handleImageUpload}
                />
                <label htmlFor="aboutTwoImg" className=" my-2
        btn btn-dark
        px-4 py-2
        rounded-pill
        fw-semibold
        text-nowrap
        
      ">
                 Replace Image
                </label>
              </>
            )}
          </Col>

          {/* RIGHT CONTENT */}
          <Col lg={6}>
            <p
              className="about-eyebrow"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e => updateField("eyebrow", e.target.innerText)}
            >
              {content.eyebrow}
            </p>

            <h2
              className="about-heading"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e => updateField("heading", e.target.innerText)}
            >
              {content.heading}
            </h2>

            <div className="about-underline"></div>

            {content.paragraphs.map((text, i) => (
              <p
                key={i}
                className="about-text text-justify"
                contentEditable={isAdmin}
                suppressContentEditableWarning
                onBlur={e => updateParagraph(i, e.target.innerText)}
              >
                {text}
              </p>
            ))}
          </Col>

        </Row>
      </Container>
    </section>
  );
}
