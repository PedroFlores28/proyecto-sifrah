'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaIdCard, FaUsers, FaPhone, FaSave, FaUserShield, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';

export default function TrustedPersonPage() {
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        documento: '',
        parentesco: '',
        telefono: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Guardando persona de confianza:', formData);
        alert('Persona de confianza guardada correctamente (Simulación)');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <Header
                    title="Seguridad"
                    userCode="DOVLVF"
                    userName="Sifrah"
                    userEmail="usuario@gmail.com"
                />

                <main className="flex-1 p-4 lg:p-8 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-full max-w-lg"
                    >
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-8 text-center relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-5 pattern-dots"></div>

                                <Link href="/dashboard/profile" className="absolute top-4 left-4 text-white/80 hover:text-white transition-colors">
                                    <FaArrowLeft size={20} />
                                </Link>

                                <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                                    <FaUserShield className="text-white text-3xl" />
                                </div>
                                <h1 className="text-2xl font-bold text-white mb-2">Persona de Confianza</h1>
                                <p className="text-purple-100 text-sm">Designa a alguien en caso de emergencia</p>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-5">

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <InputField
                                        label="Nombre"
                                        name="nombre"
                                        value={formData.nombre}
                                        onChange={handleChange}
                                        icon={<FaUser />}
                                        placeholder="Nombre"
                                    />
                                    <InputField
                                        label="Apellido"
                                        name="apellido"
                                        value={formData.apellido}
                                        onChange={handleChange}
                                        icon={<FaUser />}
                                        placeholder="Apellido"
                                    />
                                </div>

                                <InputField
                                    label="Documento de Identidad"
                                    name="documento"
                                    value={formData.documento}
                                    onChange={handleChange}
                                    icon={<FaIdCard />}
                                    placeholder="DNI / Pasaporte"
                                />

                                <InputField
                                    label="Parentesco"
                                    name="parentesco"
                                    value={formData.parentesco}
                                    onChange={handleChange}
                                    icon={<FaUsers />}
                                    placeholder="Ej. Padre, Madre, Hermano"
                                />

                                <InputField
                                    label="Teléfono"
                                    name="telefono"
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    icon={<FaPhone />}
                                    placeholder="Número de contacto"
                                    type="tel"
                                />

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-6"
                                >
                                    <FaSave />
                                    Guardar Información
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </main>
            </div>
        </div>
    );
}

const InputField = ({ label, name, value, onChange, icon, placeholder, type = "text" }: any) => (
    <div className="group">
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">{label}</label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-500 transition-colors">
                {icon}
            </div>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium"
                placeholder={placeholder}
            />
        </div>
    </div>
);
