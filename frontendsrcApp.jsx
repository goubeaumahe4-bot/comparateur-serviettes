import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import AdvancedComparison from './components/AdvancedComparison'


function Header(){
return (
<header className="py-12 px-4 md:px-16 bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 shadow-lg backdrop-blur-xl border-b border-pink-300">
<motion.h1 initial={{opacity:0,y:-15}} animate={{opacity:1,y:0}} className="text-5xl font-extrabold text-pink-800 drop-shadow-xl tracking-tight">Comparateur Premium</motion.h1>
<p className="text-gray-700 mt-3 text-xl font-light">Prix, photos réelles, promos mises à jour automatiquement.</p>
</header>
)
}


export default function App(){
return (
<div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 text-gray-900">
<Header />
<main className="p-6 md:p-16 max-w-7xl mx-auto">
<AdvancedComparison />
</main>
</div>
)
}