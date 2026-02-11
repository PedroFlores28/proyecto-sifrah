'use client';

import React, { useState, useEffect } from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';

export default function MovimientosPage() {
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
                    title="Movimientos"
                    userCode={user?.code || 'CODIGO'}
                    userName={user?.name || 'Usuario'}
                    userEmail={user?.email || 'usuario@email.com'}
                />

                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    <h1 className="text-3xl font-bold text-[#D209B6] mb-8">MOVIMIENTOS</h1>
                    <MovimientosTable />
                </main>
            </div>
        </div>
    );
}

function MovimientosTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    // Dummy data with descriptions
    const initialData = [
        { id: 1, fecha: '2026-02-10', persona: 'prueba prueba30', operacion: 'Bono por afiliación', monto: 90.00, descripcion: 'Probando texto en la descripción del proyecto Sifrah para verificar el ancho de la columna.' },
        { id: 2, fecha: '2026-02-09', persona: 'Lely ADAUTO VASQUEZ', operacion: 'Bono por afiliación', monto: 3.00, descripcion: 'Depósito correspondiente a la comisión del mes de febrero.' },
        { id: 3, fecha: '2026-02-09', persona: 'Valentina Chavez Luna', operacion: 'Bono por afiliación', monto: 5.00, descripcion: 'Pago regular de bonificación directa.' },
        { id: 4, fecha: '2026-02-07', persona: 'Nancy Oliveira', operacion: 'Bono por afiliación', monto: 5.00, descripcion: 'Regularización de pagos pendientes.' },
        { id: 5, fecha: '2026-02-07', persona: 'Marialaura Cabanillas Díaz', operacion: 'Bono por afiliación', monto: 5.00, descripcion: 'Bono especial por campaña de verano.' },
        { id: 6, fecha: '2026-02-07', persona: 'Silvia Karina Cárdenas Gil', operacion: 'Bono por afiliación', monto: 1.50, descripcion: 'Ajuste de saldo menor.' },
        { id: 7, fecha: '2026-02-07', persona: 'Waldir Valderrama del aguila', operacion: 'Bono por afiliación', monto: 100.00, descripcion: 'Gran bono por alcance de meta trimestral.' },
        { id: 8, fecha: '2026-02-06', persona: 'Hipolito jose Reyes cerna', operacion: 'Bono por afiliación', monto: 5.00, descripcion: '' },
        { id: 9, fecha: '2026-02-06', persona: 'Marcelina Giovana Mamani carmargo', operacion: 'Bono por afiliación', monto: 1.50, descripcion: '' },
        { id: 10, fecha: '2026-02-06', persona: 'Rocio Guiño', operacion: 'Bono por afiliación', monto: 3.00, descripcion: '' },
        { id: 11, fecha: '2026-02-04', persona: 'Jesus Steven Leon Gutierrez', operacion: 'Bono por afiliación', monto: 500.00, descripcion: 'Premio por liderazgo de equipo.' },
        { id: 12, fecha: '2026-02-03', persona: 'Maria Lopez', operacion: 'Bono por afiliación', monto: 90.00, descripcion: '' },
        { id: 13, fecha: '2026-02-02', persona: 'Carlos Perez', operacion: 'Bono por afiliación', monto: 3.00, descripcion: '' },
    ];

    const totalPages = Math.ceil(initialData.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = initialData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-50 flex flex-col min-h-[600px]">
            <div className="overflow-x-auto flex-1">
                <table className="w-full min-w-[800px]">
                    <thead>
                        <tr className="bg-[#D209B6] text-white">
                            <th className="px-6 py-4 text-left font-semibold whitespace-nowrap w-[140px]">Fecha</th>
                            <th className="px-6 py-4 text-left font-semibold min-w-[200px] w-[25%]">Persona</th>
                            <th className="px-6 py-4 text-left font-semibold whitespace-nowrap min-w-[180px]">Operación</th>
                            <th className="px-6 py-4 text-center font-semibold whitespace-nowrap w-[120px]">Monto</th>
                            <th className="px-6 py-4 text-left font-semibold min-w-[250px] max-w-[350px]">Descripción</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {currentItems.map((item) => (
                            <tr key={item.id} className="hover:bg-purple-50/50 transition-colors">
                                <td className="px-6 py-4 text-gray-600 font-medium whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt className="text-[#D209B6]/60" />
                                        {new Date(item.fecha).toLocaleDateString('es-ES')}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-[#D209B6] font-semibold break-words">{item.persona}</td>
                                <td className="px-6 py-4 text-gray-600 font-bold whitespace-nowrap">{item.operacion}</td>
                                <td className="px-6 py-4 text-center whitespace-nowrap">
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">
                                        + {item.monto.toFixed(2)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-500 text-sm leading-snug">
                                    <p className="line-clamp-2 max-w-[350px]" title={item.descripcion}>
                                        {item.descripcion || '-'}
                                    </p>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-500">
                    Mostrando <span className="font-semibold text-gray-700">{startIndex + 1}</span> a <span className="font-semibold text-gray-700">{Math.min(startIndex + ITEMS_PER_PAGE, initialData.length)}</span> de <span className="font-semibold text-gray-700">{initialData.length}</span> registros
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
