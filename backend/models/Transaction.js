import mongoose from 'mongoose';
import { MAX_TRANSACTION_AMOUNT, hasAtMostTwoDecimalPlaces } from '../utils/money.js';

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Transaction title is required.'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    // Income waa positive; expense waa negative.
    amount: {
      type: Number,
      required: [true, 'Amount is required.'],
      validate: {
        validator(value) {
          const hasCorrectSign = this.type === 'income' ? value > 0 : this.type === 'expense' ? value < 0 : false;
          return hasCorrectSign
            && Math.abs(value) <= MAX_TRANSACTION_AMOUNT
            && hasAtMostTwoDecimalPlaces(value);
        },
        message: 'Income must be positive and expense negative; amounts must not exceed 1,000,000,000 or have more than two decimal places.'
      }
    },
    type: {
      type: String,
      required: true,
      enum: ['income', 'expense']
    },
    category: {
      type: String,
      required: [true, 'Category is required.'],
      trim: true
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

transactionSchema.index({ user: 1, date: -1 });
transactionSchema.index({ user: 1, category: 1, type: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;
