'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FaUser,
    FaIdCard,
    FaCalendarAlt,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaCity,
    FaHome,
    FaUniversity,
    FaMoneyCheckAlt,
    FaHashtag,
    FaLock,
    FaUserShield,
    FaSave,
    FaCamera
} from 'react-icons/fa';
import Sidebar from '../../components/dashboard/Sidebar';
import Header from '../../components/dashboard/Header';

export default function ProfilePage() {
    const [formData, setFormData] = useState({
        nombre: 'Sifrah',
        apellido: '',
        dni: '00000011',
        fechaNacimiento: '1977-12-12',
        email: 'usuario@gmail.com',
        telefono: '',
        pais: 'Perú',
        ciudad: '',
        direccion: '',
        banco: 'BCP',
        tipoCuenta: 'Ahorros',
        numeroCuenta: '21592253799050',
        codigoInvitacion: 'DOVLVF'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Guardando datos:', formData);
        // Aquí iría la lógica de guardado
        alert('Datos guardados correctamente (Simulación)');
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 100 }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar - Mantenemos la consistencia */}
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <Header
                    title="Mi Perfil"
                    userCode={formData.codigoInvitacion}
                    userName={formData.nombre}
                    userEmail={formData.email}
                />

                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    <motion.div
                        className="max-w-5xl mx-auto"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Cabecera del Perfil con Botón Guardar */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gradient-to-tr from-fuchsia-600 to-purple-600 flex items-center justify-center text-white text-3xl shadow-lg ring-4 ring-white">
                                        <FaUser />
                                    </div>
                                    <button className="absolute bottom-0 right-0 bg-gray-900 text-white p-1.5 rounded-full hover:bg-gray-700 transition-colors shadow-sm">
                                        <FaCamera size={12} />
                                    </button>
                                </div>
                                <div>
                                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Perfil de Usuario</h1>
                                    <p className="text-gray-500 text-sm">Gestiona tu información personal y de cuenta</p>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleSubmit}
                                className="flex items-center gap-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition-all"
                            >
                                <FaSave />
                                <span>Guardar Cambios</span>
                            </motion.button>
                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                            {/* Columna Izquierda - Datos Personales y Contacto */}
                            <div className="lg:col-span-8 space-y-6">

                                {/* Tarjeta Datos Personales */}
                                <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8 overflow-hidden relative">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-fuchsia-500" />
                                    <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                        <span className="p-2 bg-fuchsia-100 text-fuchsia-600 rounded-lg">
                                            <FaUser size={18} />
                                        </span>
                                        Datos Personales
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField
                                            label="Nombre"
                                            name="nombre"
                                            value={formData.nombre}
                                            onChange={handleChange}
                                            icon={<FaUser />}
                                        />
                                        <InputField
                                            label="Apellido"
                                            name="apellido"
                                            value={formData.apellido}
                                            onChange={handleChange}
                                            icon={<FaUser />}
                                        />
                                        <InputField
                                            label="DNI / Documento"
                                            name="dni"
                                            value={formData.dni}
                                            onChange={handleChange}
                                            icon={<FaIdCard />}
                                        />
                                        <InputField
                                            label="Fecha de Nacimiento"
                                            name="fechaNacimiento"
                                            type="date"
                                            value={formData.fechaNacimiento}
                                            onChange={handleChange}
                                            icon={<FaCalendarAlt />}
                                        />
                                    </div>
                                </motion.section>

                                {/* Tarjeta Contacto */}
                                <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8 overflow-hidden relative">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-purple-500" />
                                    <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                        <span className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                            <FaMapMarkerAlt size={18} />
                                        </span>
                                        Contacto y Ubicación
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField
                                            label="Email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            icon={<FaEnvelope />}
                                        />
                                        <InputField
                                            label="Teléfono"
                                            name="telefono"
                                            value={formData.telefono}
                                            onChange={handleChange}
                                            icon={<FaPhone />}
                                        />
                                        <div className="md:col-span-2">
                                            <SelectField
                                                label="País"
                                                name="pais"
                                                value={formData.pais}
                                                onChange={handleChange}
                                                options={['Perú', 'Colombia', 'Ecuador', 'Bolivia']} // Add more as needed
                                                icon={<FaMapMarkerAlt />}
                                            />
                                        </div>
                                        <InputField
                                            label="Ciudad"
                                            name="ciudad"
                                            value={formData.ciudad}
                                            onChange={handleChange}
                                            icon={<FaCity />}
                                        />
                                        <InputField
                                            label="Dirección"
                                            name="direccion"
                                            value={formData.direccion}
                                            onChange={handleChange}
                                            icon={<FaHome />}
                                        />
                                    </div>
                                </motion.section>

                            </div>

                            {/* Columna Derecha - Seguridad, Referidos, Bancos */}
                            <div className="lg:col-span-4 space-y-6">

                                {/* Tarjeta Seguridad */}
                                <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <h2 className="text-lg font-bold text-gray-800 mb-4">Seguridad</h2>
                                    <div className="space-y-3">
                                        <SecurityButton
                                            href="/dashboard/profile/change-password"
                                            icon={<FaLock />}
                                            text="Cambiar contraseña"
                                            color="text-fuchsia-600"
                                            bgColor="bg-fuchsia-50"
                                            hoverColor="hover:bg-fuchsia-100"
                                        />
                                        <SecurityButton
                                            href="/dashboard/profile/trusted-person"
                                            icon={<FaUserShield />}
                                            text="Persona de confianza"
                                            color="text-purple-600"
                                            bgColor="bg-purple-50"
                                            hoverColor="hover:bg-purple-100"
                                        />
                                    </div>
                                </motion.section>

                                {/* Tarjeta Código Invitación */}
                                <motion.section variants={itemVariants} className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                                    {/* Decorative circles */}
                                    <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-5"></div>
                                    <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white opacity-5"></div>

                                    <h2 className="text-lg font-bold mb-4 relative z-10">Tu Código de Invitación</h2>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 mb-4">
                                        <p className="text-3xl font-mono text-center tracking-widest font-bold text-fuchsia-300">
                                            {formData.codigoInvitacion}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Link de registro</label>
                                        <div className="bg-black/30 rounded-lg p-2 text-xs text-gray-300 break-all border border-gray-700 font-mono">
                                            https://sifrah.vercel.app/register/{formData.codigoInvitacion}
                                        </div>
                                        <button type="button" className="text-fuchsia-300 text-sm hover:text-fuchsia-200 font-medium transition-colors">
                                            Copiar enlace
                                        </button>
                                    </div>
                                </motion.section>

                                {/* Tarjeta Datos Bancarios */}
                                <motion.section variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
                                    <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                                        <span className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                                            <FaUniversity size={16} />
                                        </span>
                                        Datos Bancarios
                                    </h2>

                                    <div className="space-y-4">
                                        <SelectField
                                            label="Banco"
                                            name="banco"
                                            value={formData.banco}
                                            onChange={handleChange}
                                            options={['BCP', 'BBVA', 'Interbank', 'Scotiabank']}
                                            icon={<FaUniversity />}
                                        />
                                        <SelectField
                                            label="Tipo de cuenta"
                                            name="tipoCuenta"
                                            value={formData.tipoCuenta}
                                            onChange={handleChange}
                                            options={['Ahorros', 'Corriente']}
                                            icon={<FaMoneyCheckAlt />}
                                        />
                                        <InputField
                                            label="Número de cuenta"
                                            name="numeroCuenta"
                                            value={formData.numeroCuenta}
                                            onChange={handleChange}
                                            icon={<FaHashtag />}
                                        />
                                    </div>
                                </motion.section>

                            </div>
                        </form>
                    </motion.div>
                </main>
            </div>
        </div>
    );
}

