
import type { FriendsAction, FriendState } from "../types";

export function friendsReducer(
    state: FriendState,
    action: FriendsAction
): FriendState {

    switch (action.type) {

        case "OPEN_ADD_FRIEND":
            return {
                ...state,
                activeForm: "ADD_FRIEND",
                selectedFriendId: null
            };

        case "CLOSE_FORM":
            return {
                ...state,
                activeForm: "NONE",
                selectedFriendId: null
            };

        case "ADD_FRIEND":
            return {
                ...state,
                friends: [...state.friends, action.value],
                activeForm: "NONE"
            };

        case "SELECTED_FRIEND":
            return {
                ...state,
                activeForm: "BILL",
                selectedFriendId: action.value.id
            };

        case "SPLIT_BILL": {
            const friends = state.friends.map(friend =>
                friend.id === state.selectedFriendId
                    ? {
                        ...friend,
                        balance: friend.balance + action.value.amount
                    }
                    : friend
            );

            return {
                friends,
                activeForm: "NONE",
                selectedFriendId: null
            };
        }

        default:
            return state;
    }
}
