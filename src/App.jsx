import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div>
      {/* Barra de navegación */}
      <Navbar />

      {/* Contenido de prueba */}
      <div className="p-6 text-center">
        <h1 className="text-4xl font-bold text-blue-600">
          Bienvenido a OptiSalud
        </h1>
        <p className="mt-4 text-lg text-gray-700">
        </p>
      </div>
    </div>
  );
}
