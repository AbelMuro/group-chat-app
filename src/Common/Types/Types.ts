export type Emoji = {
    name: string,
    quantity: number,
    user: string
}

export type Emojis = Array<Emoji>;

export type Message = {
    id: string,
    name: string,
    datePosted: string,
    message: string,
    read: boolean,
}

export type Messages = Array<Message>;