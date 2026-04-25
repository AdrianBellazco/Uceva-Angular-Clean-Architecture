import { Component, inject } from '@angular/core';
import { GetAllMoviesUseCase } from '../../../core/application/usecases/get-all-movies.usecase';
import { Movie } from '../../../core/domain/models/movie.model';
import { AlertComponent } from '../../components/alert/alert.component';
import { MoviesTableComponent } from '../../components/movies-table/movies-table.component';import { State } from '../../interfaces/state.interface';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.page.html',
  imports: [MoviesTableComponent, AlertComponent],
  providers: [GetAllMoviesUseCase]
})
export class MoviesPage {

  movies: Movie[] = [];
  state: State = 'init';

  private getAllMoviesUseCase = inject(GetAllMoviesUseCase);

  ngOnInit(): void {
    this.state = 'loading';
    this.getAllMoviesUseCase.execute(10).subscribe({
      next: (movies) => {
        this.movies = movies;
        this.state = 'success';
      },
      error: (error) => {
        console.error(error);
        this.state = 'error';
      },
    });
  }
}