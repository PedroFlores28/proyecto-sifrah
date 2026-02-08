'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaHistory, FaCalendarAlt, FaMoneyBillWave, FaCreditCard, FaSearch, FaFilter, FaDownload } from 'react-icons/fa';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';

// Mock Data for History
const purchaseHistory = [
    {
        id: 'ORD-001',
        productName: 'Pack Detox + Colágeno',
        image: 'https://ik.imagekit.io/dcuhiqwql/PRODUCTOS/detox.jpg?updatedAt=1715228702667',
        price: 160.00,
        date: '2024-01-15',
        method: 'Tarjeta de Crédito',
        status: 'Completado',
        quantity: 1
    },
    {
        id: 'ORD-002',
        productName: 'Vigorprost',
        image: 'https://ik.imagekit.io/dcuhiqwql/PRODUCTOS/vogorprost.jpg?updatedAt=1715228732239',
        price: 50.00,
        date: '2024-01-28',
        method: 'Yape / Plin',
        status: 'Completado',
        quantity: 2
    },
    {
        id: 'ORD-003',
        productName: 'Fíbra Active',
        image: 'https://ik.imagekit.io/dcuhiqwql/PRODUCTOS/sachet%20la%20tradici%C3%B3n%20fondo%20blanco.jpg?updatedAt=1745725819704',
        price: 75.00,
        date: '2024-02-05',
        method: 'Transferencia',
        status: 'Procesando',
        quantity: 1
    },
    {
        id: 'ORD-004',
        productName: 'Café Ganoderma',
        image: 'https://ik.imagekit.io/asu/sifrah/products/Disen%CC%83o%20sin%20ti%CC%81tulo%20(4)_7K0mv-mBD.png?updatedAt=1734405281614',
        price: 60.00,
        date: '2024-02-10',
        method: 'Efectivo',
        status: 'Cancelado',
        quantity: 1
    },
    {
        id: 'ORD-005',
        productName: 'Shampoo Crecimiento',
        image: 'https://ik.imagekit.io/asu/sifrah/products/Disen%CC%83o%20sin%20ti%CC%81tulo%20(4)_7K0mv-mBD.png?updatedAt=1734405281614',
        price: 35.00,
        date: '2024-02-14',
        method: 'Tarjeta de Débito',
        status: 'Completado',
        quantity: 3
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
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

const statusColors: any = {
    'Completado': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Procesando': 'bg-amber-100 text-amber-700 border-amber-200',
    'Cancelado': 'bg-red-100 text-red-700 border-red-200',
};

export default function HistoryPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredHistory = purchaseHistory.filter(item =>
        item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <Header
                    title="Historial de Compras"
                    userCode="DOVLVF"
                    userName="Sifrah"
                    userEmail="usuario@gmail.com"
                />

                <main className="flex-1 p-4 lg:p-8">
                    <div className="max-w-7xl mx-auto">

                        {/* Cabecera y Filtros */}
                        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <div className="p-3 bg-fuchsia-100 text-fuchsia-600 rounded-xl">
                                    <FaHistory size={24} />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-800">Mis Pedidos</h1>
                                    <p className="text-gray-500 text-sm">Rastrea y administra tus compras recientes</p>
                                </div>
                            </div>

                            <div className="flex gap-3 w-full md:w-auto">
                                <div className="relative flex-1 md:w-64">
                                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Buscar pedido..."
                                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all font-medium text-sm"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors">
                                    <FaFilter />
                                </button>
                            </div>
                        </div>

                        {/* Lista de Historial */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="space-y-4"
                        >
                            {filteredHistory.length > 0 ? (
                                filteredHistory.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        variants={itemVariants}
                                        className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                                    >
                                        <div className="flex flex-col lg:flex-row items-center gap-6">

                                            {/* Imagen y Detalles Principales */}
                                            <div className="flex items-center gap-4 w-full lg:w-auto">
                                                <div className="w-20 h-20 bg-gray-50 rounded-xl relative overflow-hidden flex-shrink-0 border border-gray-100">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.productName}
                                                        fill
                                                        className="object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-xs font-bold text-gray-400">#{item.id}</span>
                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColors[item.status]}`}>
                                                            {item.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">{item.productName}</h3>
                                                    <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                                                </div>
                                            </div>

                                            {/* Información Adicional (Grid en móvil, Flex en desktop) */}
                                            <div className="grid grid-cols-2 lg:flex lg:flex-1 lg:justify-between gap-4 w-full lg:w-auto lg:border-l lg:border-gray-100 lg:pl-6">

                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                                                        <FaCalendarAlt size={10} /> FECHA
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-700">{item.date}</span>
                                                </div>

                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                                                        <FaCreditCard size={10} /> MÉTODO
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-700">{item.method}</span>
                                                </div>

                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                                                        <FaMoneyBillWave size={10} /> TOTAL
                                                    </span>
                                                    <span className="text-lg font-bold text-fuchsia-600">S/. {item.price.toFixed(2)}</span>
                                                </div>

                                            </div>

                                            {/* Acciones */}
                                            <div className="w-full lg:w-auto flex justify-end">
                                                <button className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-fuchsia-600 transition-colors bg-gray-50 hover:bg-fuchsia-50 px-4 py-2 rounded-lg">
                                                    <FaDownload size={12} />
                                                    <span className="hidden sm:inline">Recibo</span>
                                                </button>
                                            </div>

                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-12">
                                    <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                        <FaSearch size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-700">No se encontraron pedidos</h3>
                                    <p className="text-gray-500">Intenta buscar con otro término.</p>
                                </div>
                            )}
                        </motion.div>

                    </div>
                </main>
            </div>
        </div>
    );
}
