const orders = [
    { id: 1, status: "Delivered", price: 100, tax: 10 },
    { id: 2, status: "Cancelled", price: 200, tax: 20 },
    { id: 3, status: "Delivered", price: 300, tax: 30 }
];

function calculateTotalRevenue (orderList) {
    return orderList
    .filter(order => order.status === "Delivered")
    .map(order => order.price + order.tax)
    .reduce((total, finalPrice) => total + finalPrice, 0);

}
console.log(calculateTotalRevenue(orders));

// =======================
// KỊCH BẢN 1: Mảng chuẩn
// =======================
console.log("=== Kịch bản 1: Mảng chuẩn ===");
console.log("Doanh thu:", calculateTotalRevenue(orders));
// Kết quả mong đợi: 440


// =======================
// KỊCH BẢN 2: Mảng rỗng
// =======================
console.log("\n=== Kịch bản 2: Mảng rỗng ===");
console.log("Doanh thu:", calculateTotalRevenue([]));
// Kết quả mong đợi: 0


// =========================================
// KỊCH BẢN 3: Mảng chứa dữ liệu dị thường
// =========================================
const edgeCaseOrders = [
    { id: 1, status: "Cancelled", price: 100, tax: 10 }, // Không được tính
    { id: 2, status: "Delivered", price: 0, tax: 0 },     // Giá trị bằng 0
    { id: 3, status: "Delivered", price: -50, tax: 5 },   // Giá âm
    { id: 4, status: "Pending", price: 500, tax: 50 }     // Không được tính
];

console.log("\n=== Kịch bản 3: Dữ liệu dị thường ===");
console.log("Doanh thu:", calculateTotalRevenue(edgeCaseOrders));
// Kết quả mong đợi: -45
// (0 + 0) + (-50 + 5) = -45