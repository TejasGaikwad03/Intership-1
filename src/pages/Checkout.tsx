import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts, type Product } from "@/hooks/useProducts";
import { api } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, ArrowLeft } from "lucide-react";

const Checkout = () => {
    const { productId } = useParams();
    const navigate = useNavigate();
    // Using useProducts to access cached data or refetch
    // In a real app, might want a specific 'getProduct' endpoint
    const { data } = useProducts({
        search: '', category: '', priceMin: 0, priceMax: 10000, ratingMin: 0, inStock: false, sort: 'newest', page: 1, limit: 100
    });

    const product = data?.products.find((p: Product) => p.id === productId);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        payment_method: "COD"
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!productId) return <div>Invalid Product ID</div>;
    if (data && !product) return <div>Product not found or loading...</div>;
    if (!data) return <div>Loading...</div>;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await api.createOrder({
                product_id: product.id,
                customer: {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    address: {
                        street: formData.street,
                        city: formData.city,
                        state: formData.state,
                        zip: formData.zip
                    }
                },
                payment_method: formData.payment_method,
                total_price: product.price
            });
            toast.success("Order placed successfully!");
            navigate('/');
        } catch (error) {
            toast.error("Failed to place order: " + (error as Error).message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto max-w-4xl py-10 px-4">
            <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to Catalog
            </Button>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Order Details */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="aspect-square w-full max-w-[200px] overflow-hidden rounded-lg border bg-secondary mx-auto">
                                {product.image_url && <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />}
                            </div>
                            <div>
                                <h3 className="font-heading text-lg font-semibold">{product.name}</h3>
                                <p className="text-sm text-muted-foreground">{product.brand}</p>
                            </div>
                            <div className="flex justify-between border-t pt-4">
                                <span className="font-medium">Total</span>
                                <span className="font-heading text-xl font-bold">${product.price.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Checkout Form */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping & Payment</CardTitle>
                            <CardDescription>Enter your details to complete the purchase.</CardDescription>
                        </CardHeader>
                        <form onSubmit={handleSubmit}>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input required id="name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input type="email" id="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input required type="tel" id="phone" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="street">Street Address</Label>
                                    <Input required id="street" value={formData.street} onChange={e => setFormData({ ...formData, street: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input required id="city" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="state">State</Label>
                                        <Input required id="state" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="zip">Zip Code</Label>
                                        <Input required id="zip" value={formData.zip} onChange={e => setFormData({ ...formData, zip: e.target.value })} />
                                    </div>
                                </div>

                                <div className="space-y-2 pt-4">
                                    <Label>Payment Method</Label>
                                    <RadioGroup value={formData.payment_method} onValueChange={val => setFormData({ ...formData, payment_method: val })}>
                                        <div className="flex items-center space-x-2 rounded-md border p-3">
                                            <RadioGroupItem value="COD" id="cod" />
                                            <Label htmlFor="cod">Cash on Delivery</Label>
                                        </div>
                                        <div className="flex items-center space-x-2 rounded-md border p-3">
                                            <RadioGroupItem value="Card" id="card" />
                                            <Label htmlFor="card">Credit/Debit Card</Label>
                                        </div>
                                        <div className="flex items-center space-x-2 rounded-md border p-3">
                                            <RadioGroupItem value="UPI" id="upi" />
                                            <Label htmlFor="upi">UPI</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" type="submit" disabled={isSubmitting}>
                                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Place Order
                                </Button>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
