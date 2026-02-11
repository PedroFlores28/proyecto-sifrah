'use client';

import React, { useState, useEffect } from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';

export default function RetirosPage() {
    const [activeTab, setActiveTab] = useState<'nuevo' | 'historial'>('nuevo');
    const [user, setUser] = useState<{ name: string; email: string; code: string } | null>(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <Header
                    title="Retiros"
                    userCode={user?.code || 'CODIGO'}
                    userName={user?.name || 'Usuario'}
                    userEmail={user?.email || 'usuario@email.com'}
                />

                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    {/* Tabs */}
                    <div className="flex justify-center mb-8">
                        <div className="bg-white p-1 rounded-full shadow-md inline-flex">
                            <button
                                onClick={() => setActiveTab('nuevo')}
                                className={`px-8 py-2 rounded-full font-semibold transition-all duration-300 ${activeTab === 'nuevo'
                                        ? 'bg-[#D209B6] text-white shadow-lg'
                                        : 'text-gray-500 hover:text-[#D209B6]'
                                    }`}
                            >
                                Nuevo Retiro
                            </button>
                            <button
                                onClick={() => setActiveTab('historial')}
                                className={`px-8 py-2 rounded-full font-semibold transition-all duration-300 ${activeTab === 'historial'
                                        ? 'bg-[#D209B6] text-white shadow-lg'
                                        : 'text-gray-500 hover:text-[#D209B6]'
                                    }`}
                            >
                                Historial de Retiros
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="max-w-5xl mx-auto">
                        {activeTab === 'nuevo' ? <NuevoRetiroForm /> : <HistorialRetirosTable />}
                    </div>
                </main>
            </div>
        </div>
    );
}

