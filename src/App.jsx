import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Navbar from './components/Navbar';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'tugas 1', completed: false },
  ]);

  const addTodo = (text) => {
    setTodos((prev) => [{ id: Date.now(), text, completed: false }, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const totalCount = todos.length;
  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);

  const renderTodoView = (filteredList, titleLabel) => (
    <div className="app-container">
      <div className="todo-card">
        <header className="todo-header">
          <h1>{titleLabel}</h1>
          <p className="stats">
            Total: <strong>{totalCount}</strong> tugas • Selesai:{' '}
            <strong>{completedTodos.length}</strong>
          </p>
        </header>

        <TodoForm onAddTodo={addTodo} />

        <nav className="filter-group">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `filter-btn ${isActive ? 'active' : ''}`}
          >
            Semua
          </NavLink>
          <NavLink
            to="/aktif"
            className={({ isActive }) => `filter-btn ${isActive ? 'active' : ''}`}
          >
            Aktif
          </NavLink>
          <NavLink
            to="/selesai"
            className={({ isActive }) => `filter-btn ${isActive ? 'active' : ''}`}
          >
            Selesai
          </NavLink>
        </nav>

        <TodoList
          todos={filteredList}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {totalCount > 0 && completedTodos.length === totalCount && (
          <p className="all-done-banner">Semua tugas telah selesai!</p>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <Navbar
        totalCount={totalCount}
        activeCount={activeTodos.length}
        completedCount={completedTodos.length}
      />

      <Routes>
        <Route path="/" element={renderTodoView(todos, 'Daftar Tugas')} />
        <Route path="/aktif" element={renderTodoView(activeTodos, 'Tugas Aktif')} />
        <Route path="/selesai" element={renderTodoView(completedTodos, 'Tugas Selesai')} />

        <Route
          path="/statistik"
          element={
            <div className="app-container">
              <div className="todo-card">
                <header className="todo-header">
                  <h1>Statistik Tugas</h1>
                  <p className="stats">Ringkasan progres pengerjaan tugasmu</p>
                </header>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div className="todo-item">
                    <span>Total Semua Tugas</span>
                    <strong>{totalCount}</strong>
                  </div>
                  <div className="todo-item">
                    <span>Tugas Masih Aktif</span>
                    <strong style={{ color: '#2563eb' }}>{activeTodos.length}</strong>
                  </div>
                  <div className="todo-item">
                    <span>Tugas Sudah Selesai</span>
                    <strong style={{ color: '#16a34a' }}>{completedTodos.length}</strong>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        <Route
          path="/tentang"
          element={
            <div className="app-container">
              <div className="todo-card">
                <header className="todo-header">
                  <h1>Tentang Aplikasi</h1>
                  <p className="stats">Praktikum 11 • Komponen, Props, State & Routing</p>
                </header>
                <p style={{ color: '#475569', lineHeight: '1.6', margin: 0 }}>
                  Aplikasi untuk mencatat dan mengelola tugas sehari-hari.
                </p>
              </div>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;