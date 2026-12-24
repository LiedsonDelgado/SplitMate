import type React from "react";

export type ActiveForm = "NONE"|"ADD_FRIEND"|"BILL";
export type Payer = "USER"|"FRIEND";

export type Friend = {
    id: number;
    name: string;
    profilePicture: string;
    balance: number;
};

export type FriendProps = {
    friend: Friend;
};

export type AddNewFriendForm = {
    name: string;
    profilePicture: string;
};

export type FriendState = {
    friends: Friend[];
    selectedFriendId: number | null;
    activeForm: ActiveForm;
}

export type FriendsAction =
    |{
        type: "ADD_FRIEND";
        value: Friend
    }

    |{
        type: "SELECTED_FRIEND";
        value: {id: number};
    }
    |{
        type: "UPDATE_FRIEND";
        value:{id: number; amount: number};
    }
    |{
        type: "SPLIT_BILL";
        value:{id: number; amount: number};
    }
    |{
        type: "OPEN_ADD_FRIEND"
    }
    |{
        type: "CLOSE_FORM"
    }
    | {
        type: "CLOSE_FORM";
    };

export type BillForm = {
    billValue: number;
    userExpense: number;
    paidBy: Payer;
};

export type BillFormErrors = {
    billValue: string;
    userExpense: string;
}

export type FriendContextType = [FriendState, React.Dispatch<FriendsAction>]
