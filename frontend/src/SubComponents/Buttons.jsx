import React from 'react';
import styled from 'styled-components';

// The component now accepts props to be reusable
const Buttons = ({ label, onClick }) => {
  return (
    <StyledWrapper>
      <button onClick={onClick}>
        {label} {/* The button text is now dynamic */}
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  /* Added margin to create space between buttons */
  margin: 0 0.5em; 

  button {
    width: 9em;
    height: 3em;
    border-radius: 30em;
    font-size: 15px;
    font-family: inherit;
    border: none;
    position: relative;
    overflow: hidden;
    z-index: 1;
    cursor: pointer;
    
    /* --- FIXES START HERE --- */
    background-color: #1c1c1c; /* A slightly off-black background */
    color: #ffffff; /* White text color for visibility */
    /* An updated shadow for dark backgrounds */
    box-shadow: 4px 4px 8px #0d0d0d, 
                -4px -4px 8px #2b2b2b;
    transition: color 0.5s ease; /* Add transition for text color */
  }

  button:hover {
    color: #000000; /* Change text to black on hover for contrast */
  }

  button::before {
    content: '';
    width: 0;
    height: 3em;
    border-radius: 30em;
    position: absolute;
    top: 0;
    left: 0;
    background-image: linear-gradient(to right, #0fd850 0%, #f9f047 100%);
    transition: width .5s ease; /* Corrected transition property */
    display: block;
    z-index: -1;
  }

  button:hover::before {
    width: 9em;
  }
`;

export default Buttons;