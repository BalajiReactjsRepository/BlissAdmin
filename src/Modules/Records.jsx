import React from "react";
import recordsBg from "../Assets/recordsBg.jpg";
import "../Modules/customStyles.css";
import Card from "react-bootstrap/Card";
import stethoscope from "../Assets/stethoscope.png";
import clinic from "../Assets/clinic.png";
import location from "../Assets/location.png";

const Records = () => {
  return (
    <section className='component-container'>
      <h4 className='heading'>Indian Book Of Records</h4>

      <div className='stats-container d-flex justify-content-between align-items-center flex-wrap gap-4 mb-4'>
        <Card className='customCard' style={{ width: "18rem" }}>
          <Card.Body>
            <div className='d-flex justify-content-between'>
              <Card.Title>No.of Doctors</Card.Title>
              <img
                src={stethoscope}
                alt='stethoscope'
                style={{ width: "30px" }}
              />
            </div>
            <Card.Subtitle className='mb-2'>54</Card.Subtitle>
          </Card.Body>
        </Card>
        <Card className='customCard' style={{ width: "18rem" }}>
          <Card.Body>
            <div className='d-flex justify-content-between'>
              <Card.Title>No.of Head Quarters</Card.Title>
              <img src={clinic} alt='stethoscope' style={{ width: "30px" }} />
            </div>
            <Card.Subtitle className='mb-2'>54</Card.Subtitle>
          </Card.Body>
        </Card>
        <Card className='customCard' style={{ width: "18rem" }}>
          <Card.Body>
            <div className='d-flex justify-content-between'>
              <Card.Title>No.of Regions</Card.Title>
              <img src={location} alt='stethoscope' style={{ width: "30px" }} />
            </div>
            <Card.Subtitle className='mb-2'>54</Card.Subtitle>
          </Card.Body>
        </Card>
      </div>

      <div className='banner'>
        <img className='w-100' src={recordsBg} alt='doctors' />
      </div>
    </section>
  );
};

export default Records;
