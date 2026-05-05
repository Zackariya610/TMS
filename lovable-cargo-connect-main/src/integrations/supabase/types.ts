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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          author: string
          content: string
          created_at: string
          created_by: string | null
          id: string
          title: string
          updated_at: string
        }
        Insert: {
          author?: string
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      border_clearances: {
        Row: {
          checkpoint_name: string
          cleared_at: string | null
          created_at: string
          id: string
          notes: string | null
          official_id: string
          shipment_id: string
          status: string
          updated_at: string
        }
        Insert: {
          checkpoint_name: string
          cleared_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          official_id: string
          shipment_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          checkpoint_name?: string
          cleared_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          official_id?: string
          shipment_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "border_clearances_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      border_points: {
        Row: {
          country: string
          created_at: string
          id: string
          name: string
          operating_hours: string
          status: string
          type: string
          updated_at: string
        }
        Insert: {
          country: string
          created_at?: string
          id?: string
          name: string
          operating_hours?: string
          status?: string
          type?: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          id?: string
          name?: string
          operating_hours?: string
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      inspection_reports: {
        Row: {
          checkpoint_name: string
          created_at: string
          findings: string | null
          id: string
          inspected_at: string
          inspection_type: string
          official_id: string
          recommendations: string | null
          result: string
          shipment_id: string
          updated_at: string
        }
        Insert: {
          checkpoint_name: string
          created_at?: string
          findings?: string | null
          id?: string
          inspected_at?: string
          inspection_type?: string
          official_id: string
          recommendations?: string | null
          result?: string
          shipment_id: string
          updated_at?: string
        }
        Update: {
          checkpoint_name?: string
          created_at?: string
          findings?: string | null
          id?: string
          inspected_at?: string
          inspection_type?: string
          official_id?: string
          recommendations?: string | null
          result?: string
          shipment_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inspection_reports_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      issues: {
        Row: {
          created_at: string
          description: string | null
          id: string
          issue_type: string
          reported_by: string
          resolved_at: string | null
          severity: string
          shipment_id: string | null
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          issue_type: string
          reported_by: string
          resolved_at?: string | null
          severity?: string
          shipment_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          issue_type?: string
          reported_by?: string
          resolved_at?: string | null
          severity?: string
          shipment_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "issues_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          audience: string | null
          created_at: string
          created_by: string | null
          id: string
          link: string | null
          message: string
          read: boolean
          status: string
          title: string
          type: string
          user_id: string | null
        }
        Insert: {
          audience?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          link?: string | null
          message: string
          read?: boolean
          status?: string
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          audience?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          link?: string | null
          message?: string
          read?: boolean
          status?: string
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          company: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      routes: {
        Row: {
          border_crossings: string[] | null
          created_at: string
          destination_city: string
          destination_country: string
          distance_km: number | null
          estimated_duration_hours: number | null
          id: string
          name: string
          origin_city: string
          origin_country: string
          status: string
          updated_at: string
        }
        Insert: {
          border_crossings?: string[] | null
          created_at?: string
          destination_city: string
          destination_country: string
          distance_km?: number | null
          estimated_duration_hours?: number | null
          id?: string
          name: string
          origin_city: string
          origin_country: string
          status?: string
          updated_at?: string
        }
        Update: {
          border_crossings?: string[] | null
          created_at?: string
          destination_city?: string
          destination_country?: string
          distance_km?: number | null
          estimated_duration_hours?: number | null
          id?: string
          name?: string
          origin_city?: string
          origin_country?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      shipment_requests: {
        Row: {
          cargo_description: string
          cargo_type: string
          created_at: string
          delivery_address: string
          delivery_city: string | null
          delivery_country: string | null
          delivery_date: string | null
          id: string
          pickup_address: string
          pickup_city: string | null
          pickup_country: string | null
          pickup_date: string
          quantity: number | null
          special_instructions: string | null
          status: string
          tracking_number: string
          updated_at: string
          user_id: string
          weight: number | null
        }
        Insert: {
          cargo_description: string
          cargo_type: string
          created_at?: string
          delivery_address: string
          delivery_city?: string | null
          delivery_country?: string | null
          delivery_date?: string | null
          id?: string
          pickup_address: string
          pickup_city?: string | null
          pickup_country?: string | null
          pickup_date: string
          quantity?: number | null
          special_instructions?: string | null
          status?: string
          tracking_number: string
          updated_at?: string
          user_id: string
          weight?: number | null
        }
        Update: {
          cargo_description?: string
          cargo_type?: string
          created_at?: string
          delivery_address?: string
          delivery_city?: string | null
          delivery_country?: string | null
          delivery_date?: string | null
          id?: string
          pickup_address?: string
          pickup_city?: string | null
          pickup_country?: string | null
          pickup_date?: string
          quantity?: number | null
          special_instructions?: string | null
          status?: string
          tracking_number?: string
          updated_at?: string
          user_id?: string
          weight?: number | null
        }
        Relationships: []
      }
      shipment_status_updates: {
        Row: {
          created_at: string
          id: string
          latitude: number | null
          location_description: string | null
          longitude: number | null
          new_status: string
          notes: string | null
          old_status: string | null
          shipment_id: string
          updated_by: string
        }
        Insert: {
          created_at?: string
          id?: string
          latitude?: number | null
          location_description?: string | null
          longitude?: number | null
          new_status: string
          notes?: string | null
          old_status?: string | null
          shipment_id: string
          updated_by: string
        }
        Update: {
          created_at?: string
          id?: string
          latitude?: number | null
          location_description?: string | null
          longitude?: number | null
          new_status?: string
          notes?: string | null
          old_status?: string | null
          shipment_id?: string
          updated_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipment_status_updates_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipments: {
        Row: {
          actual_delivery_date: string | null
          cargo_description: string | null
          cargo_type: string
          client_id: string
          created_at: string
          current_latitude: number | null
          current_location_description: string | null
          current_longitude: number | null
          destination_address: string
          destination_city: string | null
          destination_country: string | null
          driver_id: string | null
          estimated_delivery_date: string | null
          id: string
          origin_address: string
          origin_city: string | null
          origin_country: string | null
          pickup_date: string | null
          quantity: number | null
          route_id: string | null
          shipment_request_id: string | null
          special_instructions: string | null
          status: string
          tracking_number: string
          updated_at: string
          vehicle_id: string | null
          weight_kg: number | null
        }
        Insert: {
          actual_delivery_date?: string | null
          cargo_description?: string | null
          cargo_type: string
          client_id: string
          created_at?: string
          current_latitude?: number | null
          current_location_description?: string | null
          current_longitude?: number | null
          destination_address: string
          destination_city?: string | null
          destination_country?: string | null
          driver_id?: string | null
          estimated_delivery_date?: string | null
          id?: string
          origin_address: string
          origin_city?: string | null
          origin_country?: string | null
          pickup_date?: string | null
          quantity?: number | null
          route_id?: string | null
          shipment_request_id?: string | null
          special_instructions?: string | null
          status?: string
          tracking_number: string
          updated_at?: string
          vehicle_id?: string | null
          weight_kg?: number | null
        }
        Update: {
          actual_delivery_date?: string | null
          cargo_description?: string | null
          cargo_type?: string
          client_id?: string
          created_at?: string
          current_latitude?: number | null
          current_location_description?: string | null
          current_longitude?: number | null
          destination_address?: string
          destination_city?: string | null
          destination_country?: string | null
          driver_id?: string | null
          estimated_delivery_date?: string | null
          id?: string
          origin_address?: string
          origin_city?: string | null
          origin_country?: string | null
          pickup_date?: string | null
          quantity?: number | null
          route_id?: string | null
          shipment_request_id?: string | null
          special_instructions?: string | null
          status?: string
          tracking_number?: string
          updated_at?: string
          vehicle_id?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "shipments_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_shipment_request_id_fkey"
            columns: ["shipment_request_id"]
            isOneToOne: false
            referencedRelation: "shipment_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      system_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string | null
          id: string
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          capacity_kg: number | null
          created_at: string
          id: string
          make: string | null
          model: string | null
          plate_number: string
          status: string
          updated_at: string
          vehicle_type: string
          year: number | null
        }
        Insert: {
          capacity_kg?: number | null
          created_at?: string
          id?: string
          make?: string | null
          model?: string | null
          plate_number: string
          status?: string
          updated_at?: string
          vehicle_type?: string
          year?: number | null
        }
        Update: {
          capacity_kg?: number | null
          created_at?: string
          id?: string
          make?: string | null
          model?: string | null
          plate_number?: string
          status?: string
          updated_at?: string
          vehicle_type?: string
          year?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "manager" | "driver" | "client" | "border_official"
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
      app_role: ["admin", "manager", "driver", "client", "border_official"],
    },
  },
} as const
