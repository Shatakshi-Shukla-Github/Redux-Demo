const redux = require("redux")
const createStore = redux.createStore
const combineReducers = redux.combineReducers
const applyMiddleware = redux.applyMiddleware
const reduxLogger = require("redux-logger")
const logger = reduxLogger.createLogger()

const CAKE_ORDERED = "CAKE_ORDERED"
const CAKE_RESTOCKED = "CAKE_RESTOCKED"
const ICECREAM_ORDERED = "ICECREAM_ORDERED"
const ICECREAM_RESTOCKED = "ICECREAM_RESTOCKED"

//Action Creator
function orderCake() {
    //Action:-
    return {
        type: CAKE_ORDERED,
        quantity: 1
    }
}

function restockCake(qty) {
    return {
        type: CAKE_RESTOCKED,
        payload: qty
    }
}

function orderIcecream() {
    //Action:-
    return {
        type: ICECREAM_ORDERED,
        quantity: 1
    }
}

function restockIcecream(qty) {
    return {
        type: ICECREAM_RESTOCKED,
        payload: qty
    }
}

//Initial State
const initialCakeState = {
    numOfCakes: 10,
}
const initialIceCreamState = {
    numOfIcecreams: 20
}

//Reducer(Responsible for determining the state chnages based on action)
const reducerCake = (state = initialCakeState, action) => {
    switch (action.type) {
        case CAKE_ORDERED:
            return {
                ...state,
                numOfCakes: state.numOfCakes - 1,
            }
        case CAKE_RESTOCKED:
            return {
                ...state,
                numOfCakes: state.numOfCakes + action.payload
            }
        default:
            return state
    }
}

//Reducer for Ice-Cream:-
const reducerIceCream = (state = initialIceCreamState, action) => {
    switch (action.type) {
        case ICECREAM_ORDERED:
            return {
                ...state,
                numOfIcecreams: state.numOfIcecreams - 1,
            }
        case ICECREAM_RESTOCKED:
            return {
                ...state,
                numOfIcecreams: state.numOfIcecreams + action.payload
            }
        default:
            return state
    }
}

//Combine reducers:-
const rootReducer = combineReducers(
    {
        cake: reducerCake,
        iceCream: reducerIceCream
    }
)

//Create the store that holds the initialState
const store = createStore(rootReducer, applyMiddleware(logger))
console.log("Initial State", store.getState())

//Declare the unsubscribe function which holds the subscribe arrow function
const unsubscribe = store.subscribe(() => { })

store.dispatch(orderCake())
store.dispatch(orderCake())
store.dispatch(orderCake())
store.dispatch(restockCake(3))

store.dispatch(orderIcecream())
store.dispatch(orderIcecream())
store.dispatch(orderIcecream())
store.dispatch(restockIcecream(3))

unsubscribe()


//Complete Flow of Redux
//User wants a cake
//        ↓
// orderCake()
//        ↓
// Action Creator
//        ↓
// { type: CAKE_ORDERED, quantity: 1 }
//        ↓
// store.dispatch(action)
//        ↓
// Redux sends action + current state
//        ↓
// Reducer
//        ↓
// New State
// { numOfCakes: 9 }
//        ↓
// Store updates
//        ↓
// Subscribed listener runs
//        ↓
// getState()
//        ↓
// { numOfCakes: 9 }

//#Note:- subscribe() returns a function and that returned function isstored in unsubscribe.

//#Note:- orderCake() is the action creator . The object it returns is the action. This action is then passed to Reducer for processing. The reducer simply calculates the new state. When the reducer calculates the new state , the Store updates its state and then the listener registered by subscribe() will be notified and thereby the getState() inside this listener will give you the current state.
// In our case listener registered by subscribe() is this:- "() => console.log("Updated State ", store.getState())" and inside this listener there is a getState() which will give you the current state of the store. So when we dispatch an action , the reducer calculates the new state and then the listener registered by subscribe() will be notified and thereby the getState() inside this listener will give you the current state.

//Middleware:-
//Middleware provides a custom extension point in the dispatch flow, where we can perform things like logging, async handling, authentication checks, analytics, etc.

//Redux-logger is a middleware that logs actions and state changes in the console.