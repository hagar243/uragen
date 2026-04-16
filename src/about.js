import React, { useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";

const Aboutty = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const aboutStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.88), rgba(0, 0, 0, 0.88)), url('/img/backabout.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    width: "100%",
    color: "white",
    display: "flex",
    alignItems: "center",
    direction: "rtl",
    padding: "100px 0",
  };

  return (
    <div id="about" style={aboutStyle}>
      <Container>
        <Row className="align-items-center justify-content-center">
          
          {/* العمود الأول: الصورة (دائرية وأصغر) */}
          <Col lg={5} md={6} data-aos="fade-left" className="order-2 order-md-1 d-flex justify-content-center">
            <div className="position-relative" style={{ width: "320px", height: "320px" }}>
              <img
                src="/img/about.jpg" 
                alt="About URaGEN"
                className="img-fluid shadow-lg"
                style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover", 
                    borderRadius: "50%", // لجعل الصورة دائرية تماماً
                    border: "4px solid rgba(168, 85, 247, 0.4)" 
                }}
              />
              {/* لمسة جمالية: حلقة خلفية متحركة خفيفة */}
              <div
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  width: "100%",
                  height: "100%",
                  border: "2px dashed #a855f7",
                  borderRadius: "50%",
                  zIndex: -1,
                  opacity: 0.5
                }}
              ></div>
            </div>
          </Col>

          {/* العمود الثاني: الكلام (تنسيق أحجام الخطوط) */}
          <Col lg={7} md={6} data-aos="fade-right" className="text-end order-1 order-md-2 mb-5 mb-md-0 px-lg-5">
            <h6 className="text-warning mb-3 fw-bold shadow-sm" style={{ letterSpacing: "1px" }}>
              #قصة_النجاح
            </h6>
            
            <h2 className="fw-bold mb-4" style={{ fontSize: "2.8rem", lineHeight: "1.3" }}>
              نحن لا نصمم فقط.. <br />
              <span style={{ color: "#a855f7" }}>نحن نبني هويتك الرقمية</span>
            </h2>
            
            <p className="opacity-75 mb-4" style={{ fontSize: "1.1rem", lineHeight: "1.9", textAlign: "justify" }}>
              في <strong style={{ color: "#a855f7" }}>URaGEN</strong>، نؤمن أن التواجد الرقمي هو واجهة طموحك. نحن وكالة
              إبداعية ولدت من شغف دمج التكنولوجيا المتطورة بالفن البصري الراقي.
              مهمتنا تبدأ من حيث تنتهي التوقعات؛ فنحن نصمم مواقع إلكترونية تخطف
              الأنظار، ونبني هويات بصرية تحكي قصة براندك.
            </p>
            
            <p className="opacity-50 mb-5" style={{ fontSize: "1rem", fontStyle: "italic" }}>
              رؤيتنا تتجاوز مجرد التصميم؛ نحن نسعى لبناء علاقة استراتيجية تضمن لك التميز في سوق رقمي مزدحم.
            </p>
            
            
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default Aboutty;