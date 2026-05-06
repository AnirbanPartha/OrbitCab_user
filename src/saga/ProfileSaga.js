import {call, put, select, takeLatest} from 'redux-saga/effects';

import {
  addRatingReviewFailure,
  addRatingReviewSuccess,
  cancelationFailure,
  cancelationReasonFailure,
  cancelationReasonSuccess,
  cancelationSuccess,
  currentBookingFailure,
  currentBookingSuccess,
  deleteNotificationFailure,
  deleteNotificationSuccess,
  editAddressFailure,
  editAddressSuccess,
  freeCallFailure,
  freeCallSuccess,
  getAddressFailure,
  getAddressSuccess,
  getBookingFareFailure,
  getBookingFareSuccess,
  getCurrentCabFailure,
  getCurrentCabSuccess,
  getInvoiceFailure,
  getInvoiceSuccess,
  getNotificationListFailure,
  getNotificationListSuccess,
  getServiceAreaCityDataFailure,
  getServiceAreaCityDataSearchFailure,
  getServiceAreaCityDataSearchSuccess,
  getServiceAreaCityDataSuccess,
  getServiceAreaCityListFailure,
  getServiceAreaCityListSuccess,
  getUserDetailFailure,
  getUserDetailSuccess,
  myRideFailure,
  myRideSuccess,
  receivePaymentFailure,
  receivePaymentSuccess,
  reedemHistoryFailure,
  reedemHistorySuccess,
  savedAddressFailure,
  savedAddressSuccess,
  sendMessageFailure,
  sendMessageSuccess,
  slugDataFailure,
  slugDataSuccess,
  sosListingFailure,
  sosListingSuccess,
  updateBookingFailure,
  updateBookingSuccess,
  updateChatRoomStatusFailure,
  updateChatRoomStatusSuccess,
  updateProfileFailure,
  updateProfileSuccess,
  walletCreditFailure,
  walletCreditSuccess,
  walletHistoryFailure,
  walletHistoryFilterFailure,
  walletHistoryFilterSuccess,
  walletHistorySuccess,
  walletOrderIdCreateFailure,
  walletOrderIdCreateSuccess,
} from '../redux/reducer/ProfileReducer';
import {getApi, postApi} from '../utils/helpers/ApiRequest';
import {goBack, navigate} from '../utils/helpers/RootNaivgation';
import Toast from '../utils/helpers/Toast';
import _ from 'lodash';
import {logoutSaga} from './AuthSaga';
import {Linking} from 'react-native';
const getItems = state => state.AuthReducer;

export function* getUserDetailSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(getApi, 'get-profile', header);

    yield put(getUserDetailSuccess(response.data.data?.user));
  } catch (error) {
    console.log(error?.response);
    yield call(logoutSaga);
    yield put(getUserDetailFailure(error?.response ? error.response : error));
  }
}

export function* updateProfileSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'update-profile',
      action.payload,
      header,
    );

    yield put(updateProfileSuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(updateProfileFailure(error?.response ? error.response : error));
  }
}

export function* getCurrentCabRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'nearest-drivers',
      action.payload,
      header,
    );

    yield put(getCurrentCabSuccess(response.data?.data));
    yield call(getUserDetailSaga);
    yield call(walletHistoryRequestSaga);

    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getCurrentCabFailure(error?.response ? error.response : error));
  }
}

export function* getBookingFareRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'get-fare-by-location',
      action.payload,
      header,
    );

    yield put(getBookingFareSuccess(response.data));
    if (response?.data?.data?.length == 0) {
      Toast(
        'Cannot proceed with your booking as there are no drivers available at this time. Please attempt to book again later.',
      );
    }

    goBack();
  } catch (error) {
    console.log(error?.response);

    yield put(getBookingFareFailure(error?.response ? error.response : error));
  }
}

export function* updateBookingRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/create',
      action.payload,
      header,
    );

    yield put(updateBookingSuccess(response?.data?.data));
    yield call(currentBookingRequestSaga);
    Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(updateBookingFailure(error?.response ? error.response : error));
  }
}

export function* currentBookingRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'booking/current', header);

    yield put(currentBookingSuccess(response?.data?.data));
    yield call(getUserDetailSaga);
    yield call(walletHistoryRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(currentBookingFailure(error?.response ? error.response : error));
  }
}

export function* cancelationReasonRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'booking/get-reason', header);

    yield put(cancelationReasonSuccess(response?.data?.data));
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      cancelationReasonFailure(error?.response ? error.response : error),
    );
  }
}

