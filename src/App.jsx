import { useState } from 'react'
import "./App.css";

import DatePicker from "react-datepicker";

import InfoPersonal from './pestañas/infoPersonal'
import FamiReferencias from './pestañas/famiReferencias'


function App() {
  const [activeTab, setActiveTab] = useState("personal");

  const [errors, setErrors] = useState({});


  const [formData, setFormData] = useState({
    codigo: "",
    dpi: "",
    extendidoEn: "",
    nombres: "",
    apellidos: "",
    genero: "",
    UCI: "",
    fechaNacimiento: null,
    fechaNacimientoDesconocida: false,
    edad: "",
    nit: "",
    lugarNacimiento: "",
    pasaporte: "",
    vencimientoPasaporte: null,
    vencimientoPasaporteDesconocido: false,
    etnia: "",
    licencia: false,
    tipoLicencia: "",
    estadoCivil: "",

    direccion: "",
    municipio: "",
    departamento: "",
    pais: "",
    correo: "",
    password: "",
    telefono1: "",
    telefono2: "",

    nivelEducativo: "",
    altura: "",
    peso: "",
    sabeLeer: false,
    sabeEscribir: false,
    alcohol: false,
    fuma: false,
    profesion: "",
    experiencia: "",
    enReserva: "",  
    fechaReubicacion: null,
    fechaReubicacionDesconocida: false,
    fechaPoligrafo: null,
    fechaPoligrafoDesconocida: false,
    fechaCreacion:new Date(),
    fechaCreacionDesconocida: false,
    experienciaLaboral: "",


    conyuge: "",
    padre: "",
    madre: "",
    beneficiario: "",
    hijos: [],
    referencias: [
      { nombre: "", telefono: "" },
      { nombre: "", telefono: "" }
    ],
    deportado: false,
    visaAplicada: false,
    visaNegada: false,
    arrestado: false,
  });

  const validarFormulario = () => {
  const nuevosErrores = {};

  if (!formData.nombres.trim()) {
    nuevosErrores.nombres = "Nombre obligatorio";
  }

  if (!formData.apellidos.trim()) {
    nuevosErrores.apellidos = "Apellido obligatorio";
  }

  if (formData.dpi.length !== 13) {
    nuevosErrores.dpi = "DPI debe tener 13 dígitos";
  }

  if (formData.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
    nuevosErrores.correo = "Correo inválido";
  }

  if (formData.telefono1.length !== 8) {
    nuevosErrores.telefono1 = "Teléfono debe tener 8 dígitos";
  }

  if (!formData.padre.trim()) {
    nuevosErrores.padre = "Nombre del padre requerido";
  }

  if (!formData.madre.trim()) {
    nuevosErrores.madre = "Nombre de la madre requerido";
  }

  formData.referencias.forEach((ref, i) => {
    if (!ref.nombre.trim()) {
      nuevosErrores[`ref_nombre_${i}`] = "Nombre de referencia requerido";
    }
    if (ref.telefono.length !== 8) {
      nuevosErrores[`ref_tel_${i}`] = "Teléfono inválido";
    }
  });

  setErrors(nuevosErrores);

  return Object.keys(nuevosErrores).length === 0;
  };

  const handleGuardar = () => {
  if (!validarFormulario()) {
    alert("Hay errores en el formulario");
    return;
  }

  console.log("Datos guardados:", formData);
};

const handleGenerarFormulario = () => {
  if (!validarFormulario()) {
    alert("Corrija los errores antes de generar");
    return;
  }
};

const handleGenerarCV = () => {
  if (!validarFormulario()) {
    alert("Formulario incompleto");
    return;
  }
};



  return (
    <>
      {/* NAVBAR */}
      <div className="app-bg">
        <div className="bg-decorations">
          <span className="bg-img map-ca"></span>
          <span className="bg-img airplane"></span>
          <span className="bg-img workers"></span>
        </div>

      <div className="form-layout">

    <div className="side-image left"></div>

    <div className="perfil-container">
      
      <nav className="navbar">
        <button
          className={activeTab === "personal" ? "active" : ""}
          onClick={() => setActiveTab("personal")}
        >
          Información Personal
        </button>

        <button
          className={activeTab === "familia" ? "active" : ""}
          onClick={() => setActiveTab("familia")}
        >
          Familia y Referencias
        </button>
      </nav>

      {/* CONTENIDO */}
      <main>
        {activeTab === "personal" && (
          <InfoPersonal formData={formData} setFormData={setFormData} errors={errors}/>
        )}

        {activeTab === "familia" && (
          <FamiReferencias formData={formData} setFormData={setFormData} errors={errors}/>
        )}
      </main>

      <div className="navbar">
        <button onClick={handleGuardar}>Guardar</button>
        <button onClick={handleGenerarFormulario}>Generar formulario</button>
        <button onClick={handleGenerarCV}>Generar CV</button>
      </div>
      
      </div>

      <div className="side-image right"></div>

      </div>

      </div>
    </>
  );
}

export default App