import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types (will be expanded as we create tables)
export interface Database {
  public: {
    Tables: {
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          subject: string
          message: string
          phone?: string
          organization?: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          subject: string
          message: string
          phone?: string
          organization?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          subject?: string
          message?: string
          phone?: string
          organization?: string
          created_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title_zh: string
          title_en: string
          description_zh: string
          description_en: string
          event_type: string
          event_date: string
          start_time: string
          end_time: string
          venue_zh: string
          venue_en: string
          speaker_zh: string
          speaker_en: string
          max_participants?: number
          registration_required: boolean
          registration_deadline?: string
          registration_fee: number
          status: string
          featured: boolean
          tags?: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title_zh: string
          title_en: string
          description_zh: string
          description_en: string
          event_type: string
          event_date: string
          start_time: string
          end_time: string
          venue_zh: string
          venue_en: string
          speaker_zh: string
          speaker_en: string
          max_participants?: number
          registration_required?: boolean
          registration_deadline?: string
          registration_fee?: number
          status?: string
          featured?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title_zh?: string
          title_en?: string
          description_zh?: string
          description_en?: string
          event_type?: string
          event_date?: string
          start_time?: string
          end_time?: string
          venue_zh?: string
          venue_en?: string
          speaker_zh?: string
          speaker_en?: string
          max_participants?: number
          registration_required?: boolean
          registration_deadline?: string
          registration_fee?: number
          status?: string
          featured?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      event_registrations: {
        Row: {
          id: string
          event_id: string
          name: string
          email: string
          phone?: string
          organization?: string
          title?: string
          dietary_requirements?: string
          special_needs?: string
          registration_status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          event_id: string
          name: string
          email: string
          phone?: string
          organization?: string
          title?: string
          dietary_requirements?: string
          special_needs?: string
          registration_status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          name?: string
          email?: string
          phone?: string
          organization?: string
          title?: string
          dietary_requirements?: string
          special_needs?: string
          registration_status?: string
          created_at?: string
          updated_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          name: string
          email?: string
          comment: string
          page: string
          approved: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email?: string
          comment: string
          page: string
          approved?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          comment?: string
          page?: string
          approved?: boolean
          created_at?: string
        }
      }
      publications: {
        Row: {
          id: string
          title: string
          subtitle?: string
          category: string
          publisher: string
          year: number
          description: string
          isbn?: string
          purchase_url?: string
          cover_image_url?: string
          awards?: string[]
          featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          subtitle?: string
          category: string
          publisher: string
          year: number
          description: string
          isbn?: string
          purchase_url?: string
          cover_image_url?: string
          awards?: string[]
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          subtitle?: string
          category?: string
          publisher?: string
          year?: number
          description?: string
          isbn?: string
          purchase_url?: string
          cover_image_url?: string
          awards?: string[]
          featured?: boolean
          created_at?: string
          updated_at?: string
        }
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
  }
}

export type Tables = Database['public']['Tables']
export type Contact = Tables['contacts']['Row']
export type Comment = Tables['comments']['Row']
export type Publication = Tables['publications']['Row']
export type Event = Tables['events']['Row']
export type EventRegistration = Tables['event_registrations']['Row']