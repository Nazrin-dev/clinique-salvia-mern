import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const Button = () => {
  const navigate = useNavigate();

  return (
    <StyledWrapper>
      <button className="button" onClick={() => navigate("/about")}>
        <span className="button-content"> View More About Us </span>
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .button {
    position: relative;
    overflow: hidden;
    height: 3rem;
    font-weight: 600;           
    font-size: 1rem;          
    padding: 0.5rem 1.25rem;      
    border-radius: 1.5rem;
    background-color: #1e3a8a;
    background-size: 400%;
    color: white;
    border: none;
    cursor: pointer;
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
    background: linear-gradient(
      82.3deg,
      black,
      #4753bf
    );
    transition: all 0.475s;
  }
`;

export default Button;
