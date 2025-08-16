"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Home } from "lucide-react"
import { motion } from "framer-motion"

export default function OrderSuccessPage() {
  const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
          </div>

          <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been successfully placed and is being processed.
          </p>

          <Card className="backdrop-blur-sm bg-card/50 border-border/50 mb-8">
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Order Number:</span>
                <span className="font-mono text-primary">#{orderNumber}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <h3 className="font-semibold">Processing</h3>
                  <p className="text-sm text-muted-foreground">1-2 business days</p>
                </div>

                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <h3 className="font-semibold">Shipping</h3>
                  <p className="text-sm text-muted-foreground">3-5 business days</p>
                </div>

                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <Home className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <h3 className="font-semibold">Delivery</h3>
                  <p className="text-sm text-muted-foreground">To your door</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Button asChild size="lg">
              <Link href="/profile/orders">View Order Status</Link>
            </Button>

            <div className="flex justify-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/categories">Continue Shopping</Link>
              </Button>

              <Button variant="outline" asChild>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
