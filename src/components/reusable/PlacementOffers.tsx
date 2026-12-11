import OptimizedImage from '../OptimizedImage/OptimizedImage'
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import type { PlacementOffersData } from '../../types/placementOffers';
import SectionHeading from '../common/SectionHeading';
import placementImageOne from '../../assets/images/bgscetPlacements/IMG-20261209-WA0011.jpg';
import placementImageTwo from '../../assets/images/bgscetPlacements/IMG-20261209-WA0012.jpg';
import './PlacementOffers.css';

const slideCount = 3;

interface PlacementOffersProps {
  data: PlacementOffersData;
}

function PlacementOffers({ data }: PlacementOffersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragPointerId = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + slideCount) % slideCount);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % slideCount);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const supportsTouchCarousel = window.matchMedia('(max-width: 64rem), (pointer: coarse)').matches;
    const target = event.target;

    if (
      !supportsTouchCarousel ||
      event.pointerType === 'mouse' ||
      (target instanceof Element && target.closest('.placement-offers__departments'))
    ) {
      return;
    }

    dragStartX.current = event.clientX;
    dragPointerId.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== event.pointerId || dragStartX.current === null) {
      return;
    }

    setDragOffset(event.clientX - dragStartX.current);
  };

  const finishPointerDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== event.pointerId || dragStartX.current === null) {
      return;
    }

    const distance = event.clientX - dragStartX.current;
    const swipeThreshold = event.currentTarget.clientWidth * 0.2;

    if (distance < -swipeThreshold) {
      showNext();
    } else if (distance > swipeThreshold) {
      showPrevious();
    }

    dragStartX.current = null;
    dragPointerId.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const cancelPointerDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== event.pointerId) {
      return;
    }

    dragStartX.current = null;
    dragPointerId.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  return (
    <section className="placement-offers section-space" aria-label={`${data.subtitle} ${data.title}`}>
      <div className="container">
        <SectionHeading subtitle={data.subtitle} title={data.title} underline center />

        <section className="placement-offers__carousel" aria-label="BGSCET placement highlights">
          <div
            className={`placement-offers__carousel-frame${isDragging ? ' placement-offers__carousel-frame--dragging' : ''}`}
            aria-live="polite"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={cancelPointerDrag}
          >
            <div
              className="placement-offers__carousel-track"
              style={{ transform: `translateX(calc(${-activeIndex * 100}% + ${dragOffset}px))` }}
            >
              <div className="placement-offers__carousel-slide" aria-hidden={activeIndex !== 0}>
                <OptimizedImage
                  className="placement-offers__carousel-image"
                  src={placementImageOne}
                  alt="BGSCET placement highlights, photograph 1"
                  draggable="false"
                />
              </div>
              <div className="placement-offers__carousel-slide" aria-hidden={activeIndex !== 1}>
                <OptimizedImage
                  className="placement-offers__carousel-image"
                  src={placementImageTwo}
                  alt="BGSCET placement highlights, photograph 2"
                  draggable="false"
                />
              </div>
              <div className="placement-offers__carousel-slide" aria-hidden={activeIndex !== 2}>
                <ul className="placement-offers__departments" aria-label="Placement offers by department">
                  {data.departments.map((department) => (
                    <li className="placement-offers__department" key={department.name}>
                      <span className="placement-offers__percentage">{department.percentage}%</span>
                      <span className="placement-offers__name">{department.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="placement-offers__carousel-controls" role="group" aria-label="Placement carousel controls">
            <button
              className="placement-offers__carousel-arrow"
              type="button"
              aria-label="Previous placement highlight"
              onClick={showPrevious}
            >
              <svg viewBox="0 0 60 24" aria-hidden="true" focusable="false">
                <path d="M58 12H4M4 12l10-10M4 12l10 10" />
              </svg>
            </button>
            <button
              className="placement-offers__carousel-arrow"
              type="button"
              aria-label="Next placement highlight"
              onClick={showNext}
            >
              <svg viewBox="0 0 60 24" aria-hidden="true" focusable="false">
                <path d="M2 12h54M56 12 46 2M56 12 46 22" />
              </svg>
            </button>
          </div>
        </section>
      </div>
      <p className="placement-offers__total">
        Total Offers – <strong>{data.totalOffers}</strong>
      </p>
      <div className="container">
        <p className="placement-offers__note">{data.note}</p>
      </div>
    </section>
  );
}

export default PlacementOffers;
