import { Badge } from "@/components/ui/badge"
import { Package, Truck, CheckCircle, Clock, XCircle } from "lucide-react"

interface OrderStatusBadgeProps {
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  showIcon?: boolean
}

export function OrderStatusBadge({ status, showIcon = true }: OrderStatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "pending":
        return {
          color: "bg-gray-100 text-gray-800 hover:bg-gray-200",
          icon: <Clock className="h-3 w-3" />,
          label: "Pending",
        }
      case "processing":
        return {
          color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
          icon: <Package className="h-3 w-3" />,
          label: "Processing",
        }
      case "shipped":
        return {
          color: "bg-blue-100 text-blue-800 hover:bg-blue-200",
          icon: <Truck className="h-3 w-3" />,
          label: "Shipped",
        }
      case "delivered":
        return {
          color: "bg-green-100 text-green-800 hover:bg-green-200",
          icon: <CheckCircle className="h-3 w-3" />,
          label: "Delivered",
        }
      case "cancelled":
        return {
          color: "bg-red-100 text-red-800 hover:bg-red-200",
          icon: <XCircle className="h-3 w-3" />,
          label: "Cancelled",
        }
      default:
        return {
          color: "bg-gray-100 text-gray-800 hover:bg-gray-200",
          icon: <Clock className="h-3 w-3" />,
          label: "Unknown",
        }
    }
  }

  const config = getStatusConfig(status)

  return (
    <Badge className={config.color}>
      <div className="flex items-center gap-1">
        {showIcon && config.icon}
        {config.label}
      </div>
    </Badge>
  )
}
