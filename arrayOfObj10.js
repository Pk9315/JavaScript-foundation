const salesReport = [
    {
        name: "Rajesh",
        location: "Mumbai",
        q1Sales: 120000,
        q2Sales: 145000,
        q3Sales: 130000,
        q4Sales: 155000,
    },
    {
        name: "Sneha",
        location: "Delhi",
        q1Sales: 90000,
        q2Sales: 110000,
        q3Sales: 95000,
        q4Sales: 120000,
    },
    {
        name: "Arun",
        location: "Chennai",
        q1Sales: 100000,
        q2Sales: 125000,
        q3Sales: 115000,
        q4Sales: 135000,
    },
    {
        name: "kavita",
        location: "kolkata",
        q1Sales: 85000,
        q2Sales: 95000,
        q3Sales: 88000,
        q4Sales: 105000,
    },
    {
        name: "Sanjay",
        location: "Mumbai",
        q1Sales: 110000,
        q2Sales: 135000,
        q3Sales: 120000,
        q4Sales: 140000,
    },
    {
        name: "Divya",
        location: "Chennai",
        q1Sales: 95000,
        q2Sales: 120000,
        q3Sales: 110000,
        q4Sales: 130000,
    }
]
console.log(salesReport)

// find the total sales per person 
for(let i =0; i<salesReport.length; i++){
    let numberOfSales = 4
    let totalSales = salesReport[i].q1Sales + salesReport[i].q2Sales + salesReport[i].q3Sales + salesReport[i].q4Sales

    salesReport[i].totalSales = totalSales

    let average = salesReport[i].totalSales / numberOfSales

    salesReport[i].avgSales = average

}
console.log("Updated Sales Report: ", salesReport)

// create a function name with GenerateSalesReport()
console.log("===== Performance Report =====")
for(let i=0; i<salesReport.length; i++){
    generateClassReportCard(salesReport[i])
}
console.log()
function generateClassReportCard(person){
    console.log( "Name: " + person.name + "\n" + 
        "Location: " + person.location + "\n" + "Total Sales: " + person.totalSales + "\n" 
        + "Average Sales: " + person.avgSales + "\n" + "Performance Grade:" + getPerformance(person.avgSales) + "\n---------"
    )
}

function getPerformance(avgSale){
    if(avgSale >= 140000){
        return "Top Performer"
    }else if(avgSale >= 120000 && avgSale < 140000){
        return " Medium Performer"
    }else{
        return " Low Performer"
    }
}

// create a function for the best performance by the sales person 
function totalSalesByPerson(salesData){
    let highestSales = salesData[0]
    for(let i=1; i<salesData.length; i++){
        if(salesData[i].totalSales > highestSales.totalSales){
            highestSales = salesData[i]
        }
    }
    return highestSales
}

// Write a function to get top performer by average Sales
function getTopPerformer(avg){
    let count = 0
    if(avg >= 140000){
        count = count + 1
    }
    return count
}

function getCalculateAverageSales(saleReport,sale){
    let totalSalesBySales = 0
    for(let i=0; i<saleReport.length; i++){
        totalSalesBySales += salesReport[i][sale]

    }
    return totalSalesBySales/ saleReport.length
}

// Write a function for totalSales
function getTotalSales(sales){
    let totalSale = 0
    for(let i =0; i<sales.length; i++){
        totalSale += sales[i].totalSales
    }
    return totalSale
}
// generate the yearly sales report
function generateYearlySalesReportByPerson(saleReport){
    let salesReportByPerson = totalSalesByPerson(saleReport)
    let calculateQ1AverageSales = getCalculateAverageSales(saleReport, "q1Sales")
    let calculateQ2AverageSales = getCalculateAverageSales(saleReport, "q2Sales")
    let calculateQ3AverageSales = getCalculateAverageSales(saleReport, "q3Sales")
    let calculateQ4AverageSales = getCalculateAverageSales(saleReport, "q4Sales")
    let calculateTotalSale = getTotalSales(saleReport)

    let report = "===== Annual Sales Report =====" + "\n"
    report += "Best Performance" + "\n-------------\n"
    report += "Name: " + salesReportByPerson.name + "\n"
    report += "Location: " + salesReportByPerson.location + "\n"
    report += "Total Sales By Best Performer: " + salesReportByPerson.totalSales
    report += "\n--------\n"
    report += "Top Performer" + "\n--------\n"
    report += "Total No. of Top Performers: " + getTopPerformer(salesReportByPerson.avgSales)
    for(let i = 0; i < saleReport.length; i++){
        if(saleReport[i].avgSales >= 140000){
            report += "Name: " + saleReport[i].name + "\n"
            report += "Location: " + saleReport[i].location + "\n"
            report += "Total Sales: " + saleReport[i].totalSales
        }
    }
    report += "\n---------\n"
    report += "Sales Average" + "\n---------\n"
    report += "Q1 Average Sales: " + calculateQ1AverageSales + "\n"
    report += "Q2 Average Sales: " + calculateQ2AverageSales + "\n"
    report += "Q3 Average Sales: " + calculateQ3AverageSales + "\n"
    report += "Q4 Average Sales: " + calculateQ4AverageSales 
    report += "\n-------------\n"
    report += "Total Sales: " + calculateTotalSale + "\n" 
    report += "Average Sales: " + calculateTotalSale / saleReport.length 
    report += "\n-------\n"

    return report
}

console.log(generateYearlySalesReportByPerson(salesReport))