export function* myRideRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/my-ride',
      action?.payload,
      header,
    );

    yield put(myRideSuccess(response?.data?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(myRideFailure(error?.response ? error.response : error));
  }
}

export function* cancelationRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/cancel-booking',
      action?.payload,
      header,
    );

    yield put(cancelationSuccess(response?.data?.data));
    yield call(currentBookingRequestSaga);
    Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(cancelationFailure(error?.response ? error.response : error));
  }
}

export function* walletCreditRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'transaction/wallet-credit',
      action?.payload,
      header,
    );

    yield put(walletCreditSuccess(response?.data));
    // yield call(getUserDetailSaga);
    // yield call(walletHistoryRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(walletCreditFailure(error?.response ? error.response : error));
  }
}

export function* walletHistoryRequestSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'booking/wallet-history', header);

    yield put(walletHistorySuccess(response?.data?.data));
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(walletHistoryFailure(error?.response ? error.response : error));
  }
}

export function* slugDataRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(postApi, 'get-page', action?.payload, header);

    yield put(slugDataSuccess(response?.data?.data));
    navigate('SlugPage');
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(slugDataFailure(error?.response ? error.response : error));
  }
}

export function* getNotificationListRequestSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'notifications', header);

    yield put(getNotificationListSuccess(response?.data?.data));
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getNotificationListFailure(error?.response ? error.response : error),
    );
  }
}

export function* deleteNotificationRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'delete-notification',
      action?.payload,
      header,
    );

    yield put(deleteNotificationSuccess(response?.data?.data));
    yield call(getNotificationListRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      deleteNotificationFailure(error?.response ? error.response : error),
    );
  }
}

export function* addRatingReviewRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/create-review',
      action?.payload,
      header,
    );

    yield put(addRatingReviewSuccess(response?.data?.data));
    yield call(myRideRequestSaga);
    goBack();
    // yield call(getNotificationListRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(addRatingReviewFailure(error?.response ? error.response : error));
  }
}

export function* savedAddressRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/save-address',
      action?.payload,
      header,
    );

    yield put(savedAddressSuccess(response?.data?.data));
    goBack();
    // yield call(getNotificationListRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(savedAddressFailure(error?.response ? error.response : error));
  }
}

export function* editAddressRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/edit-address',
      action?.payload,
      header,
    );

    yield put(editAddressSuccess(response?.data?.data));
    goBack();
    // yield call(getNotificationListRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(editAddressFailure(error?.response ? error.response : error));
  }
}

export function* getAddressRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'booking/get-save-address',
      action?.payload,
      header,
    );

    yield put(getAddressSuccess(response?.data?.data));
    // yield call(getNotificationListRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getAddressFailure(error?.response ? error.response : error));
  }
}

export function* walletOrderIdCreateRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'transaction/pay-razorpay',
      action?.payload,
      header,
    );

    yield put(walletOrderIdCreateSuccess(response?.data?.data));
    // yield call(getNotificationListRequestSaga);
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      walletOrderIdCreateFailure(error?.response ? error.response : error),
    );
  }
}

export function* walletUpdateRequestSaga(action) {
  console.log('Wallet UPADTE CALL   1111');
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  console.log('Wallet UPADTE CALL    222222');
  try {
    let response = yield call(
      postApi,
      'transaction/wallet-credit',
      action?.payload,
      header,
    );

    yield put(walletCreditSuccess(response?.data));
    yield call(getUserDetailSaga);
    yield call(walletHistoryRequestSaga);
    Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(walletCreditFailure(error));
  }
}

export function* receivePaymentRequestSaga(action) {
  console.log('Wallet UPADTE CALL   1111');
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  console.log('Wallet UPADTE CALL    222222');
  try {
    let response = yield call(
      postApi,
      'transaction/received-payment',
      action?.payload,
      header,
    );

    yield put(receivePaymentSuccess(response?.data));
    yield call(currentBookingRequestSaga);
    yield call(myRideRequestSaga);
    Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(receivePaymentFailure(error?.response ? error.response : error));
  }
}

export function* walletHistoryFilterRequestSaga(action) {
  console.log('Wallet UPADTE CALL   1111');
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  console.log('Wallet UPADTE CALL    222222');
  try {
    let response = yield call(
      postApi,
      'booking/wallet-history-filter',
      action?.payload,
      header,
    );

    yield put(walletHistoryFilterSuccess(response?.data));

    Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      walletHistoryFilterFailure(error?.response ? error.response : error),
    );
  }
}