// Reusable Components for Cleaner Code

const InputField = ({ label, name, type = "text", value, onChange, icon }: any) => (
    <div className="group">
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">{label}</label>
        <div className="relative transition-all duration-300 focus-within:transform focus-within:-translate-y-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-fuchsia-500 transition-colors">
                {icon}
            </div>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all font-medium sm:text-sm"
                placeholder={`Ingresa tu ${label.toLowerCase()}`}
            />
        </div>
    </div>
);

const SelectField = ({ label, name, value, onChange, options, icon }: any) => (
    <div className="group">
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">{label}</label>
        <div className="relative transition-all duration-300 focus-within:transform focus-within:-translate-y-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-fuchsia-500 transition-colors">
                {icon}
            </div>
            <select
                name={name}
                value={value}
                onChange={onChange}
                className="block w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all font-medium sm:text-sm appearance-none cursor-pointer"
            >
                <option value="" disabled>Seleccionar</option>
                {options.map((opt: string) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
        </div>
    </div>
);

const SecurityButton = ({ href, icon, text, color, bgColor, hoverColor }: any) => (
    <a
        href={href}
        className={`flex items-center justify-between w-full p-4 rounded-xl ${bgColor} border border-transparent hover:border-current/20 transition-all duration-300 group cursor-pointer`}
    >
        <div className="flex items-center gap-3">
            <div className={`p-2 bg-white rounded-lg shadow-sm ${color}`}>
                {icon}
            </div>
            <span className={`font-semibold ${color} group-hover:translate-x-1 transition-transform`}>{text}</span>
        </div>
        <div className={`${color} opacity-0 group-hover:opacity-100 transition-opacity`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </div>
    </a>
);
