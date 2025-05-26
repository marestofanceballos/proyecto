import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import '../styles/register.css';
import { userAdd } from '../api/usuariosApi';

const Register = () => {
  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      const response = await userAdd({
        email: data.email,
        password: data.password,
        name: data.name,
        surname: data.surname,
      });
      reset();
      alert('Usuario registrado correctamente');
    } catch (error) {
      console.error('Error al crear usuario:', error);
      alert('Error al registrar usuario');
    }
  };

  return (
    <div className="registro-container">
      <h2>Registro</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="registro-form">

        <label>Nombre</label>
        <Controller
          name="name"
          control={control}
          rules={{ required: 'El nombre es obligatorio' }}
          render={({ field }) => <input {...field} />}
        />
        {errors.name && <p className="error">{errors.name.message}</p>}

        <label>Apellido</label>
        <Controller
          name="surname"
          control={control}
          rules={{ required: 'El apellido es obligatorio' }}
          render={({ field }) => <input {...field} />}
        />
        {errors.surname && <p className="error">{errors.surname.message}</p>}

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
