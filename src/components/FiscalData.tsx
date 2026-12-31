import { datosFiscales } from '../data/fiscal'

/** Datos fiscales de los titulares. `dark` para el pie de página, `light` para los textos legales. */
export function FiscalData({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  return (
    <ul className={`grid gap-6 ${dark ? 'md:grid-cols-2 md:gap-10' : ''}`}>
      {datosFiscales.map((d) => (
        <li key={d.cuit} className={`text-xs leading-relaxed ${dark ? 'text-white/75' : 'text-ink-soft'}`}>
          <p className={`text-sm font-extrabold ${dark ? 'text-white' : 'text-deep'}`}>{d.nombre}</p>
          <p className="font-bold">CUIT: {d.cuit}</p>
          <p>
            {d.condicion} · Categoría {d.categoria}
          </p>
          <p>Domicilio: {d.domicilio.join(', ')}</p>
          <p>Fecha de inicio: {d.fechaInicio}</p>
          <p className="mt-1">Actividad:</p>
          <ul>
            {d.actividades.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
