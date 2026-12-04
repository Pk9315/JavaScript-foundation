const productsData = [
 { id: 101, name: "Laptop", price: 999.99, brand: "Dell", category: "Electronics", rating: 4.5 },
 { id: 102, name: "Smartphone", price: 599.99, brand: "Samsung", category: "Electronics", rating: 4.0 },
 { id: 103, name: "Running Shoes", price: 79.99, brand: "Nike", category: "Footwear", rating: 4.8 },
 { id: 104, name: "T-shirt", price: 19.99, brand: "Adidas", category: "Apparel", rating: 4.2 },
 { id: 105, name: "Coffee Maker", price: 49.99, brand: "Hamilton", category: "Kitchen Appliances", rating: 4.6 }
];

// find the most expensive product details
function getExpensiveProduct(product){
    let expensiveProduct = product[0]
    for(let i = 1; i < product.length; i++){
        if(product[i].price > expensiveProduct.price){
            expensiveProduct = product[i]
        }
    }
    return expensiveProduct
}
function getProductByElectronic(product){
    let count = 0
    for(let i=0; i<product.length; i++){
        if(product[i].category === "Electronics"){
            count = count + 1
        }
    }
    return count
}
function getTotalPriceAllProduct(product){
    let totalPrice = 0
    for(let i=0; i<product.length; i++){
        totalPrice += product[i].price
    }
    return totalPrice
}
function getTotalRatingAllProduct(product){
    let totalProductRating = 0
    for(let i=0; i<product.length; i++){
        totalProductRating += product[i].rating
    }
    return totalProductRating
}
function getHighestRatingProduct(product){
    let highestProductRating = product[0]
    for(let i = 1; i<product.length; i++){
        if(product[i].rating > highestProductRating.rating){
            highestProductRating = product[i]
        }
    }
    return highestProductRating
}
// write a function to create product Analysis report
function productAnalysisReport(productData){
    let expensiveProductDetails = getExpensiveProduct(productData)
    let countproductByElectronic = getProductByElectronic(productData)
    let totalPriceAllProduct = getTotalPriceAllProduct(productData)
    let totalRatingAllProduct = getTotalRatingAllProduct(productData)
    let highestRatingProduct = getHighestRatingProduct(productData)

    let report = "======= Product Analysis =======" + "\n"
    report += "Most Expensive Product Details" + "\n-------------\n"
    report += "Name: " + expensiveProductDetails.name + "\n"
    report += "Price: " + expensiveProductDetails.price + "\n"
    report += "Brand: " + expensiveProductDetails.brand + "\n"
    report += "Category: " + expensiveProductDetails.category + "\n"
    report += "Rating: " + expensiveProductDetails.rating + "\n"
    report += "\n------ ------- -------\n"
    report += "Total And Average" + "\n"
    report += "Total Electronic Product: " + countproductByElectronic + "\n"
    report += "Average Price: " + totalPriceAllProduct/productData.length + "\n"
    report += "Average Rating: " + totalRatingAllProduct/productData.length + "\n"
    report += "\n------- -------- --------\n"
    report += "Product with highest rating:" + "\n-------------\n"
    report += "Name: " + highestRatingProduct.name + "\n"
    report += "Price: " + highestRatingProduct.price + "\n"
    report += "Brand: " + highestRatingProduct.brand + "\n"
    report += "Category: " + highestRatingProduct.category + "\n"
    report += "Rating: " + highestRatingProduct.rating + "\n"
    report += "----- ----- ------\n"
    report += "Product with price less than $50" + "\n"
    for(let i=0; i<productData.length; i++){
        if(productData[i].price < 50){
            report += "Name: " + productData[i].name + "\n" + "Price: " + productData[i].price + "\n" +
            "Brand: " + productData[i].brand + "\n" + "Category: " + productData[i].category + "\n" + "Rating: " +
            productData[i].rating + "\n--------\n"
        }
    }
    
    return report
}
console.log(productAnalysisReport(productsData))