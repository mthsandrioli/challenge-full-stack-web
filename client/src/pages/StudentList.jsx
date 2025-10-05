import { useState, useEffect } from 'react';
import api from '../services/api';
import {
  StudentListContainer,
  Title,
  SearchContainer,
  SearchInput,
  SearchButton,
  RegisterLink,
  TableContainer,
  Table,
  TableHeader,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  ActionsContainer,
  ActionLink,
  ActionButton,
} from './StudentList.styles';

export default function StudentList() {
  const [allStudents, setAllStudents] = useState([]); 
  const [filteredStudents, setFilteredStudents] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('/students');
        setAllStudents(response.data);
        setFilteredStudents(response.data); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleSearch = () => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const results = allStudents.filter(student =>
      student.name.toLowerCase().includes(lowerCaseSearchTerm) ||
      student.ra.toLowerCase().includes(lowerCaseSearchTerm) ||
      student.cpf.toLowerCase().includes(lowerCaseSearchTerm)
    );
    setFilteredStudents(results);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza de que deseja excluir este aluno?')) {
      try {
        await api.delete(`/students/${id}`);
        setAllStudents(prevStudents => prevStudents.filter((student) => student.id !== id));
        setFilteredStudents(prevStudents => prevStudents.filter((student) => student.id !== id));
      } catch (error) {
        console.error('Falha ao excluir o aluno:', error);
        setError('Falha ao excluir o aluno. Tente novamente..');
      }
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <StudentListContainer>
      <Title>Consulta de alunos</Title>
      
      <SearchContainer>
        <SearchInput 
          type="text" 
          placeholder="Digite sua busca" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <SearchButton onClick={handleSearch}>
          Pesquisar
        </SearchButton>
        <RegisterLink to="/create">
          Cadastrar Aluno
        </RegisterLink>
      </SearchContainer>

      <TableContainer>
        <Table>
          <TableHeader>
            <tr>
              <TableHeaderCell>Registro Acadêmico</TableHeaderCell>
              <TableHeaderCell>Nome</TableHeaderCell>
              <TableHeaderCell>CPF</TableHeaderCell>
              <TableHeaderCell>Ações</TableHeaderCell>
            </tr>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell>{student.ra}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.cpf}</TableCell>
                <TableCell className="actions">
                  <ActionsContainer>
                    <ActionLink to={`/edit/${student.id}`}>Editar</ActionLink>
                    <ActionButton onClick={() => handleDelete(student.id)}>Excluir</ActionButton>
                  </ActionsContainer>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </StudentListContainer>
  );
}
