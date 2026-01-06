// import { Container } from "react-bootstrap";

// export default function Faqone() {
//   return (
//     <section
//       className="faq-hero"
//       style={{ backgroundImage:  `url("https://jysupport.com.au/wp-content/uploads/2025/05/faq-mi.jpeg")`}}
//     >
//       <div className="faq-overlay">
//         <Container className="text-center">
//           <h1 className="faq-title text-white">FAQs</h1>
//           <div className="faq-underline"></div>
//         </Container>
//       </div>
//     </section>
//   );
// };


import { Container } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "faq_one";

export default function FaqOne() {
  const { pathname } = useLocation();
  const isAdmin = pathname.endsWith("/admin");

  const page =
    pathname.replace("/admin", "").replace("/", "") || "home";

  const [content, setContent] = useState(null);

  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", "faq")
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
      .eq("page", "faq")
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
    <section
      className="faq-hero"
      style={{ backgroundImage: `url(${content.image})` }}
    >
      <div className="faq-overlay">
        <Container className="text-center">

          <h1
            className="faq-title text-white"
            contentEditable={isAdmin}
            suppressContentEditableWarning
            onBlur={e => updateField("title", e.target.innerText)}
          >
            {content.title}
          </h1>

          <div className="faq-underline"></div>

          {/* Admin image upload */}
          {isAdmin && (
            <div style={{ marginTop: "20px" }}>
              <input
                type="file"
                hidden
                id="faqHeroUpload"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <label
                htmlFor="faqHeroUpload"
                className="
        btn btn-dark
        px-4 py-2
        rounded-pill
        fw-semibold
        text-nowrap
        
      "
              >
                Change Background Image
              </label>
            </div>
          )}

        </Container>
      </div>
    </section>
  );
}
