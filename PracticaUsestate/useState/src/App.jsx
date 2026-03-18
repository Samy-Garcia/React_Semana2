import { useState } from 'react'
import './App.css'
import InputText from './components/InputText'
import Boton from './components/Boton'  

function App() {
  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);
 
  const calcularSuma = () => {
    let suma = numero1 + numero2;
    setResultado(suma);
  }
  const calcularResta = () => {
    let resta = numero1 - numero2;
    setResultado(resta);
  }

  const calcularMultiplicacion = () => {
    let multiplicacion = numero1 * numero2;
    setResultado(multiplicacion);
  }

  const calcularDivision = () => {
    let division = numero1 / numero2;
    setResultado(division);
  }

  //para todo list
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    setTareas([...tareas, tarea]);
    setTarea("");
  }

  //registro de estudiantes
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState(0);
  const [codigo, setCodigo] = useState("");
  const [estudiantes, setEstudiantes] = useState([]);


  
  return (
    <>
     <h1>Calculo de dos numeros</h1>
      <InputText 
      label="Ingrese el primer numero"
      placeholder="Primer numero"
      value={numero1}
      onChange={(e) => setNumero1(parseInt(e.target.value))}
      type="number"/>
      

      <InputText
      label="Ingrese el segundo numero"
      placeholder="Segundo numero"
      value={numero2}
      onChange={(e) => setNumero2(parseInt(e.target.value))}
      type="number"/>

      <Boton
      label="Calcular suma"
      onClick={calcularSuma}/>


      
      

      <Boton
      label="Calcular resta"
      onClick={calcularResta}/>

     

      
     

      <Boton
      label="Calcular multiplicacion"
      onClick={calcularMultiplicacion}/>

      

       
      

      <Boton
      label="Calcular division"
      onClick={calcularDivision}/>

       <h2>Resultado: {resultado}</h2>


       <h1>Todo List</h1>

       <InputText 
      label="Ingrese la tarea"
      placeholder="Tarea"
      value={tarea}
      onChange={(e) => setTarea(e.target.value)}
      type="text"/>

      <Boton
      label="Agregar tarea" onClick={agregarTarea}  />

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea}</li>
        ))}
       </ul>


       <h1>Registro de estudiantes</h1>

        <InputText
      label="Ingrese el nombre del estudiante"
      placeholder="Nombre"
      value={nombre}
      onChange={(e) => setNombre(e.target.value)}
      type="text"/>

      <InputText
      label="Ingrese la edad del estudiante"
      placeholder="Edad"
      value={edad}
      onChange={(e) => setEdad(parseInt(e.target.value))}
      type="number"/>

      <InputText
      label="Ingrese el codigo del estudiante"
      placeholder="Codigo"
      value={codigo}
      onChange={(e) => setCodigo(e.target.value)}
      type="text"/>

       <Boton
      label="Registrar estudiante" onClick={() => setEstudiantes([...estudiantes, {nombre, edad, codigo}])}  />

      <ul>
        {estudiantes.map((estudiante, index) => (
          <li key={index}>{estudiante.nombre} - {estudiante.edad} años - Codigo: {estudiante.codigo}</li>
        ))}
       </ul>

     
    </>
  )
}

export default App
