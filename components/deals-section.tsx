"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Clock, Star, ShoppingCart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const dealsProducts = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    price: 79,
    originalPrice: 129,
    discount: 39,
    rating: 4.5,
    reviews: 567,
    image: "/wireless-earbuds-product-photo.png",
    stock: 23,
  },
  {
    id: 2,
    name: "Smart Watch Series 9",
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.7,
    reviews: 234,
    image: "/placeholder-j5iti.png",
    stock: 15,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 49,
    originalPrice: 89,
    discount: 45,
    rating: 4.3,
    reviews: 789,
    image: "/bluetooth-speaker-product-photo.png",
    stock: 8,
  },
]

export function DealsSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-heading mb-4">Deals of the Day</h2>
          <p className="text-muted-foreground text-lg mb-6">Limited time offers - Don't miss out!</p>

          {/* Countdown Timer */}
          <div className="flex justify-center items-center space-x-4 mb-8">
            <Clock className="w-6 h-6 text-secondary" />
            <div className="flex space-x-2">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="text-center">
                  <div className="bg-primary text-primary-foreground rounded-lg px-3 py-2 font-bold text-xl min-w-[60px]">
                    {value.toString().padStart(2, "0")}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 capitalize">{unit}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dealsProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group cursor-pointer glass hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
                      -{product.discount}%
                    </Badge>
                    <Badge variant="outline" className="absolute top-2 right-2 bg-white/90">
                      {product.stock} left
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">{product.name}</h3>

                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">${product.price}</span>
                      <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                    </div>

                    <Button className="w-full bg-secondary hover:bg-secondary/90">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Grab Deal Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
