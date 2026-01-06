import { useState, useEffect } from "react";
import { Row, Col, Form, Button, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "home_five";

export default function HomeFive() {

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

    useEffect(() => { loadContent(); }, []);

    if (!content) return null;

    async function updateField(path, value) {
        const updated = structuredClone(content);

        // support nested updates like overlay_block.title
        const keys = path.split(".");
        let ref = updated;
        while (keys.length > 1) ref = ref[keys.shift()];
        ref[keys[0]] = value;

        await supabase
            .from("page_sections")
            .update({ content: updated })
            .eq("page", "home")
            .eq("section_key", SECTION_KEY);

        setContent(updated);
    }

    async function uploadImg(path, file) {
        const url = await uploadImage(file);
        updateField(path, url);
    }

    return (
        <>
            <section className="homefive-wrapper">

                <Row className="g-0 min-vh-60">

                    {/* LEFT CONTENT */}
                    <Col lg={6} className="homefive-left d-flex flex-column justify-content-center px-5">

                        <h1
                            className="homefive-title"
                            contentEditable={isAdmin}
                            suppressContentEditableWarning
                            onBlur={e => updateField("left_block.title", e.target.innerText)}
                        >
                            {content.left_block.title}
                        </h1>

                        <div className="homefive-underline" />

                        <p
                            className="homefive-text text-justify"
                            contentEditable={isAdmin}
                            suppressContentEditableWarning
                            onBlur={e => updateField("left_block.text", e.target.innerText)}
                        >
                            {content.left_block.text}
                        </p>
                    </Col>

                    {/* RIGHT IMAGE */}
                    <Col lg={6} className="homefive-right">
                        <img
                            src={content.right_image}
                            alt="NDIS Support"
                            className="homefive-image"
                        />

                        {isAdmin && (
                            <div className="image-admin-overlay">
                                <input
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    id="homeFiveImg"
                                    onChange={e => uploadImg("right_image", e.target.files[0])}
                                />
                                {/* <label htmlFor="homeFiveImg" className="upload-btn-homefive"> */}
                                <label htmlFor="homeFiveImg" className="btn btn-dark px-4 py-2 rounded-pill my-2">
                                    Replace Image
                                </label>
                            </div>
                        )}
                    </Col>
                </Row>
            </section>
            {/* OVERLAY CTA */}
            <section className="homefive">
                <div className="homefive-overlay">

                    <p
                        className="homefive-eyebrow"
                        contentEditable={isAdmin}
                        suppressContentEditableWarning
                        onBlur={(e) =>
                            updateField(
                                "overlay_block.eyebrow",
                                e.target.innerText.trim()
                            )
                        }
                    >
                        {content.overlay_block?.eyebrow}
                    </p>

                    <h1
                        className="homefive-title"
                        contentEditable={isAdmin}
                        suppressContentEditableWarning
                        onBlur={(e) =>
                            updateField(
                                "overlay_block.title",
                                e.target.innerText.trim()
                            )
                        }
                    >
                        {content.overlay_block?.title}
                    </h1>

                    <p
                        className="homefive-text "
                        contentEditable={isAdmin}
                        suppressContentEditableWarning
                        onBlur={(e) =>
                            updateField(
                                "overlay_block.text",
                                e.target.innerText.trim()
                            )
                        }
                    >
                        {content.overlay_block?.text}
                    </p>

                </div>
            </section>


            {/* CONTACT PANEL */}
            <Container className="my-5">
                <Row className="contact-card">

                    {/* LEFT FORM — static */}
                    <Col md={6} className="contact-form">
                        <Form>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>
                                            First Name <span className="required">*</span>
                                        </Form.Label>
                                        <Form.Control type="text" placeholder="First name" />
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>
                                            Last Name <span className="required">*</span>
                                        </Form.Label>
                                        <Form.Control type="text" placeholder="Last name" />
                                    </Form.Group>
                                </Col>
                            </Row>


                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Phone Number <span className="required">*</span>
                                </Form.Label>
                                <Form.Control type="text" placeholder="Phone number" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Email <span className="required">*</span>
                                </Form.Label>
                                <Form.Control type="email" placeholder="Email" />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label>Message</Form.Label>
                                <Form.Control as="textarea" rows={4} placeholder="Message" />
                            </Form.Group>

                            <Button className="w-100">➤Send</Button>
                        </Form>
                    </Col>

                    {/* RIGHT CONTACT INFO */}
                    <Col md={6} className="contact-info">

                        <img
                            src={content.contact_panel.image}
                            alt="Support Agent"
                            className="contact-img"
                        />

                        {isAdmin && (
                            <>
                                <input
                                    hidden
                                    id="contactImg"
                                    type="file"
                                    accept="image/*"
                                    onChange={e => uploadImg("contact_panel.image", e.target.files[0])}
                                />
                                {/* <label htmlFor="contactImg" className="upload-btn-homefive3 my-2"> */}
                                <label htmlFor="contactImg" className="btn btn-dark px-4 py-2 rounded-pill my-2">
                                    Replace Image
                                </label>
                            </>
                        )}

                        <div className="info-box">
                            <div className="info-item">
                                <div className="icon-box">📞</div>
                                <div>
                                    <h5>Phone Number</h5>

                                    <p
                                        contentEditable={isAdmin}
                                        suppressContentEditableWarning
                                        onBlur={e => updateField("contact_panel.phone", e.target.innerText)}
                                    >
                                        {content.contact_panel.phone}
                                    </p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="icon-box">✉️</div>
                                <div>
                                    <h5>Email Us</h5>

                                    <p
                                        contentEditable={isAdmin}
                                        suppressContentEditableWarning
                                        onBlur={e => updateField("contact_panel.email", e.target.innerText)}
                                    >
                                        {content.contact_panel.email}
                                    </p>
                                </div>
                            </div>
                        </div>

                    </Col>
                </Row>
            </Container>
        </>
    );
}
