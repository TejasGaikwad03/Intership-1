import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Calendar, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const OrderHistory = () => {
    const { user } = useAuth();

    const { data: orders, isLoading, error } = useQuery({
        queryKey: ['orders', user?.id],
        queryFn: () => api.getOrders(user!.id),
        enabled: !!user?.id,
    });

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">My Orders</h1>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-32 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8 text-center text-red-500">
                Failed to load orders. Please try again later.
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-6 font-heading text-2xl font-bold">My Orders</h1>

            {orders?.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                    <Package className="mb-4 h-12 w-12 opacity-20" />
                    <p>No orders found</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders?.map((order: any) => (
                        <Card key={order._id} className="overflow-hidden">
                            <CardHeader className="bg-muted/30 pb-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <Badge variant={order.status === 'Pending' ? 'secondary' : 'default'}>
                                            {order.status}
                                        </Badge>
                                        <span className="text-sm text-muted-foreground">
                                            Order #{order._id.slice(-6).toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-4 w-4" />
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <CreditCard className="h-4 w-4" />
                                            {order.payment_method}
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        {order.product?.image_url && (
                                            <img
                                                src={order.product.image_url}
                                                alt={order.product.name}
                                                className="h-16 w-16 rounded-md object-cover"
                                            />
                                        )}
                                        <div>
                                            <h3 className="font-semibold">{order.product?.name || 'Product unavailable'}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Qty: {order.quantity}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg">${order.total_price.toFixed(2)}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
