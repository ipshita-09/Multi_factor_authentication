import { RouterProvider } from 'react-router-dom';
import router from './routes';
import './App.css';
import { SessionProvider } from './context/SessionContext';

function App() {
  return (
    <div className= "min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/1.jfif')" }}>

      <div className="flex justify-center items-center bg-center h-screen">
        <SessionProvider>
          <RouterProvider router={router} />
        </SessionProvider>
      </div>
    </div>
  );
}

export default App;
