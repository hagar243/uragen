import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProjectCard from './projectcard'; 

const Projecty = () => {
  // الرابط الخاص بكِ الذي أرسلتيه
  const whatsappLink = "https://wa.me/message/HRKQSKXT6YNSP1";
  
  const servicesData = [
    { title: "سيرة ذاتية", text: "تصميم CV احترافي بنظام ATS لضمان قبولك الوظيفي.", delay: "100", link: whatsappLink },
    { title: "تصميم جرافيك", text: "شعارات وهويات بصرية مبتكرة تعبر عن براندك المميز.", delay: "200", link: whatsappLink },
    { title: "موشن جرافيك", text: "فيديوهات متحركة تشرح فكرتك بأسلوب شيق وجذاب.", delay: "300", link: whatsappLink },
    { title: "تصميم مواقع", text: "بناء مواقع سريعة ومتجاوبة باستخدام أحدث التقنيات.", delay: "400", link: whatsappLink },
    { title: "حملات إعلانية", text: "إدارة إعلانات السوشيال ميديا لزيادة مبيعاتك وانتشارك.", delay: "500", link: whatsappLink },
    { title: "مونتاج فيديو", text: "تعديل فيديوهاتك بلمسة سينمائية واحترافية عالية.", delay: "600", link: whatsappLink }
  ];

  return (
    // ضبط الخلفية لتكون سوداء بالكامل كما طلبتِ
    <div id="services" style={{ backgroundColor: '#000', padding: '100px 0', minHeight: '100vh' }}>
      <Container>
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="display-5 fw-bold text-white">خدمتنا</h2>
          <p className="text-warning">تواصل معنا مباشرة عبر الواتساب لطلب الخدمة</p>
        </div>

        <Row className="g-4">
          {servicesData.map((service, index) => (
            // lg={4} تضمن ظهور 3 كروت في الصف الواحد
            <Col key={index} lg={4} md={6} sm={12}>
              <ProjectCard 
                title={service.title} 
                text={service.text} 
                delay={service.delay}
                link={service.link} 
              />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Projecty;