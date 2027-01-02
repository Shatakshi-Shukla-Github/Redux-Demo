const configureStore = require("@reduxjs/toolkit").configureStore
const reduxLogger = require("redux-logger")
const cakeReducer = require("../features/cake/cakeSlice")
const icecreamReducer = require("../features/icecream/icecreamSlice")
const userReducer = require("../features/users/userSlice")
const logger = reduxLogger.createLogger()

const store = configureStore({
    reducer: {
        cake: cakeReducer,
        icecream: icecreamReducer,
        user: userReducer,
    },
})

module.exports = store
