
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Order } from '../../lib/types';
import { getOrders } from '../../lib/api';
import { OrderStatusBadge } from '../../components/common/StatusBadge';
import { ProfileEditor } from '../../components/customer/ProfileEditor';
import { OrderTimeline } from '../../components/customer/OrderTimeline';
import {
  ShoppingBag,
  RefreshCw,
  Home,
  LogOut,
  ChevronDown,
  ChevronUp,
  Package,
} from 'lucide-react';

interface CustomerDashboardProps {
  onOpenOrderModal: () => void;
}

export const CustomerDashboardPage: React.FC<CustomerDashboardProps> = ({
  onOpenOrderModal,
}) => {
  const { profile, user, logout } = useAuth();

  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  useEffect(() => {
    loadCustomerOrders();
  }, [profile?.id, user?.id]);

  const loadCustomerOrders = async () => {
    const targetId = profile?.id || user?.id;

    if (!targetId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const data = await getOrders(targetId);
      setOrders(data);
    } catch (error) {
      console.error('Error fetching customer orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleOrder = (orderId: string) => {
    setExpandedOrderId((previous) =>
      previous === orderId ? null : orderId
    );
  };

  return (
    <div className="min-h-screen bg-[#FFF3DD] text-[#553322]">
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-5 sm:py-5 lg:px-8">

        {/* Top Actions */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#C69A45]/40 bg-[#F8E7CB] px-3 py-2 text-xs font-bold text-[#7B211F] hover:bg-[#EDD4AE]"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>

          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-[#C69A45]/40 bg-[#F8E7CB] px-3 py-2 text-xs font-bold text-[#7B211F] hover:bg-[#EDD4AE]"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-4 flex flex-wrap gap-2 border-b border-[#C69A45]/30 pb-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              activeTab === 'orders'
                ? 'bg-[#7B211F] text-[#FFF3DD]'
                : 'text-[#553322] hover:bg-[#F8E7CB]'
            }`}
          >
            My Orders ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              activeTab === 'profile'
                ? 'bg-[#7B211F] text-[#FFF3DD]'
                : 'text-[#553322] hover:bg-[#F8E7CB]'
            }`}
          >
            Profile & Address Settings
          </button>
        </div>

        {activeTab === 'profile' ? (
          <ProfileEditor />
        ) : (
          <div>

            {/* Order Heading */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#7B211F] sm:text-2xl">
                  My Order History
                </h2>

                <p className="mt-0.5 text-xs text-[#755D49]">
                  Click an order to view tracking and details
                </p>
              </div>

              <button
                onClick={loadCustomerOrders}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#7B211F] hover:bg-[#F8E7CB] disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
                />
                Refresh
              </button>
            </div>

            {/* Loading */}
            {isLoading ? (
              <div className="py-10 text-center text-sm text-[#7B211F]">
                Loading your orders...
              </div>
            ) : orders.length === 0 ? (

              /* Empty State */
              <div className="rounded-xl border border-[#C69A45]/30 bg-[#F8E7CB]/60 px-4 py-10 text-center">
                <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-[#C69A45]" />

                <h3 className="font-serif text-lg font-bold text-[#7B211F]">
                  No Orders Yet
                </h3>

                <p className="mt-1 text-xs text-[#755D49]">
                  You haven't placed any orders yet.
                </p>

                <button
                  onClick={onOpenOrderModal}
                  className="mt-4 rounded-full bg-[#7B211F] px-5 py-2.5 text-xs font-bold text-[#FFF3DD] hover:bg-[#5A1715]"
                >
                  Place Your First Order
                </button>
              </div>

            ) : (

              /* Compact Order List */
              <div className="space-y-2.5">
                {orders.map((order) => {
                  const isExpanded = expandedOrderId === order.id;

                  return (
                    <div
                      key={order.id}
                      className={`overflow-hidden rounded-xl border transition-all ${
                        isExpanded
                          ? 'border-[#C69A45] bg-[#F8E7CB]/70 shadow-sm'
                          : 'border-[#C69A45]/35 bg-[#F8E7CB]/50 hover:border-[#C69A45]/70'
                      }`}
                    >

                      {/* Clickable Order Summary */}
                      <button
                        type="button"
                        onClick={() => toggleOrder(order.id)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left sm:px-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">

                          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#EDD4AE] text-[#7B211F]">
                            <Package className="h-5 w-5" />
                          </div>

                          <div className="min-w-0">
                            <p className="break-all font-mono text-xs font-bold text-[#7B211F] sm:text-sm">
                              {order.order_number}
                            </p>

                            <p className="mt-1 text-xs text-[#553322]">
                              Andhra Boorelu
                              <span className="mx-1.5 text-[#C69A45]">•</span>
                              {order.quantity}{' '}
                              {order.quantity === 1 ? 'Box' : 'Boxes'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-shrink-0 items-center gap-2">
                          <div className="hidden sm:block">
                            <OrderStatusBadge
                              status={order.order_status}
                              size="sm"
                            />
                          </div>

                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-[#7B211F]" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-[#7B211F]" />
                          )}
                        </div>
                      </button>

                      {/* Mobile Status */}
                      <div className="px-3 pb-2 sm:hidden">
                        <OrderStatusBadge
                          status={order.order_status}
                          size="sm"
                        />
                      </div>

                      {/* Expanded Tracking */}
                      {isExpanded && (
                        <div className="border-t border-[#C69A45]/30 bg-[#FFF3DD] px-3 py-3 sm:px-4 sm:py-4">
                          <OrderTimeline
                            order={order}
                            onRefresh={loadCustomerOrders}
                          />
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};
