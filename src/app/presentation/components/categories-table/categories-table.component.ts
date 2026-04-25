import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Category } from '../../../core/domain/models/category.model';

@Component({
  selector: 'app-categories-table',
  templateUrl: './categories-table.component.html',
  imports: [CommonModule],
})
export class CategoriesTableComponent {

  @Input() categories: Category[] = [];
}