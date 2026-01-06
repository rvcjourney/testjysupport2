// import { Container, Row, Col, Card } from "react-bootstrap";
// import { PersonFill, EyeFill } from "react-bootstrap-icons";

// const AboutFour = () => {
//   return (
//     <section className="mission-vision-section">
//       <Container>
//         <Row className="g-4">

//           {/* Mission */}
//           <Col lg={6}>
//             <Card className="mv-card h-100">
//               <div className="mv-icon">
//                 <PersonFill size={28} />
//               </div>
//               <Card.Body>
//                 <Card.Title className="mv-title">Our Mission</Card.Title>
//                 <Card.Text className="mv-text">
//                   We empower people with disabilities to live their best lives
//                   by providing reliable, transparent, and participant-centered
//                   plan management services. Committed to delivering financial
//                   peace of mind, we ensure every participant has the freedom,
//                   support, and resources needed to achieve their goals with
//                   confidence and independence.
//                 </Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>

//           {/* Vision */}
//           <Col lg={6}>
//             <Card className="mv-card h-100">
//               <div className="mv-icon">
//                 <EyeFill size={28} />
//               </div>
//               <Card.Body>
//                 <Card.Title className="mv-title">Our Vision</Card.Title>
//                 <Card.Text className="mv-text">
//                   To be a trusted and leading partner in the NDIS community,
//                   providing exceptional plan management services that empower
//                   people with disabilities to live with freedom, confidence, and
//                   independence, ensuring they have the support and choices
//                   needed to thrive.
//                 </Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>

//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default AboutFour;


import { Container, Row, Col, Card } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../../supabase";
import { PersonFill, EyeFill } from "react-bootstrap-icons";

const SECTION_KEY = "about_four";

export default function AboutFour() {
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

  async function updateItem(index, field, value) {
    const updated = {
      ...content,
      items: content.items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", "about")
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  if (!content) return null;

  return (
    <section className="mission-vision-section">
      <Container>
        <Row className="g-4">

          {content.items.map((item, index) => (
            <Col lg={6} key={index}>
              <Card className="mv-card h-100">
                <div className="mv-icon">
                  {item.icon === "mission" ? (
                    <PersonFill size={28} />
                  ) : (
                    <EyeFill size={28} />
                  )}
                </div>

                <Card.Body>
                  <Card.Title
                    className="mv-title"
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e =>
                      updateItem(index, "title", e.target.innerText)
                    }
                  >
                    {item.title}
                  </Card.Title>

                  <Card.Text
                    className="mv-text text-justify"
                    contentEditable={isAdmin}
                    suppressContentEditableWarning
                    onBlur={e =>
                      updateItem(index, "text", e.target.innerText)
                    }
                  >
                    {item.text}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}

        </Row>
      </Container>
    </section>
  );
}
