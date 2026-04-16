import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ServiceCard from './ServiceCard'; 
import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const servicesData = [
    {
      title: "تصميم المواقع",
      text: "نبني لك موقعاً سريعاً ومتجاوباً بأحدث التقنيات ليناسب هويتك الرقمية.",
      imgSrc: "/img/program.jfif",
      delay: "200", // أضفت الفاصلة هنا
      link: "https://github.com/hagar243" 
    },
    {
      title: "الجرافيك ديزاين",
      text: "تصميم هويات بصرية وشعارات مبتكرة تترك انطباعاً لا ينسى عند عملائك.",
      imgSrc: "/img/graph.jpg",
      delay: "400", // أضفت الفاصلة هنا
      link: "https://www.behance.net/hagarhasan34" 
    },
    {
      title: "الحملات الإعلانية",
      text: "إدارة حملات ممولة ذكية تستهدف جمهورك الحقيقي وتزيد من مبيعاتك.",
      imgSrc: "/img/ads.jpg",
      delay: "600", // أضفت الفاصلة هنا
      link: "https://www.facebook.com/share/p/14dSvUkMF7k/" 
    }
  ];

  return (
    <div id="projects" style={{ backgroundColor: '#000', padding: '100px 0', direction: 'rtl' }}>
      <Container>
        <div className="text-center mb-5" data-aos="fade-down">
          <h6 className="text-warning fw-bold">#رؤيتنا</h6>
          <h2 className="display-5 fw-bold text-white">ماذا نقدم لنجاح مشروعك؟</h2>
        </div>

        <Row className="g-4">
          {servicesData.map((service, index) => (
            <Col key={index} lg={4} md={6}>
              <ServiceCard 
                title={service.title} 
                text={service.text} 
                imgSrc={service.imgSrc} 
                delay={service.delay}
                link={service.link} // تأكدي إن السطر ده موجود عشان اللينك يتبعت للكارت
              />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Services;