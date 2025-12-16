const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-6 mt-20">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm">© {new Date().getFullYear()} Johan Eriksson. All rights reserved.</p>

                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a href="https://github.com" className="hover:text-white">GitHub</a>
                    <a href="https://linkedin.com" className="hover:text-white">LinkedIn</a>
                    <a href="#contact" className="hover:text-white">Contact</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
