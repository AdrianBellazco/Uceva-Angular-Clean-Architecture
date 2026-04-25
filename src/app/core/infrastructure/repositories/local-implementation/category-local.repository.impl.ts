import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../../../domain/models/category.model';
import { CategoryRepository } from '../../../domain/repositories/category.repository';
import { DataService } from '../../services/data.service';

@Injectable()
export class CategoryLocalRepositoryImpl extends CategoryRepository {
  constructor(private dataService: DataService) { super(); }

  getAll(count: number): Observable<Category[]> {
    return this.dataService.getAllCategoriesLocal(count);
  }
}