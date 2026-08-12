import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionCategory, TransactionType } from '../../../core/models/transaction.model';
import { TransactionService } from '../../../core/services/transaction.service';
import { UiStateService } from '../../../core/services/ui-state.service';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

@Component({
  selector: 'app-add-transaction-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './add-transaction-modal.html',
})
export class AddTransactionModal {
  protected readonly ui = inject(UiStateService);
  private readonly transactions = inject(TransactionService);
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.nonNullable.group({
    date: [todayIso(), Validators.required],
    description: ['', Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    type: ['expense' as TransactionType, Validators.required],
    classification: [null as TransactionCategory | null],
  });

  protected get isExpense(): boolean {
    return this.form.controls.type.value === 'expense';
  }

  protected close(): void {
    this.ui.closeAddTransaction();
    this.resetForm();
  }

  protected save(): void {
    const type = this.form.controls.type.value;
    const classification = this.form.controls.classification.value;

    if (this.isExpense) {
      this.form.controls.classification.setValidators([Validators.required]);
    } else {
      this.form.controls.classification.clearValidators();
    }
    this.form.controls.classification.updateValueAndValidity({ emitEvent: false });

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.transactions.add({
      date: value.date,
      description: value.description.trim(),
      amount: Number(value.amount),
      type,
      category: type === 'income' ? 'entrate' : (classification as TransactionCategory),
    });

    this.ui.closeAddTransaction();
    this.resetForm();
  }

  private resetForm(): void {
    this.form.reset({
      date: todayIso(),
      description: '',
      amount: null,
      type: 'expense',
      classification: null,
    });
  }
}
