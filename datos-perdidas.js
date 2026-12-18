/* =====================================================================
   MASCOTAS PERDIDAS

   PARA SUMAR UNA: copiá un bloque { ... } entero, pegalo debajo del último y cambiá los datos.
   CUANDO APARECE: cambiá su estado a '¡Apareció!' (queda en la página con el cartel "Volvió a casa").
   PARA SACARLA: borrá su bloque { ... } entero.
   Si la lista queda vacía ( [] ) la página muestra un mensaje amable.
   OJO: si un texto lleva una comilla simple ( ' ), escribila con barra antes: \'
   Y entre un bloque { ... } y el siguiente siempre va una COMA.

   Plantilla para copiar:
     {
       nombre: 'Nombre',
       especie: 'perro',                     // 'perro' o 'gato'
       zona: 'Barrio Norte',                 // solo barrio o zona, nunca una dirección exacta
       fecha: '2026-11-22',                  // AAAA-MM-DD (año-mes-día)
       descripcion: 'Color, tamaño, collar, señas particulares.',
       estado: 'Se busca',                   // 'Se busca' o '¡Apareció!'
       foto: 'img/nombre.jpg',
       telefono: '5493810000000'             // solo hace falta si se busca (con comillas)
     },
   ===================================================================== */

const MASCOTAS_PERDIDAS = [
  {
    nombre: 'Aaron',
    especie: 'gato',
    zona: 'Alem y Roca',
    fecha: '2026-01-29',
    descripcion: 'Gato macho de 6 años, castrado, color gris y con cortes pequeños en la oreja.',
    estado: 'Se busca',
    foto: 'perdidos/aaron.png',
    telefono: '5493814753500'
  },
  {
    nombre: 'Preco',
    especie: 'gato',
    zona: 'LAMADRID 2913.',
    fecha: '2026-11-24',
    descripcion: 'Es naranja, responde al nombre de Preco.',
    estado: 'Se busca',
    foto: 'perdidos/preco.png',
    telefono: '5493814157809'
  },
  {
    nombre: 'Copito',
    especie: 'perro',
    zona: 'CIUDADELA(Amador Lucero 446)',
    fecha: '2026-11-26',
    descripcion: 'Caniche macho castrado de 6 años. Tenia pelo cortito al perderse.',
    estado: 'Se busca',
    foto: 'perdidos/copito.png',
    telefono: '5493816337641'
  },
  {
    nombre: 'Stitch',
    especie: 'gato',
    zona: 'Uruguay y maipú',
    fecha: '2026-12-02',
    descripcion: 'Gato negro con ojos amarillos y sin collar.',
    estado: 'Se busca',
    foto: 'perdidos/stitch.png',
    telefono: '5493814448516'
  },
  {
    nombre: 'Copito',
    especie: 'gato',
    zona: 'Pasaje Ramón Y Cajal',
    fecha: '2026-12-03',
    descripcion: 'Responde al nombre de Copas o Bebito.',
    estado: 'Se busca',
    foto: 'perdidos/copitogato.png',
    telefono: '5493816301226'
  },
  {
    nombre: 'Pepo',
    especie: 'perro',
    zona: 'Diagonal y Pje. Balbín',
    fecha: '2026-12-03',
    descripcion: 'Perrito del municipio, viejito y con problemas de cadera.',
    estado: 'Se busca',
    foto: 'perdidos/pepo.png',
    telefono: '5493816695771'
  },
  {
    nombre: 'Gatita',
    especie: 'gato',
    zona: 'Av. Colón y Lavalle',
    fecha: '2026-12-02',
    descripcion: 'Gata blanca en buenas condiciones.',
    estado: 'Se busca',
    foto: 'perdidos/gatita.png',
    telefono: '5493815369132'
  },
  {
    nombre: 'Aika',
    especie: 'gato',
    zona: 'Pueyrredón y Américo Vespucio (Colón al 2000)',
    fecha: '2026-10-13',
    descripcion: 'Gata tricolor, ojos color miel, asustadiza.',
    estado: 'Se busca',
    foto: 'perdidos/alka.png',
    telefono: '5493814639927'
  }
]

