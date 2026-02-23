//ex1
var minutes = 4;
const Time = new Date();
console.log("Start:", Time);

const endTime = new Date(Time.getTime() + minutes * 60 * 1000);
console.log("End:", endTime);

function getRemainingTime(endTime){
    return endTime.getTime() - Time.getTime()
}
console.log(getRemainingTime(endTime))


//ex2

const Time2 = new Date()

const oneWeek = 7 * 24 * 60 * 60 * 1000 ; 
const taskDeadline = new Date(Time2.getTime() + oneWeek )

console.log("Today:", Time2.toDateString());
console.log("Deadline Day:", taskDeadline.toDateString());

function isTaskDue(taskDeadline) {
    const now = new Date();
    if (taskDeadline.getTime() <= now.getTime()) {
        return true;
    } else {
        return false;
    }
}
console.log(isTaskDue(taskDeadline));














