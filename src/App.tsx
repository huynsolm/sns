import './App.css';
import { Routes, Route, Outlet } from 'react-router';
import SignInPage from './pages/sign-in-page';
import SignOutPage from './pages/sign-out-page';
import CounterPage from './pages/counter-page';
import TodoListPage from './pages/todo-list-page';

function AuthLayout(){
  return(
    <div>
      <header>Auth!</header>
      <Outlet />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<div>Home</div>} />
        <Route path="/counter" element={<CounterPage />} />
        <Route path="/todolist" element={<TodoListPage />} />
        <Route element={<AuthLayout />}>
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignOutPage />} />      
      </Route>
    </Routes>
  );
}

export default App;