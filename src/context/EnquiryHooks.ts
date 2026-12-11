import { createContext, useContext } from "react";

export interface EnquiryContextType {
  openEnquiry: () => void;
  closeEnquiry: () => void;
}

export const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error("useEnquiry must be used within EnquiryProvider.");
  }

  return context;
};
