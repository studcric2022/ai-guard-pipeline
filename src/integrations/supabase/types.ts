export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      anomaly_logs: {
        Row: {
          confidence: number
          dst_ip: unknown | null
          flow_id: string
          id: string
          is_anomaly: boolean
          model_id: string | null
          packet_length: number | null
          pipeline: string
          prediction: string
          processed_at: string
          protocol: string | null
          raw_log_data: Json | null
          src_ip: unknown | null
          stage: string
          timestamp: string
          user_id: string
        }
        Insert: {
          confidence: number
          dst_ip?: unknown | null
          flow_id: string
          id?: string
          is_anomaly?: boolean
          model_id?: string | null
          packet_length?: number | null
          pipeline: string
          prediction: string
          processed_at?: string
          protocol?: string | null
          raw_log_data?: Json | null
          src_ip?: unknown | null
          stage: string
          timestamp: string
          user_id: string
        }
        Update: {
          confidence?: number
          dst_ip?: unknown | null
          flow_id?: string
          id?: string
          is_anomaly?: boolean
          model_id?: string | null
          packet_length?: number | null
          pipeline?: string
          prediction?: string
          processed_at?: string
          protocol?: string | null
          raw_log_data?: Json | null
          src_ip?: unknown | null
          stage?: string
          timestamp?: string
          user_id?: string
        }
        Relationships: []
      }
      attendance: {
        Row: {
          check_in_time: string | null
          check_out_time: string | null
          created_at: string
          date: string
          employee_id: string
          id: string
          is_half_day: boolean
          is_present: boolean
          leave_type: string | null
          notes: string | null
          total_hours: number | null
          updated_at: string
        }
        Insert: {
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          date: string
          employee_id: string
          id?: string
          is_half_day?: boolean
          is_present?: boolean
          leave_type?: string | null
          notes?: string | null
          total_hours?: number | null
          updated_at?: string
        }
        Update: {
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          date?: string
          employee_id?: string
          id?: string
          is_half_day?: boolean
          is_present?: boolean
          leave_type?: string | null
          notes?: string | null
          total_hours?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: unknown | null
          new_values: Json | null
          old_values: Json | null
          record_id: string | null
          table_name: string
          user_agent: string | null
          user_id: string
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: unknown | null
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: unknown | null
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      datasets: {
        Row: {
          created_at: string
          dataset_type: string
          feature_count: number | null
          file_path: string
          file_size: number
          id: string
          name: string
          preprocessing_config: Json | null
          preprocessing_status: string
          record_count: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          dataset_type: string
          feature_count?: number | null
          file_path: string
          file_size: number
          id?: string
          name: string
          preprocessing_config?: Json | null
          preprocessing_status?: string
          record_count?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dataset_type?: string
          feature_count?: number | null
          file_path?: string
          file_size?: number
          id?: string
          name?: string
          preprocessing_config?: Json | null
          preprocessing_status?: string
          record_count?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      elk_configs: {
        Row: {
          api_key_hash: string | null
          created_at: string
          elasticsearch_url: string
          id: string
          index_pattern: string
          is_active: boolean
          kibana_url: string | null
          logstash_url: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          api_key_hash?: string | null
          created_at?: string
          elasticsearch_url: string
          id?: string
          index_pattern?: string
          is_active?: boolean
          kibana_url?: string | null
          logstash_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key_hash?: string | null
          created_at?: string
          elasticsearch_url?: string
          id?: string
          index_pattern?: string
          is_active?: boolean
          kibana_url?: string | null
          logstash_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employees: {
        Row: {
          aadhaar_number: string | null
          address: string | null
          bank_account_number: string | null
          bank_ifsc_code: string | null
          bank_name: string | null
          base_salary: number
          created_at: string
          date_of_birth: string | null
          date_of_joining: string
          department: string | null
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          employee_id: string
          employment_status: Database["public"]["Enums"]["employment_status"]
          full_name: string
          id: string
          job_title: string
          location_id: string
          pan_number: string | null
          phone: string | null
          supervisor_id: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          aadhaar_number?: string | null
          address?: string | null
          bank_account_number?: string | null
          bank_ifsc_code?: string | null
          bank_name?: string | null
          base_salary: number
          created_at?: string
          date_of_birth?: string | null
          date_of_joining: string
          department?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          employee_id: string
          employment_status?: Database["public"]["Enums"]["employment_status"]
          full_name: string
          id?: string
          job_title: string
          location_id: string
          pan_number?: string | null
          phone?: string | null
          supervisor_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          aadhaar_number?: string | null
          address?: string | null
          bank_account_number?: string | null
          bank_ifsc_code?: string | null
          bank_name?: string | null
          base_salary?: number
          created_at?: string
          date_of_birth?: string | null
          date_of_joining?: string
          department?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          employee_id?: string
          employment_status?: Database["public"]["Enums"]["employment_status"]
          full_name?: string
          id?: string
          job_title?: string
          location_id?: string
          pan_number?: string | null
          phone?: string | null
          supervisor_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_supervisor_id_fkey"
            columns: ["supervisor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      github_repositories: {
        Row: {
          clone_url: string
          created_at: string
          default_branch: string | null
          description: string | null
          full_name: string
          github_created_at: string | null
          github_id: number
          github_updated_at: string | null
          has_actions: boolean
          html_url: string
          id: string
          language: string | null
          name: string
          private: boolean
          topics: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          clone_url: string
          created_at?: string
          default_branch?: string | null
          description?: string | null
          full_name: string
          github_created_at?: string | null
          github_id: number
          github_updated_at?: string | null
          has_actions?: boolean
          html_url: string
          id?: string
          language?: string | null
          name: string
          private?: boolean
          topics?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          clone_url?: string
          created_at?: string
          default_branch?: string | null
          description?: string | null
          full_name?: string
          github_created_at?: string | null
          github_id?: number
          github_updated_at?: string | null
          has_actions?: boolean
          html_url?: string
          id?: string
          language?: string | null
          name?: string
          private?: boolean
          topics?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      github_workflow_runs: {
        Row: {
          actor_login: string
          branch: string
          commit_message: string | null
          commit_sha: string
          conclusion: string | null
          created_at: string
          github_run_id: number
          id: string
          repository_id: string
          run_completed_at: string | null
          run_number: number
          run_started_at: string | null
          status: string
          updated_at: string
          user_id: string
          workflow_id: number
          workflow_name: string
        }
        Insert: {
          actor_login: string
          branch: string
          commit_message?: string | null
          commit_sha: string
          conclusion?: string | null
          created_at?: string
          github_run_id: number
          id?: string
          repository_id: string
          run_completed_at?: string | null
          run_number: number
          run_started_at?: string | null
          status: string
          updated_at?: string
          user_id: string
          workflow_id: number
          workflow_name: string
        }
        Update: {
          actor_login?: string
          branch?: string
          commit_message?: string | null
          commit_sha?: string
          conclusion?: string | null
          created_at?: string
          github_run_id?: number
          id?: string
          repository_id?: string
          run_completed_at?: string | null
          run_number?: number
          run_started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          workflow_id?: number
          workflow_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "github_workflow_runs_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: false
            referencedRelation: "github_repositories"
            referencedColumns: ["id"]
          },
        ]
      }
      grafana_configs: {
        Row: {
          api_key_hash: string
          created_at: string
          dashboard_config: Json | null
          dashboard_id: string | null
          grafana_url: string
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          api_key_hash: string
          created_at?: string
          dashboard_config?: Json | null
          dashboard_id?: string | null
          grafana_url: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key_hash?: string
          created_at?: string
          dashboard_config?: Json | null
          dashboard_id?: string | null
          grafana_url?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jenkins_configs: {
        Row: {
          api_token_hash: string
          created_at: string
          id: string
          is_active: boolean
          jenkins_url: string
          last_sync_at: string | null
          project_name: string
          updated_at: string
          user_id: string
          username: string
          webhook_enabled: boolean
        }
        Insert: {
          api_token_hash: string
          created_at?: string
          id?: string
          is_active?: boolean
          jenkins_url: string
          last_sync_at?: string | null
          project_name: string
          updated_at?: string
          user_id: string
          username: string
          webhook_enabled?: boolean
        }
        Update: {
          api_token_hash?: string
          created_at?: string
          id?: string
          is_active?: boolean
          jenkins_url?: string
          last_sync_at?: string | null
          project_name?: string
          updated_at?: string
          user_id?: string
          username?: string
          webhook_enabled?: boolean
        }
        Relationships: []
      }
      locations: {
        Row: {
          address: string | null
          city: string | null
          country: string | null
          created_at: string
          id: string
          name: string
          state: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          name: string
          state?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          name?: string
          state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ml_models: {
        Row: {
          architecture: Json
          created_at: string
          id: string
          is_active: boolean
          model_file_path: string | null
          model_type: string
          name: string
          performance_metrics: Json | null
          training_config: Json | null
          training_dataset_id: string | null
          training_status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          architecture: Json
          created_at?: string
          id?: string
          is_active?: boolean
          model_file_path?: string | null
          model_type?: string
          name: string
          performance_metrics?: Json | null
          training_config?: Json | null
          training_dataset_id?: string | null
          training_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          architecture?: Json
          created_at?: string
          id?: string
          is_active?: boolean
          model_file_path?: string | null
          model_type?: string
          name?: string
          performance_metrics?: Json | null
          training_config?: Json | null
          training_dataset_id?: string | null
          training_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          data: Json | null
          id: string
          is_read: boolean
          message: string
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          data?: Json | null
          id?: string
          is_read?: boolean
          message: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          id?: string
          is_read?: boolean
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      payroll: {
        Row: {
          base_salary: number
          bonus: number | null
          created_at: string
          deductions: number | null
          employee_id: string
          gross_salary: number
          id: string
          month: number
          net_salary: number
          overtime_amount: number | null
          overtime_hours: number | null
          payment_date: string | null
          payment_reference: string | null
          present_days: number
          status: Database["public"]["Enums"]["payroll_status"]
          tax_deduction: number | null
          updated_at: string
          working_days: number
          year: number
        }
        Insert: {
          base_salary: number
          bonus?: number | null
          created_at?: string
          deductions?: number | null
          employee_id: string
          gross_salary: number
          id?: string
          month: number
          net_salary: number
          overtime_amount?: number | null
          overtime_hours?: number | null
          payment_date?: string | null
          payment_reference?: string | null
          present_days: number
          status?: Database["public"]["Enums"]["payroll_status"]
          tax_deduction?: number | null
          updated_at?: string
          working_days: number
          year: number
        }
        Update: {
          base_salary?: number
          bonus?: number | null
          created_at?: string
          deductions?: number | null
          employee_id?: string
          gross_salary?: number
          id?: string
          month?: number
          net_salary?: number
          overtime_amount?: number | null
          overtime_hours?: number | null
          payment_date?: string | null
          payment_reference?: string | null
          present_days?: number
          status?: Database["public"]["Enums"]["payroll_status"]
          tax_deduction?: number | null
          updated_at?: string
          working_days?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          language_preference: string | null
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          language_preference?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          language_preference?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_github_tokens: {
        Row: {
          access_token_hash: string
          created_at: string
          expires_at: string | null
          id: string
          token_scope: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token_hash: string
          created_at?: string
          expires_at?: string | null
          id?: string
          token_scope: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token_hash?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          token_scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      workflow_logs: {
        Row: {
          anomaly_reason: string | null
          anomaly_score: number | null
          created_at: string
          id: string
          is_anomaly: boolean | null
          log_content: string
          log_level: string | null
          processed_at: string | null
          step_name: string
          user_id: string
          workflow_run_id: string
        }
        Insert: {
          anomaly_reason?: string | null
          anomaly_score?: number | null
          created_at?: string
          id?: string
          is_anomaly?: boolean | null
          log_content: string
          log_level?: string | null
          processed_at?: string | null
          step_name: string
          user_id: string
          workflow_run_id: string
        }
        Update: {
          anomaly_reason?: string | null
          anomaly_score?: number | null
          created_at?: string
          id?: string
          is_anomaly?: boolean | null
          log_content?: string
          log_level?: string | null
          processed_at?: string | null
          step_name?: string
          user_id?: string
          workflow_run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflow_logs_workflow_run_id_fkey"
            columns: ["workflow_run_id"]
            isOneToOne: false
            referencedRelation: "github_workflow_runs"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["user_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      employment_status: "active" | "inactive" | "terminated" | "suspended"
      payroll_status: "pending" | "processing" | "completed" | "failed"
      user_role: "admin" | "supervisor" | "employee"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      employment_status: ["active", "inactive", "terminated", "suspended"],
      payroll_status: ["pending", "processing", "completed", "failed"],
      user_role: ["admin", "supervisor", "employee"],
    },
  },
} as const