export function* sosListingRequestSaga(action) {
  console.log('Wallet UPADTE CALL   1111');
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  console.log('Wallet UPADTE CALL    222222');
  try {
    let response = yield call(getApi, 'sos-listing', header);

    yield put(sosListingSuccess(response?.data?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(sosListingFailure(error?.response ? error.response : error));
  }
}

export function* updateChatRoomStatusRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(
      postApi,
      'message/update-chat-room-status',
      action?.payload,
      header,
    );

    yield put(updateChatRoomStatusSuccess(response?.data?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      updateChatRoomStatusFailure(error?.response ? error.response : error),
    );
  }
}

export function* sendMessageRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(
      postApi,
      'message/add-message-deiver-customer',
      action?.payload,
      header,
    );

    yield put(sendMessageSuccess(response?.data?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(sendMessageFailure(error?.response ? error.response : error));
  }
}

export function* reedemHistoryRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(getApi, 'reward/reward-list', header);

    yield put(reedemHistorySuccess(response?.data?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(reedemHistoryFailure(error?.response ? error.response : error));
  }
}

export function* getInvoiceRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(
      postApi,
      'booking/booking-invoices-download',
      action?.payload,
      header,
    );
    console.log('REQUIRED URL: ', response?.data?.pdf_url);
    // yield call(Linking.openURL, response?.data?.pdf_url);
    yield put(getInvoiceSuccess(response?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getInvoiceFailure(error?.response ? error.response : error));
  }
}

export function* getServiceAreaCityListRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(
      getApi,
      'customer/service-area-city-list',
      header,
    );
    // yield call(Linking.openURL, response?.data?.pdf_url);
    yield put(getServiceAreaCityListSuccess(response?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getServiceAreaCityListFailure(error?.response ? error.response : error),
    );
  }
}

export function* getServiceAreaCityDataRequestData(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(
      postApi,
      'cabzone/check-multiple',
      action?.payload,
      header,
    );
    // yield call(Linking.openURL, response?.data?.pdf_url);
    yield put(getServiceAreaCityDataSuccess(response?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getServiceAreaCityDataFailure(error?.response ? error.response : error),
    );
  }
}

export function* getServiceAreaCityDataSearchRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(
      postApi,
      'cabzone/check-multiple',
      action?.payload,
      header,
    );
    // yield call(Linking.openURL, response?.data?.pdf_url);
    yield put(getServiceAreaCityDataSearchSuccess(response?.data));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getServiceAreaCityDataSearchFailure(
        error?.response ? error.response : error,
      ),
    );
  }
}

export function* freeCallRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(postApi, 'free-call', action?.payload, header);
    console.log('REQUIRED URL: ', response);
    // yield call(Linking.openURL, `tel:${action?.payload?.from}`);
    yield put(freeCallSuccess(response));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(freeCallFailure(error?.response ? error.response : error));
  }
}
const watchFunction = [
  (function* () {
    yield takeLatest('Profile/freeCallRequest', freeCallRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/getServiceAreaCityDataSearchRequest',
      getServiceAreaCityDataSearchRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Profile/getServiceAreaCityDataRequest',
      getServiceAreaCityDataRequestData,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Profile/getServiceAreaCityListRequest',
      getServiceAreaCityListRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/getInvoiceRequest', getInvoiceRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/reedemHistoryRequest', reedemHistoryRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/sendMessageRequest', sendMessageRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/updateChatRoomStatusRequest',
      updateChatRoomStatusRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/sosListingRequest', sosListingRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/walletHistoryFilterRequest',
      walletHistoryFilterRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Profile/receivePaymentRequest',
      receivePaymentRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/walletUpdateRequest', walletUpdateRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/walletOrderIdCreateRequest',
      walletOrderIdCreateRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/getAddressRequest', getAddressRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/editAddressRequest', editAddressRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/savedAddressRequest', savedAddressRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/addRatingReviewRequest',
      addRatingReviewRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Profile/deleteNotificationRequest',
      deleteNotificationRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Profile/getNotificationListRequest',
      getNotificationListRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/slugDataRequest', slugDataRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/walletHistoryRequest', walletHistoryRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/walletCreditRequest', walletCreditRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/cancelationRequest', cancelationRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/myRideRequest', myRideRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/cancelationReasonRequest',
      cancelationReasonRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Profile/currentBookingRequest',
      currentBookingRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/updateBookingRequest', updateBookingRequestSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/getBookingFareRequest',
      getBookingFareRequestSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/getUserDetailRequest', getUserDetailSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/updateProfileRequest', updateProfileSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getCurrentCabRequest', getCurrentCabRequestSaga);
  })(),
];

export default watchFunction;
