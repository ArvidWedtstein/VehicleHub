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
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      Changelog: {
        Row: {
          changes: NonNullable<Json>
          created_at: string
          createdby_id: string | null
          id: number
          operation: string
          schema_name: string
          table_name: string
          vehicle_id: number | null
        }
        ComputedFields: never
        Insert: {
          changes: NonNullable<Json>
          created_at?: string
          createdby_id?: string | null
          id?: number
          operation: string
          schema_name: string
          table_name: string
          vehicle_id?: number | null
        }
        Update: {
          changes?: NonNullable<Json>
          created_at?: string
          createdby_id?: string | null
          id?: number
          operation?: string
          schema_name?: string
          table_name?: string
          vehicle_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "Changelog_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      exchange_rates: {
        Row: {
          created_at: string
          currency: string
          day: string
          id: number
          per_eur: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency: string
          day: string
          id?: number
          per_eur: number
        }
        Update: {
          created_at?: string
          currency?: string
          day?: string
          id?: number
          per_eur?: number
        }
        Relationships: []
      }
      Profiles: {
        Row: {
          created_at: string
          currency: string | null
          id: number
          name: string | null
          profile_image_url: string | null
          role_id: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          id?: number
          name?: string | null
          profile_image_url?: string | null
          role_id?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          id?: number
          name?: string | null
          profile_image_url?: string | null
          role_id?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "Profiles_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "Roles"
            referencedColumns: ["id"]
          },
        ]
      }
      Roles: {
        Row: {
          created_at: string
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          name: string
        }
        Update: {
          created_at?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      RolesPermissions: {
        Row: {
          created_at: string
          createdby_id: string | null
          delete: boolean | null
          id: number
          insert: boolean
          role_id: number
          table_name: string
          update: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          createdby_id?: string | null
          delete?: boolean | null
          id?: number
          insert?: boolean
          role_id: number
          table_name: string
          update?: boolean | null
        }
        Update: {
          created_at?: string
          createdby_id?: string | null
          delete?: boolean | null
          id?: number
          insert?: boolean
          role_id?: number
          table_name?: string
          update?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "RolesPermissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "Roles"
            referencedColumns: ["id"]
          },
        ]
      }
      VehicleDocuments: {
        Row: {
          created_at: string
          file_path: string
          file_size: number | null
          id: number
          name: string | null
          service_log_id: number | null
          type: string | null
          vehicle_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_path: string
          file_size?: number | null
          id?: number
          name?: string | null
          service_log_id?: number | null
          type?: string | null
          vehicle_id: number
        }
        Update: {
          created_at?: string
          file_path?: string
          file_size?: number | null
          id?: number
          name?: string | null
          service_log_id?: number | null
          type?: string | null
          vehicle_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "VehicleDocuments_service_log_id_fkey"
            columns: ["service_log_id"]
            isOneToOne: false
            referencedRelation: "VehicleServiceLogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "VehicleDocuments_service_log_id_fkey"
            columns: ["service_log_id"]
            isOneToOne: false
            referencedRelation: "vehicleservicelogs_with_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "VehicleDocuments_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      VehicleExpenses: {
        Row: {
          amount: number | null
          cost: number | null
          created_at: string
          createdby_id: string | null
          currency: string | null
          date: string
          id: number
          latitude: number | null
          location: string | null
          location_accuracy: number | null
          longitude: number | null
          mileage: number | null
          notes: string | null
          price_per_unit: number | null
          type: string | null
          unit: string | null
          vehicle_id: number
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          cost?: number | null
          created_at?: string
          createdby_id?: string | null
          currency?: string | null
          date?: string
          id?: number
          latitude?: number | null
          location?: string | null
          location_accuracy?: number | null
          longitude?: number | null
          mileage?: number | null
          notes?: string | null
          price_per_unit?: never
          type?: string | null
          unit?: string | null
          vehicle_id: number
        }
        Update: {
          amount?: number | null
          cost?: number | null
          created_at?: string
          createdby_id?: string | null
          currency?: string | null
          date?: string
          id?: number
          latitude?: number | null
          location?: string | null
          location_accuracy?: number | null
          longitude?: number | null
          mileage?: number | null
          notes?: string | null
          price_per_unit?: never
          type?: string | null
          unit?: string | null
          vehicle_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "VehicleExpenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      VehicleManufacturers: {
        Row: {
          codes: string[] | null
          created_at: string
          id: number
          name: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          codes?: string[] | null
          created_at?: string
          id?: number
          name: string
          sort_order?: number | null
        }
        Update: {
          codes?: string[] | null
          created_at?: string
          id?: number
          name?: string
          sort_order?: number | null
        }
        Relationships: []
      }
      Vehicles: {
        Row: {
          body_type: string | null
          color: string | null
          created_at: string
          createdby_id: string | null
          drivetrain: string | null
          engine_cylinders: number | null
          engine_displacement: number | null
          engine_displacement_unit: string | null
          fuel_capacity: number | null
          fuel_capacity_unit: string | null
          fuel_type: string | null
          id: number
          licenseplate_number: string | null
          make: string | null
          mileage_unit: string | null
          model: string | null
          model_year: number | null
          owner_user_id: string | null
          search_column: unknown
          thumbnail: string | null
          transmission_gears: number | null
          transmission_type: string | null
          type: string | null
          vehicle_identification_number: string | null
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          body_type?: string | null
          color?: string | null
          created_at?: string
          createdby_id?: string | null
          drivetrain?: string | null
          engine_cylinders?: number | null
          engine_displacement?: number | null
          engine_displacement_unit?: string | null
          fuel_capacity?: number | null
          fuel_capacity_unit?: string | null
          fuel_type?: string | null
          id?: number
          licenseplate_number?: string | null
          make?: string | null
          mileage_unit?: string | null
          model?: string | null
          model_year?: number | null
          owner_user_id?: string | null
          search_column?: never
          thumbnail?: string | null
          transmission_gears?: number | null
          transmission_type?: string | null
          type?: string | null
          vehicle_identification_number?: string | null
          weight?: number | null
        }
        Update: {
          body_type?: string | null
          color?: string | null
          created_at?: string
          createdby_id?: string | null
          drivetrain?: string | null
          engine_cylinders?: number | null
          engine_displacement?: number | null
          engine_displacement_unit?: string | null
          fuel_capacity?: number | null
          fuel_capacity_unit?: string | null
          fuel_type?: string | null
          id?: number
          licenseplate_number?: string | null
          make?: string | null
          mileage_unit?: string | null
          model?: string | null
          model_year?: number | null
          owner_user_id?: string | null
          search_column?: never
          thumbnail?: string | null
          transmission_gears?: number | null
          transmission_type?: string | null
          type?: string | null
          vehicle_identification_number?: string | null
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "Vehicles_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "Profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      VehicleServiceLogs: {
        Row: {
          cost: number | null
          created_at: string
          createdby_id: string | null
          currency: string | null
          date: string
          id: number
          mileage: number | null
          notes: string | null
          provider: string | null
          type: string
          vehicle_id: number
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          createdby_id?: string | null
          currency?: string | null
          date?: string
          id?: number
          mileage?: number | null
          notes?: string | null
          provider?: string | null
          type: string
          vehicle_id: number
        }
        Update: {
          cost?: number | null
          created_at?: string
          createdby_id?: string | null
          currency?: string | null
          date?: string
          id?: number
          mileage?: number | null
          notes?: string | null
          provider?: string | null
          type?: string
          vehicle_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "VehicleServiceLogs_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      VehicleServiceLogsItems: {
        Row: {
          cost: number | null
          created_at: string
          description: string | null
          id: number
          quantity: number | null
          service_log_id: number
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          description?: string | null
          id?: number
          quantity?: number | null
          service_log_id: number
        }
        Update: {
          cost?: number | null
          created_at?: string
          description?: string | null
          id?: number
          quantity?: number | null
          service_log_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "VehicleServiceLogsItems_service_log_id_fkey"
            columns: ["service_log_id"]
            isOneToOne: false
            referencedRelation: "VehicleServiceLogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "VehicleServiceLogsItems_service_log_id_fkey"
            columns: ["service_log_id"]
            isOneToOne: false
            referencedRelation: "vehicleservicelogs_with_items"
            referencedColumns: ["id"]
          },
        ]
      }
      VehicleShares: {
        Row: {
          created_at: string
          createdby_id: string | null
          id: number
          readonly: boolean
          updated_at: string | null
          user_id: string
          vehicle_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          createdby_id?: string | null
          id?: number
          readonly?: boolean
          updated_at?: string | null
          user_id: string
          vehicle_id: number
        }
        Update: {
          created_at?: string
          createdby_id?: string | null
          id?: number
          readonly?: boolean
          updated_at?: string | null
          user_id?: string
          vehicle_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "VehiclesShared_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "Profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "VehiclesShared_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      changelog_with_profile: {
        Row: {
          changes: Json
          created_at: string
          createdby_id: string | null
          createdby_name: string | null
          createdby_profile_image_url: string | null
          id: number
          operation: string
          schema_name: string
          table_name: string
          vehicle_id: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "Changelog_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_expenses_converted: {
        Row: {
          amount: number | null
          cost: number | null
          cost_reporting: number | null
          created_at: string
          createdby_id: string | null
          currency: string | null
          date: string
          exchange_rate: number | null
          id: number
          latitude: number | null
          location: string | null
          location_accuracy: number | null
          longitude: number | null
          mileage: number | null
          notes: string | null
          price_per_unit: number | null
          price_per_unit_reporting: number | null
          reporting_currency: string | null
          type: string | null
          unit: string | null
          vehicle_id: number
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "VehicleExpenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "Vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicleservicelogs_with_items: {
        Row: {
          created_at: string
          createdby_id: string | null
          createdby_name: string | null
          currency: string | null
          date: string
          id: number
          mileage: number | null
          notes: string | null
          provider: string | null
          reporting_currency: string | null
          total_cost: number | null
          total_cost_reporting: number | null
          type: string
          vehicle_id: number
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      eur_rate: { Args: { p_currency: string; p_day: string }; Returns: number }
      expense_stats: {
        Args: { expense_id: number }
        Returns: {
          avg_fuel_per_100_before: number
          avg_price_before: number
          bad_mileage: boolean
          cheapest_so_far: boolean
          consumption_vs_avg_pct: number
          cost_per_distance: number
          cost_reporting: number
          date: string
          days_since_prev: number
          distance_per_day: number
          distance_per_fuel: number
          distance_since_prev: number
          distance_unit: string
          fill_number: number
          fuel_per_100: number
          fuel_unit: string
          has_rate: boolean
          id: number
          prev_date: string
          prev_id: number
          prev_mileage: number
          prev_price_per_unit: number
          price_per_unit: number
          price_vs_avg_pct: number
          price_vs_prev_pct: number
          reporting_currency: string
        }[]
      }
      fx_rate: {
        Args: { p_day: string; p_from: string; p_to: string }
        Returns: number
      }
      get_currencies: {
        Args: Record<PropertyKey, never>
        Returns: {
          currency: string
        }[]
      }
      get_last_mileage: {
        Args: { type?: string; vehicle_id: number }
        Returns: {
          mileage: number
          unit: string
        }[]
      }
      get_service_insights: {
        Args: { service_log_id: number; vehicle_id: number }
        Returns: {
          avg_interval: number
          previous_date: string
          previous_mileage: number
          type: string
        }[]
      }
      get_vehicle_expense_insights: {
        Args: { p_from?: string; p_to?: string; p_vehicle_id: number }
        Returns: Database["public"]["CompositeTypes"]["vehicle_expense_insights"]
        SetofOptions: {
          from: "*"
          to: "vehicle_expense_insights"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_vehicle_service_insights: {
        Args: { p_from?: string; p_to?: string; p_vehicle_id: number }
        Returns: Database["public"]["CompositeTypes"]["vehicle_service_insights"]
        SetofOptions: {
          from: "*"
          to: "vehicle_service_insights"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      jwt_custom_claims: { Args: { event: Json }; Returns: Json }
      service_stats: {
        Args: { service_log_id: number; vehicle_id: number }
        Returns: {
          avg_interval: number
          previous_date: string
          previous_mileage: number
          type: string
        }[]
      }
      terminate_user: { Args: { profile_user_id: string }; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      expense_insights_by_type: {
        type: string | null
        fills: number | null
        litres: number | null
        avg_price_per_l: number | null
      }
      expense_insights_consumption: {
        samples: number | null
        avg_l_per_100km: number | null
        best_l_per_100km: number | null
        worst_l_per_100km: number | null
        latest_l_per_100km: number | null
        cost_per_km: number | null
      }
      expense_insights_data_quality: {
        rows_without_rate: number | null
        rows_bad_mileage: number | null
      }
      expense_insights_distance: {
        km_driven: number | null
        avg_km_between_fills: number | null
        avg_days_between_fills: number | null
        projected_annual_km: number | null
      }
      expense_insights_fuel: {
        total_litres: number | null
        avg_fill_litres: number | null
        avg_price_per_l: number | null
        min_price_per_l: number | null
        max_price_per_l: number | null
        latest_price_per_l: number | null
      }
      expense_insights_spend: {
        fills: number | null
        total_cost: number | null
        avg_fill_cost: number | null
      }
      service_insights_month: {
        month: string | null
        services: number | null
        total_cost: number | null
      }
      service_insights_recurring_type: {
        vehicle_id: number | null
        type: string | null
        services: number | null
        total_cost: number | null
        avg_cost: number | null
        first_service_date: string | null
        last_service_date: string | null
        avg_days_between: number | null
        avg_km_between: number | null
      }
      service_insights_summary: {
        reporting_currency: string | null
        total_services: number | null
        total_cost: number | null
        missing_fx_rates: number | null
        first_service_date: string | null
        last_service_date: string | null
        days_since_last_service: number | null
        avg_days_between_services: number | null
        avg_km_between_services: number | null
        mileage_span_km: number | null
      }
      service_insights_year: {
        year: number | null
        services: number | null
        total_cost: number | null
      }
      vehicle_expense_insights: {
        reporting_currency: string | null
        spend:
          | Database["public"]["CompositeTypes"]["expense_insights_spend"]
          | null
        fuel:
          | Database["public"]["CompositeTypes"]["expense_insights_fuel"]
          | null
        distance:
          | Database["public"]["CompositeTypes"]["expense_insights_distance"]
          | null
        consumption:
          | Database["public"]["CompositeTypes"]["expense_insights_consumption"]
          | null
        data_quality:
          | Database["public"]["CompositeTypes"]["expense_insights_data_quality"]
          | null
        by_type:
          | Database["public"]["CompositeTypes"]["expense_insights_by_type"][]
          | null
      }
      vehicle_service_insights: {
        summary:
          | Database["public"]["CompositeTypes"]["service_insights_summary"]
          | null
        by_month:
          | Database["public"]["CompositeTypes"]["service_insights_month"][]
          | null
        by_year:
          | Database["public"]["CompositeTypes"]["service_insights_year"][]
          | null
        recurring_types:
          | Database["public"]["CompositeTypes"]["service_insights_recurring_type"][]
          | null
      }
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
