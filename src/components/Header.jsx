// src/components/Header.jsx
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { supabase } from "../supabase";
import { uploadImage } from "./uploadImage";

const PAGE = "global";
const SECTION_KEY = "header";

export default function Header() {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin";

  const [content, setContent] = useState(null);

  // Load header content
  async function loadContent() {
    const { data } = await supabase
      .from("page_sections")
      .select("content")
      .eq("page", PAGE)
      .eq("section_key", SECTION_KEY)
      .single();

    setContent(data?.content);
  }

  useEffect(() => {
    loadContent();
  }, []);

  if (!content) return null;

  // Upload logo (ADMIN ONLY)
  async function handleLogoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadImage(file);

    const updated = { ...content, logo_url: url };

    await supabase
      .from("page_sections")
      .update({ content: updated })
      .eq("page", PAGE)
      .eq("section_key", SECTION_KEY);

    setContent(updated);
  }

  return (
    <Navbar expand="lg" className="main-navbar" sticky="top">
      <Container>

        {/* LOGO */}
        <Navbar.Brand as={Link} to="/">
          <div className="position-relative">
            <img
              src={content.logo_url}
              alt="Logo"
              height="60"
            />

            {isAdmin && (
              <>
                <input
                  type="file"
                  id="headerLogoUpload"
                  hidden
                  accept="image/*"
                  onChange={handleLogoUpload}
                />
                <label htmlFor="headerLogoUpload" className="upload-btn-logo">
                  Replace Logo
                </label>
              </>
            )}
          </div>
        </Navbar.Brand>

        {/* HAMBURGER */}
        <Navbar.Toggle aria-controls="main-navbar-nav" />

        {/* NAV + CTA */}
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="mx-auto nav-links">

            {/* NAV LINKS (NEVER EDITABLE) */}
            {content.links?.map((item, i) => (
              <NavLink
                key={i}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "nav-link-text active-pill"
                    : "nav-link-text"
                }
              >
                {item.label}
              </NavLink>
            ))}

          </Nav>

          {/* CTA BUTTON (READ-ONLY) */}
          <div className="cta-wrapper">
            <Link to={content.cta_path}>
              <Button className="cta-btn">
                {content.cta_text}
              </Button>
            </Link>
          </div>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}
