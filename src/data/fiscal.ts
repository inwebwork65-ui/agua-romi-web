/**
 * DATOS FISCALES (se abren desde el enlace "Datos fiscales" del pie de página y figuran en los textos legales).
 * Copiados tal cual figuran en las constancias de ARCA (ex AFIP) para que coincidan
 * en la verificación de la empresa (por ejemplo, Meta). No modificar ni "corregir" la escritura.
 */
export interface DatoFiscal {
  nombre: string
  cuit: string
  domicilio: string[]
  condicion: string
  categoria: string
  fechaInicio: string
  actividades: string[]
}

export const datosFiscales: DatoFiscal[] = [
  {
    nombre: 'CANTELMI NATALIA',
    cuit: '27-32234832-6',
    domicilio: ['CALLE 44 BIS 132', 'VILLA CAÑAS', '2607-SANTA FE'],
    condicion: '020 - MONOTRIBUTO',
    categoria: 'G - VENTAS DE COSAS MUEBLES',
    fechaInicio: '01-01-2017',
    actividades: ['F883 - 110491 - ELABORACIÓN DE HIELO', 'F883 - 110411 - EMBOTELLADO DE AGUAS NATURALES Y MINERALES'],
  },
  {
    nombre: 'ROLANDO JUAN JOSE',
    cuit: '20-37471646-9',
    domicilio: ['CALLE 55 BIS Y 36', 'VILLA CAÑAS', '2607-SANTA FE'],
    condicion: '020 - MONOTRIBUTO',
    categoria: 'D - VENTAS DE COSAS MUEBLES',
    fechaInicio: '01-08-2023',
    actividades: ['F883 - 463220 - VENTA AL POR MAYOR DE BEBIDAS NO ALCOHÓLICAS', 'F883 - 110411 - EMBOTELLADO DE AGUAS NATURALES Y MINERALES'],
  },
]
