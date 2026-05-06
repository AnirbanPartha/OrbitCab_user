import {configureStore} from '@reduxjs/toolkit';
import {logger} from 'redux-logger';
import RootSaga from '../../saga/RootSaga';
import AuthReducer from '../reducer/AuthReducer';
import ProfileReducer from '../reducer/ProfileReducer';

const createSagaMiddleware = require('redux-saga').default;
let sagaMiddleware = createSagaMiddleware();
const middleware = [sagaMiddleware, logger];

export default configureStore({
  reducer: {
    AuthReducer: AuthReducer,
    ProfileReducer: ProfileReducer,
  },
  middleware: () => {
    return [sagaMiddleware, logger];
  },
});

sagaMiddleware.run(RootSaga);
