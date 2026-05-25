import { useState } from 'react'


export default function SearchBar({ onSearch }: { onSearch: (value: string) => void }) {
    const [input, setInput] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInput(value)
        onSearch(value)
    }


    return(
        <div className="relative w-full max-w-md mx-auto mb-6">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <i className="fas fa-search text-gray-400"></i>
      </span>
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Busca un dragón por su nombre..."
        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
      />
    </div>
    )
}