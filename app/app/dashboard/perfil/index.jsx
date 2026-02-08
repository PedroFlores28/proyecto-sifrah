import React, { useState } from 'react';
import Header from '../../components/dashboard/Header';
import { FaUserCircle, FaLock, FaUserShield } from 'react-icons/fa';

const initialState = {
  nombre: 'Sifrah',
  apellido: '',
  dni: '123456',
  nacimiento: '',
  email: '@gmail.com',
  telefono: '978013977',
  pais: 'Perú',
  ciudad: 'Lima',
  direccion: '',
  banco: '',
  tipoCuenta: '',
  numeroCuenta: '',
  codigoInvitacion: 'D44F71',
  linkRegistro: 'https://sifrah.vercel.app/register?in=D44F71',
};

export default function Perfil() {
  const [form, setForm] = useState(initialState);

  // Handler para cambios en los inputs
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="lg:ml-64">
        <Header
          title="Perfil"
          userCode={form.codigoInvitacion}
          userName={form.nombre}
          userEmail={form.email}
        />
        <main className="p-4 lg:p-10 pb-24 lg:pb-8 flex justify-center">
          <form
            className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn"
            autoComplete="off"
            onSubmit={e => {
              e.preventDefault();
              // Acciones de guardado aquí
            }}
          >
            {/* Encabezado + botón guardar */}
            <div className="lg:col-span-2 flex flex-col sm:flex-row justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-[#D209B6] rounded-full h-12 w-12 flex items-center justify-center text-white text-3xl shadow-lg">
                  <FaUserCircle />
                </div>
                <span className="font-bold text-xl sm:text-2xl text-gray-900">Perfil</span>
              </div>
              <button
                type="submit"
                className="mt-4 sm:mt-0 flex items-center gap-2 bg-[#D209B6] hover:bg-[#a00685] text-white font-bold py-2 px-6 rounded-full shadow transition"
              >
                <FaLock className="text-base" />
                Guardar
              </button>
            </div>

            {/* Datos personales */}
            <div>
              <h2 className="font-semibold text-[#222] mb-3">Datos personales</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Nombre</label>
                  <input
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Apellido</label>
                  <input
                    name="apellido"
                    value={form.apellido}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">DNI</label>
                  <input
                    name="dni"
                    value={form.dni}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Fecha de nacimiento</label>
                  <input
                    name="nacimiento"
                    type="date"
                    value={form.nacimiento}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
              </div>
            </div>

            {/* Contacto y ubicación */}
            <div>
              <h2 className="font-semibold text-[#222] mb-3">Contacto</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
}