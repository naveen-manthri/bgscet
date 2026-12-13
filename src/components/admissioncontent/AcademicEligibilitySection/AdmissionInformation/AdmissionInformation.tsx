import OptimizedImage from '../../../OptimizedImage/OptimizedImage'
import "./AdmissionInformation.css";
import featureLeft from "../../../../assets/images/admission/unique-features-1.png";
import featureRight from "../../../../assets/images/admission/unique-features-2.png";

import { admissionInformationData } from "../../../../data/academic";


export default function AdmissionInformation() {
  return (
    <section className="admission-information flex flex-direction-column">
      <h2 className="admission-information__title">
        {admissionInformationData.title}
      </h2>

      <div className="admission-information__contacts">
      {admissionInformationData.contacts.map((contact) => (
        <article key={contact.name} className="admission-information__contact">
          <h3>{contact.name}</h3>

          <p>{contact.designation}</p>

          {contact.email && <p>{contact.email}</p>}

          <p>{contact.phone}</p>
        </article>
      ))}
      </div>
      <div className="unique-features mobile-margin-top  ">
        <OptimizedImage src={featureLeft} alt="Unique Feature Left" pictureClassName="unique-features__left-frame" className="unique-features__left-image" skeletonShape="rectangle" />
        <OptimizedImage src={featureRight} alt="Unique Feature Right" pictureClassName="unique-features__right-frame" className="unique-features__right-image" skeletonShape="rectangle" />
      </div>
    </section>
  );
}