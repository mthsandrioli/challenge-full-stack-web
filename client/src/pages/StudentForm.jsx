import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  FormContainer,
  Title,
  Form,
  FormField,
  Label,
  Input,
  ErrorMessage,
  ActionsContainer,
  CancelButton,
  SaveButton,
} from './StudentForm.styles';

export default function StudentForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    ra: '',
    cpf: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode) {
      setLoading(true);
      api.get(`/students/${id}`)
        .then(response => {
          setFormData(response.data);
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const data = {
        name: formData.name,
        email: formData.email,
    };

    if (!isEditMode) {
      data.ra = formData.ra;
      data.cpf = formData.cpf;
    }

    try {
      if (isEditMode) {
        await api.put(`/students/${id}`, data);
      } else {
        await api.post('/students', data);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Ocorreu um erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) return <div className="p-4">Carregando dados do aluno...</div>;

  return (
    <FormContainer>
      <Title>{isEditMode ? 'Editar aluno' : 'Cadastro de aluno'}</Title>
      <Form onSubmit={handleSubmit}>
        
        <FormField>
          <Label htmlFor="name">Nome</Label>
          <Input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Informe o nome completo"
            required
          />
        </FormField>

        <FormField>
          <Label htmlFor="email">E-mail</Label>
          <Input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Informe um e-mail"
            required
          />
        </FormField>

        <FormField>
          <Label htmlFor="ra">RA</Label>
          <Input
            type="text"
            name="ra"
            id="ra"
            value={formData.ra}
            onChange={handleChange}
            placeholder="Informe o registro acadêmico"
            required
            disabled={isEditMode}
          />
        </FormField>

        <FormField>
          <Label htmlFor="cpf">CPF</Label>
          <Input
            type="text"
            name="cpf"
            id="cpf"
            value={formData.cpf}
            onChange={handleChange}
            placeholder="Informe o número do documento"
            required
            disabled={isEditMode}
          />
        </FormField>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <ActionsContainer>
          <CancelButton type="button" onClick={() => navigate('/')}>Cancelar</CancelButton>
          <SaveButton type="submit" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </SaveButton>
        </ActionsContainer>
      </Form>
    </FormContainer>
  );
}
