import OptimizedImage from '../../../OptimizedImage/OptimizedImage'
import "./CareerOpportunities.css";

import DepartmentSectionHeading from "../../../DepartmentSectionHeading/DepartmentSectionHeading";

import type { CareerOpportunities as CareerOpportunitiesType } from "../../../../types/ugprograms";


interface CareerOpportunitiesProps {
  data: CareerOpportunitiesType;
}


const CareerOpportunities = ({
  data,
}: CareerOpportunitiesProps) => {
  return (
    <section className="career-opportunities mobile-margin-top mobile-padding">

      <DepartmentSectionHeading title={data.title} className="department-section-heading--medium" />


      <div className="career-opportunities__content">

        <p
          className="career-opportunities__description"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />


        <div className="flex flex-align-start flex-justify-between career-opportunities__body">

          <ul className="career-opportunities__list">
            {data.opportunities.map((item) => (
              <li key={item} className="career-opportunities__item" >
                {item}
              </li>
            ))}
          </ul>


          <div className="career-opportunities__image-wrapper flex-one">
            <OptimizedImage src={data.image}  alt={data.title} className="career-opportunities__image"/>
          </div>

        </div>

      </div>

    </section>
  );
};


export default CareerOpportunities;