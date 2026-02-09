
import { Outlet, RouteRequest, RouteResponse, OutletProduct, Product, OutletProductMatch } from '../types';
import { POSTCODE_DATA } from '../constants';

/**
 * Calculates distance between two points using Haversine formula
 */
export function calculateHaversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return parseFloat((R * c).toFixed(1));
}

/**
 * Main routing engine for finding closest outlets
 */
export function findClosestOutlets(
  request: RouteRequest,
  outlets: Outlet[],
  outletProducts: OutletProduct[] = [],
  products: Product[] = []
): RouteResponse {
  const { postcode, suburb, state, max_results, intent, product_line, requirements } = request;
  const notes: string[] = [];

  // 1. Resolve Customer Location
  let customerLoc = POSTCODE_DATA.find(p => p.postcode === postcode);

  if (!customerLoc) {
    customerLoc = { postcode, suburb: suburb || 'Unknown', state: state || 'Unknown', lat: -33.8688, lng: 151.2093 };
    notes.push('postcode_not_in_seed_using_sydney_default');
  } else {
    notes.push('resolved_via_postcode_centroid');
  }

  // 2. Filter Outlets (base filters)
  let filtered = outlets.filter(o => o.status === 'active');

  if (intent) {
    filtered = filtered.filter(o => o.services.includes(intent));
    notes.push(`filtered_by_intent:${intent}`);
  }

  if (product_line && product_line !== 'any') {
    filtered = filtered.filter(o => o.product_lines.includes(product_line));
    notes.push(`filtered_by_product_line:${product_line}`);
  }

  // 3. Apply requirements-based filtering
  let usedFallback = false;

  // 3a. Burn demos filter
  if (requirements?.require_burn_demos) {
    const burnFiltered = filtered.filter(o => o.has_burn_demos);
    if (burnFiltered.length > 0) {
      filtered = burnFiltered;
      notes.push('filtered_by_burn_demos');
    } else {
      usedFallback = true;
      notes.push('no_burn_demo_outlets_found_showing_closest');
    }
  }

  // 3b. Product SKU filter
  if (requirements?.product_sku) {
    const sku = requirements.product_sku;
    let productFiltered = filtered.filter(o => {
      const mapping = outletProducts.find(
        op => op.outlet_id === o.id && op.product_sku.toLowerCase() === sku.toLowerCase()
      );
      if (!mapping) return false;
      if (requirements.require_on_display && !mapping.on_display) return false;
      if (requirements.require_burn_model && !mapping.burn_model) return false;
      return true;
    });

    if (productFiltered.length > 0) {
      filtered = productFiltered;
      notes.push(`filtered_by_product_sku:${sku}`);
      if (requirements.require_on_display) notes.push('filtered_by_on_display');
      if (requirements.require_burn_model) notes.push('filtered_by_burn_model');
    } else {
      usedFallback = true;
      notes.push('no_outlets_match_product_requirements_showing_closest');
    }
  }

  // 4. Compute Distances
  const withDistance = filtered.map(o => ({
    ...o,
    distance_km: calculateHaversine(customerLoc!.lat, customerLoc!.lng, o.lat, o.lng)
  }));

  // 5. Sort and Rank
  const sorted = withDistance.sort((a, b) => (a.distance_km || 0) - (b.distance_km || 0));
  const topOutlets = sorted.slice(0, max_results);

  // 6. Attach product match info if product_sku was provided
  const enriched = topOutlets.map(outlet => {
    if (requirements?.product_sku) {
      const mapping = outletProducts.find(
        op => op.outlet_id === outlet.id && op.product_sku.toLowerCase() === requirements.product_sku!.toLowerCase()
      );
      const product = products.find(
        p => p.sku.toLowerCase() === requirements.product_sku!.toLowerCase()
      );
      if (mapping) {
        return {
          ...outlet,
          product_match: {
            product_sku: mapping.product_sku,
            product_name: product?.name,
            on_display: mapping.on_display,
            burn_model: mapping.burn_model,
            notes: mapping.notes,
          } as OutletProductMatch
        };
      }
    }
    return outlet;
  });

  // 7. Add fallback notes
  if (usedFallback) {
    if (requirements?.product_sku && !requirements?.require_burn_demos) {
      notes.push('fallback: No nearby outlets have this model on display; showing closest outlets instead.');
    } else if (requirements?.require_burn_demos && !requirements?.product_sku) {
      notes.push('fallback: No nearby outlets offer burn demos; showing closest outlets instead.');
    } else {
      notes.push('fallback: No outlets matched all requirements; showing closest outlets instead.');
    }
  }

  return {
    customer_location: {
      postcode: customerLoc.postcode,
      suburb: customerLoc.suburb,
      state: customerLoc.state,
      lat: customerLoc.lat,
      lng: customerLoc.lng
    },
    selected_outlet: enriched[0] || null,
    top_outlets: enriched,
    notes
  };
}
