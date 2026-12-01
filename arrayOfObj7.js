const studentsData = [
    {
        name: "Rahul",
        rollNo:101,
        hindi: 80,
        english: 75,
        maths: 90,
        computer: 88,
        science: 82,
        totalMarks: 415,
        avgMarks: 83,
    },
     {
        name: "Amit",
        rollNo:102,
        hindi: 85,
        english: 70,
        maths: 95,
        computer: 92,
        science: 78,
        totalMarks: 420,
        avgMarks: 84,
    },
     {
        name: "Priya",
        rollNo:103,
        hindi: 78,
        english: 92,
        maths: 87,
        computer: 95,
        science: 90,
        totalMarks: 442,
        avgMarks: 88.4,
    },
     {
        name: "Kaveri",
        rollNo:104,
        hindi: 89,
        english: 95,
        maths: 96,
        computer: 98,
        science: 91,
        totalMarks: 469,
        avgMarks: 93.8,
    },
]

// find the topper by creating getTopper function

function getTopper(data){
    let highestTotalStudent = data[0]
    for(let i=0; i<data.length; i++){
        if(data[i].totalMarks > highestTotalStudent.totalMarks){
            highestTotalStudent = data[i]
        }
    }
    return highestTotalStudent
}

// Find the A Graders by creating function 
function getGrade(avg){
    if(avg >= 90){
        return "A"
    }else if(avg >= 80){
        return "B"
    }else if(avg >= 70){
        return "C"
    }else if(avg >= 60){
        return "D"
    }else if(avg >= 50){
        return "E"
    }else{
        return "F"
    }
}

// Count the total number of A graders by creating a function
function getAGradeCount(data){
    let count = 0
    for(let i=0; i<data.length; i++){
        if(data[i].avgMarks >= 90){
            count = count + 1
        }
    }
    return count
}

// find the totalMarks scored by the class by creating a function
function getTotalMarks(data){
    let classTotalMarks = 0
    for(let i=0; i<data.length; i++){
        classTotalMarks += data[i].totalMarks
    }
    return classTotalMarks
}

// calculate the subject average by creating function

function calculateSubjectAverage(data,subjectName){
    let totalSubjectMarks = 0
    for(let i=0; i<data.length; i++){
        totalSubjectMarks += data[i][subjectName]
    }
    return totalSubjectMarks / data.length
}

// To generate the class report card by function 

function generateClassReportCard(studentData){
    let topper = getTopper(studentData)
    let aGradeCount = getAGradeCount(studentData)
    let totalMarksScoredByClass = getTotalMarks(studentData)
    let hindiAverage = calculateSubjectAverage(studentData, "hindi")
    let mathAverage = calculateSubjectAverage(studentData, "maths")
    let englishAverage = calculateSubjectAverage(studentData, "english")
    let scienceAverage = calculateSubjectAverage(studentData, "science")
    let computerAverage = calculateSubjectAverage(studentData, "computer")

    let report = "====== Class Performance Report ======= \n"
     report += "Topper: \n"
     report += "------------\n"
     report += "Name: " + topper.name + "\n"
     report += "Roll No: " + topper.rollNo + "\n"
     report += "Total Marks: " + topper.totalMarks + "\n"
     report += "Grade: " + getGrade(topper.avgMarks) + "\n"
     report += "\n"
     report += "\nA Grades: \n" 
     report += "---------\n"
     report += "Total No. of A grades: " + aGradeCount + "\n"
     for(let i=0; i<studentData.length; i++){
        if(studentData[i].avgMarks >= 90){
            report += "Name: " + studentData[i].name + "\n" + "Total Marks: " + studentData[i].totalMarks
        }
     }

     report += "\nClass Average: \n"
     report += "--------------------------------------\n"
     report += "Total Marks Scored by class: " + totalMarksScoredByClass + "\n"
     report += "Total Average of class: " + totalMarksScoredByClass / studentData.length + "\n"
     report += "----------\n"

     report += "Total Average of Hindi: " + hindiAverage + "\n"
     report += "Total Average of Maths: " + mathAverage + "\n"
     report += "Total Average of English: " + englishAverage + "\n"
     report += "Total Average of Science: " + scienceAverage + "\n"
     report += "Total Average of Computer: " + computerAverage + "\n"

    return report 
}
console.log(generateClassReportCard(studentsData))