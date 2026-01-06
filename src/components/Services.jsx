// import { Container, Row, Col } from "react-bootstrap";

// const Services = () => {
//   return (
//     <div>
//       {/* HERO SECTION */}
//       <section
//         className="services-hero"
//         style={{
//           backgroundImage:
//             'url("https://jysupport.com.au/wp-content/uploads/2025/05/services-mi.jpeg")',
//         }}
//       >
//         <div className="services-overlay">
//           <Container className="text-center">
//             <h1 className="services-title">Services</h1>
//             <div className="services-underline"></div>
//           </Container>
//         </div>
//       </section>

//       {/* SECTION 1 */}
//       <Container className="service-section">
//         <Row className="align-items-center">
//           <Col lg={6}>
//             <img
//               className="service-img"
//               src="https://jysupport.com.au/wp-content/uploads/2025/05/planning-mi-585x295.jpeg"
//               alt="Plan Management"
//             />
//           </Col>
//           <Col lg={6}>
//             <h2>Plan Management Services</h2>
//             <p>
//               At JY Support Services, we make NDIS Plan Management simple,
//               transparent, and stress-free. Our expert team ensures participants
//               have complete financial clarity, handling budget tracking,
//               seamless invoice processing, and NDIS claims with precision.
//             </p>
//           </Col>
//         </Row>
//       </Container>

//       {/* SECTION 2 */}
//       <Container className="service-section">
//         <Row className="align-items-center flex-lg-row-reverse">
//           <Col lg={6}>
//             <img
//               className="service-img"
//               src="https://aunlvvoqcjfksiacytqa.supabase.co/storage/v1/object/public/storeimg/hero_1767275094409_support.avif"
//               alt="Travel"
//             />
//           </Col>
//           <Col lg={6}>
//             <h2>Travel & Transport Services</h2>
//             <p>
//               We provide accessible and reliable travel and transport solutions,
//               ensuring people with disability can stay connected and confident.
//             </p>
//           </Col>
//         </Row>
//       </Container>

//       {/* SECTION 3 */}
//       <Container className="service-section">
//         <Row className="align-items-center">
//           <Col lg={6}>
//             <img
//               className="service-img"
//               src="https://jysupport.com.au/wp-content/uploads/2025/05/social-mi-585x295.jpeg"
//               alt="Community"
//             />
//           </Col>
//           <Col lg={6}>
//             <h2>Innovative Community Participation</h2>
//             <p>
//               We empower individuals with disability to connect, learn, and
//               thrive through inclusive community participation programs.
//             </p>
//           </Col>
//         </Row>
//       </Container>
//     </div>
//   );
// };

// export default Services;


import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { supabase } from "../supabase";
import { uploadImage } from "./uploadImage";

const SECTION_KEY = "services_sections";

export default function Services() {
    const { pathname } = useLocation();
    const isAdmin = pathname.endsWith("/admin");

    const [content, setContent] = useState(null);

    async function loadContent() {
        const { data } = await supabase
            .from("page_sections")
            .select("content")
            .eq("page", "services")
            .eq("section_key", SECTION_KEY)
            .single();

        setContent(data?.content);
    }

    useEffect(() => {
        loadContent();
    }, []);

    if (!content) return null;

    async function updateContent(updated) {
        await supabase
            .from("page_sections")
            .update({ content: updated })
            .eq("page", "services")
            .eq("section_key", SECTION_KEY);

        setContent(updated);
    }

    function updateSection(i, key, value) {
        const updated = [...content.sections];
        updated[i][key] = value;
        updateContent({ ...content, sections: updated });
    }

    async function handleImageUpload(e, i) {
        const file = e.target.files[0];
        if (!file) return;
        const url = await uploadImage(file);
        updateSection(i, "image", url);
    }

    async function handleHeroImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        const url = await uploadImage(file);

        updateContent({
            ...content,
            hero: {
                ...content.hero,
                image: url
            }
        });
    }


    function addSection() {
        updateContent({
            ...content,
            sections: [
                ...content.sections,
                { title: "New Service", text: "Service description...", image: "" }
            ]
        });
    }

    function removeSection(i) {
        updateContent({
            ...content,
            sections: content.sections.filter((_, idx) => idx !== i)
        });
    }

    return (
        <div>
            {/* HERO */}
            {/* <section
        className="services-hero"
        style={{ backgroundImage: `url("${content.hero.image}")` }}
      >
        <div className="services-overlay">
          <Container className="text-center">
            <h1
              className="services-title"
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={e =>
                updateContent({
                  ...content,
                  hero: { ...content.hero, title: e.target.innerText }
                })
              }
            >
              {content.hero.title}
            </h1>
            <div className="services-underline" />
          </Container>
        </div>
      </section> */}
            <section
                className="services-hero"
                style={{ backgroundImage: `url("${content.hero.image}")` }}
            >
                <div className="services-overlay">
                    <Container className="text-center">

                        <h1
                            className="services-title-service"
                            contentEditable={isAdmin}
                            suppressContentEditableWarning
                            onBlur={e =>
                                updateContent({
                                    ...content,
                                    hero: { ...content.hero, title: e.target.innerText }
                                })
                            }
                        >
                            {content.hero.title}
                        </h1>

                        <div className="services-underline" />

                        {/* HERO IMAGE REPLACE (ADMIN) */}
                        {isAdmin && (
                            <>
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    id="heroImageUpload"
                                    onChange={handleHeroImageUpload}
                                />
                                <label
                                    htmlFor="heroImageUpload"
                                    className="btn btn-dark px-4 py-2 rounded-pill mt-3"
                                >
                                    Replace Image
                                </label>
                            </>
                        )}

                    </Container>
                </div>
            </section>


            {/* SECTIONS */}
            {content.sections.map((item, i) => (
                <Container className="service-section" key={i}>
                    <Row className={`align-items-center ${i % 2 ? "flex-lg-row-reverse" : ""}`}>
                        <Col lg={6}>
                            {item.image && (
                                <img className="service-img" src={item.image} alt={item.title} />
                            )}

                            {isAdmin && (
                                <>
                                    <input
                                        type="file"
                                        hidden
                                        id={`serviceImg_${i}`}
                                        onChange={e => handleImageUpload(e, i)}
                                    />
                                    <label htmlFor={`serviceImg_${i}`} className="btn btn-dark px-4 py-2 rounded-pill my-2">
                                        Replace Image
                                    </label>
                                </>
                            )}
                        </Col>

                        <Col lg={6}>
                            <h2
                                contentEditable={isAdmin}
                                suppressContentEditableWarning
                                onBlur={e => updateSection(i, "title", e.target.innerText)}
                            >
                                {item.title}
                            </h2>

                            <p
                                contentEditable={isAdmin}
                                suppressContentEditableWarning
                                onBlur={e => updateSection(i, "text", e.target.innerText)}
                                className="text-justify"
                            >
                                {item.text}
                            </p>

                            {isAdmin && (
                                <button className="btn btn-danger px-4 py-2 rounded-pill my-2" onClick={() => removeSection(i)}>
                                    Remove Section
                                </button>
                            )}
                        </Col>
                    </Row>
                </Container>
            ))}

            {/* ADD */}
            {isAdmin && (
                <div className="text-center my-4">
                    <button className="btn btn-danger px-4 py-2 rounded-pill my-2" onClick={addSection}>
                        + Add Service Section
                    </button>
                </div>
            )}
        </div>
    );
}
