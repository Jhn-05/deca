import { CheckCircle, Package, Truck, XCircle } from "lucide-react"
import type { Order } from "@/lib/orders-context"

interface OrderTimelineProps {
  order: Order
}

export function OrderTimeline({ order }: OrderTimelineProps) {
  const getTimelineSteps = (status: Order["status"]) => {
    const baseSteps = [
      {
        id: "pending",
        title: "Order Placed",
        description: "Your order has been received",
        icon: CheckCircle,
        completed: true,
        date: order.date,
      },
      {
        id: "processing",
        title: "Processing",
        description: "We're preparing your order",
        icon: Package,
        completed: status !== "pending",
        date: status !== "pending" ? order.date : undefined,
      },
      {
        id: "shipped",
        title: "Shipped",
        description: "Your order is on its way",
        icon: Truck,
        completed: status === "shipped" || status === "delivered",
        date: status === "shipped" || status === "delivered" ? order.date : undefined,
      },
      {
        id: "delivered",
        title: "Delivered",
        description: "Your order has been delivered",
        icon: CheckCircle,
        completed: status === "delivered",
        date: status === "delivered" ? order.date : undefined,
      },
    ]

    if (status === "cancelled") {
      return [
        baseSteps[0],
        {
          id: "cancelled",
          title: "Cancelled",
          description: "Your order has been cancelled",
          icon: XCircle,
          completed: true,
          date: order.date,
        },
      ]
    }

    return baseSteps
  }

  const steps = getTimelineSteps(order.status)

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const Icon = step.icon
        const isLast = index === steps.length - 1
        const isCancelled = step.id === "cancelled"

        return (
          <div key={step.id} className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed
                    ? isCancelled
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              {!isLast && <div className={`w-0.5 h-8 mt-2 ${step.completed ? "bg-green-200" : "bg-gray-200"}`} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4
                  className={`font-medium ${
                    step.completed ? (isCancelled ? "text-red-900" : "text-green-900") : "text-gray-500"
                  }`}
                >
                  {step.title}
                </h4>
                {step.date && <span className="text-sm text-gray-500">{new Date(step.date).toLocaleDateString()}</span>}
              </div>
              <p
                className={`text-sm ${
                  step.completed ? (isCancelled ? "text-red-600" : "text-green-600") : "text-gray-400"
                }`}
              >
                {step.description}
              </p>
              {step.id === "shipped" && order.trackingNumber && step.completed && (
                <p className="text-sm text-blue-600 mt-1">Tracking: {order.trackingNumber}</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
