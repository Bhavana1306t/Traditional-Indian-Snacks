
import React, { useEffect, useState } from 'react';
import { Order, OrderStatusHistory } from '../../lib/types';
import { getOrderTimeline } from '../../lib/api';
import {
  CheckCircle2,
  Circle,
  Clock,
  Package,
  Truck,
  Store,
  RefreshCw,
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

  const handleRefresh = async () => {
    await loadTimeline();
    onRefresh?.();
  };

  const status = String(order.order_status || '').toLowerCase();

  const isPickup = order.delivery_type === 'pickup';
  const isCancelled = status.includes('cancel');

  const isDelivered =
    status.includes('delivered') ||
    status.includes('picked up') ||
    status.includes('picked_up');

  const isOutForDelivery =
    status.includes('out for delivery') ||
    status.includes('shipped') ||
    status.includes('dispatched');

  const isReady = status.includes('ready');

  const isPreparing =
    status.includes('prepar') ||
    status.includes('confirmed') ||
    status.includes('freshly') ||
    isReady ||
    isOutForDelivery ||
    isDelivered;

  const currentStep = isDelivered
    ? 3
    : isReady || isOutForDelivery
      ? 2
      : isPreparing
        ? 1
        : 0;

  const heading = isCancelled
    ? 'Order Cancelled'
    : isDelivered
      ? isPickup
        ? 'Order Picked Up'
        : 'Order Delivered'
      : isOutForDelivery
        ? 'Out for Delivery'
        : isReady
          ? 'Ready for Pickup'
          : isPreparing
            ? 'Your Order Is Being Prepared'
            : 'Order Received';

  const description = isCancelled
    ? 'Please contact us if you need assistance.'
    : isDelivered
      ? 'Thank you for ordering with us!'
      : isOutForDelivery
        ? 'Your order is on its way.'
        : isReady
          ? 'Your order is ready to collect.'
          : isPreparing
            ? 'We are preparing your fresh Andhra Boorelu.'
            : 'We will update you once your order is confirmed.';

  const steps = [
    { title: 'Ordered', icon: CheckCircle2 },
    { title: 'Preparing', icon: Clock },
    {
      title: isPickup ? 'Ready' : 'Shipped',
      icon: isPickup ? Store : Truck,
    },
    {
      title: isPickup ? 'Picked Up' : 'Delivered',
      icon: Package,
    },
  ];

  return (
    <div className="space-y-3">

      {/* Current Status */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">

          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#F8E7CB] text-[#A8792B]">
            {isPickup ? (
              <Store className="h-5 w-5" />
            ) : (
              <Package className="h-5 w-5" />
            )}
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#7B211F]">
              {heading}
            </h3>

            <p className="mt-0.5 text-[11px] text-[#755D49]">
              {description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isLoading}
          aria-label="Refresh tracking"
          title="Refresh tracking"
          className="flex-shrink-0 rounded-full p-2 text-[#7B211F] hover:bg-[#F8E7CB] disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
          />
        </button>
      </div>

      {/* Tracking Progress */}
      {isCancelled ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
          This order has been cancelled. Please contact the store owner.
        </div>
      ) : (
        <div className="rounded-lg border border-[#E4D2B0] bg-[#F8E7CB]/50 px-2 py-3 sm:px-4">

          <div className="relative grid grid-cols-4">

            {/* Background Line */}
            <div className="absolute left-[12.5%] right-[12.5%] top-[11px] h-[3px] rounded-full bg-[#DCC89D]" />

            {/* Completed Line */}
            <div
              className="absolute left-[12.5%] top-[11px] h-[3px] rounded-full bg-[#A8792B] transition-all duration-500"
              style={{
                width: `${(currentStep / 3) * 75}%`,
              }}
            />

            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const completed = currentStep > index;
              const active = currentStep === index;

              return (
                <div
                  key={step.title}
                  className="relative z-10 flex min-w-0 flex-col items-center text-center"
                >
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                      completed || active
                        ? 'border-[#A8792B] bg-[#FFF3DD] text-[#8B641F]'
                        : 'border-[#DCC89D] bg-[#FFF3DD] text-[#A78D70]'
                    }`}
                  >
                    {completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : active ? (
                      <StepIcon className="h-3.5 w-3.5" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <span
                    className={`mt-1.5 px-0.5 text-[9px] leading-tight sm:text-[10px] ${
                      completed || active
                        ? 'font-bold text-[#553322]'
                        : 'text-[#A78D70]'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Delivery Details Only */}
      <div className="rounded-lg border border-[#E4D2B0] bg-[#F8E7CB]/50 p-3">

        <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A4D]">
          Delivery Details
        </p>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#553322]">
          {isPickup ? (
            <Store className="h-3.5 w-3.5 text-[#A8792B]" />
          ) : (
            <Truck className="h-3.5 w-3.5 text-[#A8792B]" />
          )}

          {isPickup ? 'Kitchen Pickup' : 'Home Delivery'}
        </p>

        {order.preferred_date && (
          <p className="mt-1 text-[11px] text-[#755D49]">
            Date: {order.preferred_date}
          </p>
        )}

        {order.preferred_time && (
          <p className="mt-1 text-[11px] text-[#755D49]">
            Time: {order.preferred_time}
          </p>
        )}

        {order.delivery_address && (
          <p className="mt-2 flex items-start gap-1.5 break-words text-[11px] text-[#755D49]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#A8792B]" />
            {order.delivery_address}
          </p>
        )}
      </div>

      {/* Special Instructions */}
      {order.instructions && (
        <div className="rounded-lg border border-[#E4D2B0] bg-[#F8E7CB]/50 p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A6A4D]">
            Special Instructions
          </p>

          <p className="mt-1 text-xs text-[#553322]">
            {order.instructions}
          </p>
        </div>
      )}

      {/* Order Updates */}
      <div className="border-t border-[#DCC89D] pt-3">

        <h4 className="mb-2 text-xs font-bold text-[#7B211F]">
          Order Updates
        </h4>

        {isLoading ? (
          <p className="text-[11px] text-[#755D49]">
            Loading order updates...
          </p>
        ) : history.length > 0 ? (
          <div className="space-y-2">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 text-[11px]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-[#A8792B]" />

                  <span className="font-medium text-[#553322]">
                    {item.new_status}
                  </span>
                </div>

                <span className="flex-shrink-0 text-right text-[#8A6A4D]">
                  {new Date(item.created_at).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-[#755D49]">
            No additional updates yet.
          </p>
        )}

      </div>
    </div>
  );
};
