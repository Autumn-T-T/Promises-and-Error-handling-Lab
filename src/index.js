import { fetchProductCatalog, fetchProductReviews, fetchSalesReport, NetworkError } from "./apiSimulator.js";
const runDashboard = async () => {
    try {
        const products = await fetchProductCatalog();
        console.log("Products:", products);
        for (const product of products) {
            try {
                const reviews = await fetchProductReviews(product.id);
                console.log(`Reviews for ${product.name}:`, reviews);
            }
            catch (err) {
                console.error(err instanceof Error ? err.message : err);
            }
        }
        try {
            const report = await fetchSalesReport();
            console.log("Sales Report:", report);
        }
        catch (err) {
            console.error(err instanceof Error ? err.message : err);
        }
    }
    catch (err) {
        console.error("Failed to fetch product catalog:", err instanceof Error ? err.message : err);
    }
    finally {
        console.log("All API calls attempted.");
    }
};
runDashboard();
//# sourceMappingURL=index.js.map