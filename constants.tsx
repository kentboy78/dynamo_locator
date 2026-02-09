
import React from 'react';
import { Outlet, PostcodeCentroid, Product, OutletProduct } from './types';

export const SEED_OUTLETS: Outlet[] = [
  {
    id: '1',
    name: 'Sydney Fireplace Boutique',
    address: '123 Pitt Street',
    suburb: 'Sydney',
    state: 'NSW',
    postcode: '2000',
    lat: -33.8688,
    lng: 151.2093,
    phone: '(02) 9000 1111',
    email: 'info@sydneyfire.com.au',
    hours: 'Mon-Fri 9-5, Sat 10-2',
    services: ['sales', 'service', 'parts'],
    product_lines: ['wood', 'gas', 'electric'],
    status: 'active',
    has_burn_demos: true,
    burn_demo_notes: 'Live burn demos available Wed-Sat. Gas and wood models on rotation.'
  },
  {
    id: '2',
    name: 'North Shore Heating',
    address: '45 Willoughby Rd',
    suburb: 'Crows Nest',
    state: 'NSW',
    postcode: '2065',
    lat: -33.8248,
    lng: 151.2014,
    phone: '(02) 9999 2222',
    email: 'contact@nsheating.com',
    hours: 'Mon-Sat 10-4',
    services: ['sales', 'parts'],
    product_lines: ['gas', 'electric'],
    status: 'active',
    has_burn_demos: false
  },
  {
    id: '3',
    name: 'Parramatta Flame Centre',
    address: '12 Church St',
    suburb: 'Parramatta',
    state: 'NSW',
    postcode: '2150',
    lat: -33.8150,
    lng: 151.0011,
    phone: '(02) 8888 3333',
    email: 'sales@pflame.com.au',
    hours: 'Mon-Fri 9-6',
    services: ['sales', 'service'],
    product_lines: ['wood', 'gas'],
    status: 'active',
    has_burn_demos: true,
    burn_demo_notes: 'Wood burner demos every Saturday morning.'
  },
  {
    id: '4',
    name: 'Melbourne Warmth Co',
    address: '88 Collins St',
    suburb: 'Melbourne',
    state: 'VIC',
    postcode: '3000',
    lat: -37.8136,
    lng: 144.9631,
    phone: '(03) 9555 1234',
    email: 'hello@melwarmth.com.au',
    hours: 'Mon-Sun 9-5',
    services: ['sales', 'service', 'parts'],
    product_lines: ['wood', 'gas', 'electric'],
    status: 'active',
    has_burn_demos: true,
    burn_demo_notes: 'Full showroom with live gas and electric demos daily.'
  },
  {
    id: '5',
    name: 'St Kilda Hearth & Home',
    address: '22 Fitzroy St',
    suburb: 'St Kilda',
    state: 'VIC',
    postcode: '3182',
    lat: -37.8617,
    lng: 144.9785,
    phone: '(03) 9444 5678',
    email: 'info@stkildahearth.com',
    hours: 'Mon-Sat 10-5',
    services: ['sales', 'parts'],
    product_lines: ['electric', 'gas'],
    status: 'active',
    has_burn_demos: false
  }
];

export const SEED_PRODUCTS: Product[] = [
  { sku: 'DYN-W100', name: 'Dynamo Blaze 100', product_line: 'wood', tags: ['freestanding', 'radiant'] },
  { sku: 'DYN-W200', name: 'Dynamo Blaze 200', product_line: 'wood', tags: ['insert', 'convection'] },
  { sku: 'DYN-G300', name: 'Dynamo Flame 300', product_line: 'gas', tags: ['flued', 'remote'] },
  { sku: 'DYN-G350', name: 'Dynamo Flame 350 Premium', product_line: 'gas', tags: ['balanced-flue', 'premium'] },
  { sku: 'DYN-E400', name: 'Dynamo Ember 400', product_line: 'electric', tags: ['wall-mount', 'LED'] },
  { sku: 'DYN-E450', name: 'Dynamo Ember 450 XL', product_line: 'electric', tags: ['freestanding', 'smart'] },
  { sku: 'DYN-W500', name: 'Dynamo Inferno 500', product_line: 'wood', tags: ['freestanding', 'high-output'] },
  { sku: 'DYN-G600', name: 'Dynamo Flame 600 Linear', product_line: 'gas', tags: ['linear', 'frameless'] },
];

