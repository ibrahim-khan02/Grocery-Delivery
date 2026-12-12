import mongoose, { Schema, Document } from "mongoose";

export interface IDeliveryPartner extends Document {
  name: string;
  email: string;
  password: string;
  phone: string;
  avatar?: string;
  vehicleType?: string;
  isActive?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const deliveryPartnerSchema = new Schema<IDeliveryPartner>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    vehicleType: {
      type: String,
      default: "bike",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IDeliveryPartner>(
  "DeliveryPartner",
  deliveryPartnerSchema
);
