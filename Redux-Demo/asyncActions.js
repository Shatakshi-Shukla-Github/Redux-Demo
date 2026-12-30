const redux = require("redux");
const createStore = redux.createStore
const applyMiddleware = redux.applyMiddleware
const thunkMiddleware = require("redux-thunk").thunk
const axios = require("axios")
const initialState = {
    loading: false,
    users: [],
    error: "",
}


//Async Actions:-
const FETCH_USERS_REQUESTED = "FETCH_USERS_REQUESTED"
const FETCH_USERS_SUCCEEDED = "FETCH_USERS_SUCCEEDED"
const FETCH_USERS_FAILED = "FETCH_USERS_FAILED"

//Synchronous Action Creators
const fetchUsersRequested = () => {
    //Action
    return {
        type: FETCH_USERS_REQUESTED
    }
}

const fetchUsersSucceeded = (users) => {
    //Action
    return {
        type: FETCH_USERS_SUCCEEDED,
        payload: users,
    }
}

const fetchUsersFailed = (error) => {
    //Action
    return {
        type: FETCH_USERS_FAILED,
        payload: error,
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

//Async Action Creator:-
const fetchUsers = () => {
    return function (dispatch) {
        dispatch(fetchUsersRequested())
        axios.get("https://jsonplaceholder.typicode.com/users").then((response) => {
            //response.data is the list of users
            const users = response.data.map((user) => user.id)
            dispatch(fetchUsersSucceeded(users))
        }).catch((error) => {
            //error.message is the error message
            dispatch(fetchUsersFailed(error.message))
        })
    }
}

//Redux Store:-
const store = createStore(reducer, applyMiddleware(thunkMiddleware))

store.subscribe(() => { console.log(store.getState()) })
store.dispatch(fetchUsers())