import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'

import sessions from './Pages/sessions'

export default function App() {
  const [count, setCount] = useState(0)

  return(
    <BrowserRouter>
      <Routes>
        <Route path ="/" element={sessions()}></Route>
      </Routes>
    </BrowserRouter>

  );
}

