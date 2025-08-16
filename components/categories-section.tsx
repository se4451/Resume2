"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Laptop, Headphones, Gamepad2, Home, Shirt } from "lucide-react"

const categories = [
  {
    name: "Smartphones",
    icon: Smartphone,
    image: "/modern-smartphones.png",
    count: "2,500+ items",
  },
  {
    name: "Laptops",
    icon: Laptop,
    image: "/modern-laptops.png",
    count: "1,200+ items",
  },
  {
    name: "Headphones",
    icon: Headphones,
    image: "/premium-headphones.png",
    count: "800+ items",
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    image: "/gaming-accessories.png",
    count: "1,500+ items",
  },
  {
    name: "Home Appliances",
    icon: Home,
    image: "/modern-kitchen-appliances.png",
    count: "900+ items",
  },
  {
    name: "Fashion",
    icon: Shirt,
    image: "/fashion-clothing-collection.png",
    count: "3,000+ items",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-heading mb-4">Top Categories</h2>
          <p className="text-muted-foreground text-lg">Explore our wide range of products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group cursor-pointer glass hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <div className="flex items-center space-x-2 mb-2">
                          <Icon className="w-6 h-6" />
                          <h3 className="text-xl font-semibold font-heading">{category.name}</h3>
                        </div>
                        <p className="text-sm text-gray-200">{category.count}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
