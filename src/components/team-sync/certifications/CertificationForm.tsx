import React from 'react';
import { PlusCircle, XCircle, BadgeCheck, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
export interface CertificationField {
  id: string;
  name: string;
  type: string;
  issueDate: Date | undefined;
  expirationDate: Date | undefined;
  certificationId: string;
}
interface CertificationFormProps {
  certificationFields: CertificationField[];
  onAddField: () => void;
  onRemoveField: (id: string) => void;
  onFieldChange: (id: string, field: keyof CertificationField, value: any) => void;
  onSaveAll: () => void;
}
const CertificationForm: React.FC<CertificationFormProps> = ({
  certificationFields,
  onAddField,
  onRemoveField,
  onFieldChange,
  onSaveAll
}) => {
  return (
    <div className="bg-blue-50/40 rounded-lg border border-[#007bff]/20 p-4">
      <h3 className="text-lg font-medium mb-4 text-[#004aad]">Certification Details</h3>
      
      {certificationFields.map((field, index) => (
        <div key={field.id} className="mb-6 p-3 border border-gray-200 rounded-md bg-white">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-medium text-[#004aad]">Certification #{index + 1}</h4>
            {certificationFields.length > 1 && <Button variant="ghost" size="sm" onClick={() => onRemoveField(field.id)} className="h-8 w-8 p-0 text-red-500 hover:text-red-700">
                <XCircle className="h-5 w-5" />
                <span className="sr-only">Remove</span>
              </Button>}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
            <div>
              <Label htmlFor={`cert-name-${field.id}`} className="mb-1 block">
                Certification Name *
              </Label>
              <Input id={`cert-name-${field.id}`} value={field.name} onChange={e => onFieldChange(field.id, 'name', e.target.value)} placeholder="E.g., PMP, CISSP, AWS Solutions Architect" />
            </div>
            <div>
              <Label htmlFor={`cert-type-${field.id}`} className="mb-1 block">
                Certification Type
              </Label>
              <Input id={`cert-type-${field.id}`} value={field.type} onChange={e => onFieldChange(field.id, 'type', e.target.value)} placeholder="E.g., Professional, Technical, Industry" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
            <div>
              <Label htmlFor={`cert-id-${field.id}`} className="mb-1 block">
                Certification ID/Number
              </Label>
              <Input id={`cert-id-${field.id}`} value={field.certificationId} onChange={e => onFieldChange(field.id, 'certificationId', e.target.value)} placeholder="E.g., ABC-123456" />
            </div>
            <div>
              <Label className="mb-1 block">Issue Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !field.issueDate && "text-muted-foreground")}>
                    <Calendar className="mr-2 h-4 w-4" />
                    {field.issueDate ? format(field.issueDate, "PPP") : <span>Select date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent mode="single" selected={field.issueDate} onSelect={date => onFieldChange(field.id, 'issueDate', date)} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <div>
            <Label className="mb-1 block">Expiration Date (if applicable)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !field.expirationDate && "text-muted-foreground")}>
                  <Calendar className="mr-2 h-4 w-4" />
                  {field.expirationDate ? format(field.expirationDate, "PPP") : <span>Select date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent mode="single" selected={field.expirationDate} onSelect={date => onFieldChange(field.id, 'expirationDate', date)} initialFocus />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      ))}
      
      <div className="flex flex-col sm:flex-row gap-4 justify-between mt-4">
        {certificationFields.length < 10 && (
          <Button 
            type="button" 
            variant="outline" 
            onClick={onAddField} 
            className="bg-white border-[#007bff] text-[#007bff] hover:bg-[#007bff]/10"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            Add Another Certification
          </Button>
        )}
        
        <Button 
          type="button" 
          onClick={onSaveAll} 
          className="bg-[#004aad] hover:bg-[#007bff] text-white"
        >
          <BadgeCheck className="w-4 h-4 mr-2" />
          Save All Certifications
        </Button>
      </div>
      
      {certificationFields.length === 10 && (
        <p className="text-sm text-gray-500 mt-2">
          Maximum limit of 10 certifications reached.
        </p>
      )}
    </div>
  );
};
export default CertificationForm;
