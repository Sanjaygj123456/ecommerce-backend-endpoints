const getAllStudents = (req, res) => {
    res.json(students)
}

const createStudent = (req, res) => {
    const student = req.body;

const {name, dob} = student;

if(!name || !dob) {
    return res.status(400).json({message: "Name and DOB are required"});
}
    res.json({
        message: "Student created",
        student: student
    });
};

module.exports = {
    getAllStudents,
    createStudent
};