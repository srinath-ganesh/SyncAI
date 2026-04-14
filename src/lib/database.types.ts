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
      announcements: {
        Row: {
          content: string | null
          course_id: string | null
          created_at: string | null
          external_announcement_id: string | null
          id: string
          importance: string | null
          is_read: boolean | null
          posted_at: string | null
          service_type: string
          title: string
          user_id: string
        }
        Insert: {
          content?: string | null
          course_id?: string | null
          created_at?: string | null
          external_announcement_id?: string | null
          id?: string
          importance?: string | null
          is_read?: boolean | null
          posted_at?: string | null
          service_type: string
          title: string
          user_id: string
        }
        Update: {
          content?: string | null
          course_id?: string | null
          created_at?: string | null
          external_announcement_id?: string | null
          id?: string
          importance?: string | null
          is_read?: boolean | null
          posted_at?: string | null
          service_type?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "announcements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          course_id: string | null
          created_at: string | null
          description: string | null
          due_date: string
          external_assignment_id: string | null
          id: string
          notification_time: string | null
          priority: number | null
          service_type: string
          status: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          course_id?: string | null
          created_at?: string | null
          description?: string | null
          due_date: string
          external_assignment_id?: string | null
          id?: string
          notification_time?: string | null
          priority?: number | null
          service_type: string
          status?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          course_id?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string
          external_assignment_id?: string | null
          id?: string
          notification_time?: string | null
          priority?: number | null
          service_type?: string
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_events: {
        Row: {
          all_day: boolean | null
          assignment_id: string | null
          course_id: string | null
          created_at: string | null
          description: string | null
          end_time: string | null
          event_type: string
          external_event_id: string | null
          id: string
          start_time: string
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          all_day?: boolean | null
          assignment_id?: string | null
          course_id?: string | null
          created_at?: string | null
          description?: string | null
          end_time?: string | null
          event_type: string
          external_event_id?: string | null
          id?: string
          start_time: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          all_day?: boolean | null
          assignment_id?: string | null
          course_id?: string | null
          created_at?: string | null
          description?: string | null
          end_time?: string | null
          event_type?: string
          external_event_id?: string | null
          id?: string
          start_time?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_contexts: {
        Row: {
          context_id: string
          context_type: string
          created_at: string | null
          id: string
          message_id: string
          session_id: string
        }
        Insert: {
          context_id: string
          context_type: string
          created_at?: string | null
          id?: string
          message_id: string
          session_id: string
        }
        Update: {
          context_id?: string
          context_type?: string
          created_at?: string | null
          id?: string
          message_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_contexts_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "conversation_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_contexts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "conversation_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          role: string
          session_id: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          role: string
          session_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          role?: string
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "conversation_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_sessions: {
        Row: {
          created_at: string | null
          id: string
          last_message_at: string | null
          title: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          title?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_message_at?: string | null
          title?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      course_service_mappings: {
        Row: {
          course_id: string
          created_at: string | null
          external_course_id: string
          external_course_name: string | null
          id: string
          last_synced: string | null
          service_type: string
        }
        Insert: {
          course_id: string
          created_at?: string | null
          external_course_id: string
          external_course_name?: string | null
          id?: string
          last_synced?: string | null
          service_type: string
        }
        Update: {
          course_id?: string
          created_at?: string | null
          external_course_id?: string
          external_course_name?: string | null
          id?: string
          last_synced?: string | null
          service_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_service_mappings_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          color: string | null
          course_code: string | null
          created_at: string | null
          description: string | null
          end_date: string | null
          external_course_id: string | null
          id: string
          instructor: string | null
          is_active: boolean | null
          start_date: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          color?: string | null
          course_code?: string | null
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          external_course_id?: string | null
          id?: string
          instructor?: string | null
          is_active?: boolean | null
          start_date?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          course_code?: string | null
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          external_course_id?: string | null
          id?: string
          instructor?: string | null
          is_active?: boolean | null
          start_date?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "courses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      integrations: {
        Row: {
          auth_data: Json
          auth_type: string
          created_at: string | null
          external_user_id: string | null
          id: string
          is_connected: boolean | null
          last_sync_time: string | null
          service_type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          auth_data: Json
          auth_type: string
          created_at?: string | null
          external_user_id?: string | null
          id?: string
          is_connected?: boolean | null
          last_sync_time?: string | null
          service_type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          auth_data?: Json
          auth_type?: string
          created_at?: string | null
          external_user_id?: string | null
          id?: string
          is_connected?: boolean | null
          last_sync_time?: string | null
          service_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "integrations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_channels: {
        Row: {
          channel_type: string
          created_at: string | null
          delivery_metadata: Json | null
          id: string
          is_sent: boolean | null
          notification_id: string
          sent_at: string | null
        }
        Insert: {
          channel_type: string
          created_at?: string | null
          delivery_metadata?: Json | null
          id?: string
          is_sent?: boolean | null
          notification_id: string
          sent_at?: string | null
        }
        Update: {
          channel_type?: string
          created_at?: string | null
          delivery_metadata?: Json | null
          id?: string
          is_sent?: boolean | null
          notification_id?: string
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_channels_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          content: string
          created_at: string | null
          delivered_at: string | null
          delivery_status: string | null
          id: string
          is_dismissed: boolean | null
          is_read: boolean | null
          notification_type: string
          priority: string
          reference_id: string | null
          reference_type: string | null
          scheduled_for: string
          title: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          delivered_at?: string | null
          delivery_status?: string | null
          id?: string
          is_dismissed?: boolean | null
          is_read?: boolean | null
          notification_type: string
          priority?: string
          reference_id?: string | null
          reference_type?: string | null
          scheduled_for: string
          title: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          delivered_at?: string | null
          delivery_status?: string | null
          id?: string
          is_dismissed?: boolean | null
          is_read?: boolean | null
          notification_type?: string
          priority?: string
          reference_id?: string | null
          reference_type?: string | null
          scheduled_for?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          academic_year: string | null
          bio: string | null
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          last_login: string | null
          major: string | null
          mobile_push_token: string | null
          name: string
          profile_image_url: string | null
          student_id: string | null
          timezone: string | null
          university_name: string | null
        }
        Insert: {
          academic_year?: string | null
          bio?: string | null
          created_at?: string | null
          email: string
          id: string
          is_active?: boolean | null
          last_login?: string | null
          major?: string | null
          mobile_push_token?: string | null
          name: string
          profile_image_url?: string | null
          student_id?: string | null
          timezone?: string | null
          university_name?: string | null
        }
        Update: {
          academic_year?: string | null
          bio?: string | null
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          last_login?: string | null
          major?: string | null
          mobile_push_token?: string | null
          name?: string
          profile_image_url?: string | null
          student_id?: string | null
          timezone?: string | null
          university_name?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
