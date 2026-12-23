export type ActiveForm = "NONE"|"ADD_FRIEND"|"BILL";
export type Payer = "USER"|"FRIEND";

export type Friend = {
    id: number;
    name: string;
    profilePicture: string;
    balance: number;
};

export type FriendProps = {
    friend: Friend
}

export type AddNewFriendForm = {
    name: string;
    profilePicture: string;
}

export type FriendState = {
    friends: Friend[];
    selectedFriendId: number|null;
    activeForm: ActiveForm;
}
export type FriendsAction =
    |{
        action: "ADD_FRIEND";
        value: Friend
    }

    |{
        action: "SELECTED_FRIEND";
        value: {id: string};
    }
    |{
        action: "UPDATE_FRIEND";
        value:{id: string; amount: number};
    }
    |{
        action: "SPLIT_BILL";
        value:{id: string; amount: number};
    }
    |{
        action: "OPEN_ADD_FRIEND"
    }
    |{
        action: "CLOSE_FORM"
    }

export type BillForm = {
    billValue: number;
    userExpense: number;
    paidBy: Payer;
}

export type BillFormErrors = {
    billValue: number;
    userExpense: number;
}

export type FriendContextType = {
    state: FriendState;
    selectedFriend: Friend|null;
    addFriend: (value: AddNewFriendForm) => void;
    selectFriend: (id: number) => void;
    splitBill: (id: number, amount: number) => void;
    openAddFriend: () => void;
    closeForm: () => void;
}