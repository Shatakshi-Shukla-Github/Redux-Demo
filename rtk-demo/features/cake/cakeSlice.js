const createSlice = require("@reduxjs/toolkit").createSlice
const initialState = {
    numOfCakes: 10
}
const cakeSlice = createSlice({
    name: "cake",
    initialState,
    reducers: {

        //createSlice will automatically generate the action creators with the same name as that of the reducers that we have declared as follows i.e. ordered and restocked
        ordered: (state) => {
            state.numOfCakes--
        },
        restocked: (state, action) => {
            state.numOfCakes += action.payload
        },
    },
})


//This export is called "default export" in which we are simply exporting the reducer
module.exports = cakeSlice.reducer

//In this line of code we are exporting actions as the "Named Export". Therefore it is given the name as "cakeActions"
//This single line exports the the Action, Action Creator, Declaration of the Action, Exporting the switch case in the reducer that were used in Redux and thereby reducer the num of lines of code required to decalre and export an action
module.exports.cakeActions = cakeSlice.actions
