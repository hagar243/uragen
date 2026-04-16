import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ServiceCard = ({ title, text, imgSrc, delay, link }) => {
  return (
    <Card 
      style={{ width: '100%', backgroundColor: '#1a1a1a', color: 'white', border: '1px solid #a855f7' }} 
      className="h-100 shadow-lg text-end"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <Card.Img variant="top" src={imgSrc} style={{ height: '200px', objectFit: 'cover' }} />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold mb-3">{title}</Card.Title>
        <Card.Text className="opacity-75 flex-grow-1">
          {text}
        </Card.Text>
        
        {/* الزر الآن مبرمج لاستخدام الرابط بشكل صحيح كـ href */}
        <Button 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          variant="outline-warning" 
          className="mt-3 fw-bold"
        >
          سابقة اعمالنا
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ServiceCard;