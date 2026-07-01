import './App.css'
import Saludador from './Saludador'
import Contacto from './Contacto'
import { useState } from 'react'
import { useEffect } from 'react'


function App() {
  const [contactos, setContactos] = useState([]);
  useEffect(() => {
    console.log('Componente montado');
    fetch('https://www.raydelto.org/agenda.php')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setContactos(data);
      })
      .catch(error => console.error('Error al obtener los contactos:', error));
  }, []);

  return (
    <>
        {contactos.map((contacto, index) => (
          <Contacto key={index} contacto={contacto} />
        ))}
    </>
  )
}

export default App
