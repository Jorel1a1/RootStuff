import React, { Component } from "react";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import Swipe from "react-easy-swipe";

const CarouselData = [
  {
    image:
        "/images/nightfiesta/carousel_img1.png",
  },
  {
    image:
        "/images/nightfiesta/carousel_img2.png",
  },
  {
    image:
        "/images/nightfiesta/carousel_img3.png",
  },
];

export default class Carousel extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentSlide: 0,
    };
  }

  nextSlide = () => {
    let newSlide =
      this.state.currentSlide === CarouselData.length - 1
        ? 0
        : this.state.currentSlide + 1;
    this.setState({ currentSlide: newSlide });
  };

  prevSlide = () => {
    let newSlide =
      this.state.currentSlide === 0
        ? CarouselData.length - 1
        : this.state.currentSlide - 1;
    this.setState({ currentSlide: newSlide });
  };

  setCurrentSlide = (index) => {
  this.setState({ currentSlide: index });
};

  render() {
    return (
      <div className="pt-16 relative">
        <div className="m-auto bg-contain w-2/3 h-auto">
          <AiOutlineLeft onClick={this.prevSlide} className='hidden md:inline absolute left-10 text-8xl inset-y-1/2 text-black cursor-pointer' />
          <Swipe onSwipeLeft={this.nextSlide} onSwipeRight={this.prevSlide}>
           {CarouselData.map((slide, index) => {
            return (
              <img
                src={slide.image}
                alt="Past year night fiesta photos"
                key={index}
                className={
                  index === this.state.currentSlide
                    ? "block w-full h-full object-cover"
                    : "hidden"
                }
                onMouseEnter={() => {
                  this.setState({ paused: true });
                }}
                onMouseLeave={() => {
                  this.setState({ paused: false });
                }}
              />
            );
          })}
            </Swipe>
        </div>
        <AiOutlineRight onClick={this.nextSlide} className='hidden md:inline absolute right-10 text-8xl inset-y-1/2 text-black cursor-pointer' />
    </div>
    );
  }
}

