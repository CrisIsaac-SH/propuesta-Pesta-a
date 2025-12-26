import { useState, } from "react";
import DatePicker from "react-datepicker";

//modulos de css
import "react-datepicker/dist/react-datepicker.css";

function InfoPersonal({ formData, setFormData, errors}) {

    const handleDateChange = (name, date) => {
        setFormData(prev => ({
        ...prev,
        [name]: date
        }));
    };

    const handleDateRaw = (e) => {
      if (!e || !e.target) return;
        let value = e.target.value.replace(/\D/g, ""); // solo números

        if (value.length >= 5) {
            value = value.slice(0, 4) + "/" + value.slice(4);
        }
        if (value.length >= 8) {
            value = value.slice(0, 7) + "/" + value.slice(7, 9);
        }
        e.target.value = value;
    };


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "dpi") {
        if (!/^\d*$/.test(value)) return;
        //no letras
        if (value.length > 13) return;
        //solo 13
    }
    else if(name === "UCI") {
        if (!/^\d*$/.test(value)) return;
        if (value.length > 10) return;
        
    }
    else if (name === "edad") {
        if (value < 0) return;
    }
    else if (name === "nit") {
        if (!/^\d*$/.test(value)) return;
        if (value.length > 9) return;
    }
    else if (name === "pasaporte") {
        if (!/^\d*$/.test(value)) return;
        if (value.length > 15) return;
    }
  

    else if (name === "telefono1" || name === "telefono2") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 8) return;
    }


    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  return (
    <div className="perfil-container">
{/*seccion de la info, bloque 1*/}
      <section className="card">
        <h3>Información personal</h3>

        <div className="grid-3">
          <div>
            <label>Código:</label>
            <input name="codigo" value={formData.codigo} onChange={handleChange} />

            <label>DPI:</label>
            <input name="dpi" value={formData.dpi} onChange={handleChange} maxLength={13}/>
            {errors.dpi && <span className="error">{errors.dpi}</span>}
            

            <label>Extendido en:</label>
            <input name="extendidoEn" value={formData.extendidoEn} onChange={handleChange} />
          </div>


          <div>
            <label>Nombres*: </label>
            <input name="nombres" value={formData.nombres} onChange={handleChange} />
            {errors.nombres && <span className="error">{errors.nombres}</span>}

            <label>Apellidos*: </label>
            <input name="apellidos" value={formData.apellidos} onChange={handleChange} />
            
            <label>Género: </label>
            <select name="genero" value={formData.genero} onChange={handleChange}>
              <option value="">Seleccione</option>
              <option value="M">M</option>
              <option value="F">F</option>
            </select>
          </div>

          <div>
            <label>UCI: </label>
            <input name="UCI" value={formData.UCI} onChange={handleChange} minLength={8} maxLength={10}/>

            <label>Fecha de nacimiento: </label>
            <DatePicker selected={formData.fechaNacimiento} onChange={(date) => handleDateChange("fechaNacimiento", date)}  onChangeRaw={handleDateRaw} dateFormat="yyyy/MM/dd" placeholderText="yyyy/mm/dd" showIcon toggleCalendarOnIconClick disabled={formData.fechaNacimientoDesconocida} maxclassName="input" isClearable/>
            <label>
            <input type="checkbox" name="fechaNacimientoDesconocida" checked={formData.fechaNacimientoDesconocida} onChange={handleChange}/>
            Desconocido
            </label>
            
            <label>Edad</label>
            <input type="number" name="edad" min={0} value={formData.edad} onChange={handleChange}/>
            
            <label>NIT</label>
            <input type="number" name="nit" value={formData.nit} onChange={handleChange} maxLength={9} />
          </div>

          <div>
            <label>Lugar de Nacimiento: </label>
            <input name="lugarNacimiento" value={formData.lugarNacimiento} onChange={handleChange} />

            <label>No. de pasaporte: </label>
            <input name="pasaporte" value={formData.pasaporte} onChange={handleChange} maxLength={15}/>
            
            
            <label>Vencimiento de pasaporte: </label>
            <DatePicker selected={formData.vencimientoPasaporte} onChange={(date) => handleDateChange("vencimientoPasaporte", date)} onChangeRaw={handleDateRaw} dateFormat="yyyy/MM/dd" placeholderText="yyyy/mm/dd" showIcon toggleCalendarOnIconClick disabled={formData.vencimientoPasaporteDesconocido} isClearable maxclassName="input"/>
            <label>
            <input type="checkbox" name="vencimientoPasaporteDesconocido" checked={formData.vencimientoPasaporteDesconocido} onChange={handleChange}/>
            Desconocido
            </label>
            
          </div>

          <div>
            <label>Etnia </label>
            <select name="etnia" value={formData.etnia} onChange={handleChange}>
              <option value="">Seleccione</option>
              <option value="Ladino">Ladino</option>
              <option value="Maya">Maya</option>
              <option value="Xinka">Xinka</option>
              <option value="Garifuna">Garifuna</option>
            
            </select>

            <label>
            ¿Posee licencia?
            <input type="checkbox" name="licencia" checked={formData.licencia} onChange={handleChange}/>

             </label>
            {/*aqiui van a ir los tipos de licencia*/}
            {formData.licencia && (
            <>
            <label>Tipo de licencia</label>
            <select name="tipoLicencia" value={formData.tipoLicencia} onChange={handleChange} >
                <option value="">Seleccione</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="M">M</option>
            </select>
            </>
            )}
            
            
            <label>Estado Civil</label>
            <select name="estadoCivil" value={formData.estadoCivil} onChange={handleChange}>
              <option value="">Seleccione</option>
              <option value="Soltero">Soltero</option>
              <option value="Casado">Casado</option>
            </select>
          </div>
          

        </div>
      </section>

   {/*seccion de la info, bloque 2*/}

      <section className="card">
        <h3>Información de contacto</h3>

        <div className="grid-4">
          <div>
            <label>Dirección</label>
            <input name="direccion" value={formData.direccion} onChange={handleChange} />

            <label>Municipio</label>
            <input name="municipio" value={formData.municipio} onChange={handleChange} />

            <label>Departamento</label>
            <input name="departamento" value={formData.departamento} onChange={handleChange} />

            <label>País</label>
            <select name="pais" value={formData.pais} onChange={handleChange}>
              <option value="Guatemala">Guatemala</option>
              <option value="Belice">Belice</option>
              <option value="El Salvador">El Salvador</option>
              <option value="Honduras">Honduras</option>
              <option value="Costa Rica">Costa Rica</option>
              <option value="Panama">Panama</option>


            </select>
          </div>

          <div>
            <label>Corre electronico</label>
            <input name="correo" type="email" value={formData.correo} onChange={handleChange} />

            <label>Contraseña</label>
            <input name="password" value={formData.password} onChange={handleChange} />

            <label>telefono1</label>
            <input type="text"  name="telefono1" value={formData.telefono1} onChange={handleChange} maxLength={8} />

            <label>telefono2</label>
            <input type="text" name="telefono2" value={formData.telefono2} onChange={handleChange} maxLength={8} />

          </div>

        </div>
      </section>

    {/*seccion de la info, bloque 3*/}
      <section className="card">
        <h3>Información adicional</h3>

        <div className="grid-3">
          <div>
            <label>Nivel educativo</label>
            <select name="nivelEducativo" value={formData.nivelEducativo} onChange={handleChange}>
              <option value="">Seleccione</option>
              <option value="Primaria">Primaria</option>
              <option value="Básicos">Básicos</option>
              <option value="Diversificados">Diversificado</option>
              <option value="Universitario">Universitario</option>
            
            </select>

            <label>Altura(en cm)</label>
            <input type="number" name="altura" value={formData.altura} onChange={handleChange} min={0}/>

            <label>Peso(en lb)</label>
            <input type="number" name="peso" value={formData.peso} onChange={handleChange} min={0} />

            <label>Sabe Leer?</label>
            <input type="checkbox" name="sabeLeer" checked={formData.sabeLeer} onChange={handleChange}/>
            
            <label>Sabe Escribir?</label>
            <input type="checkbox" name="sabeEscribir" checked={formData.sabeEscribir} onChange={handleChange}/>

            <label>Consume Alcohol?</label>
            <input type="checkbox" name="alcohol" checked={formData.alcohol} onChange={handleChange}/>

            <label>Fuma?</label>
            <input type="checkbox" name="fuma" checked={formData.fuma} onChange={handleChange}/>

          </div>

          <div>
            <label>Profesión u Oficio</label>
            <input name="profesion" value={formData.profesion} onChange={handleChange} />

            <label>Años de experiencia</label>
            <input type="number" name="experiencia" value={formData.experiencia} onChange={handleChange} min={0} max={50}/>

            <label>En Reserva:</label>
            <input type="checkbox" name="enReserva" checked={formData.enReserva} onChange={handleChange}/>

            <label>Fecha de Reubicación: </label>
            <DatePicker selected={formData.fechaReubicacion} onChange={(date) => handleDateChange("fechaReubicacion", date)} onChangeRaw={handleDateRaw} dateFormat="yyyy/MM/dd" placeholderText="yyyy/mm/dd" showIcon toggleCalendarOnIconClick  disabled={formData.fechaReubicacionDesconocida} maxclassName="input"/>
            <label>
            <input type="checkbox" name="fechaReubicacionDesconocida" checked={formData.fechaReubicacionDesconocida} onChange={handleChange}/>
            Desconocido
            </label>

        
          </div>

          <div>
            <label>Fecha de Poligrafo:</label>
            <DatePicker selected={formData.fechaPoligrafo} onChange={(date) => handleDateChange("fechaPoligrafo", date)} onChangeRaw={handleDateRaw} dateFormat="yyyy/MM/dd" placeholderText="yyyy/mm/dd" showIcon disabled={formData.fechaPoligrafoDesconocida} maxclassName="input"/>
            <label>
            <input type="checkbox" name="fechaPoligrafoDesconocida" checked={formData.fechaPoligrafoDesconocida} onChange={handleChange}/>
            Desconocido
            </label>
 
            <label>Fecha de creación:</label>
            <label>
            <DatePicker selected={formData.fechaCreacion} onChange={(date) => handleDateChange("fechaCreacion", date)} onChangeRaw={handleDateRaw} dateFormat="yyyy/MM/dd" placeholderText="yyyy/mm/dd" showIcon toggleCalendarOnIconClick  disabled={formData.fechaCreacionDesconocida} className="input"/>
            <input type="checkbox" name="fechaCreacionDesconocida" checked={formData.fechaCreacionDesconocida} onChange={handleChange}/>
            Desconocido
            </label>


            <label>Experiencia laboral</label>
            <textarea name="experienciaLaboral" value={formData.experienciaLaboral} onChange={handleChange} maxLength={5000}/>
          </div>
        </div>
      </section>

    </div>
  );
}

export default InfoPersonal;
