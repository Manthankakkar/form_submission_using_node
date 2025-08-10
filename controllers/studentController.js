const db = require('../db');

// Insert a new student
exports.addStudent = (req, res) => {
  const { name, email, age } = req.body;
  const sql = 'INSERT INTO students (name, email, age) VALUES (?, ?, ?)';
  
  db.query(sql, [name, email, age], (err, result) => {
    if (err) {
      console.error('Error inserting student:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    console.log(`Inserted student: ${name}`);
    res.status(201).json({ id: result.insertId, name, email, age });
  });
};

// Get all students
exports.getAllStudents = (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if (err) {
      console.error('Error fetching students:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
};

// Get a student by ID
exports.getStudentById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM students WHERE id = ?', [id], (err, results) => {
    if (err) {
      console.error('Error fetching student:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(results[0]);
  });
};

// Update student details
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  
  db.query('UPDATE students SET name=?, email=?, age=? WHERE id=?',
    [name, email, age, id],
    (err, result) => {
      if (err) {
        console.error('Error updating student:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Student not found' });
      }
      console.log(`Updated student ID ${id}`);
      res.json({ id, name, email, age });
    });
};

// Delete a student
exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM students WHERE id=?', [id], (err, result) => {
    if (err) {
      console.error('Error deleting student:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    console.log(`Deleted student ID ${id}`);
    res.json({ message: 'Student deleted successfully' });
  });
};
