import { Document, Model, models, model, Schema, Types } from "mongoose";
import { Event } from "./event.model";

export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBookingDocument extends IBooking, Document {}

const bookingSchema = new Schema<IBookingDocument>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"],
    },
  },
  { timestamps: true, strict: true }
);

// Indexes for query performance and duplicate prevention.
bookingSchema.index({ eventId: 1 });
bookingSchema.index({ email: 1, eventId: 1 }, { unique: true });

// Verify the Event exists before allowing a booking to be saved.
bookingSchema.pre("save", async function () {
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error("Cannot create booking: event does not exist");
  }

  // Friendly guard against duplicate bookings (mirrors the unique compound index).
  const duplicate = await Booking.exists({
    email: this.email,
    eventId: this.eventId,
    _id: { $ne: this._id },
  });
  if (duplicate) {
    throw new Error("You have already booked this event.");
  }
});

export const Booking: Model<IBookingDocument> =
  (models.Booking as Model<IBookingDocument> | undefined) ??
  model<IBookingDocument>("Booking", bookingSchema);
