const redux = require("redux");
const createStore = redux.createStore


const initialState = {
    loading: false,
    users: [],
    error: "",
}


//Async Actions:-
const FETCH_USERS_REQUESTED = "FETCH_USERS_REQUESTED"
const FETCH_USERS_SUCCEEDED = "FETCH_USERS_SUCCEEDED"
const FETCH_USERS_FAILED = "FETCH_USERS_FAILED"

//Action Creators
const fetchUsersRequested = () => {
    return {
        type: FETCH_USERS_REQUESTED
    }
}

const fetchUsersSucceded = (users) => {
    return {
        type: FETCH_USERS_SUCCEEDED
    }
}

const fetchUsersFailed = (error) => {
    return {
        type: FETCH_USERS_FAILED
    }
}


//Reducer:-
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_USERS_REQUESTED:
            return {
                ...state,
                loading: true
            }
        case FETCH_USERS_SUCCEEDED:
            return {
                users: action.payload,
                error: "",
                loading: false
            }
        case FETCH_USERS_FAILED:
            return {
                loading: false,
                users: [],
                error: action.payload
            }
        default:
            return state
    }
}

//Redux Store:-
const store = createStore(reducer)
