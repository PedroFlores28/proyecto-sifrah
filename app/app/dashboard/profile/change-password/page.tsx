'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLock, FaEye, FaEyeSlash, FaSave, FaKey } from 'react-icons/fa';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';

export default function ChangePasswordPage() {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.newPassword !== formData.confirmPassword) {
            alert('Las contraseñas nuevas no coinciden');
            return;
        }
        console.log('Actualizando contraseña:', formData);
        alert('Contraseña actualizada correctamente (Simulación)');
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
                        className="w-full max-w-md"
                    >
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-fuchsia-600 to-purple-600 p-8 text-center relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-5 pattern-dots"></div>
                                <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                                    <FaKey className="text-white text-3xl" />
                                </div>
                                <h1 className="text-2xl font-bold text-white mb-2">Cambiar Contraseña</h1>
                                <p className="text-fuchsia-100 text-sm">Protege tu cuenta con una contraseña segura</p>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">

                                <PasswordField
                                    label="Contraseña Actual"
                                    name="currentPassword"
                                    value={formData.currentPassword}
                                    onChange={handleChange}
                                    show={showCurrent}
                                    toggleShow={() => setShowCurrent(!showCurrent)}
                                    placeholder="Tu contraseña actual"
                                />

                                <div className="h-px bg-gray-100 my-4"></div>

                                <PasswordField
                                    label="Nueva Contraseña"
                                    name="newPassword"
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                    show={showNew}
                                    toggleShow={() => setShowNew(!showNew)}
                                    placeholder="Mínimo 8 caracteres"
                                />

                                <PasswordField
                                    label="Repetir Nueva Contraseña"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    show={showConfirm}
                                    toggleShow={() => setShowConfirm(!showConfirm)}
                                    placeholder="Confirma tu nueva contraseña"
                                />

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-4"
                                >
                                    <FaSave />
                                    Actualizar Contraseña
                                </motion.button>

                                <p className="text-center text-xs text-gray-400 mt-4">
                                    Al actualizar, se cerrará tu sesión en otros dispositivos.
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </main>
            </div>
        </div>
    );
}

const PasswordField = ({ label, name, value, onChange, show, toggleShow, placeholder }: any) => (
    <div className="group">
        <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">{label}</label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-fuchsia-500 transition-colors">
                <FaLock />
            </div>
            <input
                type={show ? "text" : "password"}
                name={name}
                value={value}
                onChange={onChange}
                className="block w-full pl-11 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all font-medium"
                placeholder={placeholder}
            />
            <button
                type="button"
                onClick={toggleShow}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
                {show ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
        </div>
    </div>
);
