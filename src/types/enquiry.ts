export type EnquiryFormProps =
  | { variant: "inline"; showLastName?: boolean }
  | { variant?: "modal"; isOpen: boolean; onClose: () => void };

export interface EnquiryFormData {
  name: string;
  lastName: string;
  mobile: string;
  email: string;
  course: string;
  notes: string;
}