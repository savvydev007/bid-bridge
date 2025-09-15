
import { useState, useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { ProjectSyncFormValues } from '@/types/project-sync';
import * as validators from './fieldValidators';

export const useFormValidation = (form: UseFormReturn<ProjectSyncFormValues>) => {
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isFormValid, setIsFormValid] = useState(false);

  const validateField = (fieldName: keyof ProjectSyncFormValues, value: any) => {
    let error = null;

    switch (fieldName) {
      case 'project_name':
        error = validators.validateProjectName(value);
        break;
      case 'client_contact_email':
        error = validators.validateEmail(value);
        break;
      case 'client_contact_phone':
        error = validators.validatePhone(value);
        break;
      case 'submission_address_portal':
        error = validators.validateUrl(value);
        break;
      case 'estimated_value':
      case 'awarded_amount':
        error = validators.validateCurrency(value);
        break;
      case 'solicitation_id':
        error = validators.validateSolicitationId(value);
        break;
      case 'issuing_agency':
        error = validators.validateAgencyName(value);
        break;
      case 'notes':
      case 'agency_feedback':
      case 'self_evaluation':
      case 'debriefing_notes':
        error = validators.validateTextLength(value, 1000);
        break;
      default:
        break;
    }

    setFieldErrors(prev => ({
      ...prev,
      [fieldName]: error || ''
    }));

    return error;
  };

  const validateAllFields = () => {
    const formValues = form.getValues();
    const errors: Record<string, string> = {};
    let hasErrors = false;

    // Validate all fields
    Object.keys(formValues).forEach(key => {
      const fieldName = key as keyof ProjectSyncFormValues;
      const error = validateField(fieldName, formValues[fieldName]);
      if (error) {
        errors[fieldName] = error;
        hasErrors = true;
      }
    });

    // Check required fields
    if (!formValues.project_name?.trim()) {
      errors.project_name = 'Project name is required';
      hasErrors = true;
    }

    if (!formValues.bid_type) {
      errors.bid_type = 'Bid type is required';
      hasErrors = true;
    }

    if (!formValues.bid_status) {
      errors.bid_status = 'Project status is required';
      hasErrors = true;
    }

    setFieldErrors(errors);
    setIsFormValid(!hasErrors);
    return !hasErrors;
  };

  return {
    fieldErrors,
    isFormValid,
    validateField,
    validateAllFields,
    clearFieldError: (fieldName: string) => {
      setFieldErrors(prev => ({ ...prev, [fieldName]: '' }));
    }
  };
};
