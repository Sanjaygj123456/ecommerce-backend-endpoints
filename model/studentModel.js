const students= [
    { "id": 1, "name": "Akash", "age": 20, "dob": "01-01-2000", "college": "ATME College" },
    { "id": 2, "name": "Virat", "age": 22, "dob": "04-01-2002", "college": "ATME College" },
    { "id": 3, "name": "Rohith", "age": 24, "dob": "04-01-2003", "college": "ATME College" }
]
const getAllstudents = () => {
    return students;
}   
const createStudent = (student) => {
    students.push(student);
    return student;
}
module.exports = {
    getAllstudents,
    createStudent
}