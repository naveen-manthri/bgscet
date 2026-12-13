import "./BannerSection.css";
import { useEffect, useRef, useState } from "react";
import LatestNews from "../LatestNews/LatestNews";
import { useEnquiry } from "../../context/EnquiryHooks";
import OptimizedImage from "../OptimizedImage/OptimizedImage";

interface BannerSlide {
  image: string;
  alt: string;
}

interface BannerSectionProps {
  image: string;
  title: string;
  homeHero?: boolean;
  homeHeroSlides?: BannerSlide[];
  carouselSlides?: BannerSlide[];
  fullImage?: boolean;
}

function BannerSection({
  image,
  title,
  homeHero = false,
  homeHeroSlides,
  carouselSlides,
  fullImage = false,
}: BannerSectionProps) {
  const { openEnquiry } = useEnquiry();
  const slides = homeHeroSlides?.length
    ? homeHeroSlides
    : carouselSlides?.length
      ? carouselSlides
    : [{ image, alt: title }];
  const isCarousel = homeHero || Boolean(carouselSlides?.length);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isLatestNewsOpen, setIsLatestNewsOpen] = useState(false);
  const homeHeroTitleRef = useRef<HTMLHeadingElement>(null);
  const homeHeroDescriptionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!isCarousel || slides.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isCarousel, slides.length]);

  useEffect(() => {
    const titleElement = homeHeroTitleRef.current;
    const descriptionElement = homeHeroDescriptionRef.current;

    if (!homeHero || activeSlideIndex !== 0 || !titleElement || !descriptionElement) {
      return;
    }

    const updateDescriptionWidth = () => {
      descriptionElement.style.setProperty(
        "--home-hero-title-width",
        `${titleElement.getBoundingClientRect().width}px`,
      );
    };

    updateDescriptionWidth();
    const resizeObserver = new ResizeObserver(updateDescriptionWidth);
    resizeObserver.observe(titleElement);

    return () => {
      resizeObserver.disconnect();
      descriptionElement.style.removeProperty("--home-hero-title-width");
    };
  }, [activeSlideIndex, homeHero]);

  return (
    <section className={`banner-section${fullImage ? " banner-section--full-image" : ""}`}>
        {homeHero ? (
          <>
            <div className="home-hero__carousel">
              {slides.map((slide, index) => (
                <OptimizedImage
                  key={slide.image}
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  fetchPriority={index === activeSlideIndex ? "high" : "low"}
                  pictureClassName={`banner-image home-hero__slide${index === activeSlideIndex ? ' home-hero__slide--active' : ''}`}
                  className="home-hero__slide-image"
                  skeletonShape="rectangle"
                  aria-hidden={index !== activeSlideIndex}
                />
              ))}
            </div>
            {activeSlideIndex === 0 && (
              <>
                <div className="home-hero__text-wrap">
                  <div className="home-hero__content">
                    <h1 className="home-hero__title" ref={homeHeroTitleRef}>
                      <span className="home-hero__title-line home-hero__title-line--orange">Building Engineers.</span>
                      <span className="home-hero__title-line home-hero__title-line--deep">Shaping the Future.</span>
                    </h1>
                    <p className="home-hero__description" ref={homeHeroDescriptionRef}>
                      Empowering future engineers with industry focused education, innovation, and hands-on learning.
                    </p>
                  </div>
                  <nav className="home-hero__actions" aria-label="Homepage banner actions">
                    <button className="home-hero__action home-hero__action--apply" type="button" onClick={openEnquiry}>
                      Apply Now
                    </button>
                    <button className="home-hero__action home-hero__action--news" type="button" onClick={() => setIsLatestNewsOpen(true)}>
                      Latest News
                    </button>
                  </nav>
                </div>
              </>
            )}
            <LatestNews isOpen={isLatestNewsOpen} onClose={() => setIsLatestNewsOpen(false)} />
            {slides.length > 1 && (
              <div className="home-hero__controls"  role="group" aria-label="Homepage banner carousel controls" >
                <button  className="home-hero__control" type="button" aria-label="Previous banner" onClick={() => setActiveSlideIndex((activeSlideIndex - 1 + slides.length) % slides.length)} >
                  &#8249;
                </button>
                <div className="home-hero__indicators">
                  {slides.map((slide, index) => (
                    <button  key={slide.image} className={`home-hero__indicator${index === activeSlideIndex ? ' home-hero__indicator--active' : ''}`} type="button" aria-label={`Show banner ${index + 1}`} aria-pressed={index === activeSlideIndex} onClick={() => setActiveSlideIndex(index)} />
                  ))}
                </div>
                <button  className="home-hero__control" type="button" aria-label="Next banner" onClick={() => setActiveSlideIndex((activeSlideIndex + 1) % slides.length)} >
                  &#8250;
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {carouselSlides?.length ? (
              <>
                <div className="banner-carousel">
                  {slides.map((slide, index) => (
                    <OptimizedImage key={slide.image} src={slide.image} alt={slide.alt} loading="eager"
                      fetchPriority={index === activeSlideIndex ? "high" : "low"}
                      pictureClassName={`banner-carousel__slide${index === activeSlideIndex ? " banner-carousel__slide--active" : ""}`}
                      className="banner-carousel__slide-image"
                      skeletonShape="rectangle" aria-hidden={index !== activeSlideIndex}
                    />
                  ))}
                </div>
                <h2 className="banner-title flex flex-center">{title}</h2>
                {slides.length > 1 && (
                  <div className="home-hero__controls" role="group" aria-label="Department banner carousel controls">
                    <button
                      className="home-hero__control"
                      type="button"
                      aria-label="Previous banner"
                      onClick={() => setActiveSlideIndex((activeSlideIndex - 1 + slides.length) % slides.length)}
                    >
                      &#8249;
                    </button>
                    <div className="home-hero__indicators">
                      {slides.map((slide, index) => (
                        <button
                          key={slide.image}
                          className={`home-hero__indicator${index === activeSlideIndex ? " home-hero__indicator--active" : ""}`}
                          type="button"
                          aria-label={`Show banner ${index + 1}`}
                          aria-pressed={index === activeSlideIndex}
                          onClick={() => setActiveSlideIndex(index)}
                        />
                      ))}
                    </div>
                    <button
                      className="home-hero__control"
                      type="button"
                      aria-label="Next banner"
                      onClick={() => setActiveSlideIndex((activeSlideIndex + 1) % slides.length)}
                    >
                      &#8250;
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <OptimizedImage src={image} alt={title} loading="eager" fetchPriority="high" className="banner-image" skeletonShape="rectangle" />
                <h2 className="banner-title flex flex-center">{title}</h2>
              </>
            )}
          </>
        )}
    </section>
  );
}

export default BannerSection;
