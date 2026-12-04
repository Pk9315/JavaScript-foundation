const studentsData = [
  { name: "Sarah", rollNo: 201, chemistry: 88, homeScience: 78, commerce: 92, physicalEducation: 90, moralScience: 85, totalMarks: 433, avgMarks: 86.6 },
  { name: "Michael", rollNo: 202, chemistry: 75, homeScience: 90, commerce: 85, physicalEducation: 94, moralScience: 88, totalMarks: 432, avgMarks: 86.4 },
  { name: "Emily", rollNo: 203, chemistry: 82, homeScience: 95, commerce: 88, physicalEducation: 92, moralScience: 90, totalMarks: 447, avgMarks: 89.4 },
  { name: "David", rollNo: 204, chemistry: 95, homeScience: 96, commerce: 94, physicalEducation: 99, moralScience: 99, totalMarks: 483, avgMarks: 96.6 },
  { name: "Olivia", rollNo: 205, chemistry: 85, homeScience: 92, commerce: 89, physicalEducation: 91, moralScience: 86, totalMarks: 443, avgMarks: 88.6 }
];

// find the topper
function getTopper(data){
    let highestStudentTotal = data[0]
    for(let i=0; i<data.length; i++){
        if(data[i].totalMarks > highestStudentTotal.totalMarks){
            highestStudentTotal = data[i]
        }
    }
    return highestStudentTotal
}

// Find the Grade 
function getGrade(avg){
    if(avg >= 95){
        return "A+"
    }else if(avg >= 90){
        return "A"
    }else if(avg >= 85){
         return "B+"
    }else if(avg >= 80){
        return "B"
    }else if(avg >= 75){
        return "C+"
    }else if(avg >= 70){
        return "C"
    }else if(avg >= 65){
        return "D+"
    }else if(avg >= 60){
        return "D"
    }else if(avg >= 55){
        return "E"
    }else {
        return "F"
    }
}
function getAGradeCount(data){
    let count = 0
    for(let i =0; i<data.length; i++){
        if(data[i].avgMarks >= 95){
            count = count + 1
        }
    }
    return count
}
function getTotalMarksScoredByClass(data){
    let classMarks = 0
    for(let i =0; i<data.length; i++){
        classMarks += data[i].totalMarks
    }
    return classMarks
}
function calculateSubjectAverage(data, subjectName){
    let totalSubjectMarks = 0
    for(let i=0; i<data.length; i++){
        totalSubjectMarks += data[i][subjectName]
    }
    return totalSubjectMarks / data.length
}
function getGenerateClassReport(studentData){
    let classTopper = getTopper(studentData)
    let aGradeCount = getAGradeCount(studentData)
    let totalMarksScoredByClass = getTotalMarksScoredByClass(studentData)
    let chemistryAverage = calculateSubjectAverage(studentData, "chemistry")
    let homeScienceAverage = calculateSubjectAverage(studentData, "homeScience")
    let commerceAverage = calculateSubjectAverage(studentData, "commerce")
    let physicalEducationAverage = calculateSubjectAverage(studentData, "physicalEducation")
    let moralScienceAverage = calculateSubjectAverage(studentData, "moralScience")

    let report = "====== Class Performance Report =====" + "\n"
    report += "Topper" + "\n---------------\n"
    report += "Name: " + classTopper.name + "\n"
    report += "Roll No: " + classTopper.rollNo + "\n"
    report += "Total Marks: " + classTopper.totalMarks + "\n"

    report += "Grade: " + getGrade(classTopper.avgMarks)
    report += "\n"

    report += "A+ Grade: " + "\n"
    report += "Total No. of A+ graders: " + aGradeCount + "\n"
   for(let i =0; i < studentData.length; i++){
    if(studentData[i].avgMarks >= 95){
        report += "Name: " + studentData[i].name + "\n" + "Total Marks: " + studentData[i].totalMarks + "\n"
    }
   }
   report += "---------------\n"
   report += "Class Average: " + "\n-------------\n"
   report += "Total Marks Scored by class: " + totalMarksScoredByClass + "\n"
   report += "Total Average of class: " + totalMarksScoredByClass / studentData.length
   report += "\n-----------------------\n"
   report += "Total Average of chemistry: " + chemistryAverage + "\n"
   report += "Total Average of home science: " + homeScienceAverage + "\n"
   report += "Total Average of Commerce: " + commerceAverage + "\n"
   report += "Total Average of Physical Education: " + physicalEducationAverage + "\n"
   report += "Total Average of Moral Science: " + moralScienceAverage + "\n"
    return report
}
console.log(getGenerateClassReport(studentsData))