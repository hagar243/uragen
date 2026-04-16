import React from "react";
import { Card, Button } from "react-bootstrap";

const ProjectCard = ({ title, text, delay, link }) => {
  return (
    <Card
      style={{
        backgroundColor: "#111",
        color: "white",
        border: "1px solid #a855f7",
        borderRadius: "15px",
        minHeight: "220px",
      }}
      className="h-100 shadow-sm text-center p-3"
      data-aos="zoom-in"
      data-aos-delay={delay}
    >
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="fw-bold mb-3 text-warning fs-4">
            {title}
          </Card.Title>
          <Card.Text
            className="opacity-75 mb-4"
            style={{ fontSize: "0.95rem" }}
          >
            {text}
          </Card.Text>
        </div>

        <Button
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline-warning"
          className="fw-bold w-100 py-2"
        >
          اطلب الخدمة الآن
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProjectCard;
