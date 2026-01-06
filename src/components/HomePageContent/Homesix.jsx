// import { Container, Row, Col, Carousel, Button } from "react-bootstrap";


// const testimonials = [

//     {
//         name: "James P",
//         image: "https://jysupport.com.au/wp-content/uploads/2025/05/Mask-Gfffffroup-3.png",
//         text:
//             "Their transport service has been a game-changer! The drivers are reliable, and the flexibility allows me to attend medical appointments and social events stress-free. Truly dependable!",
//     },
//     {
//         name: "Sophie L",
//         image: "https://jysupport.com.au/wp-content/uploads/2025/05/Maffffsk-Group-1.png",
//         text:
//             "I struggled with understanding my NDIS funding until I found this service. They provide clear guidance, personalised financial advice, and seamless claims processing.",
//     },
//     {
//         name: "Emma R",
//         image: "https://jysupport.com.au/wp-content/uploads/2025/05/Mask-Grofffffup-2.png",
//         text:
//             "The team provided outstanding support with my NDIS plan management. They made budgeting simple and helped me navigate funding with confidence.",
//     },
//       {
//         name: "Alex M",
//         image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
//         text:
//           "Professional, friendly, and extremely helpful. I highly recommend their services to anyone needing NDIS plan support.",
//       },
// ];


// export default function Homesix() {
//     // split testimonials into chunks of 2
//     const chunked = [];
//     for (let i = 0; i < testimonials.length; i += 1) {
//         chunked.push(testimonials.slice(i, i + 2));
//     }

//     return (
//         <>
//             <section className="testimonials-section py-5">
//                 <Container>
//                     <h2 className="text-center testimonials-title mb-5">
//                         What Our Participants Say About Us
//                     </h2>

//                     <Carousel
//                         indicators={true}
//                         controls={false}
//                         interval={4000}
//                         pause={false}
//                     >
//                         {chunked.map((pair, idx) => (
//                             <Carousel.Item key={idx}>
//                                 <Row className="justify-content-center">
//                                     {pair.map((item, index) => (
//                                         <Col md={6} key={index} className="text-center px-4">
//                                             <div className="testimonial-card">
//                                                 <img
//                                                     src={item.image}
//                                                     alt={item.name}
//                                                     className="testimonial-img"
//                                                 />

//                                                 <h5 className="mt-3">{item.name}</h5>

//                                                 <div className="stars">★★★★★</div>

//                                                 <p className="testimonial-text">
//                                                     {item.text}
//                                                 </p>
//                                             </div>
//                                         </Col>
//                                     ))}
//                                 </Row>
//                             </Carousel.Item>
//                         ))}
//                     </Carousel>
//                 </Container>
//             </section>

//             <section className="faq-section-home py-5">
//                 <Container>
//                     <Row className="align-items-center">

//                         {/* LEFT CONTENT */}
//                         <Col lg={6} className="mb-4 mb-lg-0">
//                             <p className="faq-eyebrow-home">FIND YOUR ANSWERS</p>

//                             <h2 className="faq-title-home">
//                                 NDIS Plan<br />
//                                 Management FAQs<br />
//                                 Get Clarity &<br />
//                                 Expert Answers
//                             </h2>

//                             <div className="faq-underline-home"></div>

//                             <p className="faq-text-home">
//                                 Managing your NDIS plan can be complex, but we make it simple.
//                                 Find answers to common questions about budgeting, compliance,
//                                 and personalised support.
//                             </p>

//                             <Button className="faq-btn-home">Read More</Button>
//                         </Col>

//                         {/* RIGHT IMAGE */}
//                         <Col lg={6}>
//                             <div className="faq-image-wrapper-home">
//                                 <img
//                                     src="https://jysupport.com.au/wp-content/uploads/2025/05/Jysupportfaq.jpg"
//                                     alt="NDIS Consultation"
//                                     className="img-fluid-home"
//                                 />
//                             </div>
//                         </Col>

//                     </Row>
//                 </Container>
//             </section>

//         </>

//     );
// }

import { useEffect, useState } from "react";
import { Container, Row, Col, Carousel, Button } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "home_six";

