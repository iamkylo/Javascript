// 90 >= A
// 80 - B
// 70 - C
// 60 >= D
// F

// Factory template
let grade = 75
function CalculateGrade(grade){
    if(grade>=90){
        return "A"
    }
    else if(grade>=80){
        return "B"
    }
    else if(grade>=70){
        return "C"
    }
    else if(grade>=60){
        return "D"
    }
    else if(grade<=60){
        return "F"
    }
}

console.log(`The score is :${grade} and the grade is: ${CalculateGrade(grade)} `)