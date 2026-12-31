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

export type Channel = {
    name: string,
    permission: 'member' | 'guest' | 'admin',
    notifications: number,
    channelId: string
}

export type Channels = Array<Channel>;

export type DirectMessage = {
    name: string,
    unreadMessages: number,
    userId: string,
    channelId: string
}

export type DirectMessages = Array<DirectMessage>;