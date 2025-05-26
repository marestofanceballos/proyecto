import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import '../styles/register.css';

const Register = () => {
  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('Datos del formulario:', data);
    reset();
  };

  const password = watch('password');

  return (
    <div className="registro-container">
      <h2>Registro</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="registro-form">

        <label>Nombre</label>
        <Controller
          name="nombre"
          control={control}
          rules={{ required: 'El nombre es obligatorio' }}
          render={({ field }) => <input {...field} />}
        />
        {errors.nombre && <p className="error">{errors.nombre.message}</p>}

        <label>Apellido</label>
        <Controller
          name="apellido"
          control={control}
          rules={{ required: 'El apellido es obligatorio' }}
          render={({ field }) => <input {...field} />}
        />
        {errors.apellido && <p className="error">{errors.apellido.message}</p>}

        <label>Correo electrónico</label>
        <Controller
          name="email"
          control={control}
          rules={{
            required: 'El correo es obligatorio',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Correo inválido',
            },
          }}
          render={({ field }) => <input type="email" {...field} />}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>Contraseña</label>
        <Controller
          name="password"
          control={control}
          rules={{
            required: 'La contraseña es obligatoria',
            minLength: {
              value: 8,
              message: 'La contraseña debe tener al menos 8 caracteres',
            },
          }}
          render={({ field }) => <input type="password" {...field} />}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <label>Confirmar contraseña</label>
        <Controller
          name="confirmarPassword"
          control={control}
          rules={{
            validate: value =>
              value === password || 'Las contraseñas no coinciden',
          }}
          render={({ field }) => <input type="password" {...field} />}
        />
        {errors.confirmarPassword && (
          <p className="error">{errors.confirmarPassword.message}</p>
        )}

        <button type="submit">Registrarse</button>
      </form>
    </div>
  );
};

export default Register;
