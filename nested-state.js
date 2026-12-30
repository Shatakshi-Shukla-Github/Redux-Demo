const redux = require("redux")
const produce = require("immer").produce
const initialState = {
    name: "Shatakshi",
    address: {
        street: "123 St Marys Church",
        city: "Boston",
        pincode: "400067"
    }
}

const STREET_UPDATED = "STREET_UPDATED"

//Action Creator:-
const streetUpdate = (street) => {
    return {
        type: STREET_UPDATED,
        payload: street
    }
}

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case STREET_UPDATED:
            // return {
            //     ...state,
            //     address: {
            //         ...state.address,
            //         street: action.payload,
            //     },
            // }

            return produce(state, (draft) => {
                draft.address.street = action.payload
            })
        default: {
            return state
        }
    }
}

const store = redux.createStore(reducer)
console.log("Initial State:- ", store.getState())
const unsubscribe = store.subscribe(() => {
    console.log("Updated Store:- ", store.getState())
})
store.dispatch(streetUpdate("456 St Marys Church"))
unsubscribe()
