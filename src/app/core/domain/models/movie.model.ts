export type MovieGenre = 'Accion' | 'Comedia' | 'Drama' | 'Terror' | 'Ciencia Ficcion';

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: MovieGenre;
}