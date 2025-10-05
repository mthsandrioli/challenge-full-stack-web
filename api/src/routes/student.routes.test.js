
const express = require('express');
const request = require('supertest');
const studentRoutes = require('./student.routes');
const studentController = require('../controllers/student.controller');

jest.mock('../controllers/student.controller');

const app = express();
app.use(express.json());
app.use('/students', studentRoutes);

describe('Student Routes', () => {
  it('should call createStudent when POST /students is requested', async () => {
    studentController.createStudent.mockImplementation((req, res) => res.status(201).send());
    await request(app).post('/students').send({});
    expect(studentController.createStudent).toHaveBeenCalled();
  });

  it('should call getAllStudents when GET /students is requested', async () => {
    studentController.getAllStudents.mockImplementation((req, res) => res.status(200).send());
    await request(app).get('/students');
    expect(studentController.getAllStudents).toHaveBeenCalled();
  });

  it('should call getStudentById when GET /students/:id is requested', async () => {
    studentController.getStudentById.mockImplementation((req, res) => res.status(200).send());
    await request(app).get('/students/1');
    expect(studentController.getStudentById).toHaveBeenCalled();
  });

  it('should call updateStudent when PUT /students/:id is requested', async () => {
    studentController.updateStudent.mockImplementation((req, res) => res.status(200).send());
    await request(app).put('/students/1').send({});
    expect(studentController.updateStudent).toHaveBeenCalled();
  });

  it('should call deleteStudent when DELETE /students/:id is requested', async () => {
    studentController.deleteStudent.mockImplementation((req, res) => res.status(204).send());
    await request(app).delete('/students/1');
    expect(studentController.deleteStudent).toHaveBeenCalled();
  });
});
