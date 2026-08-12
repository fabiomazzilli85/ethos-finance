import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryGroup, CATEGORY_GROUP_META } from '../../core/models/category.model';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-categories',
  imports: [FormsModule],
  templateUrl: './categories.html',
})
export class Categories {
  protected readonly categoryService = inject(CategoryService);
  protected readonly groups: CategoryGroup[] = ['fixed', 'variable', 'cash'];
  protected readonly groupMeta = CATEGORY_GROUP_META;

  protected readonly addingToGroup = signal<CategoryGroup | null>(null);
  protected readonly newCategoryName = signal('');

  protected startAdding(group: CategoryGroup): void {
    this.addingToGroup.set(group);
    this.newCategoryName.set('');
  }

  protected cancelAdding(): void {
    this.addingToGroup.set(null);
    this.newCategoryName.set('');
  }

  protected confirmAdding(group: CategoryGroup): void {
    const name = this.newCategoryName().trim();
    if (name) {
      this.categoryService.add(group, name);
    }
    this.cancelAdding();
  }

  protected remove(id: string): void {
    this.categoryService.remove(id);
  }
}
