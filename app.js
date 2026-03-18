// 1. Import express FIRST
const express = require('express');
const fs = require('fs');

// 2. Create app
const app = express();

// 3. Middleware - to parse JSON body
app.use(express.json());

// 4. Your data (in-memory or load from file)
let students = [
  { "id": 1, "name": "Akash", "age": 20, "dob": "01-01-2000", "college": "ATME College" },
  { "id": 2, "name": "Virat", "age": 22, "dob": "04-01-2002", "college": "ATME College" },
  { "id": 3, "name": "Rohith", "age": 24, "dob": "04-01-2003", "college": "ATME College" }
];

// 5. GET - fetch all students
app.get('/api/students', (req, res) => {
  res.status(200).json(students);
});

// 6. POST - add a new student
app.post('/api/students', (req, res) => {
  const newStudent = req.body;
  students.push(newStudent);
  fs.writeFileSync('students.json', JSON.stringify(students, null, 2));
  res.status(200).json(newStudent);
});
// DELETE - remove a student by id
app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(index, 1); // remove the student
  fs.writeFileSync('students.json', JSON.stringify(students, null, 2));

  res.status(200).json({ message: "Student deleted successfully" });
});
const productRoutes = require('./routes/productRoutes');

app.use('/api/products', productRoutes);

// 7. Start server LAST
app.listen(5000, () => {
  console.log('Server running on port 5000');
});