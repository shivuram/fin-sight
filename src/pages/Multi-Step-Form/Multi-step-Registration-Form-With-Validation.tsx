import { useState } from "react";
import PersonalInfoStep from "./components/ProfessionalInfoStep";
import ProfessionalInfoStep from "./components/ProfessionalInfoStep";
import AccountDetailsStep from "./components/AccountDetailsStep";
import ReviewStep from "./components/ReviewStep";

export type employeeDataType = {
  name: string;
  email: string;
  age: string;
  employmentType: string;
  department?: string;
  salary?: string;
  duration?: string;
  rate?: string;
  skills: string[];
};

type FormErrors = {
  name?: string;
  email?: string;
  age?: string;
  department?: string;
  salary?: string;
  duration?: string;
  rate?: string;
  skills?: string;
};

const MultiStepFormValidation = () => {
  const [step, setStep] = useState(1);
  const [employeeData, setEmployeeData] = useState<employeeDataType>();
  const [errors, setErrors] = useState<FormErrors>({});

  const renderForms = () => {
    if (step === 1) {
      return <PersonalInfoStep />;
    } else if (step === 2) {
      return <ProfessionalInfoStep />;
    } else if (step === 3) {
      return <AccountDetailsStep />;
    } else {
      return <ReviewStep />;
    }
  };

  return (
    <div>
      <h2>Multi Step Form With validation</h2>
      {renderForms()}
    </div>
  );
};

export default MultiStepFormValidation;
