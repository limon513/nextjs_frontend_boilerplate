import React from "react";
import styled, { keyframes } from "styled-components";

const AnimatedClock = ({ duration = 3 }) => {
  return (
    <StyledWrapper duration={Number(duration)}>
      <div className="cloader">
        <div className="clsface">
          <div id="h2" className="hand" />
        </div>
      </div>
    </StyledWrapper>
  );
};

const rotate = keyframes`
from {
  transform: rotate(-90deg);
}
to {
  transform: rotate(270deg);
}
`;
const StyledWrapper = styled.div`
  .cloader {
    position: relative;
  }

  .clsface {
    width: 20px;
    height: 20px;
    border-radius: 6em;
    border: 2px dotted #ffff;
    position: relative;
  }

  #h2 {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 12px;
    height: 2px;
    background-color: #fff;
    transform: translate(-50%, -50%);
    transform-origin: 0% 50%;
    animation: ${rotate}
      ${({ duration }) => (Number(duration) * 60).toString()}s linear infinite;
  }
`;

export default AnimatedClock;
