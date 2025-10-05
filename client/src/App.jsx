import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import StudentList from './pages/StudentList';
import StudentForm from './pages/StudentForm';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/create" element={<StudentForm />} />
        <Route path="/edit/:id" element={<StudentForm />} />
      </Routes>
    </Layout>
  )
}

export default App