export default function Homesix() {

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

    // ---- Testimonial CRUD ----

    function updateTestimonial(i, key, value) {
        const updated = [...content.testimonials];
        updated[i][key] = value;
        updateField("testimonials", updated);
    }

    async function uploadTestimonialImage(i, file) {
        const url = await uploadImage(file);
        updateTestimonial(i, "image", url);
    }

    function addTestimonial() {
        updateField("testimonials", [
            ...content.testimonials,
            { name: "New Person", image: "", text: "New feedback…" }
        ]);
    }

    function removeTestimonial(i) {
        updateField(
            "testimonials",
            content.testimonials.filter((_, idx) => idx !== i)
        );
    }

    // ---- FAQ Image Upload ----

    async function uploadFaqImage(file) {
        const url = await uploadImage(file);
        updateField("faq", { ...content.faq, image: url });
    }

    // ---- Chunk testimonials 2 per slide ----
    const slides = [];
    for (let i = 0; i < content.testimonials.length; i += 2) {
        slides.push(content.testimonials.slice(i, i + 2));
    }

    return (
        <>
            {/* ⭐ TESTIMONIALS ⭐ */}
            <section className="testimonials-section py-5">
                <Container>

                    <h2
                        className="text-center testimonials-title mb-5"
                        contentEditable={isAdmin}
                        suppressContentEditableWarning
                        onBlur={e => updateField("title", e.target.innerText)}
                    >
                        {content.title}
                    </h2>

                    <Carousel indicators controls={false} interval={4000} pause="hover">
                        {slides.map((pair, idx) => (
                            <Carousel.Item key={idx}>
                                <Row className="justify-content-center">

                                    {pair.map((item, i) => {
                                        const index = idx * 2 + i;

                                        return (
                                            <Col md={6} key={index} className="text-center px-4">
                                                <div className="testimonial-card position-relative">

                                                    <div className="position-relative d-inline-block">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="testimonial-img"
                                                        />

                                                        {isAdmin && (
                                                            <>
                                                                <input
                                                                    type="file"
                                                                    hidden
                                                                    id={`timg-${index}`}
                                                                    accept="image/*"
                                                                    onChange={e =>
                                                                        uploadTestimonialImage(index, e.target.files[0])
                                                                    }
                                                                />

                                                                <label
                                                                    htmlFor={`timg-${index}`}
                                                                    className="btn btn-dark position-absolute bottom-0 end-0 m-2"
                                                                >
                                                                    Replace
                                                                </label>
                                                            </>
                                                        )}
                                                    </div>

                                                    <h5
                                                        contentEditable={isAdmin}
                                                        suppressContentEditableWarning
                                                        onBlur={e =>
                                                            updateTestimonial(index, "name", e.target.innerText)
                                                        }
                                                        className="mt-3"
                                                    >
                                                        {item.name}
                                                    </h5>

                                                    <div className="stars">★★★★★</div>

                                                    <p
                                                        className="testimonial-text text-justify"
                                                        contentEditable={isAdmin}
                                                        suppressContentEditableWarning
                                                        onBlur={e =>
                                                            updateTestimonial(index, "text", e.target.innerText)
                                                        }
                                                    >
                                                        {item.text}
                                                    </p>

                                                    {isAdmin && (
                                                        <button
                                                            className="btn btn-outline-danger btn-sm"
                                                            onClick={() => removeTestimonial(index)}
                                                        >
                                                            Remove
                                                        </button>
                                                    )}

                                                </div>
                                            </Col>
                                        );
                                    })}

                                </Row>
                            </Carousel.Item>
                        ))}
                    </Carousel>

                    {isAdmin && (
                        <div className="text-center mt-3">
                            <button className="btn btn-success" onClick={addTestimonial}>
                                + Add Testimonial
                            </button>
                        </div>
                    )}
                </Container>
            </section>

            {/* ⭐ FAQ SECTION ⭐ */}
            <section className="faq-section-home py-5">
                <Container>
                    <Row className="align-items-center">

                        {/* LEFT */}
                        <Col lg={6}>
                            <p
                                className="faq-eyebrow-home"
                                contentEditable={isAdmin}
                                suppressContentEditableWarning
                                onBlur={e =>
                                    updateField("faq", { ...content.faq, eyebrow: e.target.innerText })
                                }
                            >
                                {content.faq.eyebrow}
                            </p>

                            <h2
                                className="faq-title-home"
                                contentEditable={isAdmin}
                                suppressContentEditableWarning
                                onBlur={e =>
                                    updateField("faq", { ...content.faq, title: e.target.innerText })
                                }
                            >
                                {content.faq.title}
                            </h2>

                            <div className="faq-underline-home"></div>

                            <p
                                className="faq-text-home"
                                contentEditable={isAdmin}
                                suppressContentEditableWarning
                                onBlur={e =>
                                    updateField("faq", { ...content.faq, text: e.target.innerText })
                                }
                            >
                                {content.faq.text}
                            </p>

                            <Button className="faq-btn-home">
                                {content.faq.button_text}
                            </Button>
                        </Col>

                        {/* RIGHT IMAGE */}
                        <Col lg={6}>
                            <div className="position-relative faq-image-wrapper-home">

                                <img
                                    src={content.faq.image}
                                    alt="FAQ"
                                    className="img-fluid-home"
                                />

                                {isAdmin && (
                                    <>
                                        <input
                                            type="file"
                                            hidden
                                            id="faqImg"
                                            accept="image/*"
                                            onChange={e => uploadFaqImage(e.target.files[0])}
                                        />

                                        <label
                                            htmlFor="faqImg"
                                            // className="upload-btn-homesix2 mt-2"
                                            className="btn btn-dark px-4 py-2 rounded-pill my-2"
                                        >
                                            Replace Image
                                        </label>
                                    </>
                                )}
                            </div>
                        </Col>

                    </Row>
                </Container>
            </section>
        </>
    );
}