function NuevoRetiroForm() {
    const [withdrawalType, setWithdrawalType] = useState('efectivo');

    const [formData, setFormData] = useState({
        oficina: 'Central',
        banco: '',
        tipoCuenta: '',
        numeroCuenta: '',
        monto: '',
        descripcion: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Retiro:', { withdrawalType, ...formData });
    };

    return (
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8 md:p-12 border border-purple-100 relative overflow-hidden">

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {/* Left Column */}
                <div className="space-y-8">
                    {/* Radio Group */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${withdrawalType === 'efectivo' ? 'border-[#D209B6]' : 'border-gray-400 group-hover:border-[#D209B6]'}`}>
                                {withdrawalType === 'efectivo' && <div className="w-2.5 h-2.5 rounded-full bg-[#D209B6]" />}
                            </div>
                            <input
                                type="radio"
                                name="withdrawalType"
                                value="efectivo"
                                checked={withdrawalType === 'efectivo'}
                                onChange={(e) => setWithdrawalType(e.target.value)}
                                className="hidden"
                            />
                            <span className={`text-base font-medium ${withdrawalType === 'efectivo' ? 'text-[#D209B6]' : 'text-gray-600'}`}>Retirar en efectivo</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${withdrawalType === 'bancaria' ? 'border-[#D209B6]' : 'border-gray-400 group-hover:border-[#D209B6]'}`}>
                                {withdrawalType === 'bancaria' && <div className="w-2.5 h-2.5 rounded-full bg-[#D209B6]" />}
                            </div>
                            <input
                                type="radio"
                                name="withdrawalType"
                                value="bancaria"
                                checked={withdrawalType === 'bancaria'}
                                onChange={(e) => setWithdrawalType(e.target.value)}
                                className="hidden"
                            />
                            <span className={`text-base font-medium ${withdrawalType === 'bancaria' ? 'text-[#D209B6]' : 'text-gray-600'}`}>Retirar en cuenta bancaria</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${withdrawalType === 'saldo' ? 'border-[#D209B6]' : 'border-gray-400 group-hover:border-[#D209B6]'}`}>
                                {withdrawalType === 'saldo' && <div className="w-2.5 h-2.5 rounded-full bg-[#D209B6]" />}
                            </div>
                            <input
                                type="radio"
                                name="withdrawalType"
                                value="saldo"
                                checked={withdrawalType === 'saldo'}
                                onChange={(e) => setWithdrawalType(e.target.value)}
                                className="hidden"
                            />
                            <span className={`text-base font-medium ${withdrawalType === 'saldo' ? 'text-[#D209B6]' : 'text-gray-600'}`}>Transferir saldo</span>
                        </label>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Oficina</label>
                        <div className="relative">
                            <select
                                name="oficina"
                                value={formData.oficina}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all appearance-none cursor-pointer"
                            >
                                <option value="Central">Central</option>
                                <option value="Norte">Sede Norte</option>
                                <option value="Sur">Sede Sur</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Banco</label>
                        <input
                            type="text"
                            name="banco"
                            value={formData.banco}
                            onChange={handleChange}
                            placeholder="Banco"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all placeholder:text-gray-400"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Tipo de cuenta</label>
                        <input
                            type="text"
                            name="tipoCuenta"
                            value={formData.tipoCuenta}
                            onChange={handleChange}
                            placeholder="Tipo de cuenta"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all placeholder:text-gray-400"
                        />
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Número de cuenta</label>
                        <input
                            type="text"
                            name="numeroCuenta"
                            value={formData.numeroCuenta}
                            onChange={handleChange}
                            placeholder="Número de cuenta"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all placeholder:text-gray-400"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="block text-sm font-bold text-gray-700">Monto a retirar</label>
                            <span className="text-xs text-gray-500">Total disponible: S/. 1141.59</span>
                        </div>
                        <input
                            type="text"
                            name="monto"
                            value={formData.monto}
                            onChange={handleChange}
                            placeholder="Monto a retirar"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all placeholder:text-gray-400"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Descripción</label>
                        <textarea
                            name="descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                            placeholder="Descripción"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all min-h-[120px] resize-none placeholder:text-gray-400"
                        />
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            className="w-full bg-[#D209B6] hover:bg-[#b00798] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#D209B6]/30 transform hover:-translate-y-0.5 transition-all duration-200"
                        >
                            Solicitar retiro
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

function HistorialRetirosTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    const historial = [
        { id: 1, fecha: '2025-08-02', cuenta: 'En efectivo', monto: 1499.00, oficina: 'central', estado: 'Entregado' },
        { id: 2, fecha: '2024-04-29', cuenta: 'En efectivo', monto: 333.00, oficina: 'central', estado: 'Entregado' },
        { id: 3, fecha: '2024-04-29', cuenta: 'En efectivo', monto: 360.00, oficina: 'central', estado: 'Entregado' },
        { id: 4, fecha: '2024-04-29', cuenta: 'En efectivo', monto: 390.00, oficina: 'central', estado: 'Entregado' },
        { id: 5, fecha: '2024-04-29', cuenta: 'En efectivo', monto: 679.50, oficina: 'central', estado: 'Entregado' },
        // Added more dummy data
        { id: 6, fecha: '2024-03-15', cuenta: 'Banco BCP', monto: 1200.00, oficina: '-', estado: 'Pendiente' },
        { id: 7, fecha: '2024-02-10', cuenta: 'En efectivo', monto: 50.00, oficina: 'central', estado: 'Rechazado' },
    ];

    const totalPages = Math.ceil(historial.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = historial.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Entregado':
                return <span className="px-4 py-1 rounded-full bg-green-200 text-green-800 font-bold text-sm">Entregado</span>;
            case 'Pendiente':
                return <span className="px-4 py-1 rounded-full bg-yellow-200 text-yellow-800 font-bold text-sm">Pendiente</span>;
            case 'Rechazado':
                return <span className="px-4 py-1 rounded-full bg-red-200 text-red-800 font-bold text-sm">Rechazado</span>;
            default:
                return <span className="px-4 py-1 rounded-full bg-gray-200 text-gray-800 font-bold text-sm">{status}</span>;
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-50 flex flex-col min-h-[600px]">
            <div className="overflow-x-auto flex-1">
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#D209B6] text-white">
                            <th className="px-6 py-4 text-left font-semibold">Fecha</th>
                            <th className="px-6 py-4 text-left font-semibold">Cuenta</th>
                            <th className="px-6 py-4 text-left font-semibold">Monto</th>
                            <th className="px-6 py-4 text-center font-semibold">Oficina</th>
                            <th className="px-6 py-4 text-center font-semibold">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {currentItems.map((item) => (
                            <tr key={item.id} className="hover:bg-purple-50/50 transition-colors">
                                <td className="px-6 py-4 text-[#D209B6] font-bold">
                                    {new Date(item.fecha).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-[#D209B6] font-bold">{item.cuenta}</td>
                                <td className="px-6 py-4 font-bold text-gray-800">
                                    S/. {item.monto.toFixed(2)}
                                </td>
                                <td className="px-6 py-4 text-center text-[#D209B6] font-bold">{item.oficina}</td>
                                <td className="px-6 py-4 text-center">
                                    {getStatusBadge(item.estado)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-500">
                    Mostrando <span className="font-semibold text-gray-700">{startIndex + 1}</span> a <span className="font-semibold text-gray-700">{Math.min(startIndex + ITEMS_PER_PAGE, historial.length)}</span> de <span className="font-semibold text-gray-700">{historial.length}</span> registros
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${currentPage === 1
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-white text-gray-700 hover:bg-[#D209B6] hover:text-white border border-gray-200'
                            }`}
                    >
                        Anterior
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${currentPage === page
                                    ? 'bg-[#D209B6] text-white shadow-md'
                                    : 'bg-white text-gray-700 hover:bg-purple-50 border border-gray-200'
                                }`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${currentPage === totalPages
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-white text-gray-700 hover:bg-[#D209B6] hover:text-white border border-gray-200'
                            }`}
                    >
                        Siguiente
                    </button>
                </div>
            </div>
        </div>
    );
}
