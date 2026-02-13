const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Initialize Express
const app = express();
const port = 3000;

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/gestion_note_eleve', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Check connection
mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB');
});

// Middleware
app.use(cors()); // Enable CORS
app.use(bodyParser.json()); // Parse JSON requests

// Define Mongoose Schemas
const studentSchema = new mongoose.Schema({
  nom: String,
  age: Number,
  niveau: String
});

const courseSchema = new mongoose.Schema({
  nom: String,
  description: String
});

const assessmentSchema = new mongoose.Schema({
  type: String, // e.g., "exam", "assignment", "test"
  date: String,
});

const gradeSchema = new mongoose.Schema({
  eleve_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  cours_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  evaluation_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment' },
  note: Number
});

// Mongoose Models
const Student = mongoose.model('Student', studentSchema);
const Course = mongoose.model('Course', courseSchema);
const Assessment = mongoose.model('Assessment', assessmentSchema);
const Grade = mongoose.model('Grade', gradeSchema);

// API Routes
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching students', message: error.message });
  }
});

app.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).send({ error: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching student', message: error.message });
  }
});

app.post('/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(400).send({ error: 'Error creating student', message: error.message });
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    const result = await Student.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting student', message: error.message });
  }
});

app.put('/students/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(500).json({ error: 'Error updating student', message: error.message });
  }
});

app.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching courses', message: error.message });
  }
});

app.get('/courses/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).send({ error: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching course', message: error.message });
  }
});

app.post('/courses', async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (error) {
    res.status(400).send({ error: 'Error creating course', message: error.message });
  }
});

app.delete('/courses/:id', async (req, res) => {
  try {
    const result = await Course.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.status(200).json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting course', message: error.message });
  }
});

app.put('/courses/:id', async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.status(200).json(updatedCourse);
  } catch (error) {
    res.status(500).json({ error: 'Error updating course', message: error.message });
  }
});

app.get('/assessments', async (req, res) => {
  try {
    const assessments = await Assessment.find();
    res.json(assessments);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching assessments', message: error.message });
  }
});

app.get('/assessments/:id', async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id);
    if (!assessment) {
      return res.status(404).send({ error: 'Assessment not found' });
    }
    res.json(assessment);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching assessment', message: error.message });
  }
});

app.post('/assessments', async (req, res) => {
  try {
    const assessment = new Assessment(req.body);
    await assessment.save();
    res.status(201).json(assessment);
  } catch (error) {
    res.status(400).send({ error: 'Error creating assessment', message: error.message });
  }
});

app.delete('/assessments/:id', async (req, res) => {
  try {
    const result = await Assessment.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Assessment not found' });
    }
    res.status(200).json({ message: 'Assessment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting assessment', message: error.message });
  }
});

app.put('/assessments/:id', async (req, res) => {
  try {
    const updatedAssessment = await Assessment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedAssessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }
    res.status(200).json(updatedAssessment);
  } catch (error) {
    res.status(500).json({ error: 'Error updating assessment', message: error.message });
  }
});

app.post('/grades', async (req, res) => {
  try {
    const grade = new Grade(req.body);
    await grade.save();
    res.status(201).json(grade);
  } catch (error) {
    res.status(400).send({ error: 'Error creating grade', message: error.message });
  }
});

app.get('/grades', async (req, res) => {
  try {
    const grades = await Grade.find()
      .populate('eleve_id')
      .populate('cours_id')
      .populate('evaluation_id');
    res.json(grades);
  } catch (error) {
    res.status(500).send({ error: 'Error fetching grades', message: error.message });
  }
});

app.delete('/grades/:id', async (req, res) => {
  try {
    const result = await Grade.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Grade not found' });
    }
    res.status(200).json({ message: 'Grade deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting grade', message: error.message });
  }
});

app.put('/grades/:id', async (req, res) => {
  try {
    const updatedGrade = await Grade.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedGrade) {
      return res.status(404).json({ error: 'Grade not found' });
    }
    res.status(200).json(updatedGrade);
  } catch (error) {
    res.status(500).json({ error: 'Error updating grade', message: error.message });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
