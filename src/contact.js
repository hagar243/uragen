import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

const Contacty = () => {
  return (
    <div
      id="contact"
      style={{
        // استبدلي اسم الصورة باسم الصورة اللي عندك في مجلد img
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url(${process.env.PUBLIC_URL}/img/backabout.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // بيعمل تأثير بارالاكس جميل
        color: "white",
        padding: "120px 0",
      }}
    >
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8} data-aos="zoom-in">
            <h2 className="display-4 fw-bold mb-4 text-warning">تواصل معنا</h2>
            <p className="opacity-75 mb-5 fs-5">
              نحن هنا لمساعدتك في تحويل رؤيتك إلى واقع رقمي. لا تتردد في التواصل
              معنا عبر أي من الوسائل التالية:
            </p>

            {/* معلومات الاتصال - في المنتصف */}
            <div className="mb-5 d-flex flex-column align-items-center">
              <div className="d-flex align-items-center mb-3">
                <FaPhone className="text-warning fs-4 me-3" />
                <span className="fs-4" dir="ltr">
                  +20 114 543 9546
                </span>
              </div>
              <div className="d-flex align-items-center mb-3">
                <FaEnvelope className="text-warning fs-4 me-3" />
                <span className="fs-4">info@uragen.com</span>
              </div>
            </div>

            {/* أيقونات السوشيال ميديا */}
            <h5 className="mb-4 text-warning fw-bold">تابعنا على منصاتنا</h5>
            <div className="d-flex gap-4 justify-content-center">
              <a
                href="https://www.facebook.com/UrAgen"
                target="_blank"
                rel="noreferrer"
                className="text-white social-icon"
              >
                <FaFacebook size={40} />
              </a>
              <a
                href="https://www.instagram.com/uragen2024?utm_source=qr&igsh=MWQzbzNhdG9heWRucQ=="
                target="_blank"
                rel="noreferrer"
                className="text-white social-icon"
              >
                <FaInstagram size={40} />
              </a>
              <a
                href="https://wa.me/message/HRKQSKXT6YNSP1"
                target="_blank"
                rel="noreferrer"
                className="text-white social-icon"
              >
                <FaWhatsapp size={40} />
              </a>
              <a
                href="https://www.tiktok.com/@uraagen?_r=1&_t=ZS-95ZdUR3k1Rd"
                target="_blank"
                rel="noreferrer"
                className="text-white social-icon"
              >
                <FaTiktok size={40} />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contacty;
