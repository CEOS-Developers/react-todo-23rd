import { useState } from 'react';
import Header from './components/Header';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div>
      <Header
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
    </div>
  );
}

export default App;