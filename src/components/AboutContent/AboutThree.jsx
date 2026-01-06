// import { Container, Row, Col, Card } from "react-bootstrap";

// const HomeThree = () => {

//     const pillars = [
//         {
//             title: "Expert Financial Management",
//             text: "Backed by 20+ years of experience, we provide NDIS plan management, budget tracking, and compliance support to ensure financial clarity and confidence.",
//             icon: "💰",
//         },
//         {
//             title: "Transparent & Participant-Centered Approach",
//             text: "We prioritize clear communication, accurate reporting, and personalized financial guidance, empowering participants to make informed decisions about their funding.",
//             icon: "👥",
//         },
//         {
//             title: "Innovative Community Participation",
//             text: "Our engaging and tailored programs promote skill-building, social inclusion, and personal growth, helping participants connect with their communities in meaningful ways.",
//             icon: "🤝",
//         },
//         {
//             title: "Reliable Travel & Transport Services",
//             text: "We offer safe, accessible, and flexible transport solutions, ensuring participants can attend appointments, social activities, and daily tasks with ease and independence.",
//             icon: "✅",
//         },
//     ];

//     return (
//         <div>
//             <section className="why-choose-section">
//                 <Container fluid className="p-0">
//                     <Row className="g-0">

//                         {/* LEFT IMAGE */}
//                         <Col lg={6}>
//                             <img
//                                 src="https://jysupport.com.au/wp-content/uploads/2025/05/support-mi.jpeg"
//                                 alt="Support Group"
//                                 className="why-image"
//                             />
//                         </Col>

//                         {/* RIGHT CONTENT */}
//                         <Col lg={6} className="why-content">
//                             <div className="why-inner">

//                                 <p className="why-eyebrow">WHY CHOOSE US</p>

//                                 <h2 className="why-title">
//                                     Why Choose JY Support Services?
//                                 </h2>

//                                 <div className="why-underline"></div>

//                                 <p className="why-text">
//                                     At <strong>JY Support Services</strong>, we believe in empowering
//                                     individuals with <strong>expert NDIS plan management</strong> and
//                                     personalised support. Whether it’s <strong>financial clarity</strong>,
//                                     <strong> seamless claims processing</strong>, compliance guidance,
//                                     or tailored budgeting, we make managing your funds simple and
//                                     stress-free—so you can focus on achieving your goals.
//                                 </p>

//                                 <ul className="why-list">
//                                     <li>
//                                         <span>→</span>
//                                         Engaging, Enjoyable Activities: Fun, meaningful, accessible
//                                         experiences tailored to personal interests and fulfillment.
//                                     </li>
//                                     <li>
//                                         <span>→</span>
//                                         Compassionate, Skilled Support Workers: Friendly, experienced
//                                         team providing personalised, caring, and understanding support.
//                                     </li>
//                                     <li>
//                                         <span>→</span>
//                                         Personal Growth & Community Connection: Independence,
//                                         confidence, learning, social bonds, enriching and empowering
//                                         programs.
//                                     </li>
//                                     <li>
//                                         <span>→</span>
//                                         Flexible, Participant-Centered Approach: Tailored activities
//                                         ensuring choice, empowerment, inclusion, and individual
//                                         preferences.
//                                     </li>
//                                 </ul>

//                             </div>
//                         </Col>

//                     </Row>
//                 </Container>
//             </section>
//             <section className="pillars-section">
//                 <Container>
//                     <h2 className="pillars-title text-center">
//                         The Four Pillars Of JY Support Services
//                     </h2>
//                     <div className="pillars-underline"></div>

//                     <Row className="mt-5">
//                         {pillars.map((pillar, index) => (
//                             <Col lg={3} md={6} className="mb-4" key={index}>
//                                 <Card className="pillar-card h-100">
//                                     <div className="pillar-icon">{pillar.icon}</div>
//                                     <Card.Body>
//                                         <Card.Title>{pillar.title}</Card.Title>
//                                         <Card.Text>{pillar.text}</Card.Text>
//                                     </Card.Body>
//                                 </Card>
//                             </Col>
//                         ))}
//                     </Row>
//                 </Container>
//             </section>
//         </div>
//     );
// };

