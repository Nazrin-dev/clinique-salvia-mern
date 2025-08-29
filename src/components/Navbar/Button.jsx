import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Button = () => {
  return (
    <StyledWrapper>
      <Link to="/appointment" className="button">
        <span className="button-content">Book Appointment</span>
      </Link>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    height: 3rem;
    font-weight: 500;           
    font-size: 1rem;          
    padding: 0.5rem 1.25rem;      
    border-radius: 1.5rem;
    background-color: #1e3a8a;
    background-size: 400%;
    color: white;
    border: none;
    cursor: pointer;
    text-decoration: none;
  }

  .button:hover::before {
    transform: scaleX(1);
  }

  .button-content {
    position: relative;
    z-index: 1;
  }

  .button::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    transform: scaleX(0);
    transform-origin: 0 50%;
    width: 100%;
    height: inherit;
    border-radius: inherit;
    background: linear-gradient(82.3deg, black);
    transition: all 0.475s;
  }
`;

export default Button;
