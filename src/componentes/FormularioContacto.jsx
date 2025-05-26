import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import "../styles/formulario.css";

const FormularioContacto = () => {
  const { control, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Contacto</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <label>Nombre</label>
        <Controller
          name="nombre"
          control={control}
          rules={{ required: 'Este campo es obligatorio' }}
          render={({ field }) => <input {...field} />}
        />
        {errors.nombre && <p className="error">{errors.nombre.message}</p>}

        <label>Apellido</label>
        <Controller
          name="apellido"
          control={control}
          rules={{ required: 'Este campo es obligatorio' }}
          render={({ field }) => <input {...field} />}
        />
        {errors.apellido && <p className="error">{errors.apellido.message}</p>}

        <label>Correo Electrónico</label>
        <Controller
          name="correo"
          control={control}
          rules={{
            required: 'Este campo es obligatorio',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Correo inválido',
            },
          }}
          render={({ field }) => <input {...field} />}
        />
        {errors.correo && <p className="error">{errors.correo.message}</p>}

        <label>Mensaje</label>
        <Controller
          name="mensaje"
          control={control}
          rules={{ required: 'Este campo es obligatorio' }}
          render={({ field }) => <textarea {...field} rows="4" />}
        />
        {errors.mensaje && <p className="error">{errors.mensaje.message}</p>}

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
};

export default FormularioContacto;
