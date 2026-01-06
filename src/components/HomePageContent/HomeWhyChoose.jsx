// import { useState, useEffect } from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import { useLocation } from "react-router-dom";
// import { supabase } from "../../supabase";
// import { uploadImage } from "../uploadImage";

// const SECTION_KEY = "why_choose";

// export default function HomeWhyChoose() {

//   const { pathname } = useLocation();
//   const isAdmin = pathname === "/admin";

//   const [content, setContent] = useState(null);

//   async function loadContent() {
//     const { data } = await supabase
//       .from("page_sections")
//       .select("content")
//       .eq("page", "home")
//       .eq("section_key", SECTION_KEY)
//       .single();

//     setContent(data?.content);
//   }

//   useEffect(() => {
//     loadContent();
//   }, []);

//   if (!content) return null;

//   async function updateField(field, value) {
//     const updated = { ...content, [field]: value };

//     await supabase
//       .from("page_sections")
//       .update({ content: updated })
//       .eq("page", "home")
//       .eq("section_key", SECTION_KEY);

//     setContent(updated);
//   }

//   async function updatePoint(i, value) {
//     const updatedPoints = [...content.points];
//     updatedPoints[i] = value;

//     updateField("points", updatedPoints);
//   }

//   async function addPoint() {
//     const updatedPoints = [...(content.points || []), "New list item"];
//     updateField("points", updatedPoints);
//   }

//   async function removePoint(i) {
//     const updatedPoints = content.points.filter((_, idx) => idx !== i);
//     updateField("points", updatedPoints);
//   }

//   async function handleImageUpload(e) {
//     const file = e.target.files[0];
//     if (!file) return;

//     const url = await uploadImage(file);

//     updateField("image", url);
//   }

//   return (
//     <section id="why-choose" className="why-wrapper">
//       <Container fluid className="px-0">
//         <Row className="g-0">

//           {/* LEFT IMAGE */}
//           <Col lg={6}>
//             <div className="why-image-wrapper">
//               <img
//                 src={content.image}
//                 alt="Why Choose Section"
//                 className="why-image"
//               />

//               {isAdmin && (
//                 <>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     id="whyUpload"
//                     hidden
//                     onChange={handleImageUpload}
//                   />

//                   <label htmlFor="whyUpload" className="upload-btn mt-2">
//                     Replace Image
//                   </label>
//                 </>
//               )}
//             </div>
//           </Col>

//           {/* RIGHT PANEL */}
//           <Col lg={6}>
//             <div className="why-panel">

//               {/* Eyebrow */}
//               <p
//                 className="why-eyebrow"
//                 contentEditable={isAdmin}
//                 suppressContentEditableWarning
//                 onBlur={e => updateField("eyebrow", e.target.innerText)}
//               >
//                 {content.eyebrow}
//               </p>

//               {/* Title */}
//               <h2
//                 className="why-title"
//                 contentEditable={isAdmin}
//                 suppressContentEditableWarning
//                 onBlur={e => updateField("title", e.target.innerText)}
//               >
//                 {content.title}
//               </h2>

//               <div className="why-underline" />

//               {/* BULLET LIST */}
//               <ul className="why-list">
//                 {content.points?.map((point, i) => (
//                   <li key={i}>
//                     <span
//                       contentEditable={isAdmin}
//                       suppressContentEditableWarning
//                       onBlur={e => updatePoint(i, e.target.innerText)}
//                     >
//                       {point}
//                     </span>

//                     {isAdmin && (
//                       <button
//                         className="i-btn delete-btn ms-2"
//                         onClick={() => removePoint(i)}
//                       >
//                         Remove
//                       </button>
//                     )}
//                   </li>
//                 ))}
//               </ul>

//               {isAdmin && (
//                 <button
//                   className="i-btn edit-btn mt-2"
//                   onClick={addPoint}
//                 >
//                   + Add List Item
//                 </button>
//               )}
//             </div>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// }

import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "why_choose";

export default function HomeWhyChoose() {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin";

  const [content, setContent] = useState(null);

  useEffect(() => {
    loadContent();
  }, []);

  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", "home")
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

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

  async function updatePoint(index, value) {
    const updatedPoints = [...content.points];
    updatedPoints[index] = value;
    updateField("points", updatedPoints);
  }

  async function addPoint() {
    updateField("points", [...(content.points || []), "New list item"]);
  }

  async function removePoint(index) {
    updateField(
      "points",
      content.points.filter((_, i) => i !== index)
    );
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);
    updateField("image", url);
  }

  return (
    <section id="why-choose" className="why-wrapper">
      <Container fluid className="px-0">
        <Row className="g-0 align-items-stretch">

          {/* LEFT IMAGE */}
          <Col lg={6} className="why-image-col">
            <div className="why-image-wrapper">
              <img
                src={content.image}
                alt="Why Choose Us"
                className="why-image"
              />

              {isAdmin && (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    id="whyUpload"
                    hidden
                    onChange={handleImageUpload}
                  />
                  {/* <label htmlFor="whyUpload" className="upload-btn-homewhy mt-2"> */}
                  <label htmlFor="whyUpload" className="btn btn-dark px-4 py-2 rounded-pill my-2">
                    Replace Image
                  </label>
                </>
              )}
            </div>
          </Col>

          {/* RIGHT PANEL */}
          <Col lg={6}>
            <div className="why-panel">

              <p
                className="why-eyebrow"
                contentEditable={isAdmin}
                suppressContentEditableWarning
                onBlur={(e) =>
                  updateField("eyebrow", e.target.innerText.trim())
                }
              >
                {content.eyebrow}
              </p>

              <h2
                className="why-title "
                contentEditable={isAdmin}
                suppressContentEditableWarning
                onBlur={(e) =>
                  updateField("title", e.target.innerText.trim())
                }
              >
                {content.title}
              </h2>

              <div className="why-underline" />

              <ul className="why-list text-justify">
                {content.points?.map((point, i) => (
                  <li key={i}>
                    <span
                      contentEditable={isAdmin}
                      suppressContentEditableWarning
                      onBlur={(e) =>
                        updatePoint(i, e.target.innerText.trim())
                      }
                    >
                      {point}
                    </span>

                    {isAdmin && (
                      <button
                        className="i-btn delete-btn ms-2"
                        onClick={() => removePoint(i)}
                      >
                        ✕
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              {isAdmin && (
                <button
                  className="i-btn edit-btn mt-3"
                  onClick={addPoint}
                >
                  + Add List Item
                </button>
              )}
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}
