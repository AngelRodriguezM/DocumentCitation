import mongoose from "mongoose";

const citationSchema = new mongoose.Schema(
  {
    target: { type: String, required: true },
    label: { type: String, default: "cites" }
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, default: "Uncategorized" },
    citations: { type: [citationSchema], default: [] }
  },
  { timestamps: true }
);

export const Document = mongoose.model("Document", documentSchema);
