import AsyncStorage from '@react-native-async-storage/async-storage';
import {call, put, select, takeLatest} from 'redux-saga/effects';
import {
  OTPVerifyFailure,
  OTPVerifySuccess,
  logOutFailure,
  logOutSuccess,
  loginFailure,
  loginSuccess,
  resentOtpFailure,
  resentOtpSuccess,
  tokenFailure,
  tokenSuccess,
} from '../redux/reducer/AuthReducer';
import {getApi, postApi} from '../utils/helpers/ApiRequest';
import constants from '../utils/helpers/constants';
import {navigate} from '../utils/helpers/RootNaivgation';
import Toast from '../utils/helpers/Toast';
const getItems = state => state.AuthReducer;

export function* tokenSaga(action) {
  try {
    let creds = yield call(AsyncStorage.getItem, constants.CREDS);

    if (creds != null) {
      yield put(tokenSuccess(JSON.parse(creds)));
    } else {
      yield put(tokenSuccess(null));
    }
  } catch (error) {
    console.log(error);
    yield put(tokenFailure(error));
  }
}

export function* loginSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    console.log(action.payload);
    let response = yield call(postApi, 'login', action.payload, header);
    navigate('OtpVerification', {
      mobile_number: action?.payload?.mobile_number,
    });
    // Toast('Your One Time Otp is' + response?.data?.data?.otp);

    yield put(loginSuccess(response?.data?.data));
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }

    yield put(loginFailure(error?.response ? error?.response : error));
  }
}

export function* resentOtpSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(postApi, 'resend-otp', action.payload, header);
    // Toast('Your One Time Otp is' + response?.data?.data?.verification_code);
    yield put(resentOtpSuccess(response?.data?.data));
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }
    yield put(resentOtpFailure(error?.response ? error?.response : error));
  }
}

export function* OTPVerifySaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(postApi, 'validate-otp', action.payload, header);
    console.log(response);
    if (response.data.status) {
      yield call(
        AsyncStorage.setItem,
        constants.CREDS,
        JSON.stringify({
          token: response?.data?.data?.user?.token,
        }),
      );
      yield put(
        tokenSuccess({
          token: response?.data?.data?.user?.token,
        }),
      );

      // Toast('Login Successfully');
    } else {
      Toast(response?.data?.message);
    }

    yield put(OTPVerifySuccess(response.data));
  } catch (error) {
    console.log('Catch', error?.response);
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else if (error?.response?.status == 400) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }
    yield put(OTPVerifyFailure(error));

    // yield put(OTPVerifyFailure(error?.response ? error?.response : error));
  }
}

export function* logoutSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(postApi, 'logout', {}, header);

    yield call(AsyncStorage.clear);

    yield put(tokenSuccess(null));

    yield put(logOutSuccess(response?.data));
    Toast('logout successfully');
  } catch (error) {
    yield call(AsyncStorage.clear);

    yield put(tokenSuccess(null));
    yield put(logOutSuccess(error));
    yield put(logOutFailure(error?.response ? error?.response : error));
  }
}

const watchFunction = [
  (function* () {
    yield takeLatest('Auth/tokenRequest', tokenSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/loginRequest', loginSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/OTPVerifyRequest', OTPVerifySaga);
  })(),
  (function* () {
    yield takeLatest('Auth/resentOtpRequest', resentOtpSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/logOutRequest', logoutSaga);
  })(),
];

export default watchFunction;
