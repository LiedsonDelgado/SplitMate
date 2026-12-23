
import { createContext, useContext, useReducer } from "react";

import type { ReactNode } from "react";

import type {
    FriendContextType,
    FriendState,
    AddNewFriendForm
} from "../types";

import { friendsReducer } from "../reducer/friendsReducer";

const initialState: FriendState = {
    friends: [],
    selectedFriendId: null,
    activeForm: "NONE"
};

const FriendsContext = createContext<FriendContextType | null>(null);

export function FriendsProvider(
    { children }: { children: ReactNode }
) {

    // Hooks

    const [state, dispatch] = useReducer(
        friendsReducer,
        initialState
    );

    // Helpers

    const selectedFriend = state.friends.find(
        friend => friend.id === state.selectedFriendId
    ) ?? null;

    // Event Handlers

    function addFriend(value: AddNewFriendForm) {

        const id = Math.max(
            0,
            ...state.friends.map(friend => friend.id)
        ) + 1;

        dispatch({
            action: "ADD_FRIEND",
            value: {
                id: id,
                name: value.name,
                profilePicture: value.profilePicture,
                balance: 0
            }
        });
    }

    function selectFriend(id: number) {
        dispatch({
            action: "SELECTED_FRIEND",
            value: {
                id: String(id)
            }
        });
    }

    function splitBill(id: number, amount: number) {
        dispatch({
            action: "SPLIT_BILL",
            value: {
                id: String(id),
                amount: amount
            }
        });
    }

    function openAddFriend() {
        dispatch({
            action: "OPEN_ADD_FRIEND"
        });
    }

    function closeForm() {
        dispatch({
            action: "CLOSE_FORM"
        });
    }

    // Render Logic

    return (
        <FriendsContext.Provider
            value={{
                state,
                selectedFriend,
                addFriend,
                selectFriend,
                splitBill,
                openAddFriend,
                closeForm
            }}
        >
            {children}
        </FriendsContext.Provider>
    );
}

export function useFriends() {

    const context = useContext(FriendsContext);

    if (!context) {
        throw new Error(
            "useFriends must be used within FriendsProvider"
        );
    }

    return context;
}
