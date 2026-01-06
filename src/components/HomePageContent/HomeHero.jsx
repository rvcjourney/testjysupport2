import { Container, Row, Col } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

export default function Hero() {

    const [editingImageIndex, setEditingImageIndex] = useState(null); //index update


    const { pathname } = useLocation();
    const isAdmin = pathname === "/admin";

    const [content, setContent] = useState(null);
    const [index, setIndex] = useState(0);

    async function loadContent() {
        const { data } = await supabase
            .from("page_sections")
            .select("content")
            .eq("page", "home")
            .eq("section_key", "hero")
            .single();

        setContent(data?.content);
    }

    useEffect(() => {
        loadContent();
    }, []);

    useEffect(() => {
        if (!content?.images?.length) return;

        const interval = setInterval(
            () => setIndex(prev => (prev + 1) % content.images.length),
            5000
        );

        return () => clearInterval(interval);
    }, [content]);

    async function updateField(field, value) {
        const updated = { ...content, [field]: value };

        await supabase
            .from("page_sections")
            .update({ content: updated })
            .eq("page", "home")
            .eq("section_key", "hero");

        setContent(updated);
    }


    async function handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        try {
            const url = await uploadImage(file);

            const updatedImages = [...(content.images || [])];


            if (editingImageIndex !== null) {
                updatedImages[editingImageIndex] = url;
                setIndex(editingImageIndex); // <-- make hero background show the replaced image
            } else {
                updatedImages.push(url);
                setIndex(updatedImages.length - 1); // show new image if appended
            }


            const updated = { ...content, images: updatedImages };

            await supabase
                .from("page_sections")
                .update({ content: updated })
                .eq("page", "home")
                .eq("section_key", "hero");

            setContent(updated);
            setEditingImageIndex(null); // reset after upload

        } catch (err) {
            console.error("Upload failed:", err);
        }
    }

    async function handleRemoveImage(i) {
        if (!content?.images) return;

        const updatedImages = content.images.filter((_, index) => index !== i);
        const updatedContent = { ...content, images: updatedImages };

        const { error } = await supabase
            .from("page_sections")
            .update({ content: updatedContent })
            .eq("page", "home")
            .eq("section_key", "hero");

        if (error) return console.error("Failed to remove image:", error);

        setContent(updatedContent);

        // Adjust carousel index if needed
        if (index >= updatedImages.length) setIndex(updatedImages.length - 1);
    }
    if (!content) return null;

    const images = content.images || [];

    return (
        <div>
            <section
                className="hero-section position-relative"
                style={{ backgroundImage: `url(${images[index]})` }}
            >

                {isAdmin && images.map((img, i) => (
                    <div key={i} className="image-edit-wrapper" style={{ display: "inline-block", margin: "5px" }}>
                        <img src={img} alt={`Hero ${i}`} className="hero-thumb" style={{ width: "100px", height: "60px", objectFit: "cover" }} />
                        <div style={{ display: "flex-column", margin : "5px"}}>

                        <button
                            onClick={() => {
                                setEditingImageIndex(i);
                                document.getElementById("heroUpload").click();
                            }}
                            //  className="i-btn edit-btn"
                            className="btn btn-dark px-2 py-1 rounded-pill my-2 ms-1"
                        >
                            Edit Image
                        </button>

                        <button
                            onClick={() => handleRemoveImage(i)}
                            //  className="i-btn delete-btn"
                            className="btn btn-danger px-2 py-1 rounded-pill my-2"
                        >
                            Delete Image
                        </button>

                        </div>
                    </div>
                ))}


                {/* Admin Upload Button */}
                {isAdmin && (
                    <div className="image-edit-overlay">
                        <input
                            type="file"
                            accept="image/*"
                            id="heroUpload"
                            hidden
                            onChange={handleImageUpload}
                        />

                        {/* <label htmlFor="heroUpload" className="upload-btn-homehero"> */}
                        <label htmlFor="heroUpload" className="btn btn-dark px-4 py-2 rounded-pill my-2">
                            Upload New Image
                        </label>
                    </div>
                )}

                <Container>
                    <Row className="align-items-center min-vh-100">
                        <Col md={7}>
                            <div className="hero-content">

                                <small
                                    className="text-uppercase hero-subtitle"
                                    contentEditable={isAdmin}
                                    suppressContentEditableWarning
                                    onBlur={e => updateField("subtitle", e.target.innerText)}
                                >
                                    {content.subtitle}
                                </small>

                                <h1
                                    className="fw-bold mt-3 hero-title"
                                    contentEditable={isAdmin}
                                    suppressContentEditableWarning
                                    onBlur={e => updateField("title", e.target.innerText)}
                                >
                                    {content.title}
                                </h1>

                                <div className="hero-line"></div>

                                <p
                                    className="hero-desc text-justify"
                                    contentEditable={isAdmin}
                                    suppressContentEditableWarning
                                    onBlur={e => updateField("description", e.target.innerText)}
                                >
                                    {content.description}
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
}