import mongoose, {Document, Schema} from "mongoose";

export interface IAuth extends Document {
  name: string;
  email: string;
  password: string;
  passwordText: string;
}

const authSchema: Schema<IAuth> = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  passwordText: {
    type: String,
    required: true,
  },
});

const Auth = mongoose.model<IAuth>("Auth", authSchema);
export default Auth;