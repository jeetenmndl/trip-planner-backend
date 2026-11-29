import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
        }
    }
)

const budgetSchema = new mongoose.Schema(
    {
        total: {
            type: Number,
            required: true,
        },
        spent: {
            type: Number,
            default: 0,
        },
        expenses: [expenseSchema],
    }
)

