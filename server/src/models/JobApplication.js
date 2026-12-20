
import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },

    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
    },

    status: {
      type: String,
      enum: ['Applied', 'Interviewing', 'Offer', 'Rejected', 'Withdrawn'],
      default: 'Applied',
      index: true,
    },

    dateApplied: {
      type: Date,
      default: Date.now,
      index: true,
    },

    source: {
      type: String,
      trim: true,
    },

    jobUrl: {
      type: String,
      trim: true,
    },

    notes: {
      type: String,
      trim: true,
    },

    resumeUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for retrieving a user's applications by application date
jobApplicationSchema.index({ userId: 1, dateApplied: -1 });

const JobApplication = mongoose.model(
  'JobApplication',
  jobApplicationSchema
);

export default JobApplication;
