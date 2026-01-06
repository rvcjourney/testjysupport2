// import { Container } from "react-bootstrap";

// const ContactOne = () => {
//   return (
//     <section
//       className="contact-hero"
//       style={{ backgroundImage:  `url("https://jysupport.com.au/wp-content/uploads/2025/05/contact-mi.jpeg")`}}
//     >
//       <div className="contact-overlay">
//         <Container className="text-center">
//           <h1 className="contact-title">We’d Love to Hear from You Contact Us for Personalised Support
// </h1>
//           <div className="contact-underline"></div>
//         </Container>
//       </div>
//     </section>
//   );
// };

// export default ContactOne;


import { Container } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "contact_one";

export default function ContactOne() {
  const { pathname } = useLocation();
  const isAdmin = pathname.endsWith("/admin");

  const page = pathname.replace("/admin", "").replace("/", "") || "home";

  const [content, setContent] = useState(null);

  // Load content from Supabase
  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", "contact")
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, [page]);

  // Update a field in Supabase
  async function updateField(field, value) {
    const updated = { ...content, [field]: value };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "contact")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  // Handle background image upload
  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const url = await uploadImage(file);
      updateField("image", url);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  }

  if (!content) return null;

  return (
    <section
      className="contact-hero"
      style={{ backgroundImage: `url(${content.image})` }}
    >
      <div className="contact-overlay">
        <Container className="text-center">

          <h2
            className="contact-title"
            contentEditable={isAdmin}
            suppressContentEditableWarning
            onBlur={e => updateField("title", e.target.innerText)}
          >
            {content.title}
          </h2>

          <div className="contact-underline"></div>

          {/* Admin: change background image */}
          {isAdmin && (
            <div style={{ marginTop: "20px" }}>
              <input
                type="file"
                accept="image/*"
                hidden
                id="contactHeroUpload"
                onChange={handleImageUpload}
              />
              <label
                htmlFor="contactHeroUpload"
                className="btn btn-dark px-4 py-2 rounded-pill"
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
