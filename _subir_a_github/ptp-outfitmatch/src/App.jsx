import { useState } from 'react';
import { Heart, Palette, Shirt, Sparkles, Wand2 } from 'lucide-react';
import ClosetSection from './components/ClosetSection';
import StyleProfileSection from './components/StyleProfileSection';
import GeneratorSection from './components/GeneratorSection';
import FavoritesSection from './components/FavoritesSection';
import { PRENDAS_INICIALES } from './data/initialData';
import { generarOutfit } from './utils/outfitGenerator';

const SECCIONES = [
  { id: 'closet', label: 'Mi Clóset', icon: Shirt },
  { id: 'estilo', label: 'Mi Estilo', icon: Palette },
  { id: 'generador', label: 'Generador', icon: Wand2 },
  { id: 'favoritos', label: 'Favoritos', icon: Heart },
];

export default function App() {
  const [seccionActiva, setSeccionActiva] = useState('closet');
  const [prendas, setPrendas] = useState(PRENDAS_INICIALES);
  const [perfilEstilo, setPerfilEstilo] = useState({
    estilo: 'urbano',
    coloresFavoritos: ['Negro', 'Blanco', 'Morado'],
  });

  const [ocasionElegida, setOcasionElegida] = useState('casual');
  const [outfitActual, setOutfitActual] = useState(null);
  const [errorGenerador, setErrorGenerador] = useState(null);
  const [favoritos, setFavoritos] = useState([]);

  const handleAgregarPrenda = (nuevaPrenda) => {
    setPrendas((prev) => [nuevaPrenda, ...prev]);
  };

  const handleEditarPrenda = (prendaActualizada) => {
    setPrendas((prev) =>
      prev.map((p) => (p.id === prendaActualizada.id ? prendaActualizada : p))
    );
    if (outfitActual) {
      const idsOutfit = [
        outfitActual.completo?.id,
        outfitActual.arriba?.id,
        outfitActual.abajo?.id,
        outfitActual.calzado?.id,
        outfitActual.accesorio?.id,
      ];
      if (idsOutfit.includes(prendaActualizada.id)) {
        setOutfitActual(null);
      }
    }
  };

  const handleEliminarPrenda = (id) => {
    setPrendas((prev) => prev.filter((p) => p.id !== id));
    if (outfitActual) {
      const idsOutfit = [
        outfitActual.completo?.id,
        outfitActual.arriba?.id,
        outfitActual.abajo?.id,
        outfitActual.calzado?.id,
        outfitActual.accesorio?.id,
      ];
      if (idsOutfit.includes(id)) {
        setOutfitActual(null);
      }
    }
  };

  const handleCambiarEstilo = (nuevoEstilo) => {
    setPerfilEstilo((prev) => ({ ...prev, estilo: nuevoEstilo }));
  };

  const handleToggleColor = (color) => {
    setPerfilEstilo((prev) => {
      const existe = prev.coloresFavoritos.includes(color);
      return {
        ...prev,
        coloresFavoritos: existe
          ? prev.coloresFavoritos.filter((c) => c !== color)
          : [...prev.coloresFavoritos, color],
      };
    });
  };

  const handleGenerarOutfit = () => {
    const resultado = generarOutfit({
      prendas,
      ocasion: ocasionElegida,
      perfilEstilo,
      ultimoOutfitFirma: outfitActual?.firma || '',
    });

    if (!resultado.ok) {
      setErrorGenerador(resultado.faltantes);
      setOutfitActual(null);
      return;
    }

    setErrorGenerador(null);
    setOutfitActual(resultado.outfit);
  };

  const yaEnFavoritos = Boolean(
    outfitActual && favoritos.some((fav) => fav.firma === outfitActual.firma)
  );

  const handleMeGusta = () => {
    if (!outfitActual || yaEnFavoritos) return;
    setFavoritos((prev) => [outfitActual, ...prev]);
  };

  const handleEliminarFavorito = (id) => {
    setFavoritos((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-slate-50 to-pink-50/60 pb-24">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-white shadow-md shadow-fuchsia-500/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-orange-500 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
                  OutfitMatch
                </h1>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                  PTP v2.0
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                Tu clóset, mil combinaciones
              </p>
            </div>
          </div>

          <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-bold capitalize text-violet-700">
            Estilo {perfilEstilo.estilo}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 pt-5">
        {seccionActiva === 'closet' && (
          <ClosetSection
            prendas={prendas}
            onAgregarPrenda={handleAgregarPrenda}
            onEditarPrenda={handleEditarPrenda}
            onEliminarPrenda={handleEliminarPrenda}
          />
        )}

        {seccionActiva === 'estilo' && (
          <StyleProfileSection
            perfilEstilo={perfilEstilo}
            onCambiarEstilo={handleCambiarEstilo}
            onToggleColor={handleToggleColor}
          />
        )}

        {seccionActiva === 'generador' && (
          <GeneratorSection
            ocasionElegida={ocasionElegida}
            onCambiarOcasion={setOcasionElegida}
            perfilEstilo={perfilEstilo}
            outfitActual={outfitActual}
            errorGenerador={errorGenerador}
            yaEnFavoritos={yaEnFavoritos}
            onGenerarOutfit={handleGenerarOutfit}
            onMeGusta={handleMeGusta}
            onIrACloset={() => setSeccionActiva('closet')}
          />
        )}

        {seccionActiva === 'favoritos' && (
          <FavoritesSection
            favoritos={favoritos}
            onEliminarFavorito={handleEliminarFavorito}
            onIrAGenerador={() => setSeccionActiva('generador')}
          />
        )}
      </main>

      <nav
        aria-label="Navegación principal"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200/80 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4 gap-1 px-2 py-2">
          {SECCIONES.map((sec) => {
            const Icon = sec.icon;
            const activa = seccionActiva === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSeccionActiva(sec.id)}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[11px] font-bold transition active:scale-95 ${
                  activa
                    ? 'bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-md shadow-violet-500/25'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {sec.id === 'favoritos' && favoritos.length > 0 && (
                    <span
                      className={`absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                        activa ? 'bg-white text-fuchsia-600' : 'bg-rose-500 text-white'
                      }`}
                    >
                      {favoritos.length}
                    </span>
                  )}
                </div>
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
