export interface ProductSpecs {
  [key: string]: string;
}

export interface Product {
  id: string;
  category: string;
  name: string;
  price: number;
  specs: ProductSpecs;
  tagline: string;
  image: string;
  status: string;
}

export interface CategoryDetail {
  desc: string;
  sub: string;
}

export interface CategoryDetails {
  [key: string]: CategoryDetail;
}

export interface ShippingAddress {
  id: string;
  type: string;
  street: string;
  city: string;
  zip: string;
  country: string;
}

export interface User {
  name: string;
  id: string;
}

export interface Order {
  id: string;
  date: string;
  items: string[];
  status: string;
  total: number;
  shipping: ShippingAddress;
}

export interface AIRecommendation {
  reasoning: string;
  productIds: string[];
}
