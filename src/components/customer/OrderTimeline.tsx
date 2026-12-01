
import React, { useEffect, useState } from 'react';
import { Order, OrderStatusHistory } from '../../lib/types';
import { getOrderTimeline } from '../../lib/api';
import { OrderStatusBadge } from '../common/StatusBadge';
import {
  CheckCircle2,
  Circle,
  Clock,
  Package,
  Truck,
  Store,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  MapPin,
} from 'lucide-react';

interface OrderTimelineProps {
  order: Order;
  onRefresh?: () => void;
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({
  order,
  onRefresh,
}) => {
  const [history, setHistory] = useState<OrderStatusHistory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    loadTimeline();
  }, [order.id, order.order_status]);

  const loadTimeline = async () => {
    setIsLoading(true);

    try {
      const data = await getOrderTimeline(order.id);
      setHistory(data);
    } catch (error) {
      console.error('Failed to load order timeline:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const status = String(order.order_status || '').toLowerCase();
  const isPickup = order.delivery_type === 'pickup';
  const isCancelled = status.includes('cancel');
  const isDelivered =
    status.includes('delivered') ||
    status.includes('picked up') ||
    status.includes('picked_up');

  const isReady =
    status.includes('ready') ||
    status.includes('out for delivery') ||
    status.includes('dispatched');

  const isPreparing =
    status.includes('prepar') ||
    status.includes('confirmed') ||
    status.includes('freshly');

  const currentStep = isDelivered
    ? 3
    : isReady
      ? 2
      : isPreparing
        ? 1
        : 0;

  const heading = isCancelled
    ? 'Your order has been cancelled'
    : isDelivered
      ? isPickup
        ? 'Your order has been picked up'
        : 'Your order has been delivered'
      : isReady
        ? isPickup
          ? 'Your order is ready for pickup'
          : 'Your order is out for delivery'
        : isPreparing
          ? 'Your order is being prepared'
          : 'Your order has been received';

  const description = isCancelled
    ? 'Please contact us if you need any assistance.'
    : isDelivered
      ? 'Thank you for ordering with Traditional Indian Snacks!'
      : isReady
        ? isPickup
          ? 'Your order is ready. You can collect it from our kitchen.'
          : 'Your order is on its way.'
        : isPreparing
          ? "We'll update you when your order is ready."
          : "We'll update you once your order is confirmed.";

  const steps = [
    {
      title: 'Order Placed',
      icon: CheckCircle2,
    },
    {
      title: 'Preparing',
      icon: Clock,
    },
    {
      title: isPickup ? 'Ready for Pickup' : 'Delivery',
      icon: isPickup ? Store : Truck,
    },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCC89D] bg-[#FFF3DD] shadow-md">

      {/* Order Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCC89D] bg-[#F8E7CB] px-5 py-5 sm:px-7">
        <div>
          <p className="text-xs font-serif uppercase tracking-widest text-[#8A6A4D]">
            Order
          </p>

          <h3 className="mt-1 text-xl font-serif font-bold text-[#7B211F] sm:text-2xl">
            #{order.order_number}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <OrderStatusBadge
            status={order.order_status}
            size="md"
          />

          {onRefresh && (
            <button
              type="button"
              onClick={() => {
                loadTimeline();
                onRefresh();
              }}
              disabled={isLoading}
              title="Refresh order status"
              aria-label="Refresh order status"
              className="rounded-full p-2 text-[#7B211F] transition hover:bg-[#EDD4AE] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  isLoading ? 'animate-spin' : ''
                }`}
              />
            </button>
          )}
        </div>
      </div>

      {/* Tracking Content */}
      <div className="px-5 py-6 sm:px-7 sm:py-8">

        {/* Current Status */}
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-[#DCC89D] bg-[#F8E7CB] text-[#A8792B] sm:h-16 sm:w-16">
            {isPickup ? (
              <Store className="h-7 w-7 sm:h-8 sm:w-8" />
            ) : (
              <Package className="h-7 w-7 sm:h-8 sm:w-8" />
            )}
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-[#7B211F] sm:text-xl">
              {heading}
            </h4>

            <p className="mt-1 text-sm text-[#755D49]">
              {description}
            </p>
          </div>
        </div>

        {/* Cancelled Message */}
        {isCancelled ? (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            This order is cancelled. Please contact the store owner for more information.
          </div>
        ) : (
          <>
            {/* Progress Timeline */}
            <div className="mt-9 grid grid-cols-3 gap-2">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const completed = currentStep > index;
                const active = currentStep === index;

                return (
                  <div
                    key={step.title}
                    className="relative flex flex-col items-center text-center"
                  >
                    {/* Progress connector */}
                    {index < 2 && (
                      <div
                        className={`absolute left-[60%] top-5 h-[2px] w-[80%] sm:top-6 ${
                          currentStep > index
                            ? 'bg-emerald-600'
                            : 'bg-[#DCC89D]'
                        }`}
                      />
                    )}

                    <div
                      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12 ${
                        completed || active
                          ? 'text-emerald-700'
                          : 'text-[#A78D70]'
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 className="h-8 w-8 sm:h-9 sm:w-9" />
                      ) : active ? (
                        <StepIcon className="h-8 w-8 sm:h-9 sm:w-9" />
                      ) : (
                        <Circle className="h-8 w-8 sm:h-9 sm:w-9" />
                      )}
                    </div>

                    <p
                      className={`relative z-10 mt-2 text-[11px] font-bold sm:text-sm ${
                        completed || active
                          ? 'text-[#553322]'
                          : 'text-[#A78D70]'
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Expandable Details */}
        <div className="mt-7 border-t border-[#E4D2B0] pt-5">
          <button
            type="button"
            onClick={() => setShowDetails((previous) => !previous)}
            aria-expanded={showDetails}
            className="flex w-full items-center justify-between text-left font-serif text-base font-bold text-[#7B211F] transition hover:text-[#A13A32] sm:text-lg"
          >
            <span>View tracking details</span>

            {showDetails ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </button>

          {showDetails && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              {/* Product */}
              <div className="rounded-xl border border-[#E4D2B0] bg-[#F8E7CB]/60 p-4">
                <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#8A6A4D]">
                  Product
                </p>

                <p className="mt-2 font-semibold text-[#553322]">
                  {order.product?.name || 'Andhra Poornalu'}
                </p>

                <p className="mt-1 text-sm text-[#755D49]">
                  Quantity: {order.quantity} Box(es)
                </p>
              </div>

              {/* Fulfillment */}
              <div className="rounded-xl border border-[#E4D2B0] bg-[#F8E7CB]/60 p-4">
                <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#8A6A4D]">
                  Fulfillment
                </p>

                <p className="mt-2 flex items-center gap-2 font-semibold text-[#553322]">
                  {isPickup ? (
                    <Store className="h-4 w-4 text-[#A8792B]" />
                  ) : (
                    <Truck className="h-4 w-4 text-[#A8792B]" />
                  )}

                  {isPickup ? 'Kitchen Pickup' : 'Home Delivery'}
                </p>

                {order.preferred_date && (
                  <p className="mt-1 text-sm text-[#755D49]">
                    Date: {order.preferred_date}
                  </p>
                )}

                {order.preferred_time && (
                  <p className="mt-1 text-sm text-[#755D49]">
                    Time: {order.preferred_time}
                  </p>
                )}

                {order.delivery_address && (
                  <p className="mt-2 flex items-start gap-2 break-words text-sm text-[#755D49]">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#A8792B]" />
                    {order.delivery_address}
                  </p>
                )}
              </div>

              {/* Instructions - only when available */}
              {order.instructions && (
                <div className="rounded-xl border border-[#E4D2B0] bg-[#F8E7CB]/60 p-4 sm:col-span-2">
                  <p className="text-xs font-serif font-bold uppercase tracking-wider text-[#8A6A4D]">
                    Special Instructions
                  </p>

                  <p className="mt-2 text-sm text-[#553322]">
                    {order.instructions}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Order History - concise */}
          {showDetails && history.length > 0 && (
            <div className="mt-5 border-t border-[#E4D2B0] pt-4">
              <p className="mb-3 text-xs font-serif font-bold uppercase tracking-wider text-[#8A6A4D]">
                Order Updates
              </p>

              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-700" />

                      <span className="font-semibold text-[#553322]">
                        {item.new_status}
                      </span>
                    </div>

                    <span className="text-right text-xs text-[#8A6A4D]">
                      {new Date(item.created_at).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
