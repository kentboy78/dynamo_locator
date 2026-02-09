
export type ServiceType = 'sales' | 'service' | 'parts';
export type ProductLine = 'any' | 'wood' | 'gas' | 'electric';
export type OutletStatus = 'active' | 'paused';

export interface Outlet {
  id: string;
  name: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  hours: string;
  services: ServiceType[];
  product_lines: ProductLine[];
  status: OutletStatus;
  has_burn_demos: boolean;
  burn_demo_notes?: string;
  distance_km?: number;
}

export interface Product {
  sku: string;
  name: string;
  product_line: ProductLine;
  tags?: string[];
}

export interface OutletProduct {
  outlet_id: string;
  product_sku: string;
  on_display: boolean;
  burn_model: boolean;
  notes?: string;
}

export interface PostcodeCentroid {
  postcode: string;
  suburb: string;
  state: string;
  lat: number;
  lng: number;
}

export interface RouteRequirements {
  require_burn_demos?: boolean;
  product_sku?: string;
  require_on_display?: boolean;
  require_burn_model?: boolean;
}

export interface RouteRequest {
  postcode: string;
  suburb?: string;
  state?: string;
  max_results: 1 | 2 | 3;
  intent: ServiceType;
  product_line: ProductLine;
  requirements?: RouteRequirements;
}

export interface OutletProductMatch {
  product_sku: string;
  product_name?: string;
  on_display: boolean;
  burn_model: boolean;
  notes?: string;
}

export interface RouteResponse {
  customer_location: {
    postcode: string;
    suburb?: string;
    state?: string;
    lat: number;
    lng: number;
  };
  selected_outlet: (Outlet & { product_match?: OutletProductMatch }) | null;
  top_outlets: (Outlet & { product_match?: OutletProductMatch })[];
  notes: string[];
}
