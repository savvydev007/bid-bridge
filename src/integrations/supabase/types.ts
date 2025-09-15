export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      accounts: {
        Row: {
          account_id: string | null
          created_at: string
          id: number
          subscription_end_date: string | null
          subscription_plan: string | null
          subscription_start_date: string | null
          uploads_limit: number | null
          uploads_used: number | null
          user_id: string | null
        }
        Insert: {
          account_id?: string | null
          created_at?: string
          id?: number
          subscription_end_date?: string | null
          subscription_plan?: string | null
          subscription_start_date?: string | null
          uploads_limit?: number | null
          uploads_used?: number | null
          user_id?: string | null
        }
        Update: {
          account_id?: string | null
          created_at?: string
          id?: number
          subscription_end_date?: string | null
          subscription_plan?: string | null
          subscription_start_date?: string | null
          uploads_limit?: number | null
          uploads_used?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      bid_projects: {
        Row: {
          agency: string | null
          archived_at: string | null
          created_at: string
          deadline: string | null
          description: string | null
          id: string
          rfp_number: string | null
          status: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          agency?: string | null
          archived_at?: string | null
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          rfp_number?: string | null
          status?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agency?: string | null
          archived_at?: string | null
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          rfp_number?: string | null
          status?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      business_details: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          annual_revenue: string | null
          annual_revenue_goal: string | null
          business_email: string | null
          business_licenses: Json | null
          business_type: string | null
          cage_code: string | null
          certifications: Json | null
          city: string | null
          company_bio: string | null
          company_logo: string | null
          company_name: string
          company_overview: string | null
          company_overview_brand: string | null
          contact_person_email: string | null
          contact_person_linkedin: string | null
          contact_person_name: string | null
          contact_person_phone: string | null
          core_capabilities: string | null
          core_values: string | null
          created_at: string
          differentiators: string | null
          duns_number: string | null
          ein: string | null
          email_signature_company: string | null
          email_signature_email: string | null
          email_signature_name: string | null
          email_signature_phone: string | null
          email_signature_title: string | null
          formation_date: string | null
          full_time_employees: string | null
          id: string
          industry_focus: string[] | null
          insurance_details: Json | null
          mission_statement: string | null
          naics_codes: string[] | null
          other_industry: string | null
          part_time_employees: string | null
          past_performance: string | null
          phone_number: string | null
          product_images: Json | null
          products_offered: string | null
          psc_codes: string[] | null
          sam_gov_status: string | null
          sic_codes: string[] | null
          slogan_tagline: string | null
          social_facebook: string | null
          social_instagram: string | null
          social_linkedin: string | null
          social_twitter: string | null
          state: string | null
          target_audience: string | null
          uei: string | null
          updated_at: string
          user_id: string
          usp: string | null
          value_propositions: string | null
          vision_statement: string | null
          website_url: string | null
          zip_code: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          annual_revenue?: string | null
          annual_revenue_goal?: string | null
          business_email?: string | null
          business_licenses?: Json | null
          business_type?: string | null
          cage_code?: string | null
          certifications?: Json | null
          city?: string | null
          company_bio?: string | null
          company_logo?: string | null
          company_name: string
          company_overview?: string | null
          company_overview_brand?: string | null
          contact_person_email?: string | null
          contact_person_linkedin?: string | null
          contact_person_name?: string | null
          contact_person_phone?: string | null
          core_capabilities?: string | null
          core_values?: string | null
          created_at?: string
          differentiators?: string | null
          duns_number?: string | null
          ein?: string | null
          email_signature_company?: string | null
          email_signature_email?: string | null
          email_signature_name?: string | null
          email_signature_phone?: string | null
          email_signature_title?: string | null
          formation_date?: string | null
          full_time_employees?: string | null
          id?: string
          industry_focus?: string[] | null
          insurance_details?: Json | null
          mission_statement?: string | null
          naics_codes?: string[] | null
          other_industry?: string | null
          part_time_employees?: string | null
          past_performance?: string | null
          phone_number?: string | null
          product_images?: Json | null
          products_offered?: string | null
          psc_codes?: string[] | null
          sam_gov_status?: string | null
          sic_codes?: string[] | null
          slogan_tagline?: string | null
          social_facebook?: string | null
          social_instagram?: string | null
          social_linkedin?: string | null
          social_twitter?: string | null
          state?: string | null
          target_audience?: string | null
          uei?: string | null
          updated_at?: string
          user_id: string
          usp?: string | null
          value_propositions?: string | null
          vision_statement?: string | null
          website_url?: string | null
          zip_code?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          annual_revenue?: string | null
          annual_revenue_goal?: string | null
          business_email?: string | null
          business_licenses?: Json | null
          business_type?: string | null
          cage_code?: string | null
          certifications?: Json | null
          city?: string | null
          company_bio?: string | null
          company_logo?: string | null
          company_name?: string
          company_overview?: string | null
          company_overview_brand?: string | null
          contact_person_email?: string | null
          contact_person_linkedin?: string | null
          contact_person_name?: string | null
          contact_person_phone?: string | null
          core_capabilities?: string | null
          core_values?: string | null
          created_at?: string
          differentiators?: string | null
          duns_number?: string | null
          ein?: string | null
          email_signature_company?: string | null
          email_signature_email?: string | null
          email_signature_name?: string | null
          email_signature_phone?: string | null
          email_signature_title?: string | null
          formation_date?: string | null
          full_time_employees?: string | null
          id?: string
          industry_focus?: string[] | null
          insurance_details?: Json | null
          mission_statement?: string | null
          naics_codes?: string[] | null
          other_industry?: string | null
          part_time_employees?: string | null
          past_performance?: string | null
          phone_number?: string | null
          product_images?: Json | null
          products_offered?: string | null
          psc_codes?: string[] | null
          sam_gov_status?: string | null
          sic_codes?: string[] | null
          slogan_tagline?: string | null
          social_facebook?: string | null
          social_instagram?: string | null
          social_linkedin?: string | null
          social_twitter?: string | null
          state?: string | null
          target_audience?: string | null
          uei?: string | null
          updated_at?: string
          user_id?: string
          usp?: string | null
          value_propositions?: string | null
          vision_statement?: string | null
          website_url?: string | null
          zip_code?: string | null
        }
        Relationships: []
      }
      calendar_integrations: {
        Row: {
          access_token: string
          calendar_id: string | null
          created_at: string
          id: string
          is_active: boolean
          provider: string
          refresh_token: string
          token_expires_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token: string
          calendar_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          provider?: string
          refresh_token: string
          token_expires_at: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          calendar_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          provider?: string
          refresh_token?: string
          token_expires_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          created_by: string
          id: string
          is_group: boolean
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          is_group?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          is_group?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_participants: {
        Row: {
          conversation_id: string
          id: string
          joined_at: string
          user_id: string
        }
        Insert: {
          conversation_id: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_document_attachments: {
        Row: {
          created_at: string
          document_id: string
          document_name: string
          email_log_id: string
          file_size: number
          id: string
        }
        Insert: {
          created_at?: string
          document_id: string
          document_name: string
          email_log_id: string
          file_size: number
          id?: string
        }
        Update: {
          created_at?: string
          document_id?: string
          document_name?: string
          email_log_id?: string
          file_size?: number
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_document_attachments_email_log_id_fkey"
            columns: ["email_log_id"]
            isOneToOne: false
            referencedRelation: "email_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          created_at: string
          delivery_method: string
          error_message: string | null
          id: string
          message: string | null
          recipients: string[]
          sent_at: string
          status: string
          subject: string
          user_id: string
        }
        Insert: {
          created_at?: string
          delivery_method: string
          error_message?: string | null
          id?: string
          message?: string | null
          recipients: string[]
          sent_at?: string
          status?: string
          subject: string
          user_id: string
        }
        Update: {
          created_at?: string
          delivery_method?: string
          error_message?: string | null
          id?: string
          message?: string | null
          recipients?: string[]
          sent_at?: string
          status?: string
          subject?: string
          user_id?: string
        }
        Relationships: []
      }
      goal_action_plans: {
        Row: {
          bid_project_id: string | null
          created_at: string | null
          document_id: string | null
          generated_data: Json
          generation_date: string | null
          id: string
          status: string
          updated_at: string | null
        }
        Insert: {
          bid_project_id?: string | null
          created_at?: string | null
          document_id?: string | null
          generated_data: Json
          generation_date?: string | null
          id?: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          bid_project_id?: string | null
          created_at?: string | null
          document_id?: string | null
          generated_data?: Json
          generation_date?: string | null
          id?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goal_action_plans_bid_project_id_fkey"
            columns: ["bid_project_id"]
            isOneToOne: false
            referencedRelation: "bid_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goal_action_plans_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_bank_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_bank_documents: {
        Row: {
          bid_project_id: string | null
          created_at: string
          document_label: string | null
          document_type: string
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          is_main_document: boolean | null
          keywords: Json | null
          updated_at: string
          user_id: string
        }
        Insert: {
          bid_project_id?: string | null
          created_at?: string
          document_label?: string | null
          document_type: string
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          is_main_document?: boolean | null
          keywords?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bid_project_id?: string | null
          created_at?: string
          document_label?: string | null
          document_type?: string
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          is_main_document?: boolean | null
          keywords?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_bank_documents_bid_project_id_fkey"
            columns: ["bid_project_id"]
            isOneToOne: false
            referencedRelation: "bid_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      login_history: {
        Row: {
          device_info: Json | null
          failure_reason: string | null
          id: string
          ip_address: string | null
          location: string | null
          login_time: string
          success: boolean
          user_id: string | null
        }
        Insert: {
          device_info?: Json | null
          failure_reason?: string | null
          id?: string
          ip_address?: string | null
          location?: string | null
          login_time?: string
          success?: boolean
          user_id?: string | null
        }
        Update: {
          device_info?: Json | null
          failure_reason?: string | null
          id?: string
          ip_address?: string | null
          location?: string | null
          login_time?: string
          success?: boolean
          user_id?: string | null
        }
        Relationships: []
      }
      meeting_participants: {
        Row: {
          created_at: string
          email: string
          id: string
          meeting_id: string
          response: string | null
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          meeting_id: string
          response?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          meeting_id?: string
          response?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_participants_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "scheduled_meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_room_participants: {
        Row: {
          id: string
          is_audio_enabled: boolean
          is_video_enabled: boolean
          joined_at: string
          left_at: string | null
          participant_id: string
          participant_name: string
          room_id: string
        }
        Insert: {
          id?: string
          is_audio_enabled?: boolean
          is_video_enabled?: boolean
          joined_at?: string
          left_at?: string | null
          participant_id: string
          participant_name: string
          room_id: string
        }
        Update: {
          id?: string
          is_audio_enabled?: boolean
          is_video_enabled?: boolean
          joined_at?: string
          left_at?: string | null
          participant_id?: string
          participant_name?: string
          room_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_room_participants_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "meeting_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_rooms: {
        Row: {
          created_at: string
          host_id: string
          id: string
          is_active: boolean
          is_recording: boolean
          meeting_id: string
          participant_count: number
          room_url: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          host_id: string
          id: string
          is_active?: boolean
          is_recording?: boolean
          meeting_id: string
          participant_count?: number
          room_url: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          host_id?: string
          id?: string
          is_active?: boolean
          is_recording?: boolean
          meeting_id?: string
          participant_count?: number
          room_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_rooms_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "scheduled_meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_users: {
        Row: {
          acc_number: string | null
          company_name: string | null
          created_at: string
          created_by: string | null
          display_name_preference: string | null
          email: string
          full_name: string
          id: string
          last_login: string | null
          mfa_enabled: boolean
          phone: string | null
          role: string
          status: string
          theme_preference: string | null
          timezone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          acc_number?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          display_name_preference?: string | null
          email: string
          full_name: string
          id?: string
          last_login?: string | null
          mfa_enabled?: boolean
          phone?: string | null
          role?: string
          status?: string
          theme_preference?: string | null
          timezone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          acc_number?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          display_name_preference?: string | null
          email?: string
          full_name?: string
          id?: string
          last_login?: string | null
          mfa_enabled?: boolean
          phone?: string | null
          role?: string
          status?: string
          theme_preference?: string | null
          timezone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_assignments: {
        Row: {
          created_at: string
          id: string
          project_id: string
          role: string | null
          team_member_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          role?: string | null
          team_member_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          role?: string | null
          team_member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_assignments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_assignments_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      project_sync: {
        Row: {
          agency_feedback: string | null
          assigned_team_members: string[] | null
          award_date: string | null
          awarded_amount: string | null
          bid_status: string
          bid_type: string
          client_contact_email: string | null
          client_contact_name: string | null
          client_contact_phone: string | null
          contract_end_date: string | null
          contract_start_date: string | null
          created_at: string
          debriefing_notes: string | null
          estimated_value: string | null
          funding_source: string | null
          id: string
          issuing_agency: string | null
          location: string | null
          notes: string | null
          outcome: string | null
          pre_bid_conference_date: string | null
          project_lead: string | null
          project_name: string
          self_evaluation: string | null
          solicitation_id: string | null
          subcontractors: string | null
          submission_address_portal: string | null
          submission_deadline: string | null
          tags: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          agency_feedback?: string | null
          assigned_team_members?: string[] | null
          award_date?: string | null
          awarded_amount?: string | null
          bid_status?: string
          bid_type?: string
          client_contact_email?: string | null
          client_contact_name?: string | null
          client_contact_phone?: string | null
          contract_end_date?: string | null
          contract_start_date?: string | null
          created_at?: string
          debriefing_notes?: string | null
          estimated_value?: string | null
          funding_source?: string | null
          id?: string
          issuing_agency?: string | null
          location?: string | null
          notes?: string | null
          outcome?: string | null
          pre_bid_conference_date?: string | null
          project_lead?: string | null
          project_name: string
          self_evaluation?: string | null
          solicitation_id?: string | null
          subcontractors?: string | null
          submission_address_portal?: string | null
          submission_deadline?: string | null
          tags?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agency_feedback?: string | null
          assigned_team_members?: string[] | null
          award_date?: string | null
          awarded_amount?: string | null
          bid_status?: string
          bid_type?: string
          client_contact_email?: string | null
          client_contact_name?: string | null
          client_contact_phone?: string | null
          contract_end_date?: string | null
          contract_start_date?: string | null
          created_at?: string
          debriefing_notes?: string | null
          estimated_value?: string | null
          funding_source?: string | null
          id?: string
          issuing_agency?: string | null
          location?: string | null
          notes?: string | null
          outcome?: string | null
          pre_bid_conference_date?: string | null
          project_lead?: string | null
          project_name?: string
          self_evaluation?: string | null
          solicitation_id?: string | null
          subcontractors?: string | null
          submission_address_portal?: string | null
          submission_deadline?: string | null
          tags?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_sync_assignments: {
        Row: {
          assigned_at: string
          id: string
          project_sync_id: string
          team_member_id: string
        }
        Insert: {
          assigned_at?: string
          id?: string
          project_sync_id: string
          team_member_id: string
        }
        Update: {
          assigned_at?: string
          id?: string
          project_sync_id?: string
          team_member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_sync_assignments_project_sync_id_fkey"
            columns: ["project_sync_id"]
            isOneToOne: false
            referencedRelation: "project_sync"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_sync_assignments_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      project_sync_documents: {
        Row: {
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          project_sync_id: string
          uploaded_at: string
        }
        Insert: {
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          project_sync_id: string
          uploaded_at?: string
        }
        Update: {
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          project_sync_id?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_sync_documents_project_sync_id_fkey"
            columns: ["project_sync_id"]
            isOneToOne: false
            referencedRelation: "project_sync"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          description: string | null
          duties: string | null
          end_date: string | null
          id: string
          location: string | null
          name: string
          notes: string | null
          roles: string | null
          start_date: string | null
          status: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          duties?: string | null
          end_date?: string | null
          id?: string
          location?: string | null
          name: string
          notes?: string | null
          roles?: string | null
          start_date?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duties?: string | null
          end_date?: string | null
          id?: string
          location?: string | null
          name?: string
          notes?: string | null
          roles?: string | null
          start_date?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      risk_scenarios: {
        Row: {
          assigned_to_team: boolean | null
          challenges: string[] | null
          contract_value: string | null
          created_at: string
          description: string | null
          difficulty: string
          expected_outcomes: string[] | null
          id: string
          industry_naics: string | null
          is_template: boolean | null
          issuing_agency: string | null
          lead_email: string | null
          lead_name: string | null
          lead_role: string | null
          lead_title: string | null
          mitigation_plan: Json | null
          outcome_rating: string | null
          proposal_submitted: boolean | null
          reference_docs: Json | null
          rfp_link: string | null
          scenario_type: string
          solicitation_number: string | null
          solicitation_type: string | null
          status: string
          submission_deadline: string | null
          tags: string[] | null
          template_category: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assigned_to_team?: boolean | null
          challenges?: string[] | null
          contract_value?: string | null
          created_at?: string
          description?: string | null
          difficulty: string
          expected_outcomes?: string[] | null
          id?: string
          industry_naics?: string | null
          is_template?: boolean | null
          issuing_agency?: string | null
          lead_email?: string | null
          lead_name?: string | null
          lead_role?: string | null
          lead_title?: string | null
          mitigation_plan?: Json | null
          outcome_rating?: string | null
          proposal_submitted?: boolean | null
          reference_docs?: Json | null
          rfp_link?: string | null
          scenario_type: string
          solicitation_number?: string | null
          solicitation_type?: string | null
          status?: string
          submission_deadline?: string | null
          tags?: string[] | null
          template_category?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to_team?: boolean | null
          challenges?: string[] | null
          contract_value?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string
          expected_outcomes?: string[] | null
          id?: string
          industry_naics?: string | null
          is_template?: boolean | null
          issuing_agency?: string | null
          lead_email?: string | null
          lead_name?: string | null
          lead_role?: string | null
          lead_title?: string | null
          mitigation_plan?: Json | null
          outcome_rating?: string | null
          proposal_submitted?: boolean | null
          reference_docs?: Json | null
          rfp_link?: string | null
          scenario_type?: string
          solicitation_number?: string | null
          solicitation_type?: string | null
          status?: string
          submission_deadline?: string | null
          tags?: string[] | null
          template_category?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sbir_grant_details: {
        Row: {
          created_at: string | null
          details: Json
          document_id: string | null
          id: string
          project_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          details: Json
          document_id?: string | null
          id?: string
          project_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          details?: Json
          document_id?: string | null
          id?: string
          project_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sbir_grant_details_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_bank_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sbir_grant_details_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "bid_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_meetings: {
        Row: {
          attendees: Json | null
          created_at: string
          description: string | null
          end_time: string
          google_event_id: string | null
          id: string
          is_recurring: boolean
          meeting_link: string | null
          recurrence_rule: string | null
          start_time: string
          status: string
          timezone: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          attendees?: Json | null
          created_at?: string
          description?: string | null
          end_time: string
          google_event_id?: string | null
          id?: string
          is_recurring?: boolean
          meeting_link?: string | null
          recurrence_rule?: string | null
          start_time: string
          status?: string
          timezone?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendees?: Json | null
          created_at?: string
          description?: string | null
          end_time?: string
          google_event_id?: string | null
          id?: string
          is_recurring?: boolean
          meeting_link?: string | null
          recurrence_rule?: string | null
          start_time?: string
          status?: string
          timezone?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      skills: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      smart_match_documents: {
        Row: {
          content: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          updated_at: string
          uploaded_at: string
          user_id: string
        }
        Insert: {
          content?: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          updated_at?: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          updated_at?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      smart_match_profiles: {
        Row: {
          certifications: string[] | null
          company_description: string | null
          created_at: string
          id: string
          naics_codes: string[] | null
          preferred_locations: string[] | null
          services_offered: string | null
          updated_at: string
          user_id: string
          work_type: string | null
        }
        Insert: {
          certifications?: string[] | null
          company_description?: string | null
          created_at?: string
          id?: string
          naics_codes?: string[] | null
          preferred_locations?: string[] | null
          services_offered?: string | null
          updated_at?: string
          user_id: string
          work_type?: string | null
        }
        Update: {
          certifications?: string[] | null
          company_description?: string | null
          created_at?: string
          id?: string
          naics_codes?: string[] | null
          preferred_locations?: string[] | null
          services_offered?: string | null
          updated_at?: string
          user_id?: string
          work_type?: string | null
        }
        Relationships: []
      }
      smart_summaries: {
        Row: {
          bid_project_id: string | null
          cleaned_text: string | null
          created_at: string | null
          document_id: string | null
          id: string
          summary_data: Json
          updated_at: string | null
        }
        Insert: {
          bid_project_id?: string | null
          cleaned_text?: string | null
          created_at?: string | null
          document_id?: string | null
          id?: string
          summary_data?: Json
          updated_at?: string | null
        }
        Update: {
          bid_project_id?: string | null
          cleaned_text?: string | null
          created_at?: string | null
          document_id?: string | null
          id?: string
          summary_data?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smart_summaries_bid_project_id_fkey"
            columns: ["bid_project_id"]
            isOneToOne: false
            referencedRelation: "bid_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_summaries_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_bank_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_summary_jobs: {
        Row: {
          categories: Json
          document_id: string | null
          error: string | null
          id: string
          progress: number
          project_id: string | null
          result: Json | null
          started_at: string
          status: string
          updated_at: string
        }
        Insert: {
          categories?: Json
          document_id?: string | null
          error?: string | null
          id?: string
          progress?: number
          project_id?: string | null
          result?: Json | null
          started_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          categories?: Json
          document_id?: string | null
          error?: string | null
          id?: string
          progress?: number
          project_id?: string | null
          result?: Json | null
          started_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "smart_summary_jobs_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_bank_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "smart_summary_jobs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "bid_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitation_details: {
        Row: {
          created_at: string | null
          details: Json
          document_id: string | null
          id: string
          project_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          details: Json
          document_id?: string | null
          id?: string
          project_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          details?: Json
          document_id?: string | null
          id?: string
          project_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "solicitation_details_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_bank_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitation_details_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "bid_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          stripe_customer_id: string | null
          subscribed: boolean
          subscription_end: string | null
          subscription_tier: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      subscription_limits: {
        Row: {
          created_at: string
          id: string
          projects_limit: number
          projects_used: number
          updated_at: string
          uploads_limit: number
          uploads_used: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          projects_limit?: number
          projects_used?: number
          updated_at?: string
          uploads_limit?: number
          uploads_used?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          projects_limit?: number
          projects_used?: number
          updated_at?: string
          uploads_limit?: number
          uploads_used?: number
          user_id?: string
        }
        Relationships: []
      }
      subscription_tiers: {
        Row: {
          created_at: string | null
          currency: string | null
          id: string
          max_analyzed_rfps: number
          max_bid_matches: number
          max_storage_mb: number
          max_users: number
          name: string
          permission: string
          price_monthly_cents: number
        }
        Insert: {
          created_at?: string | null
          currency?: string | null
          id?: string
          max_analyzed_rfps: number
          max_bid_matches: number
          max_storage_mb: number
          max_users: number
          name: string
          permission?: string
          price_monthly_cents: number
        }
        Update: {
          created_at?: string | null
          currency?: string | null
          id?: string
          max_analyzed_rfps?: number
          max_bid_matches?: number
          max_storage_mb?: number
          max_users?: number
          name?: string
          permission?: string
          price_monthly_cents?: number
        }
        Relationships: []
      }
      task_assignments: {
        Row: {
          created_at: string
          id: string
          task_id: string
          team_member_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          task_id: string
          team_member_id: string
        }
        Update: {
          created_at?: string
          id?: string
          task_id?: string
          team_member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_assignments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_assignments_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      task_categories: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          name: string
          user_id: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          name: string
          user_id?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      task_comments: {
        Row: {
          comment: string
          created_at: string
          id: string
          task_id: string
          user_id: string
        }
        Insert: {
          comment: string
          created_at?: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_comments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assignees: Json | null
          category: Json | null
          created_at: string
          created_by: string | null
          dependencies: Json | null
          description: string | null
          due_date: string | null
          goals: string | null
          id: string
          name: string
          priority: string | null
          progress: number | null
          project_id: string | null
          status: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          assignees?: Json | null
          category?: Json | null
          created_at?: string
          created_by?: string | null
          dependencies?: Json | null
          description?: string | null
          due_date?: string | null
          goals?: string | null
          id?: string
          name: string
          priority?: string | null
          progress?: number | null
          project_id?: string | null
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          assignees?: Json | null
          category?: Json | null
          created_at?: string
          created_by?: string | null
          dependencies?: Json | null
          description?: string | null
          due_date?: string | null
          goals?: string | null
          id?: string
          name?: string
          priority?: string | null
          progress?: number | null
          project_id?: string | null
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      team_member_availability: {
        Row: {
          all_day: boolean | null
          created_at: string
          end_date: string
          id: string
          start_date: string
          team_member_id: string
          updated_at: string
        }
        Insert: {
          all_day?: boolean | null
          created_at?: string
          end_date: string
          id?: string
          start_date: string
          team_member_id: string
          updated_at?: string
        }
        Update: {
          all_day?: boolean | null
          created_at?: string
          end_date?: string
          id?: string
          start_date?: string
          team_member_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_member_availability_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      team_member_certifications: {
        Row: {
          certification_id: string | null
          created_at: string
          expiration_date: string | null
          file_url: string | null
          id: string
          issue_date: string | null
          name: string
          team_member_id: string
          type: string | null
          updated_at: string
        }
        Insert: {
          certification_id?: string | null
          created_at?: string
          expiration_date?: string | null
          file_url?: string | null
          id?: string
          issue_date?: string | null
          name: string
          team_member_id: string
          type?: string | null
          updated_at?: string
        }
        Update: {
          certification_id?: string | null
          created_at?: string
          expiration_date?: string | null
          file_url?: string | null
          id?: string
          issue_date?: string | null
          name?: string
          team_member_id?: string
          type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_member_certifications_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      team_member_clearances: {
        Row: {
          clearance_level: string
          created_at: string
          expiration_date: string | null
          id: string
          issue_date: string | null
          team_member_id: string
          updated_at: string
        }
        Insert: {
          clearance_level: string
          created_at?: string
          expiration_date?: string | null
          id?: string
          issue_date?: string | null
          team_member_id: string
          updated_at?: string
        }
        Update: {
          clearance_level?: string
          created_at?: string
          expiration_date?: string | null
          id?: string
          issue_date?: string | null
          team_member_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_member_clearances_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      team_member_documents: {
        Row: {
          created_at: string
          document_name: string
          document_type: string
          file_url: string
          id: string
          team_member_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          document_name: string
          document_type: string
          file_url: string
          id?: string
          team_member_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          document_name?: string
          document_type?: string
          file_url?: string
          id?: string
          team_member_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_member_documents_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      team_member_skills: {
        Row: {
          created_at: string
          id: string
          skill_id: string
          team_member_id: string
          years_experience: string
        }
        Insert: {
          created_at?: string
          id?: string
          skill_id: string
          team_member_id: string
          years_experience: string
        }
        Update: {
          created_at?: string
          id?: string
          skill_id?: string
          team_member_id?: string
          years_experience?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_member_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_member_skills_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          assigned_projects: Json | null
          bio: string | null
          company_name: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          linkedin_profile: string | null
          phone_number: string | null
          profile_picture_url: string | null
          role: string
          security_clearance: string | null
          updated_at: string
          user_id: string
          years_experience: string | null
        }
        Insert: {
          assigned_projects?: Json | null
          bio?: string | null
          company_name?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          linkedin_profile?: string | null
          phone_number?: string | null
          profile_picture_url?: string | null
          role: string
          security_clearance?: string | null
          updated_at?: string
          user_id: string
          years_experience?: string | null
        }
        Update: {
          assigned_projects?: Json | null
          bio?: string | null
          company_name?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          linkedin_profile?: string | null
          phone_number?: string | null
          profile_picture_url?: string | null
          role?: string
          security_clearance?: string | null
          updated_at?: string
          user_id?: string
          years_experience?: string | null
        }
        Relationships: []
      }
      user_activity_log: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_activity_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "organization_users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profiles: {
        Row: {
          acc_number: string | null
          company_name: string | null
          created_at: string | null
          display_name_preference: string | null
          full_name: string | null
          id: string
          phone: string | null
          subscription_tier_id: string | null
          theme_preference: string | null
          timezone: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          acc_number?: string | null
          company_name?: string | null
          created_at?: string | null
          display_name_preference?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          subscription_tier_id?: string | null
          theme_preference?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          acc_number?: string | null
          company_name?: string | null
          created_at?: string | null
          display_name_preference?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          subscription_tier_id?: string | null
          theme_preference?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_profiles_subscription_tier_id_fkey"
            columns: ["subscription_tier_id"]
            isOneToOne: false
            referencedRelation: "subscription_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          browser_info: Json | null
          created_at: string
          device_info: Json | null
          id: string
          ip_address: string | null
          is_active: boolean
          last_activity: string
          location: string | null
          session_token: string
          user_id: string
        }
        Insert: {
          browser_info?: Json | null
          created_at?: string
          device_info?: Json | null
          id?: string
          ip_address?: string | null
          is_active?: boolean
          last_activity?: string
          location?: string | null
          session_token: string
          user_id: string
        }
        Update: {
          browser_info?: Json | null
          created_at?: string
          device_info?: Json | null
          id?: string
          ip_address?: string | null
          is_active?: boolean
          last_activity?: string
          location?: string | null
          session_token?: string
          user_id?: string
        }
        Relationships: []
      }
      vendor_documents: {
        Row: {
          description: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          name: string
          type: string
          uploaded_at: string
          user_id: string
        }
        Insert: {
          description?: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          name: string
          type: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          description?: string | null
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          name?: string
          type?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      archive_old_projects: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      custom_access_token_hook: {
        Args: { event: Json }
        Returns: Json
      }
      generate_account_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_unique_admin_acc_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_unique_user_acc_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_subscription_limits_safe: {
        Args: { user_uuid: string }
        Returns: {
          projects_limit: number
          projects_used: number
          uploads_limit: number
          uploads_used: number
        }[]
      }
      has_role: {
        Args:
          | { _user_id: string; _role: Database["public"]["Enums"]["app_role"] }
          | { _user_id: string; _role: string }
        Returns: boolean
      }
      increment_projects_used: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      increment_uploads_used: {
        Args: { account_id: string }
        Returns: undefined
      }
      is_conversation_participant: {
        Args: { conversation_uuid: string; user_uuid: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "manager"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "manager"],
    },
  },
} as const
