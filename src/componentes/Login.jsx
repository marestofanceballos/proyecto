import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import '../styles/login.css';
import { login } from '../api/authApi'; // Ajusta la ruta si es necesario

const FormularioLogin = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    console.log('Datos del formulario:', data);
    try {
      const response = await login(data);
      console.log(data)
      // Maneja la respuesta, por ejemplo guardar el token o redirigir
      console.log('Login exitoso:', response);
      reset();
    } catch (error) {
      // Maneja el error, por ejemplo mostrar mensaje al usuario
      console.error('Error en login:', error);
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="login-form">

        <label>Correo electrónico</label>
        <Controller
          name="email"
          control={control}
          rules={{
            required: 'El correo es obligatorio',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Correo inválido'
            }
          }}
          render={({ field }) => <input type="email" {...field} />}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>Contraseña</label>
        <Controller
          name="password"
          control={control}
          rules={{ required: 'La contraseña es obligatoria' }}
          render={({ field }) => <input type="password" {...field} />}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
};

export default FormularioLogin;
