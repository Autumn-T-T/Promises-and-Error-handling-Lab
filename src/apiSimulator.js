export class NetworkError extends Error {
    constructor(message) {
        super(message);
        this.name = "NetworkError";
    }
}
export class DataError extends Error {
    constructor(message) {
        super(message);
        this.name = "DataError";
    }
}
export const fetchProductCatalog = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    { id: 1, name: "Laptop", price: 1200 },
                    { id: 2, name: "Headphones", price: 200 }
                ]);
            }
            else {
                reject(new NetworkError("Failed to fetch product catalog"));
            }
        }, 1000);
    });
};
export const fetchProductReviews = (productId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    { reviewId: 1, content: "Great product!" },
                    { reviewId: 2, content: "Worth the price." }
                ]);
            }
            else {
                reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`));
            }
        }, 1500);
    });
};
export const fetchSalesReport = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve({ totalSales: 5000, unitsSold: 50, averagePrice: 100 });
            }
            else {
                reject(new NetworkError("Failed to fetch sales report"));
            }
        }, 1000);
    });
};
//# sourceMappingURL=apiSimulator.js.map