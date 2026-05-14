export interface OrderSummary {
  orderId: string;
  orderDate: string;
  customerName: string;
  channel: string;
  facilityId: string;
  statusId: string;
  grandTotal: number;
  currencyUom: string;
  itemCount: number;
  shippingMethod: string;
  orderAgeMinutes: number;
}

export interface PaginationMeta {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface OrderException {
  exceptionId: string;
  orderId: string;
  exceptionType: string;
  exceptionReason: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
  status: string;
  currentRoutingState: string;
}

export interface ExceptionsSummary {
  openExceptions: number;
  highPriority: number;
  staleExceptions: number;
  recentlyResolvedToday: number;
}

export interface OrderCustomer {
  partyId: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface OrderAddress {
  address1: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface OrderItemSummary {
  orderItemSeqId: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  statusId: string;
  allocatedFacilityId: string;
}

export interface OrderAllocation {
  fulfillmentStatus: string;
  carrier: string;
}

export interface OrderTimelineEvent {
  eventDate: string;
  eventType: string;
  message: string;
}

export interface OrderExceptionHistory {
  exceptionId: string;
  type: string;
  status: string;
  notes: string;
}

export interface OrderDetail {
  orderId: string;
  orderDate: string;
  customer: OrderCustomer;
  shippingAddress: OrderAddress;
  items: OrderItemSummary[];
  allocationSummary: OrderAllocation;
  timeline: OrderTimelineEvent[];
  exceptionHistory: OrderExceptionHistory[];
}

export interface OrderActionRequest {
  action: 'REROUTE' | 'CANCEL' | 'RETRY_ALLOCATION';
  targetFacilityId?: string;
  reason?: string;
}

export interface OrderActionResponse {
  success: boolean;
  message: string;
}

export interface OrderQueryParams {
  tab?: string;
  q?: string;
  statusId?: string;
  channel?: string;
  facilityId?: string;
  priority?: string;
  page?: number;
  size?: number;
  sort?: string;
  orderId?: string;
}
