import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <h1 className="text-4xl font-bold text-pink-500">
        Tailwind is working 🎉
      </h1>
      <div className="card">
        <button 
          onClick={() => setCount(count + 1)} 
          className="bg-blue-500 text-white py-2 px-6 rounded-lg hover:bg-blue-600"
        >
          count is {count}
        </button>
        <p className="mt-4 text-white">
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs text-white">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  );
}

export default App;
