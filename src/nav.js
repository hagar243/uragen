import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap'; 

const Navy = () => {
  return (
    <Navbar 
      variant="dark" 
      expand="lg" 
      // إضافة كلاس fixed-top هنا هو اللي هيثبت النافبار
      className="px-4 py-3 fixed-top w-100 border-0" 
      style={{ 
        backgroundColor: 'rgba(0, 0, 0, 0.4)', // إضافة خلفية خفيفة عشان الكلام يظهر وأنتِ بتعملي سكرول
        backdropFilter: 'blur(10px)', // تأثير زجاجي فخم
        zIndex: 1050, // ضمان ظهوره فوق كل العناصر
        top: 0 
      }}
    >
      <Container fluid className="d-flex justify-content-between align-items-center">
        
        {/* اللوجو */}
        <Navbar.Brand href="#home" className="m-0 p-0">
          <div style={{
            backgroundColor: 'white',
            padding: '8px 15px',
            borderRadius: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}>
            <img 
              src='/img/logo.png' 
              alt="Logo" 
              style={{ width: '90px', height: 'auto' }} 
            />
          </div>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* المنيو في المنتصف */}
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-center">
          <Nav className="gap-4 fw-semibold">
            <Nav.Link href="#home" className="text-warning">الرئيسية</Nav.Link>
            <Nav.Link href="#about">من نحن</Nav.Link>
            <Nav.Link href="#services">خدماتنا</Nav.Link>
            <Nav.Link href="#projects">رؤيتنا</Nav.Link>
            <Nav.Link href="#contact">تواصل معنا</Nav.Link>
          </Nav>
        </Navbar.Collapse>

        {/* موازن للتصميم */}
        <div className="d-none d-lg-block" style={{ width: '120px' }}></div>

      </Container>
    </Navbar>
  );
};

export default Navy;