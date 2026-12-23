
import type { FriendState, FriendsAction } from "../types";

export function friendsReducer(
    state: FriendState,
    action: FriendsAction
): FriendState {

    switch (action.action) {

        case "ADD_FRIEND":
            return {
                ...state,
                friends: [...state.friends, action.value],
                selectedFriendId: null,
                activeForm: "NONE"
            };

        case "SELECTED_FRIEND":
            return {
                ...state,
                selectedFriendId: Number(action.value.id),
                activeForm: "BILL"
            };

        case "UPDATE_FRIEND":
            return {
                ...state,
                friends: state.friends.map(friend =>
                    friend.id === Number(action.value.id)
                        ? {
                            ...friend,
                            balance: friend.balance + action.value.amount
                        }
                        : friend
                )
            };

        case "SPLIT_BILL":
            return {
                ...state,
                friends: state.friends.map(friend =>
                    friend.id === Number(action.value.id)
                        ? {
                            ...friend,
                            balance: friend.balance + action.value.amount
                        }
                        : friend
                ),
                selectedFriendId: null,
                activeForm: "NONE"
            };

        case "OPEN_ADD_FRIEND":
            return {
                ...state,
                selectedFriendId: null,
                activeForm: "ADD_FRIEND"
            };

        case "CLOSE_FORM":
            return {
                ...state,
                selectedFriendId: null,
                activeForm: "NONE"
            };

        default:
            return state;
    }
}
