// customerForm.types.ts


export type CustomerFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  totalPurchases: number;
};

export interface CustomerFormProps {
  formData: CustomerFormData;
  setFormData: React.Dispatch<React.SetStateAction<CustomerFormData>>;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  editingId: string | null;
  error: string | null;
}
