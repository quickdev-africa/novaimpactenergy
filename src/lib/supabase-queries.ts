'use client';

import { supabase } from './supabase';
import { ProductWithConfiguration } from '@/types/database';

export async function fetchProductBySlug(slug: string) {
  try {
    const { data: product, error: productError } = await supabase
      .from('products')
      .select(`
        *,
        config_groups (
          *,
          options:config_options (*)
        )
      `)
      .eq('slug', slug)
      .eq('is_active', true)
      .single();

    if (productError || !product) {
      return { data: null, error: productError };
    }

    // Cast to any to handle the nested relations
    const productData = product as any;
    
    return { 
      data: productData as ProductWithConfiguration, 
      error: null 
    };
  } catch (error) {
    return { 
      data: null, 
      error: error as Error 
    };
  }
}

export async function fetchAllProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  return { data, error };
}

export async function fetchProductsByCategory(categoryId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category_id', categoryId)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  return { data, error };
}

export async function fetchCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  return { data, error };
}