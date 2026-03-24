import { useEffect, useState } from 'react';


function PageTitle() {
    
const [count, setCount] = useState(0);

useEffect(() => {
    document.title = `Вы кликнули ${count} раз`;
}, [count]); //Сработает при каждом изменении count
    
  return (
    <div>
       <p>Кликов: {count}</p>
       <button onClick={() => setCount(count + 1)}>
        Кликни меня
        </button>

    </div>
  );
}

export default PageTitle