export const SEED_OUTLET_PRODUCTS: OutletProduct[] = [
  // Sydney Fireplace Boutique (id: 1) - large showroom
  { outlet_id: '1', product_sku: 'DYN-W100', on_display: true, burn_model: true, notes: 'Main showroom floor' },
  { outlet_id: '1', product_sku: 'DYN-G300', on_display: true, burn_model: true, notes: 'Live gas demo area' },
  { outlet_id: '1', product_sku: 'DYN-G350', on_display: true, burn_model: false },
  { outlet_id: '1', product_sku: 'DYN-E400', on_display: true, burn_model: false },
  { outlet_id: '1', product_sku: 'DYN-E450', on_display: false, burn_model: false, notes: 'Available to order' },
  { outlet_id: '1', product_sku: 'DYN-W500', on_display: true, burn_model: true, notes: 'Outdoor burn area' },
  // North Shore Heating (id: 2) - smaller, gas/electric focus
  { outlet_id: '2', product_sku: 'DYN-G300', on_display: true, burn_model: false },
  { outlet_id: '2', product_sku: 'DYN-E400', on_display: true, burn_model: false },
  { outlet_id: '2', product_sku: 'DYN-E450', on_display: true, burn_model: false },
  // Parramatta Flame Centre (id: 3) - wood/gas
  { outlet_id: '3', product_sku: 'DYN-W100', on_display: true, burn_model: true, notes: 'Saturday burn demos' },
  { outlet_id: '3', product_sku: 'DYN-W200', on_display: true, burn_model: false },
  { outlet_id: '3', product_sku: 'DYN-G300', on_display: true, burn_model: false },
  { outlet_id: '3', product_sku: 'DYN-G600', on_display: false, burn_model: false, notes: 'Catalogue only' },
  // Melbourne Warmth Co (id: 4) - full range
  { outlet_id: '4', product_sku: 'DYN-W100', on_display: true, burn_model: false },
  { outlet_id: '4', product_sku: 'DYN-W200', on_display: true, burn_model: true },
  { outlet_id: '4', product_sku: 'DYN-G300', on_display: true, burn_model: true, notes: 'Premium demo room' },
  { outlet_id: '4', product_sku: 'DYN-G350', on_display: true, burn_model: true },
  { outlet_id: '4', product_sku: 'DYN-E400', on_display: true, burn_model: false },
  { outlet_id: '4', product_sku: 'DYN-E450', on_display: true, burn_model: false },
  { outlet_id: '4', product_sku: 'DYN-W500', on_display: false, burn_model: false, notes: 'Order in 2 weeks' },
  { outlet_id: '4', product_sku: 'DYN-G600', on_display: true, burn_model: true, notes: 'Feature wall install' },
  // St Kilda Hearth & Home (id: 5) - electric/gas
  { outlet_id: '5', product_sku: 'DYN-E400', on_display: true, burn_model: false },
  { outlet_id: '5', product_sku: 'DYN-E450', on_display: true, burn_model: false },
  { outlet_id: '5', product_sku: 'DYN-G350', on_display: true, burn_model: false },
];

export const POSTCODE_DATA: PostcodeCentroid[] = [
  { postcode: '2000', suburb: 'Sydney', state: 'NSW', lat: -33.8688, lng: 151.2093 },
  { postcode: '2065', suburb: 'Crows Nest', state: 'NSW', lat: -33.8248, lng: 151.2014 },
  { postcode: '2150', suburb: 'Parramatta', state: 'NSW', lat: -33.8150, lng: 151.0011 },
  { postcode: '3000', suburb: 'Melbourne', state: 'VIC', lat: -37.8136, lng: 144.9631 },
  { postcode: '3182', suburb: 'St Kilda', state: 'VIC', lat: -37.8617, lng: 144.9785 },
  { postcode: '4000', suburb: 'Brisbane', state: 'QLD', lat: -27.4698, lng: 153.0251 },
  { postcode: '6000', suburb: 'Perth', state: 'WA', lat: -31.9505, lng: 115.8605 },
  { postcode: '5000', suburb: 'Adelaide', state: 'SA', lat: -34.9285, lng: 138.6007 },
  { postcode: '2148', suburb: 'Blacktown', state: 'NSW', lat: -33.7712, lng: 150.9063 },
  { postcode: '3121', suburb: 'Richmond', state: 'VIC', lat: -37.8230, lng: 144.9980 }
];

export const Icons = {
  Search: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  Chat: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>,
  Admin: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>,
  Docs: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  Fire: () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M11.5 2C11.5 2 9.5 4.5 9.5 7.5C9.5 10.5 11.5 12 11.5 12C11.5 12 13.5 10.5 13.5 7.5C13.5 4.5 11.5 2 11.5 2ZM11.5 22C16.1944 22 20 18.1944 20 13.5C20 10.5 18 8 18 8C18 8 18.5 10 17 11.5C15.5 13 13.5 12.5 13.5 12.5C13.5 12.5 16 9 14 6C12.5 3.5 9 1.5 9 1.5C9 1.5 10 4 8 7C6.5 9.5 4 12 4 15.5C4 19.0888 7.36142 22 11.5 22Z" /></svg>,
  Location: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Products: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
  Link: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
  TestTube: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 001.5 2.25M14.25 3.104c.251.023.501.05.75.082M19 14.5l-4.091-4.091a2.25 2.25 0 01-.659-1.591V3.104" /></svg>,
};
