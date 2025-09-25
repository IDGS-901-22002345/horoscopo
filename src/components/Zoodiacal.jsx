import React, { useState, useEffect } from "react";

const Zoodiacal = () => {
  const [nombre, setNombre] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [signo, setSigno] = useState(null);
  const [horoscopoDelDia, setHoroscopoDelDia] = useState([]);

  const zodiacSigns = [
    {
      name: "Aries",
      start: { month: 3, day: 21 },
      end: { month: 4, day: 19 },
      icon: "♈",
    },
    {
      name: "Tauro",
      start: { month: 4, day: 20 },
      end: { month: 5, day: 20 },
      icon: "♉",
    },
    {
      name: "Géminis",
      start: { month: 5, day: 21 },
      end: { month: 6, day: 20 },
      icon: "♊",
    },
    {
      name: "Cáncer",
      start: { month: 6, day: 21 },
      end: { month: 7, day: 22 },
      icon: "♋",
    },
    {
      name: "Leo",
      start: { month: 7, day: 23 },
      end: { month: 8, day: 22 },
      icon: "♌",
    },
    {
      name: "Virgo",
      start: { month: 8, day: 23 },
      end: { month: 9, day: 22 },
      icon: "♍",
    },
    {
      name: "Libra",
      start: { month: 9, day: 23 },
      end: { month: 10, day: 22 },
      icon: "♎",
    },
    {
      name: "Escorpio",
      start: { month: 10, day: 23 },
      end: { month: 11, day: 21 },
      icon: "♏",
    },
    {
      name: "Sagitario",
      start: { month: 11, day: 22 },
      end: { month: 12, day: 21 },
      icon: "♐",
    },
    {
      name: "Capricornio",
      start: { month: 12, day: 22 },
      end: { month: 1, day: 19 },
      icon: "♑",
    },
    {
      name: "Acuario",
      start: { month: 1, day: 20 },
      end: { month: 2, day: 18 },
      icon: "♒",
    },
    {
      name: "Piscis",
      start: { month: 2, day: 19 },
      end: { month: 3, day: 20 },
      icon: "♓",
    },
  ];

  const getZodiacSign = (day, month) => {
    if (month === 12 && day >= 22) return "Capricornio";
    if (month === 1 && day <= 19) return "Capricornio";
    if (month === 1 && day >= 20) return "Acuario";
    if (month === 2 && day <= 18) return "Acuario";
    if (month === 2 && day >= 19) return "Piscis";
    if (month === 3 && day <= 20) return "Piscis";
    if (month === 3 && day >= 21) return "Aries";
    if (month === 4 && day <= 19) return "Aries";
    if (month === 4 && day >= 20) return "Tauro";
    if (month === 5 && day <= 20) return "Tauro";
    if (month === 5 && day >= 21) return "Géminis";
    if (month === 6 && day <= 20) return "Géminis";
    if (month === 6 && day >= 21) return "Cáncer";
    if (month === 7 && day <= 22) return "Cáncer";
    if (month === 7 && day >= 23) return "Leo";
    if (month === 8 && day <= 22) return "Leo";
    if (month === 8 && day >= 23) return "Virgo";
    if (month === 9 && day <= 22) return "Virgo";
    if (month === 9 && day >= 23) return "Libra";
    if (month === 10 && day <= 22) return "Libra";
    if (month === 10 && day >= 23) return "Escorpio";
    if (month === 11 && day <= 21) return "Escorpio";
    if (month === 11 && day >= 22) return "Sagitario";
    if (month === 12 && day <= 21) return "Sagitario";
    return null;
  };

  const calculateHoroscope = () => {
    if (fechaNacimiento) {
      const [year, month, day] = fechaNacimiento.split("-").map(Number);
      const userSign = getZodiacSign(day, month);
      setSigno(userSign);

      const mockHoroscope = {
        Aries: [
          "Hoy es un día ideal para tomar la iniciativa en proyectos que has estado posponiendo.",
          "Tu energía está alta; úsala para motivar a quienes te rodean y lograr avances significativos.",
          "Ten cuidado con la impulsividad en las decisiones financieras; consulta antes de actuar.",
        ],
        Tauro: [
          "La paciencia será tu mejor aliada hoy. Aprovecha para consolidar tus finanzas.",
          "Un buen momento para disfrutar de la tranquilidad y la compañía de seres queridos.",
          "Evita los cambios drásticos en tu rutina, busca la estabilidad.",
        ],
        Géminis: [
          "La comunicación será clave en tus interacciones. Expresa tus ideas con claridad.",
          "Es un día perfecto para aprender algo nuevo o explorar un hobby diferente.",
          "No te dejes llevar por la indecisión, confía en tu intuición.",
        ],
        Cáncer: [
          "Conecta con tus emociones y tu hogar. La familia será tu principal refugio.",
          "Presta atención a tus necesidades internas y no te presiones demasiado.",
          "Es un buen momento para la introspección y el cuidado personal.",
        ],
        Leo: [
          "Brilla con luz propia. Tu creatividad está al máximo y serás el centro de atención.",
          "No temas mostrar tu liderazgo. Inspira a los demás con tu entusiasmo.",
          "Modera tu orgullo y mantén la humildad en tus logros.",
        ],
        Virgo: [
          "Organiza tus ideas y tus tareas. La disciplina te llevará al éxito.",
          "Pon en orden tus finanzas y planifica tus próximos movimientos con cautela.",
          "La perfección no existe, permítete cometer errores y aprender de ellos.",
        ],
        Libra: [
          "Busca el equilibrio en todas las áreas de tu vida. La armonía te rodea.",
          "Es un buen día para resolver conflictos y fortalecer relaciones.",
          "No cedas ante la presión de los demás, mantén tu propia balanza.",
        ],
        Escorpio: [
          "La pasión te guiará hoy. Sumérgete en proyectos que te emocionen.",
          "Conecta con tu lado más intuitivo. Descubre verdades ocultas en tu entorno.",
          "Evita los celos y la desconfianza, confía en tus seres queridos.",
        ],
        Sagitario: [
          "La aventura te llama. Explora nuevos horizontes y sal de tu zona de confort.",
          "Es un buen día para viajar o planificar un viaje futuro.",
          "Mantén el optimismo, tu buena vibra atraerá cosas positivas a tu vida.",
        ],
        Capricornio: [
          "Tu ambición te impulsará a lograr tus metas. No te rindas.",
          "Es un buen día para el trabajo duro y la dedicación. Tu esfuerzo será recompensado.",
          "Relájate un poco y no te excedas en tus responsabilidades.",
        ],
        Acuario: [
          "Tu originalidad te destacará hoy. Sé tú mismo y no temas ser diferente.",
          "Busca la compañía de amigos con los que puedas compartir tus ideas más locas.",
          "No te dejes atrapar por la monotonía, busca la novedad en tu día a día.",
        ],
        Piscis: [
          "Conecta con tu lado artístico y sensible. Sigue tu intuición.",
          "Un buen día para la meditación y el descanso. Escucha a tu cuerpo y alma.",
          "Evita las personas negativas, rodeate de quienes te inspiren y te hagan feliz.",
        ],
      };

      setHoroscopoDelDia(mockHoroscope[userSign] || []);
    } else {
      setSigno(null);
      setHoroscopoDelDia([]);
    }
  };

  const getSignIcon = (sign) => {
    const foundSign = zodiacSigns.find((s) => s.name === sign);
    return foundSign ? foundSign.icon : "✨";
  };

  useEffect(() => {
    calculateHoroscope();
  }, [fechaNacimiento]);

  return (
    <div className="min-h-screen bg-gray-900 p-8 flex flex-col items-center">
      <h1 className="text-6xl font-black text-amber-400 mb-12 tracking-wider drop-shadow-lg">
        Horoscopo <span className="text-indigo-400">React</span>
      </h1>

      <div className="flex flex-col md:flex-row gap-10 max-w-5xl w-full">
        <div className="flex-1 p-10 bg-indigo-900/50 backdrop-blur-sm border border-indigo-700 rounded-2xl shadow-2xl transition duration-500 hover:shadow-indigo-500/50">
          <h2 className="text-3xl font-bold text-white mb-6 border-b border-indigo-600 pb-3">
            🔮 Tu Destino
          </h2>
          <form className="space-y-8">
            <div>
              <label className="block text-xl font-semibold text-indigo-300 mb-2">
                Nombre
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full p-4 bg-indigo-900 text-white border-2 border-indigo-500 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-400 outline-none placeholder-indigo-400 transition duration-300 shadow-inner"
                placeholder="Ingresa tu nombre..."
              />
            </div>

            <div>
              <label className="block text-xl font-semibold text-indigo-300 mb-2">
                Fecha de nacimiento
              </label>
              <input
                type="date"
                value={fechaNacimiento}
                onChange={(e) => setFechaNacimiento(e.target.value)}
                className="w-full p-4 bg-indigo-900 text-white border-2 border-indigo-500 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-400 outline-none placeholder-indigo-400 transition duration-300 shadow-inner"
              />
            </div>
          </form>
        </div>

        <div className="flex-1 p-10 bg-gray-800 border border-amber-500 rounded-2xl shadow-2xl text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-stars opacity-10 pointer-events-none"></div>

          {signo && (
            <>
              <p className="text-3xl font-light text-indigo-300 mb-4 z-10">
                Tu signo es:
              </p>
              <p className="text-5xl font-extrabold text-amber-400 mb-8 z-10 drop-shadow-md">
                {signo}
              </p>

              <div className="w-32 h-32 bg-gray-700 border-4 border-amber-500 mx-auto mb-8 flex items-center justify-center rounded-full text-6xl z-10 shadow-xl overflow-hidden">
                {getSignIcon(signo)}
              </div>

              <h2 className="text-4xl font-bold text-white mb-6 border-t border-amber-600 pt-4 z-10">
                Mensaje para <span className="text-amber-400">{nombre}:</span>
              </h2>

              <div className="text-left space-y-4 z-10">
                {horoscopoDelDia.map((line, index) => (
                  <p
                    key={index}
                    className="text-indigo-200 leading-relaxed text-lg border-l-4 border-amber-500 pl-4 py-1 transition duration-200 hover:bg-gray-700/50"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </>
          )}

          {!signo && (
            <div className="flex flex-col items-center justify-center h-full">
              <p className="text-2xl text-gray-400">
                Ingresa tus datos para ver tu horóscopo
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Zoodiacal;
