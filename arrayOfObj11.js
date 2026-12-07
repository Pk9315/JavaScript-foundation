const employeePaySlip = [
    {
        name: "Rajesh Kumar",
        department: "Marketing",
        hourlySalary: 250,
        week1Hours: 40,
        week2Hours: 42,
        week3Hours: 38,
        week4Hours: 39,
        bonusMultiplier: 0.65,
    },
     {
        name: "Priya Gupta",
        department: "sales",
        hourlySalary: 220,
        week1Hours: 38,
        week2Hours: 40,
        week3Hours: 37,
        week4Hours: 41,
        bonusMultiplier: 0.5,
    },
     {
        name: "Ankit Sharma",
        department: "Finance",
        hourlySalary: 280,
        week1Hours: 35,
        week2Hours: 36,
        week3Hours: 39,
        week4Hours: 38,
        bonusMultiplier: 0.8,
    },
     {
        name: "Ritu Singh",
        department: "Operation",
        hourlySalary: 300,
        week1Hours: 42,
        week2Hours: 41,
        week3Hours: 43,
        week4Hours: 40,
        bonusMultiplier: 0.45,
    },
     {
        name: "Rahul Verma",
        department: "IT",
        hourlySalary: 260,
        week1Hours: 37,
        week2Hours: 39,
        week3Hours: 38,
        week4Hours: 36,
        bonusMultiplier: 0.7,
    },
]

console.log(employeePaySlip)

// To calculate the totalSalaryForFourWeeks
console.log("===== Employee Payslip =====")
for(let i=0; i<employeePaySlip.length; i++){
   let totalHours = employeePaySlip[i].week1Hours + employeePaySlip[i].week2Hours + employeePaySlip[i].week3Hours + 
   employeePaySlip[i].week4Hours
   let totalSalary = totalHours * employeePaySlip[i].hourlySalary
   employeePaySlip[i].totalSalaryForFourWeeks = totalSalary

   employeePaySlip[i].totalHours = totalHours
   let bonusThreshold = 40*4
   let bonusHours = 0
   if(totalHours > bonusThreshold){
    bonusHours = totalHours - bonusThreshold
   }else{
    bonusHours = 0
   }
let bonus = bonusHours * employeePaySlip[i].hourlySalary * employeePaySlip[i].bonusMultiplier

employeePaySlip[i].bonus = bonus

generatePaySlip(employeePaySlip[i])
}

function generatePaySlip(employee){
    console.log(
        "Name: " + employee.name + "\n" + "Department: " + employee.department + "\n" + "Total Hours Worked: " + employee.totalHours
        + "\n" + "Total Salary: " + employee.totalSalaryForFourWeeks + "\n" + "Bonus: " + employee.bonus + "\n-------"

    )
}


function getMostPaidEmployee(empSalary){
    let highestTotalSalary = empSalary[0]
    for(let i = 0; i < empSalary.length; i++){
        if(empSalary[i].totalSalaryForFourWeeks > highestTotalSalary.totalSalaryForFourWeeks){
            highestTotalSalary = empSalary[i]
        }
    }
    return highestTotalSalary

}

function getWorkedByAllEmp(emp){
     let totalWorkedByAll = 0
    for(let i = 0; i <emp.length; i++){
         totalWorkedByAll += emp[i].week1Hours + emp[i].week2Hours + emp[i].week3Hours + emp[i].week4Hours
    }
    return totalWorkedByAll
}
function calculateAverageByWeeks(employee,weeksDay){
    let weeksAverage = 0
    for(let i = 0; i< employee.length; i++){
        weeksAverage += employee[i][weeksDay]
    }
    return weeksAverage/employee.length
}
function generateEmployeePayslipReport(employeePaySlip){
    let calculateHighestSalary = getMostPaidEmployee(employeePaySlip)
    let calculateTotalWorkedByAll = getWorkedByAllEmp(employeePaySlip)
    let calculateWeekOneAverage = calculateAverageByWeeks(employeePaySlip,"week1Hours")
    let calculateWeekTwoAverage = calculateAverageByWeeks(employeePaySlip,"week2Hours")
    let calculateWeekThreeAverage = calculateAverageByWeeks(employeePaySlip,"week3Hours")
    let calculateWeekFourAverage = calculateAverageByWeeks(employeePaySlip,"week4Hours")

    let report = "===== Employee Payslip =====" + "\n"
    report += "Name: " + calculateHighestSalary.name + "\n"
    report += "Department: " + calculateHighestSalary.department + "\n"
    report += "Total Hours Worked: " + calculateHighestSalary.totalHours + "\n" 
    report += "Total Salary: " + calculateHighestSalary.totalSalaryForFourWeeks
    report += "\n--------------\n"
    report += "Company Average" + "\n----------\n"
    report += "Total Hours worked by All: " + calculateTotalWorkedByAll + "\n"
    report += "Total Average hours of Company: " + calculateTotalWorkedByAll/employeePaySlip.length
    report += "\n---------\n"
    report += "Total Average of Week One: " + calculateWeekOneAverage + "\n"
    report += "Total Average of Week Two: " + calculateWeekTwoAverage + "\n"
    report += "Total Average of Week Three: " + calculateWeekThreeAverage + "\n"
    report += "Total Average of Week Four: " + calculateWeekFourAverage + "\n"
    return report

}
console.log(generateEmployeePayslipReport(employeePaySlip))
