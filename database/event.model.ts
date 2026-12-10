import { HydratedDocument, Model, models, model, Schema } from "mongoose";

export interface IEvent {
    title: string;
    slug: string;
    description: string;
    overview: string;
    image: string;
    venue: string;
    location: string;
    date: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string[];
    organizer: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

export type IEventDocument = HydratedDocument<IEvent>;

const eventSchema = new Schema<IEvent>(
    {
        title: { type: String, required: [true, "This field is required"], trim: true },
        slug: { type: String, unique: true, trim: true, index: true },
        description: { type: String, required: [true, "This field is required"], trim: true },
        overview: { type: String, required: [true, "This field is required"], trim: true },
        image: { type: String, required: [true, "This field is required"], trim: true },
        venue: { type: String, required: [true, "This field is required"], trim: true },
        location: { type: String, required: [true, "This field is required"], trim: true },
        date: { type: String, required: [true, "This field is required"], trim: true },
        time: { type: String, required: [true, "This field is required"], trim: true },
        mode: { type: String, required: [true, "This field is required"], trim: true },
        audience: { type: String, required: [true, "This field is required"], trim: true },
        agenda: {
            type: [String],
            required: [true, "Agenda is required"],
            validate: [(value: string[]) => value.length > 0, "Agenda cannot be empty"],
        },
        organizer: { type: String, required: [true, "This field is required"], trim: true },
        tags: {
            type: [String],
            required: [true, "Tags are required"],
            validate: [(value: string[]) => value.length > 0, "Tags cannot be empty"],
        },
    },
    { timestamps: true, strict: true }
);

function slugify(value: string): string {
    return value
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function normalizeTime(value: string): string {
    const trimmed = value.trim();
    const twelveHour = /^([1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i.exec(trimmed);

    if (twelveHour) {
        let hour = Number(twelveHour[1]);
        const suffix = twelveHour[3].toUpperCase();
        if (suffix === "PM" && hour !== 12) hour += 12;
        if (suffix === "AM" && hour === 12) hour = 0;
        return `${hour.toString().padStart(2, "0")}:${twelveHour[2]}`;
    }

    const twentyFourHour = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(trimmed);
    if (!twentyFourHour) {
        throw new Error("Time must use HH:mm or h:mm AM/PM format");
    }

    return `${twentyFourHour[1]}:${twentyFourHour[2]}`;
}

// Generate slugs only on creation or when the title changes.
eventSchema.pre("save", async function () {
    if (this.isModified("title") || !this.slug) {
        const slug = slugify(this.title);
        if (!slug) throw new Error("Title must produce a valid slug");
        this.slug = slug;
    }

    // Store dates and times consistently for filtering and display.
    const timestamp = Date.parse(this.date);
    if (Number.isNaN(timestamp)) throw new Error("Date must be a valid date");
    this.date = new Date(timestamp).toISOString();
    this.time = normalizeTime(this.time);
});

export const Event: Model<IEvent> =
    (models.Event as Model<IEvent> | undefined) ??
    model<IEvent>("Event", eventSchema);
