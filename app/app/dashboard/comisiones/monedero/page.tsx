'use client';

import React, { useState, useEffect } from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';

export default function MonederoPage() {
    const [activeTab, setActiveTab] = useState<'monedero' | 'transferencias'>('monedero');
    const [user, setUser] = useState<{ name: string; email: string; code: string } | null>(null);

    useEffect(() => {
        // Check authentication and get user data
        // In a real app, this might come from a context or a hook
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar - Desktop */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <Header
                    title="Comisiones"
                    userCode={user?.code || 'CODIGO'}
                    userName={user?.name || 'Usuario'}
                    userEmail={user?.email || 'usuario@email.com'}
                />

                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    <h1 className="text-3xl font-bold text-[#D209B6] mb-8">Gestión de Monedero</h1>

                    {/* Tabs */}
                    <div className="flex justify-center mb-8">
                        <div className="bg-white p-1 rounded-full shadow-md inline-flex">
                            <button
                                onClick={() => setActiveTab('monedero')}
                                className={`px-8 py-2 rounded-full font-semibold transition-all duration-300 ${activeTab === 'monedero'
                                    ? 'bg-[#D209B6] text-white shadow-lg'
                                    : 'text-gray-500 hover:text-[#D209B6]'
                                    }`}
                            >
                                Monedero
                            </button>
                            <button
                                onClick={() => setActiveTab('transferencias')}
                                className={`px-8 py-2 rounded-full font-semibold transition-all duration-300 ${activeTab === 'transferencias'
                                    ? 'bg-[#D209B6] text-white shadow-lg'
                                    : 'text-gray-500 hover:text-[#D209B6]'
                                    }`}
                            >
                                Transferencias
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="max-w-4xl mx-auto">
                        {activeTab === 'monedero' ? <MonederoForm /> : <TransferenciasTable />}
                    </div>
                </main>
            </div>
        </div>
    );
}

function MonederoForm() {
    const [formData, setFormData] = useState({
        dni: '',
        monto: '',
        motivo: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Transferir:', formData);
        // Add logic usually
    };

    return (
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8 md:p-12 border border-purple-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#D209B6] to-purple-600"></div>
            <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-[#D209B6] mb-2">MONEDERO SIFRAH</h2>
                <p className="text-gray-500">
                    Total disponible: <span className="font-bold text-gray-800">S/. 1,141.58</span>
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto">
                <div className="space-y-2">
                    <label htmlFor="dni" className="block text-sm font-semibold text-gray-700">
                        Usuario receptor (DNI)
                    </label>
                    <input
                        type="text"
                        id="dni"
                        name="dni"
                        value={formData.dni}
                        onChange={handleChange}
                        placeholder="Ingrese DNI del receptor"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all placeholder:text-gray-400"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="monto" className="block text-sm font-semibold text-gray-700">
                        Monto a enviar
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">S/.</span>
                        <input
                            type="number"
                            id="monto"
                            name="monto"
                            value={formData.monto}
                            onChange={handleChange}
                            placeholder="0.00"
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all placeholder:text-gray-400"
                            required
                            min="0"
                            step="0.01"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="motivo" className="block text-sm font-semibold text-gray-700">
                        Motivo de transferencia
                    </label>
                    <textarea
                        id="motivo"
                        name="motivo"
                        value={formData.motivo}
                        onChange={handleChange}
                        placeholder="Ingrese el motivo de la transferencia"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#D209B6] focus:ring-2 focus:ring-[#D209B6]/20 outline-none transition-all min-h-[100px] resize-none placeholder:text-gray-400"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#D209B6] hover:bg-[#b00798] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#D209B6]/30 transform hover:-translate-y-0.5 transition-all duration-200 mt-4"
                >
                    Transferir
                </button>
            </form>
        </div>
    );
}

function TransferenciasTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    // Generate more dummy data to test pagination
    const transferencias = Array.from({ length: 25 }, (_, i) => ({
        id: i + 1,
        dni: `456789${(20 + i).toString().slice(-2)}`,
        fecha: new Date(2024, 1, 10 - (i % 10)).toISOString(),
        motivo: i % 3 === 0 ? 'Pago de servicios' : i % 3 === 1 ? 'Préstamo personal' : 'Compra de productos',
        monto: (Math.random() * 500 + 50).toFixed(2)
    }));

    const totalPages = Math.ceil(transferencias.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = transferencias.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-50 flex flex-col min-h-[600px]">
            {/* Table Container - Flex Grow to push footer down */}
            <div className="overflow-x-auto flex-1">
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#D209B6] text-white">
                            <th className="px-6 py-4 text-left font-semibold">Fecha</th>
                            <th className="px-6 py-4 text-left font-semibold">Usuario Receptor (DNI)</th>
                            <th className="px-6 py-4 text-left font-semibold">Motivo</th>
                            <th className="px-6 py-4 text-right font-semibold">Monto</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {currentItems.map((item) => (
                            <tr key={item.id} className="hover:bg-purple-50/50 transition-colors">
                                <td className="px-6 py-4 text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt className="text-[#D209B6]/60" />
                                        {new Date(item.fecha).toLocaleDateString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-800">{item.dni}</td>
                                <td className="px-6 py-4 text-gray-600">{item.motivo}</td>
                                <td className="px-6 py-4 text-right font-bold text-[#D209B6]">
                                    S/. {Number(item.monto).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-500">
                    Mostrando <span className="font-semibold text-gray-700">{startIndex + 1}</span> a <span className="font-semibold text-gray-700">{Math.min(startIndex + ITEMS_PER_PAGE, transferencias.length)}</span> de <span className="font-semibold text-gray-700">{transferencias.length}</span> registros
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
