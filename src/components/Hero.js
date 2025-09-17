import React from 'react';
import styled from 'styled-components';
import { other_images } from '../utils/images.js';

const Hero = () => {
  console.log(other_images.hero_img);
  return (
    <HeroWrapper>
      <div className="container h-100 flex">
        <div className="hero-content">
          <h1>Save big. Learn big.</h1>
          <p>Learn to Speak Fluently Using PolyglotConnect</p>
        </div>
      </div>
    </HeroWrapper>
  );
};

const HeroWrapper = styled.div`
  background: url(${other_images.hero_img}) center/cover no-repeat;
  height: 300px;

  .container {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;

    .hero-content {
      background-color: var(--clr-white);
      max-width: 400px;
      width: 100%;
      margin-left: 0;
      padding: 20px;

      h1 {
        font-size: 32px;
        margin-bottom: 5px;
        white-space: nowrap;
      }
      p {
        font-size: 15px;
      }
    }
  }
`;

export default Hero;
