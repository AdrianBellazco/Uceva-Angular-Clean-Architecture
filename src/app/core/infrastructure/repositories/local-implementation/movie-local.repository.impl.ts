import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../../../domain/models/movie.model';
import { MovieRepository } from '../../../domain/repositories/movie.repository';
import { DataService } from '../../services/data.service';

@Injectable()
export class MovieLocalRepositoryImpl extends MovieRepository {
  constructor(private dataService: DataService) { super(); }

  getAll(count: number): Observable<Movie[]> {
    return this.dataService.getAllMoviesLocal(count);
  }
}