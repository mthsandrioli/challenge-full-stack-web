const AppDataSource = require('../../config/data-source');

exports.createStudent = async (req, res) => {
  const { name, email, ra, cpf } = req.body;

  if (!name || !email || !ra || !cpf) {
    return res.status(400).json({ message: 'Todos os campos são obrigatórios: nome, email, ra, cpf' });
  }

  try {
    const studentRepository = AppDataSource.getRepository("Student");
    const newStudent = studentRepository.create({ name, email, ra, cpf });
    await studentRepository.save(newStudent);
    res.status(201).json(newStudent);
  } catch (error) {
    if (error.code === '23505') {
        return res.status(409).json({ message: 'Já existe um aluno com o mesmo Email, RA ou CPF.' });
    }
    res.status(500).json({ message: 'Erro ao criar aluno', error: error.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const studentRepository = AppDataSource.getRepository("Student");
    const students = await studentRepository.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar alunos', error: error.message });
  }
};
exports.getStudentById = async (req, res) => {
  const { id } = req.params;

  try {
    const studentRepository = AppDataSource.getRepository("Student");
    const student = await studentRepository.findOneBy({ id: parseInt(id) });

    if (!student) {
      return res.status(404).json({ message: 'Aluno não encontrado' });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar aluno', error: error.message });
  }
};
exports.updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  try {
    const studentRepository = AppDataSource.getRepository("Student");
    const student = await studentRepository.findOneBy({ id: parseInt(id) });

    if (!student) {
      return res.status(404).json({ message: 'Aluno não encontrado' });
    }

    if (name) student.name = name;
    if (email) student.email = email;

    await studentRepository.save(student);

    res.status(200).json(student);
  } catch (error) {
    if (error.code === '23505') {
        return res.status(409).json({ message: 'Email já em uso.' });
    }
    res.status(500).json({ message: 'Erro ao atualizar aluno', error: error.message });
  }
};
exports.deleteStudent = async (req, res) => {
  const { id } = req.params;

  try {
    const studentRepository = AppDataSource.getRepository("Student");
    const deleteResult = await studentRepository.delete(parseInt(id));

    if (deleteResult.affected === 0) {
      return res.status(404).json({ message: 'Aluno não encontrado' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar aluno', error: error.message });
  }
};