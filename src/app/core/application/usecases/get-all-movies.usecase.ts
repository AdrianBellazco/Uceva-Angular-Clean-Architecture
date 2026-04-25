import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../../domain/models/movie.model';
import { MovieRepository } from '../../domain/repositories/movie.repository';

@Injectable()
export class GetAllMoviesUseCase {
  constructor(private readonly movieRepository: MovieRepository) {}

  execute(count: number): Observable<Movie[]> {
    return this.movieRepository.getAll(count);
  }
}