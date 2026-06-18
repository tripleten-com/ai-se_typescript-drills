// TODO: Lesson 2 - create a literal union type for OrderStatus ("processing" | "shipped" | "delivered")
// and use it to replace the broad 'string' type to prevent typos.

export type OrderStatus = "processing" | "shipped" | "delivered";

export function updateOrderStatus(orderId: string, status: OrderStatus) {
  console.log(`Order ${orderId} is now ${status}`);
}

updateOrderStatus("ORD-001", "processing");
// updateOrderStatus("ORD-002", "shiped"); // <-- This typo should be caught by TypeScript!
