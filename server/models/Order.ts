import mongoose, { Schema, Document } from "mongoose";

export interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface IShippingAddress {
  label?: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat?: number;
  lng?: number;
}

export interface IStatusHistory {
  status: string;
  timestamp: Date;
}

export interface ILiveLocation {
  lat: number;
  lng: number;
  updatedAt?: Date;
}

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;

  items: IOrderItem[];

  shippingAddress: IShippingAddress;

  paymentMethod: string;

  subtotal: number;
  deliveryFee?: number;
  tax?: number;
  total: number;

  status: string;

  statusHistory: IStatusHistory[];

  deliveryPartnerId?: mongoose.Types.ObjectId;

  deliveryOtp?: string;

  liveLocation?: ILiveLocation;

  isPaid?: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: {
      type: [Schema.Types.Mixed],
      required: true,
    },

    shippingAddress: {
      type: Schema.Types.Mixed,
      required: true,
    },

    paymentMethod: {
      type: String,
      default: "card",
    },

    subtotal: {
      type: Number,
      required: true,
    },

    deliveryFee: {
      type: Number,
      default: 0,
    },

    tax: {
      type: Number,
      default: 0,
    },

    total: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      default: "Placed",
    },

    statusHistory: {
      type: [Schema.Types.Mixed],
      required: true,
    },

    deliveryPartnerId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryPartner",
      default: null,
    },

    deliveryOtp: {
      type: String,
      default: "",
    },

    liveLocation: {
      type: Schema.Types.Mixed,
      default: null,
    },

    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IOrder>("Order", orderSchema);
