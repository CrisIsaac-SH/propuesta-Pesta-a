import { useState } from "react";

function FamiReferencias({ formData, setFormData, errors }) {

  const [hijoActual, setHijoActual] = useState({ nombre: "", apellido: "" });


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleReferenciaChange = (index, field, value) => {
    if (field === "telefono") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 8) return;
    }

    const nuevasReferencias = [...formData.referencias];
    nuevasReferencias[index][field] = value;
    setFormData(prev => ({
      ...prev,
      referencias: nuevasReferencias
    }));
  };

  const agregarHijo = () => {
  if (!hijoActual.nombre || !hijoActual.apellido) return;

  setFormData(prev => ({
    ...prev,
    hijos: [...prev.hijos, hijoActual]
  }));

  setHijoActual({ nombre: "", apellido: "" });
  };

  const eliminarHijo = (index) => {
  setFormData(prev => ({
    ...prev,
    hijos: prev.hijos.filter((_, i) => i !== index)
  }));
  };

  

  
  return (
    <div className="perfil-container">

      {/* ================= FAMILIA ================= */}
      <section className="card">
        <h3>Información Familiar</h3>

        <label>Nombre del cónyuge</label>
        <input name="conyuge" value={formData.conyuge} onChange={handleChange} />

        <label>Nombre del hijo</label>
        <input
          value={hijoActual.nombre}
          onChange={(e) => setHijoActual({ ...hijoActual, nombre: e.target.value })}
        />

        <label>Apellido del hijo</label>
        <input
          value={hijoActual.apellido}
          onChange={(e) => setHijoActual({ ...hijoActual, apellido: e.target.value })}
        />

        <button type="button" onClick={agregarHijo}>Agregar hijo</button>

        <label>Listado de hijos</label>
        <ul>
          {formData.hijos.map((hijo, index) => (
            <li key={index}>
            {hijo.nombre} {hijo.apellido}
            <button type="button" onClick={() => eliminarHijo(index)}>
            Eliminar
            </button>
            </li>
          ))}
        </ul>

        <label>Nombre del padre</label>
        <input name="padre" value={formData.padre} onChange={handleChange} />

        <label>Nombre de la madre</label>
        <input name="madre" value={formData.madre} onChange={handleChange} />

        <label>Beneficiario Cowan</label>
        <input name="beneficiario" value={formData.beneficiario} onChange={handleChange} />
      </section>

      {/* ================= REFERENCIAS ================= */}
      <section className="card">
        <h3>Referencias personales</h3>

        {formData.referencias.map((ref, index) => (
          <div key={index}>
            <label>Nombre completo</label>
            <input
              value={ref.nombre}
              onChange={(e) => handleReferenciaChange(index, "nombre", e.target.value)}
            />

            <label>Teléfono</label>
            <input
              value={ref.telefono}
              onChange={(e) => handleReferenciaChange(index, "telefono", e.target.value)}
            />

            {errors[`ref_nombre_${index}`] && (
            <span className="error">{errors[`ref_nombre_${index}`]}</span>
            )}
            <div>
              
            </div>

          </div>
        ))}
        
      </section>

      {/* ================= INMIGRACIÓN ================= */}
      <section className="card">
        <h3>Inmigración y aduanas</h3>

        <label>
          <input type="checkbox" name="deportado" checked={formData.deportado} onChange={handleChange} />
          ¿Ha sido deportado de algún país?
        </label>

        <label>
          <input type="checkbox" name="visaAplicada" checked={formData.visaAplicada} onChange={handleChange} />
          ¿Ha aplicado a alguna visa?
        </label>

        <label>
          <input type="checkbox" name="visaNegada" checked={formData.visaNegada} onChange={handleChange} />
          ¿Le han negado alguna visa?
        </label>

        <label>
          <input type="checkbox" name="arrestado" checked={formData.arrestado} onChange={handleChange} />
          ¿Ha sido arrestado?
        </label>
      </section>

    </div>
  );
}

export default FamiReferencias;
