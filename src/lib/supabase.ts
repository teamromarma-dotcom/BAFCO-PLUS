import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper types for database tables
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'client' | 'seller' | 'admin'
          phone: string | null
          address: string | null
          city: string | null
          country: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'client' | 'seller' | 'admin'
          phone?: string | null
          address?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'client' | 'seller' | 'admin'
          phone?: string | null
          address?: string | null
          city?: string | null
          country?: string | null
          updated_at?: string
        }
      }
      shops: {
        Row: {
          id: string
          owner_id: string
          name: string
          slug: string
          description: string | null
          logo_url: string | null
          banner_url: string | null
          phone: string | null
          email: string | null
          address: string | null
          city: string | null
          country: string
          is_verified: boolean
          is_active: boolean
          commission_rate: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          name: string
          slug: string
          description?: string | null
          logo_url?: string | null
          banner_url?: string | null
          phone?: string | null
          email?: string | null
          address?: string | null
          city?: string | null
          country?: string
          is_verified?: boolean
          is_active?: boolean
          commission_rate?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          name?: string
          slug?: string
          description?: string | null
          logo_url?: string | null
          banner_url?: string | null
          phone?: string | null
          email?: string | null
          address?: string | null
          city?: string | null
          country?: string
          is_verified?: boolean
          is_active?: boolean
          commission_rate?: number
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          icon: string | null
          parent_id: string | null
          sort_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          icon?: string | null
          parent_id?: string | null
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          icon?: string | null
          parent_id?: string | null
          sort_order?: number
          is_active?: boolean
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          shop_id: string
          category_id: string | null
          name: string
          slug: string
          description: string | null
          price: number
          compare_at_price: number | null
          cost_price: number | null
          sku: string | null
          barcode: string | null
          track_inventory: boolean
          stock_quantity: number
          low_stock_threshold: number
          weight: number | null
          dimensions: string | null
          images: string[]
          tags: string[]
          is_active: boolean
          is_featured: boolean
          meta_title: string | null
          meta_description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          shop_id: string
          category_id?: string | null
          name: string
          slug: string
          description?: string | null
          price: number
          compare_at_price?: number | null
          cost_price?: number | null
          sku?: string | null
          barcode?: string | null
          track_inventory?: boolean
          stock_quantity?: number
          low_stock_threshold?: number
          weight?: number | null
          dimensions?: string | null
          images?: string[]
          tags?: string[]
          is_active?: boolean
          is_featured?: boolean
          meta_title?: string | null
          meta_description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          shop_id?: string
          category_id?: string | null
          name?: string
          slug?: string
          description?: string | null
          price?: number
          compare_at_price?: number | null
          cost_price?: number | null
          sku?: string | null
          barcode?: string | null
          track_inventory?: boolean
          stock_quantity?: number
          low_stock_threshold?: number
          weight?: number | null
          dimensions?: string | null
          images?: string[]
          tags?: string[]
          is_active?: boolean
          is_featured?: boolean
          meta_title?: string | null
          meta_description?: string | null
          updated_at?: string
        }
      }
      product_variants: {
        Row: {
          id: string
          product_id: string
          name: string
          sku: string | null
          price: number
          compare_at_price: number | null
          stock_quantity: number
          images: string[]
          attributes: Record<string, string>
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          product_id: string
          name: string
          sku?: string | null
          price: number
          compare_at_price?: number | null
          stock_quantity?: number
          images?: string[]
          attributes?: Record<string, string>
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          name?: string
          sku?: string | null
          price?: number
          compare_at_price?: number | null
          stock_quantity?: number
          images?: string[]
          attributes?: Record<string, string>
          is_active?: boolean
          sort_order?: number
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          order_number: string
          client_id: string
          shop_id: string
          status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
          payment_status: 'pending' | 'paid' | 'failed' | 'refunded' | 'partial'
          payment_method: 'mtn_momo' | 'moov_money' | 'stripe' | 'cash_on_delivery'
          payment_reference: string | null
          subtotal: number
          shipping_fee: number
          tax_amount: number
          discount_amount: number
          total: number
          currency: string
          shipping_address: Record<string, unknown>
          billing_address: Record<string, unknown> | null
          notes: string | null
          confirmed_at: string | null
          shipped_at: string | null
          delivered_at: string | null
          cancelled_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_number: string
          client_id: string
          shop_id: string
          status?: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded' | 'partial'
          payment_method?: 'mtn_momo' | 'moov_money' | 'stripe' | 'cash_on_delivery'
          payment_reference?: string | null
          subtotal: number
          shipping_fee: number
          tax_amount: number
          discount_amount: number
          total: number
          currency?: string
          shipping_address: Record<string, unknown>
          billing_address?: Record<string, unknown> | null
          notes?: string | null
          confirmed_at?: string | null
          shipped_at?: string | null
          delivered_at?: string | null
          cancelled_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_number?: string
          client_id?: string
          shop_id?: string
          status?: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded' | 'partial'
          payment_method?: 'mtn_momo' | 'moov_money' | 'stripe' | 'cash_on_delivery'
          payment_reference?: string | null
          subtotal?: number
          shipping_fee?: number
          tax_amount?: number
          discount_amount?: number
          total?: number
          currency?: string
          shipping_address?: Record<string, unknown>
          billing_address?: Record<string, unknown> | null
          notes?: string | null
          confirmed_at?: string | null
          shipped_at?: string | null
          delivered_at?: string | null
          cancelled_at?: string | null
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          variant_id: string | null
          name: string
          price: number
          quantity: number
          total: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          variant_id?: string | null
          name: string
          price: number
          quantity: number
          total: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          variant_id?: string | null
          name?: string
          price?: number
          quantity?: number
          total?: number
        }
      }
      reviews: {
        Row: {
          id: string
          product_id: string
          client_id: string
          order_id: string
          rating: number
          title: string | null
          comment: string | null
          images: string[]
          is_verified_purchase: boolean
          is_approved: boolean
          seller_response: string | null
          seller_response_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          product_id: string
          client_id: string
          order_id: string
          rating: number
          title?: string | null
          comment?: string | null
          images?: string[]
          is_verified_purchase?: boolean
          is_approved?: boolean
          seller_response?: string | null
          seller_response_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          client_id?: string
          order_id?: string
          rating?: number
          title?: string | null
          comment?: string | null
          images?: string[]
          is_verified_purchase?: boolean
          is_approved?: boolean
          seller_response?: string | null
          seller_response_at?: string | null
          updated_at?: string
        }
      }
      conversations: {
        Row: {
          id: string
          client_id: string
          seller_id: string
          product_id: string | null
          order_id: string | null
          last_message: string | null
          last_message_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          client_id: string
          seller_id: string
          product_id?: string | null
          order_id?: string | null
          last_message?: string | null
          last_message_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          client_id?: string
          seller_id?: string
          product_id?: string | null
          order_id?: string | null
          last_message?: string | null
          last_message_at?: string | null
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender_id: string
          content: string
          message_type: 'text' | 'image' | 'file'
          file_url: string | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          sender_id: string
          content: string
          message_type?: 'text' | 'image' | 'file'
          file_url?: string | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          conversation_id?: string
          sender_id?: string
          content?: string
          message_type?: 'text' | 'image' | 'file'
          file_url?: string | null
          is_read?: boolean
        }
      }
      disputes: {
        Row: {
          id: string
          order_id: string
          client_id: string
          seller_id: string
          reason: string
          description: string
          status: 'open' | 'in_review' | 'resolved' | 'escalated'
          resolution: string | null
          resolved_by: string | null
          resolved_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_id: string
          client_id: string
          seller_id: string
          reason: string
          description: string
          status?: 'open' | 'in_review' | 'resolved' | 'escalated'
          resolution?: string | null
          resolved_by?: string | null
          resolved_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          client_id?: string
          seller_id?: string
          reason?: string
          description?: string
          status?: 'open' | 'in_review' | 'resolved' | 'escalated'
          resolution?: string | null
          resolved_by?: string | null
          resolved_at?: string | null
          updated_at?: string
        }
      }
      payouts: {
        Row: {
          id: string
          shop_id: string
          amount: number
          currency: string
          status: 'pending' | 'processing' | 'paid' | 'failed'
          reference: string | null
          paid_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          shop_id: string
          amount: number
          currency?: string
          status?: 'pending' | 'processing' | 'paid' | 'failed'
          reference?: string | null
          paid_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          shop_id?: string
          amount?: number
          currency?: string
          status?: 'pending' | 'processing' | 'paid' | 'failed'
          reference?: string | null
          paid_at?: string | null
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          message: string
          data: Record<string, unknown> | null
          is_read: boolean
          read_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          title: string
          message: string
          data?: Record<string, unknown> | null
          is_read?: boolean
          read_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          title?: string
          message?: string
          data?: Record<string, unknown> | null
          is_read?: boolean
          read_at?: string | null
        }
      }
      favorites: {
        Row: {
          id: string
          client_id: string
          product_id: string
          created_at: string
        }
        Insert: {
          id?: string
          client_id: string
          product_id: string
          created_at?: string
        }
        Update: {
          id?: string
          client_id?: string
          product_id?: string
        }
      }
      cart_items: {
        Row: {
          id: string
          client_id: string
          product_id: string
          variant_id: string | null
          quantity: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          client_id: string
          product_id: string
          variant_id?: string | null
          quantity: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          client_id?: string
          product_id?: string
          variant_id?: string | null
          quantity?: number
          updated_at?: string
        }
      }
      addresses: {
        Row: {
          id: string
          user_id: string
          type: 'shipping' | 'billing'
          first_name: string
          last_name: string
          phone: string
          address_line1: string
          address_line2: string | null
          city: string
          state: string | null
          postal_code: string | null
          country: string
          is_default: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type?: 'shipping' | 'billing'
          first_name: string
          last_name: string
          phone: string
          address_line1: string
          address_line2?: string | null
          city: string
          state?: string | null
          postal_code?: string | null
          country?: string
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'shipping' | 'billing'
          first_name?: string
          last_name?: string
          phone?: string
          address_line1?: string
          address_line2?: string | null
          city?: string
          state?: string | null
          postal_code?: string | null
          country?: string
          is_default?: boolean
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
      user_role: 'client' | 'seller' | 'admin'
      order_status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
      payment_status: 'pending' | 'paid' | 'failed' | 'refunded' | 'partial'
      payment_method: 'mtn_momo' | 'moov_money' | 'stripe' | 'cash_on_delivery'
      dispute_status: 'open' | 'in_review' | 'resolved' | 'escalated'
      payout_status: 'pending' | 'processing' | 'paid' | 'failed'
      message_type: 'text' | 'image' | 'file'
      address_type: 'shipping' | 'billing'
    }
  }
}