"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Package, Truck, CheckCircle, Download } from "lucide-react"
import { motion } from "framer-motion"

// Mock order data
const mockOrderDetails = {
  id: "ORD-001",
  date: "2024-01-15",
  status: "delivered",
  total: 299.99,
  subtotal: 299.99,
  shipping: 0,
  tax: 24.0,
  trackingNumber: "TRK123456789",
  estimatedDelivery: "2024-01-18",
  actualDelivery: "2024-01-17",
  shippingAddress: {
    name: "John Doe",
    address: "123 Main St",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "United States",
  },
  items: [
    {
      id: "1",
      name: "iPhone 15 Pro",
      image: "/samsung-galaxy-s24-ultra.png",
      price: 299.99,
      quantity: 1,
      color: "Natural Titanium",
      storage: "256GB",
    },
  ],
  timeline: [
    { status: "Order Placed", date: "2024-01-15", completed: true },
    { status: "Processing", date: "2024-01-15", completed: true },
    { status: "Shipped", date: "2024-01-16", completed: true },
    { status: "Delivered", date: "2024-01-17", completed: true },
  ],
}

export default function OrderDetailsPage() {
  const params = useParams()
  const orderId = params.id

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return <Badge variant="default">Delivered</Badge>
      case "shipped":
        return <Badge variant="secondary">Shipped</Badge>
      case "processing":
        return <Badge variant="outline">Processing</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/profile/orders">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Link>
        </Button>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Order {mockOrderDetails.id}</h1>
            <p className="text-muted-foreground">Placed on {mockOrderDetails.date}</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            {getStatusBadge(mockOrderDetails.status)}
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Invoice
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrderDetails.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 rounded-lg border bg-background/50">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {item.color}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {item.storage}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Order Timeline */}
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Order Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrderDetails.timeline.map((step, index) => (
                  <div key={step.status} className="flex items-center space-x-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : index === 0 ? (
                        <Package className="w-4 h-4" />
                      ) : (
                        <Truck className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.status}
                      </p>
                      <p className="text-sm text-muted-foreground">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary & Shipping */}
        <div className="space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${mockOrderDetails.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{mockOrderDetails.shipping === 0 ? "Free" : `$${mockOrderDetails.shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${mockOrderDetails.tax}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${mockOrderDetails.total}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium">Delivery Address</h4>
                <div className="text-sm text-muted-foreground mt-1">
                  <p>{mockOrderDetails.shippingAddress.name}</p>
                  <p>{mockOrderDetails.shippingAddress.address}</p>
                  <p>
                    {mockOrderDetails.shippingAddress.city}, {mockOrderDetails.shippingAddress.state}{" "}
                    {mockOrderDetails.shippingAddress.zipCode}
                  </p>
                  <p>{mockOrderDetails.shippingAddress.country}</p>
                </div>
              </div>

              {mockOrderDetails.trackingNumber && (
                <div>
                  <h4 className="font-medium">Tracking Number</h4>
                  <p className="text-sm font-mono text-muted-foreground">{mockOrderDetails.trackingNumber}</p>
                </div>
              )}

              {mockOrderDetails.status === "delivered" && (
                <div>
                  <h4 className="font-medium">Delivered On</h4>
                  <p className="text-sm text-muted-foreground">{mockOrderDetails.actualDelivery}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {mockOrderDetails.status === "delivered" && (
            <Card className="backdrop-blur-sm bg-card/50 border-border/50">
              <CardContent className="pt-6">
                <Button className="w-full">Write a Review</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
