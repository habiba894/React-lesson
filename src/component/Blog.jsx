import { useEffect, useState } from 'react';
import axios from 'axios';
import Singleblog from "./Singleblog";
import { Container, Row } from 'react-bootstrap'; 

const Blog = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then((res) => setData(res.data));
    }, []);

    return (
        <Container className="mt-4">
            <Row>
                {data.map((item) => (
                    <Singleblog key={item.id} title={item.title} />
                ))}
            </Row>
        </Container>
    );
}

export default Blog;