import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme()

    return (
        <button
            className="w-10 h-10 rounded-full flex items-center justify-center bg-navy text-slate-300 hover:bg-brand-blue hover:text-white transition-all shadow-sm border border-white/10 backdrop-blur-md"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} />}
        </button>
    )
}

export default ThemeToggle
