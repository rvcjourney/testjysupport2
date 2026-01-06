// import { Container, Row, Col, Form, Button } from "react-bootstrap";

// export default function ContactTwo() {
//     return (
//         <section className="contact-section">
//             <Container>
//                 <Row className="contact-card">

//                     {/* LEFT FORM */}
//                     <Col md={6} className="contact-form">
//                         <Form>
//                             <Form.Group className="mb-3">
//                                 <Form.Label>
//                                     Name <span className="required">*</span>
//                                 </Form.Label>
//                                 <Form.Control type="text" placeholder="Name" />
//                             </Form.Group>

//                             <Form.Group className="mb-3">
//                                 <Form.Label>
//                                     Phone Number <span className="required">*</span>
//                                 </Form.Label>
//                                 <Form.Control type="text" placeholder="Phone number" />
//                             </Form.Group>

//                             <Form.Group className="mb-3">
//                                 <Form.Label>
//                                     Email <span className="required">*</span>
//                                 </Form.Label>
//                                 <Form.Control type="email" placeholder="Email" />
//                             </Form.Group>

//                             <Form.Group className="mb-4">
//                                 <Form.Label>Message</Form.Label>
//                                 <Form.Control as="textarea" rows={4} placeholder="Message" />
//                             </Form.Group>

//                             <Button className="submit-btn">Submit</Button>
//                         </Form>
//                     </Col>

//                     {/* RIGHT INFO */}
//                     <Col md={6} className="contact-info">
//                         <img src={"https://jysupport.com.au/wp-content/uploads/2025/05/contact1-mi.jpeg"} alt="Support Agent" className="contact-img" />

//                         <div className="info-box">
//                             <div className="info-item">
//                                 <div className="icon-box">📞</div>
//                                 <div>
//                                     <h5>Phone Number</h5>
//                                     <p>0422 897 400</p>
//                                 </div>
//                             </div>

//                             <div className="info-item">
//                                 <div className="icon-box">✉️</div>
//                                 <div>
//                                     <h5>Email Us</h5>
//                                     <p>support@jysupport.com.au</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </Col>

//                 </Row>

//             </Container>
//             <div className="map-section">
//                 <iframe
//                     className="map-iframe"
//                     loading="lazy"
//                     src="https://maps.google.com/maps?q=Melville%2C%20Western%20Australia&t=m&z=15&output=embed&iwloc=near"
//                     title="Melville, Western Australia"
//                 ></iframe>
//             </div>

//         </section>
//     );
// }

import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "contact_two";

export default function ContactTwo() {
  const { pathname } = useLocation();
  const isAdmin = pathname.endsWith("/admin");
  const page = pathname.replace("/admin", "").replace("/", "") || "contact";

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

  // Handle image upload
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
    <section className="contact-section">
      <Container>
        <Row className="contact-card">

          {/* LEFT FORM */}
          <Col md={6} className="contact-form">
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>
                  Name <span className="required">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Name"
                //   value={content.namePlaceholder || ""}
                //   onChange={e => updateField("namePlaceholder", e.target.value)}
                //   disabled={!isAdmin}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  Phone Number <span className="required">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Phone number"
                //   value={content.phonePlaceholder || ""}
                //   onChange={e => updateField("phonePlaceholder", e.target.value)}
                //   disabled={!isAdmin}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  Email <span className="required">*</span>
                </Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Email"
                //   value={content.emailPlaceholder || ""}
                //   onChange={e => updateField("emailPlaceholder", e.target.value)}
                //   disabled={!isAdmin}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Message"
                //   value={content.messagePlaceholder || ""}
                //   onChange={e => updateField("messagePlaceholder", e.target.value)}
                //   disabled={!isAdmin}
                />
              </Form.Group>

              <Button className="submit-btn" disabled={isAdmin}>Submit</Button>
            </Form>
          </Col>

          {/* RIGHT INFO */}
          <Col md={6} className="contact-info">
            <img
              src={content.image}
              alt="Support Agent"
              className="contact-img"
            />

            {/* Admin image upload */}
            {isAdmin && (
              <>
                <input
                  type="file"
                  hidden
                  id="contactTwoImg"
                  onChange={handleImageUpload}
                />
                <label
                  htmlFor="contactTwoImg"
                  className="my-2 btn btn-dark px-4 py-2 rounded-pill"
                >
                  Replace Image
                </label>
              </>
            )}

            <div className="info-box">
              <div className="info-item">
                <div className="icon-box">📞</div>
                <div>
                  <h5 contentEditable={isAdmin} suppressContentEditableWarning onBlur={e => updateField("phoneNumber", e.target.innerText)}>
                    {content.phoneNumber}
                  </h5>
                  <p>{content.phoneNumberText}</p>
                </div>
              </div>

              <div className="info-item">
                <div className="icon-box">✉️</div>
                <div>
                  <h5 contentEditable={isAdmin} suppressContentEditableWarning onBlur={e => updateField("email", e.target.innerText)}>
                    {content.email}
                  </h5>
                  <p>{content.emailText}</p>
                </div>
              </div>
            </div>
          </Col>

        </Row>
      </Container>

      {/* Map */}
      <div className="map-section">
        <iframe
          className="map-iframe"
          loading="lazy"
          src={content.mapSrc || "https://maps.google.com/maps?q=Melville%2C%20Western%20Australia&t=m&z=15&output=embed&iwloc=near"}
          title="Melville, Western Australia"
        ></iframe>
      </div>
    </section>
  );
}
