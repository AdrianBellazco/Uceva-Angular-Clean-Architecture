import { Component, Input } from '@angular/core';
import { BadgeAtom, BadgeType } from '@brejcha13320/design-system-bootstrap';
import { Movie, MovieGenre } from '../../../core/domain/models/movie.model';

@Component({
  selector: 'app-movies-table',
  templateUrl: './movies-table.component.html',
  imports: [BadgeAtom],
})
export class MoviesTableComponent {

  @Input() movies: Movie[] = [];

genreMap: Record<MovieGenre, BadgeType> = {
  'Accion':          'danger',
  'Comedia':         'warning',
  'Drama':           'primary',
  'Terror':          'secondary',
  'Ciencia Ficcion': 'success',
};
}