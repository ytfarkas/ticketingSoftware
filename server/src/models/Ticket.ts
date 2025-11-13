import mongoose, {Schema, Document} from "mongoose"

export interface ITTicket extends Document{
    title: string;
    description: string;
    status: string;
    createdAt: Date;
}

const ticketSchema: Schema = new Schema({
    title: {type: String, required: true},
    description: {type: String, required: true}, 
    status: {type: String, default: "open"},
    createdAt: {type: Date, default: Date.now}
});


export default mongoose.model<ITTicket>("Ticket", ticketSchema);