// export default HomeThree;


import { Container, Row, Col, Card } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { uploadImage } from "../uploadImage";

const SECTION_KEY = "about_three";

export default function HomeThree() {
  const { pathname } = useLocation();
  const isAdmin = pathname.endsWith("/admin");

  const page =
    pathname.replace("/admin", "").replace("/", "") || "home";

  const [content, setContent] = useState(null);

  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", "about")
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, [page]);

  async function updateContent(updated) {
    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "about")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  async function updateField(field, value) {
    updateContent({ ...content, [field]: value });
  }

  async function updatePoint(i, value) {
    const updated = {
      ...content,
      points: content.points.map((p, idx) =>
        idx === i ? value : p
      )
    };
    updateContent(updated);
  }

  async function updatePillar(i, field, value) {
    const updated = {
      ...content,
      pillars: content.pillars.map((p, idx) =>
        idx === i ? { ...p, [field]: value } : p
      )
    };
    updateContent(updated);
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);
    updateField("image", url);
  }

  if (!content) return null;

  return (
    <>
      {/* WHY CHOOSE US */}
      <section className="why-choose-section">
        <Container fluid className="p-0">
          <Row className="g-0">

            <Col lg={6}>
              <img src={content.image} className="why-image" alt="Support" />
              {isAdmin && (
                <>
                  <input hidden id="whyImg" type="file" onChange={handleImageUpload} />
                  <label htmlFor="whyImg" className="
                  my-2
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

            <Col lg={6} className="why-content">
              <div className="why-inner">

                <p
                  className="why-eyebrow"
                  contentEditable={isAdmin}
                  suppressContentEditableWarning
                  onBlur={e => updateField("eyebrow", e.target.innerText)}
                >
                  {content.eyebrow}
                </p>

                <h2
                  className="why-title"
                  contentEditable={isAdmin}
                  suppressContentEditableWarning
                  onBlur={e => updateField("title", e.target.innerText)}
                >
                  {content.title}
                </h2>

                <div className="why-underline"></div>

                <p
                  className="why-text text-justify"
                  contentEditable={isAdmin}
                  suppressContentEditableWarning
                  onBlur={e => updateField("description", e.target.innerText)}
                >
                  {content.description}
                </p>

                <ul className="why-list text-justify">
                  {content.points.map((p, i) => (
                    <li
                      key={i}
                      contentEditable={isAdmin}
                      suppressContentEditableWarning
                      onBlur={e => updatePoint(i, e.target.innerText)}
                    >
                      {p}
                    </li>
                  ))}
                </ul>

              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* PILLARS */}
      <section className="pillars-section">
        <Container>
          <h2
            className="pillars-title text-center"
            contentEditable={isAdmin}
            suppressContentEditableWarning
            onBlur={e => updateField("pillarsTitle", e.target.innerText)}
          >
            {content.pillarsTitle}
          </h2>

          <div className="pillars-underline"></div>

          <Row className="mt-5">
            {content.pillars.map((pillar, i) => (
              <Col lg={3} md={6} className="mb-4" key={i}>
                <Card className="pillar-card h-100">

                  <div
                    className="pillar-icon"
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e => updatePillar(i, "icon", e.target.innerText)}
                  >
                    {pillar.icon}
                  </div>

                  <Card.Body>
                    <Card.Title

                      contentEditable={isAdmin}
                      suppressContentEditableWarning
                      onBlur={e => updatePillar(i, "title", e.target.innerText)}
                    >
                      {pillar.title}
                    </Card.Title>

                    <Card.Text
                      className="text-justify"
                      contentEditable={isAdmin}
                      suppressContentEditableWarning
                      onBlur={e => updatePillar(i, "text", e.target.innerText)}
                    >
                      {pillar.text}
                    </Card.Text>
                  </Card.Body>

                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}
