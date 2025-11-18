import React from 'react';
import elementImg from '@/assets/images/element/02.svg';
import avatar1 from '@/assets/images/avatar/01.jpg';
import avatar2 from '@/assets/images/avatar/02.jpg';
import avatar3 from '@/assets/images/avatar/03.jpg';
import avatar4 from '@/assets/images/avatar/04.jpg';
import Image from 'next/image';
import { Col, Container, Row } from 'react-bootstrap';
const layout = ({
  children
}) => {
  return <main>
      <section className="p-0 d-flex align-items-center position-relative overflow-hidden">
        <Container fluid>
          <Row>
            <Col xs={12} lg={6} className="d-md-flex align-items-center justify-content-center bg-primary bg-opacity-10 vh-lg-100">
              <div className="p-3 p-lg-5">
                <div className="text-center">
                  <h2 className="fw-bold">Welcome to our largest community</h2>
                  <p className="mb-0 h6 fw-light">Let&apos;s learn something new today!</p>
                </div>
                <Image src={elementImg} className="mt-5" alt='element' />
                <div className="d-sm-flex mt-5 align-items-center justify-content-center">
                  <ul className="avatar-group mb-2 mb-sm-0">
                    <li className="avatar avatar-sm">
                      <Image className="avatar-img rounded-circle" src={avatar1} alt="avatar" />
                    </li>
                    <li className="avatar avatar-sm">
                      <Image className="avatar-img rounded-circle" src={avatar2} alt="avatar" />
                    </li>
                    <li className="avatar avatar-sm">
                      <Image className="avatar-img rounded-circle" src={avatar3} alt="avatar" />
                    </li>
                    <li className="avatar avatar-sm">
                      <Image className="avatar-img rounded-circle" src={avatar4} alt="avatar" />
                    </li>
                  </ul>
                  <p className="mb-0 h6 fw-light ms-0 ms-sm-3">4k+ Students joined us, now it&apos;s your turn.</p>
                </div>
              </div>
            </Col>
            {children}
          </Row>
        </Container>
      </section>
    </main>;
};
export default layout;
