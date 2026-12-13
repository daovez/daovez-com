/** Minúsculas y sin tildes, para buscar sin distinguir "Programación" de "programacion". */
export const normalizar = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
