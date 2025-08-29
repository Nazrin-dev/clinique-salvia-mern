import styled, { css } from "styled-components";

const hoverOverlay = css`
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;          
    transform: scaleX(0);
    transform-origin: 0 50%;
    transition: transform 0.475s;
    border-radius: inherit;
    pointer-events: none;   /* kliklər mətndən keçsin */
    background: linear-gradient(82.3deg, #3449d3ff 0%, #7f9ef3ff 100%);
  }

  &:hover::before {
    transform: scaleX(1);
  }

  
   {
    position: relative;
    z-index: 1;
  }
`;


export const FancyButton = styled.button`
  ${hoverOverlay};

  height: 3rem;
  font-weight: 650;
  font-size: 1.05rem;
  padding: 0.5rem 1.25rem;
  border-radius: 1.5rem;
  background-color: #416bddff;
  color: white;
  border: none;
  cursor: pointer;
`;


export const EmergencyCard = styled.div`
  ${hoverOverlay};
  border-radius: 28px;
  background: white;
`;
