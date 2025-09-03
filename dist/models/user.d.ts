import mongoose from "mongoose";
declare const User: mongoose.Model<{
    auth0Id: string;
    email: string;
    name?: string | null;
    country?: string | null;
    addressLine1?: string | null;
    city?: string | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    auth0Id: string;
    email: string;
    name?: string | null;
    country?: string | null;
    addressLine1?: string | null;
    city?: string | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    auth0Id: string;
    email: string;
    name?: string | null;
    country?: string | null;
    addressLine1?: string | null;
    city?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    auth0Id: string;
    email: string;
    name?: string | null;
    country?: string | null;
    addressLine1?: string | null;
    city?: string | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    auth0Id: string;
    email: string;
    name?: string | null;
    country?: string | null;
    addressLine1?: string | null;
    city?: string | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    auth0Id: string;
    email: string;
    name?: string | null;
    country?: string | null;
    addressLine1?: string | null;
    city?: string | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export default User;
//# sourceMappingURL=user.d.ts.map