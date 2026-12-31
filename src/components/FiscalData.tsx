import { datosFiscales } from '../data/fiscal'

/** Datos fiscales de los titulares, una ficha por persona. */
export function FiscalData() {
  return (
    <ul className="space-y-4">
      {datosFiscales.map((d) => {
        const filas = [
          ['CUIT', d.cuit],
          ['Condición', d.condicion],
          ['Categoría', d.categoria],
          ['Domicilio', d.domicilio.join(', ')],
          ['Fecha de inicio', d.fechaInicio],
        ]
        return (
          <li key={d.cuit} className="rounded-xl border border-line bg-cloud p-4 sm:p-5">
            <p className="text-base font-extrabold text-deep">{d.nombre}</p>
            <dl className="mt-3 space-y-2 text-sm leading-snug">
              {filas.map(([etiqueta, valor]) => (
                <div key={etiqueta} className="grid gap-0.5 sm:grid-cols-[8.5rem_1fr] sm:gap-3">
                  <dt className="font-bold text-deep">{etiqueta}</dt>
                  <dd className="text-ink-soft">{valor}</dd>
                </div>
              ))}
              <div className="grid gap-0.5 sm:grid-cols-[8.5rem_1fr] sm:gap-3">
                <dt className="font-bold text-deep">Actividad</dt>
                <dd className="text-ink-soft">
                  {d.actividades.map((a) => (
                    <span key={a} className="block">
                      {a}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </li>
        )
      })}
    </ul>
  )
}
