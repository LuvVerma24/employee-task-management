import { useState, useEffect, useContext } from 'react'
import './App.css'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'
import { setLocalS } from './utility/Localstorage'
import EmployeeD from './components/Auth/dashboard/EmployeeD.jsx'
import AdminD from './components/Auth/dashboard/AdminD.jsx'
import { AuthContext } from './contexts/AuthProvider.jsx'

function App() {
  
  const [user, setUser] = useState(null);
  const [logData, setlogData] = useState(null)
  const [employees, setEmployees] = useState([])
  const [authView, setAuthView] = useState('login') // 'login' | 'signup'
  const data = useContext(AuthContext);

  // Always read the freshest employees list straight from localStorage,
  // so admin task-creation / status-change actions are reflected immediately.
  const refreshEmployees = () => {
    const freshEmployees = JSON.parse(localStorage.getItem('employees')) || [];
    setEmployees(freshEmployees);
    return freshEmployees;
  }

   useEffect(() => {
      const isLogin=JSON.parse(localStorage.getItem('WhoLogged'))
      const isData=JSON.parse(localStorage.getItem('itsData'))
      const freshEmployees = refreshEmployees();
      if(isLogin){
        setUser(isLogin.role)
      }
      if(isData){
        if(isLogin?.role === 'employee'){
          // Re-find this employee in the fresh list so their tasks/counts are up to date,
          // instead of trusting the old snapshot saved at login time.
          const freshSelf = freshEmployees.find((e) => e.id === isData.id);
          setlogData(freshSelf || isData);
        } else {
          setlogData(isData)
        }
      }
   }, [])

   // Cross-tab/window sync: the browser fires a native 'storage' event in every
   // OTHER tab/window whenever localStorage changes here. This is how an admin's
   // task creation (in one tab) instantly shows up on an employee's open dashboard
   // (in another tab), and how an employee's Accept/Completed/Failed click instantly
   // updates the admin's table - without anyone refreshing the page.
   useEffect(() => {
      const handleStorageChange = (e) => {
        if (e.key !== 'employees' && e.key !== null) return;

        const freshEmployees = JSON.parse(localStorage.getItem('employees')) || [];
        setEmployees(freshEmployees);

        // If an employee dashboard is open in this tab, refresh their own record too.
        setlogData((prev) => {
          if (!prev || !prev.id) return prev;
          const freshSelf = freshEmployees.find((emp) => emp.id === prev.id);
          if (freshSelf) {
            localStorage.setItem('itsData', JSON.stringify(freshSelf));
            return freshSelf;
          }
          return prev;
        });
      };

      window.addEventListener('storage', handleStorageChange);
      return () => window.removeEventListener('storage', handleStorageChange);
   }, [])
   
  
  const handleLogin = (email, password) => {
    // Read fresh from localStorage (not the context snapshot) so we always
    // see any data created/changed since the app first loaded.
    const freshEmployees = refreshEmployees();
    const freshAdmins = JSON.parse(localStorage.getItem('admins')) || [];

    // 1. Find the ONE specific employee
    const loggedInEmployee = freshEmployees.find((e) => e.email === email && e.password === password);
    // 2. Find a matching admin/recruiter (now checks ALL admins, not just the hardcoded one)
    const loggedInAdmin = freshAdmins.find((a) => a.email === email && a.password === password);

    if (loggedInEmployee) {
      setUser('employee');
      localStorage.setItem('WhoLogged', JSON.stringify({ role: 'employee' }));
      
      // 3. Save ONLY that one employee (not the whole array!)
      localStorage.setItem('itsData', JSON.stringify(loggedInEmployee));
      setlogData(loggedInEmployee); 
    } 
    else if (loggedInAdmin) {
      setUser('admin');
      localStorage.setItem('WhoLogged', JSON.stringify({ role: 'admin' }));
      localStorage.setItem('itsData', JSON.stringify(loggedInAdmin));
      setlogData(loggedInAdmin);
    } 
    else {
      alert("ERROR!!!");
    }
  }

  // Called from the Signup form. Registers a new Employee or Admin/Recruiter
  // account into localStorage, then sends the person back to the Login screen.
  const handleSignup = ({ firstName, email, password, role }) => {
    const freshEmployees = JSON.parse(localStorage.getItem('employees')) || [];
    const freshAdmins = JSON.parse(localStorage.getItem('admins')) || [];

    const emailTaken = freshEmployees.some((e) => e.email === email) || freshAdmins.some((a) => a.email === email);
    if (emailTaken) {
      alert('An account with this email already exists.');
      return;
    }

    if (role === 'admin') {
      const newId = freshAdmins.length ? Math.max(...freshAdmins.map((a) => a.id)) + 1 : 1;
      const newAdmin = { id: newId, firstName, email, password };
      const updatedAdmins = [...freshAdmins, newAdmin];
      localStorage.setItem('admins', JSON.stringify(updatedAdmins));
    } else {
      const newId = freshEmployees.length ? Math.max(...freshEmployees.map((e) => e.id)) + 1 : 1;
      const newEmployee = {
        id: newId,
        firstName,
        email,
        password,
        taskCounts: { active: 0, newTask: 0, completed: 0, failed: 0 },
        tasks: []
      };
      const updatedEmployees = [...freshEmployees, newEmployee];
      localStorage.setItem('employees', JSON.stringify(updatedEmployees));
      setEmployees(updatedEmployees);
    }

    alert('Account created! Please log in.');
    setAuthView('login');
  }

  // Called by the admin's CreateT form after it writes the new task to localStorage.
  const handleTaskCreated = () => {
    refreshEmployees();
  }

  // Called by the employee's task-list buttons (Accept / Completed / Failed).
  // Updates the task + counts in localStorage, then syncs both admin and employee views.
  const updateTaskStatus = (taskIndex, newStatus) => {
    if (!logData) return;

    const freshEmployees = JSON.parse(localStorage.getItem('employees')) || [];
    const empIndex = freshEmployees.findIndex((e) => e.id === logData.id);
    if (empIndex === -1) return;

    const employee = freshEmployees[empIndex];
    const task = employee.tasks[taskIndex];
    if (!task) return;

    // Decrement the count for the task's current status, increment for the new one.
    const prevStatusKey = task.newTask ? 'newTask' : task.active ? 'active' : task.completed ? 'completed' : 'failed';
    if (employee.taskCounts[prevStatusKey] > 0) {
      employee.taskCounts[prevStatusKey] -= 1;
    }
    employee.taskCounts[newStatus] = (employee.taskCounts[newStatus] || 0) + 1;

    task.newTask = newStatus === 'newTask';
    task.active = newStatus === 'active';
    task.completed = newStatus === 'completed';
    task.failed = newStatus === 'failed';

    localStorage.setItem('employees', JSON.stringify(freshEmployees));
    setEmployees(freshEmployees);
    setlogData(employee);
    localStorage.setItem('itsData', JSON.stringify(employee));
  }

  return (
    <>
      <div>
        { !user && authView === 'login' ? <Login handleLogin={handleLogin} goToSignup={() => setAuthView('signup')} /> :''}
        { !user && authView === 'signup' ? <Signup handleSignup={handleSignup} goToLogin={() => setAuthView('login')} /> :''}
        { user=='employee'? <EmployeeD logData={logData} updateTaskStatus={updateTaskStatus}/> :''}
        { user=='admin'? <AdminD data={{ ...data, employee: employees }} onTaskCreated={handleTaskCreated}/> :''}
      </div>
    </>
  )
}

export default App