import React, { useEffect } from "react";
import { Container, Button } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";

const HomeHero = () => {
  // تفعيل مكتبة الأنميشن عند تحميل الصفحة لعمل تأثير الزووم
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  const heroStyle = {
    // تقليل شفافية الباك جروند لتوضيح الكلام
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('/img/backgrond.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
    width: "100%",
    color: "white",
    display: "flex",
    flexDirection: "column",
    direction: "rtl",
  };

  return (
    <div id="home" style={heroStyle}>
      {/* تنبيه: تأكدي أن مكون النافبار (Navy) مستدعى في App.js 
          فوق هذا المكون مباشرة ليظهر بشكل شفاف
      */}

      {/* محتوى الهيرو الرئيسي */}
      <Container
        className="flex-grow-1 d-flex flex-column align-items-center text-center px-4"
        style={{
          marginTop: "150px", // مسافة كافية لتبعد الكلام عن النافبار العلوي
        }}
      >
        {/* التاج العلوي */}
        <div data-aos="fade-down">
          <h5
            className="text-uppercase mb-3 opacity-75"
            style={{ letterSpacing: "2px", fontWeight: "300" }}
          >
            #وكالتك_الإبداعية_المتكاملة
          </h5>
        </div>

        {/* العنوان الرئيسي مع تأثير زووم */}
        <div data-aos="zoom-in">
          <h1 className="display-1 fw-bold mb-4" style={{ lineHeight: "1.2" }}>
            حيث يجتمع <br />
            <span style={{ color: "#a855f7" }}>الإبداع مع التكنولوجيا</span>
          </h1>
        </div>

        {/* الوصف */}
        <div data-aos="fade-up" data-aos-delay="400">
          <p
            className="lead mb-5 opacity-75"
            style={{ maxWidth: "750px", fontSize: "1.2rem" }}
          >
            نصمم تجربة مستخدم فريدة هويات بصرية لا تُنسى، وحملات ممولة تصل
            لجمهورك المستهدف بدقة واحترافية.
          </p>
        </div>

        {/* الأزرار بجانب بعضها */}
        <div
          data-aos="fade-up"
          data-aos-delay="600"
          className="d-flex flex-row flex-wrap justify-content-center gap-3 w-100"
        >
          <a href="#projects" className="btn btn-warning py-3 px-5 fw-bold">
            معرض أعمالنا
          </a>

          <a
            href="#contact"
            className="btn btn-outline-light py-3 px-5 fw-bold"
          >
            تواصل معنا
          </a>
        </div>
      </Container>
    </div>
  );
};

export default HomeHero;
