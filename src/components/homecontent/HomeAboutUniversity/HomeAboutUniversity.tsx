import OptimizedImage from '../../OptimizedImage/OptimizedImage'
import { useId } from 'react';
import { homeAboutUniversity } from '../../../data/homePageData';
import AdmissionButton from "../../AdmissionButton/AdmissionButton";
import DepartmentSectionHeading from '../../DepartmentSectionHeading/DepartmentSectionHeading';
import starImage from '../../../assets/images/bgscet-logos/star.png';
import './HomeAboutUniversity.css';

function HomeAboutUniversity() {
  const badgeTextPathId = useId();

  return (
    <section className=" home-about-university flex mobile-margin-top mobile-padding" aria-labelledby="home-about-university-title">
      <div className="flex flex-one home-about-university__media">
            <OptimizedImage pictureClassName="home-about-university__image-frame--front" className="home-about-university__image--front" src={homeAboutUniversity.imageOne} alt="BGSCET ceremony" />
            <OptimizedImage pictureClassName="home-about-university__image-frame--back" className="home-about-university__image--back" src={homeAboutUniversity.imageTwo} alt="BGSCET campus building" />
            <div className="home-about-university__badge" aria-label="Admission open by 2026 BGSCET">
              <svg className="home-about-university__badge-ring" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id={badgeTextPathId}  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <circle className="home-about-university__badge-fill" cx="60" cy="60" r="58" />
                <text className="home-about-university__badge-text">
                  <textPath href={`#${badgeTextPathId}`} startOffset="0%">
                    ADMISSION OPEN BY 2026-2027 BGSCET
                  </textPath>
                </text>
              </svg>
              <OptimizedImage className="home-about-university__badge-star star-icon-badge" src={starImage} alt="" aria-hidden="true" />
            </div>
        </div>

        <div className="flex flex-direction-column flex-one home-about-university__content">
            <DepartmentSectionHeading id="home-about-university-title" title={homeAboutUniversity.title}  className="department-section-heading--medium" />
            <p>{homeAboutUniversity.description}</p>
            
            <AdmissionButton variant="primary" />
        </div>
    </section>
  );
}

export default HomeAboutUniversity;
