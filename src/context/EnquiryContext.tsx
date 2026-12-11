import {
  useMemo,
  useState,
  type ReactNode,
} from "react";

import EnquiryForm from "../components/EnquiryForm/EnquiryForm";
import { EnquiryContext } from "./EnquiryHooks";

interface EnquiryProviderProps {
  children: ReactNode;
}

export const EnquiryProvider = ({
  children,
}: EnquiryProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const openEnquiry = () => {
    setIsOpen(true);
  };

  const closeEnquiry = () => {
    setIsOpen(false);
  };

  const value = useMemo(
    () => ({
      openEnquiry,
      closeEnquiry,
    }),
    []
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}

      <EnquiryForm
        isOpen={isOpen}
        onClose={closeEnquiry}
      />
    </EnquiryContext.Provider>
  );
};