import { Card, Col } from 'react-bootstrap';

function Singleblog(props) {
  return (
    <Col md={4} className="mb-4">
      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="holder.js/100px180" />
        <Card.Body>
          <Card.Title>{props.title}</Card.Title>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Singleblog;
