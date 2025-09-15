
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { FormValues } from '@/types/business-details';

interface BrandingFieldsSectionProps {
  form: UseFormReturn<FormValues>;
}

const BrandingFieldsSection: React.FC<BrandingFieldsSectionProps> = ({ form }) => {
  return (
    <div className="space-y-6">
      {/* Slogan or Tagline */}
      <FormField
        control={form.control}
        name="slogan_tagline"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Slogan or Tagline</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., 'Innovation delivered. Excellence guaranteed.' or 'Building tomorrow's infrastructure today.'"
                className="min-h-[80px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Mission Statement */}
      <FormField
        control={form.control}
        name="mission_statement"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Mission Statement</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., 'Our mission is to deliver cutting-edge technology solutions that empower government agencies to serve citizens more effectively while maintaining the highest standards of security and compliance.'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Vision Statement */}
      <FormField
        control={form.control}
        name="vision_statement"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Vision Statement</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., 'To be the leading partner for government agencies seeking innovative, reliable, and secure solutions that transform how they operate and serve the public.'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Target Audience */}
      <FormField
        control={form.control}
        name="target_audience"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Target Audience</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., 'Federal agencies, state and local governments, educational institutions, and defense contractors seeking technology modernization, cybersecurity solutions, and digital transformation services.'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Value Propositions */}
      <FormField
        control={form.control}
        name="value_propositions"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Value Propositions</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., '• 99.9% uptime guarantee with 24/7 support • 40% faster implementation than industry average • Security clearance team available • Cost savings of 25-30% through process optimization • Proven track record with 150+ successful government projects'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Company Overview */}
      <FormField
        control={form.control}
        name="company_overview_brand"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Company Overview</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., 'Founded in 2010, TechSolutions Inc. is a certified 8(a) small business specializing in cloud migration, cybersecurity, and IT modernization for government clients. With offices in Washington D.C. and Austin, we have successfully delivered over $50M in contracts while maintaining Top Secret clearance capabilities.'"
                className="min-h-[150px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Core Capabilities / Solutions */}
      <FormField
        control={form.control}
        name="core_capabilities"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Core Capabilities / Solutions</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., '• Cloud Infrastructure & Migration (AWS, Azure, GovCloud) • Cybersecurity & Compliance (FedRAMP, FISMA, NIST) • Software Development & Integration • Data Analytics & Business Intelligence • IT Consulting & Strategy • Network Engineering & Management'"
                className="min-h-[150px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Differentiators */}
      <FormField
        control={form.control}
        name="differentiators"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Differentiators</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., '• Only 8(a) certified company in region with Top Secret clearance • Agile development methodology reduces delivery time by 40% • Dedicated government liaison with 20+ years federal experience • Post-implementation support included at no extra cost • Veterans-owned business with deep understanding of government needs'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Products Offered */}
      <FormField
        control={form.control}
        name="products_offered"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Products Offered</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., '• SecureGov Cloud Platform (FedRAMP authorized) • CyberWatch Monitoring Suite • DataBridge Integration Software • Mobile Government Apps • Training & Certification Programs • 24/7 Help Desk Services'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Core Values */}
      <FormField
        control={form.control}
        name="core_values"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Core Values</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., '• Integrity: We operate with transparency and honesty in all interactions • Excellence: We deliver superior solutions that exceed expectations • Security: We prioritize data protection and compliance in everything we do • Innovation: We embrace new technologies to solve complex challenges • Service: We are dedicated to supporting those who serve our nation'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Unique Selling Proposition (USP) */}
      <FormField
        control={form.control}
        name="usp"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Unique Selling Proposition (USP)</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., 'The only 8(a) certified technology firm that combines Top Secret clearance capabilities with agile development, delivering secure government solutions 40% faster than traditional contractors while maintaining 99.9% uptime.'"
                className="min-h-[120px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Past Performance / Clients */}
      <FormField
        control={form.control}
        name="past_performance"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-base font-medium">Past Performance / Clients</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., '• Department of Defense: $2.5M cloud migration project (2022-2024) • Department of Education: $1.8M student information system (2021-2023) • City of Austin: $900K cybersecurity implementation (2023) • VA Medical Center: $1.2M telemedicine platform (2020-2022) • 98% on-time delivery rate across 150+ projects'"
                className="min-h-[150px] resize-y"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default BrandingFieldsSection;
