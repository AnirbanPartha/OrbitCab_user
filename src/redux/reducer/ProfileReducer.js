import {createSlice} from '@reduxjs/toolkit';
import constants from '../../utils/helpers/constants';
const initialState = {
  profile_status: '',
  error: null,
  isLoading: false,
  getUserDetailRes: {},
  updateprofileRes: {},
  getCurrentCab: [],
  from_locaion: '',
  to_locations: [],
  getCurrentFares: [],
  updateBooking: '',
  waitingForDriverActivation: false,
  findDriver: '',
  currentBooking: '',
  cancelReasonList: [],
  myRides: [],
  walletHistory: [],
  slugData: '',
  slugHeader: '',
  notificationList: [],
  guestData: '',
  savedAddresses: '',
  walletRequest: '',
  chooseCar: '',
  paymentMode: 'cash',
  sosListing: [],
  roomName: '',
  driverLatitude: null,
  driverLongitude: null,
  latitude: null,
  longitude: null,
  skipFunction: false,
  reedemHistory: [],
  getInvoiceResponse: '',
  serviceAreaList: [],
  fullCityData: false,
  updateSliderDirection: 'down',
};

const ProfileSlice = createSlice({
  name: 'Profile',
  initialState: initialState,
  reducers: {
    getUserDetailRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getUserDetailSuccess(state, action) {
      state.profile_status = action.type;
      state.getUserDetailRes = action.payload;
      constants.userId = action.payload?.id;
      console.log(constants?.userId);
      // state.paymentMode = action.payload.payment_mode;
      state.isLoading = false;
    },
    getUserDetailFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    updateProfileRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    updateProfileSuccess(state, action) {
      state.profile_status = action.type;
      state.getUserDetailRes = action.payload;
      // state.paymentMode = action.payload.payment_mode;
      state.isLoading = false;
    },
    updateProfileFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    getCurrentCabRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.getCurrentFares = [];
      state.from_locaion = '';
    },
    getCurrentCabSuccess(state, action) {
      state.profile_status = action.type;
      state.getCurrentCab = action.payload;
      state.isLoading = false;
    },
    getCurrentCabFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },
    tempuraryStoreAddress(state, action) {
      state.profile_status = action.type;
      state.from_locaion = action?.payload?.pickup;
      state.to_locations = action?.payload?.drop;
      state.isLoading = false;
    },

    getBookingFareRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getBookingFareSuccess(state, action) {
      state.profile_status = action.type;
      state.getCurrentFares = action.payload?.data;
      state.isLoading = false;
    },
    getBookingFareFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    updateBookingRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    updateBookingSuccess(state, action) {
      state.profile_status = action.type;
      state.updateBooking = action.payload;
      state.waitingForDriverActivation = true;
      state.isLoading = false;
    },
    updateBookingFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    findDriverUpdate(state, action) {
      state.findDriver = action?.payload?.data;
      state.waitingForDriverActivation = false;
    },

    currentBookingRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.findDriver = '';
    },
    currentBookingSuccess(state, action) {
      state.profile_status = action.type;
      state.currentBooking = action.payload;
      state.waitingForDriverActivation = false;
      state.isLoading = false;
      if (state.currentBooking?.is_complete == 1) {
        state.getCurrentFares = [];
        state.to_locations = [];
      }
    },
    currentBookingFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    cancelationReasonRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.findDriver = '';
    },
    cancelationReasonSuccess(state, action) {
      state.profile_status = action.type;
      state.cancelReasonList = action.payload;
      state.isLoading = false;
    },
    cancelationReasonFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    cancelationRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.findDriver = '';
    },
    cancelationSuccess(state, action) {
      state.profile_status = action.type;
      state.waitingForDriverActivation = false;
      // state.cancelReasonList = action.payload;
      state.isLoading = false;
    },
    cancelationFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    myRideRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.findDriver = '';
    },
    myRideSuccess(state, action) {
      state.profile_status = action.type;
      state.myRides = action.payload;
      state.isLoading = false;
    },
    myRideFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    walletCreditRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    walletCreditSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    walletCreditFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    walletHistoryRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    walletHistorySuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.walletHistory = action?.payload;
    },
    walletHistoryFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    slugDataRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.slugHeader = action.payload.header;
    },
    slugDataSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.slugData = action?.payload;
    },
    slugDataFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    getNotificationListRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
      state.notificationList = [];
    },
    getNotificationListSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.notificationList = action?.payload;
    },
    getNotificationListFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    deleteNotificationRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    deleteNotificationSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    deleteNotificationFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    addRatingReviewRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    addRatingReviewSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    addRatingReviewFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    guestUserDataUpdate(state, action) {
      state.guestData = action.payload;
    },

    savedAddressRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    savedAddressSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    savedAddressFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    editAddressRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    editAddressSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    editAddressFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    getAddressRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getAddressSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.savedAddresses = action?.payload;
    },
    getAddressFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    walletOrderIdCreateRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    walletOrderIdCreateSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.walletRequest = action?.payload;
    },
    walletOrderIdCreateFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    walletUpdateRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    walletUpdateSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    walletUpdateFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    chooseCarUpdate(state, action) {
      state.chooseCar = action?.payload?.data;
    },

    updatePaymentMode(state, action) {
      state.paymentMode = action?.payload?.option;
    },

    receivePaymentRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    receivePaymentSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    receivePaymentFailure(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },

    walletHistoryFilterRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    walletHistoryFilterSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.walletHistory = action?.payload;
    },
    walletHistoryFilterFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    sosListingRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    sosListingSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.sosListing = action?.payload;
    },
    sosListingFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    setRoomName(state, action) {
      state.roomName = action?.payload?.roomName;
    },

    updateChatRoomStatusRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    updateChatRoomStatusSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    updateChatRoomStatusFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    sendMessageRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    sendMessageSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    sendMessageFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    driverLocationUpdate(state, action) {
      state.driverLatitude = action?.payload?.latitude;
      state.driverLongitude = action?.payload?.longitude;
    },

    setDefaultLatLong(state, action) {
      state.latitude = action?.payload?.latitude;
      state.longitude = action?.payload?.longitude;
    },

    updateSkipFunction(state, action) {
      state.skipFunction = true;
    },

    reedemHistoryRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    reedemHistorySuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.reedemHistory = action?.payload;
    },
    reedemHistoryFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    getInvoiceRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getInvoiceSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.getInvoiceResponse = action?.payload;
    },
    getInvoiceFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    getServiceAreaCityListRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getServiceAreaCityListSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.serviceAreaList = action?.payload;
    },
    getServiceAreaCityListFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    getServiceAreaCityDataRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getServiceAreaCityDataSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.fullCityData = action?.payload;
    },
    getServiceAreaCityDataFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },

    updateGetCarList(state, action) {
      state.getCurrentFares = [];
    },

    getServiceAreaCityDataSearchRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    getServiceAreaCityDataSearchSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
      state.fullCityData = action?.payload;
    },
    getServiceAreaCityDataSearchFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },
    updateSliderDirectionRequest(state, action) {
      state.updateSliderDirection = action?.payload?.direction;
    },

    freeCallRequest(state, action) {
      state.profile_status = action.type;
      state.isLoading = true;
    },
    freeCallSuccess(state, action) {
      state.profile_status = action.type;
      state.isLoading = false;
    },
    freeCallFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  freeCallRequest,
  freeCallSuccess,
  freeCallFailure,

  updateSliderDirectionRequest,

  getServiceAreaCityDataSearchRequest,
  getServiceAreaCityDataSearchSuccess,
  getServiceAreaCityDataSearchFailure,

  updateGetCarList,

  getServiceAreaCityDataRequest,
  getServiceAreaCityDataSuccess,
  getServiceAreaCityDataFailure,

  getServiceAreaCityListRequest,
  getServiceAreaCityListSuccess,
  getServiceAreaCityListFailure,

  getInvoiceRequest,
  getInvoiceSuccess,
  getInvoiceFailure,

  reedemHistoryRequest,
  reedemHistorySuccess,
  reedemHistoryFailure,

  updateSkipFunction,

  setDefaultLatLong,

  driverLocationUpdate,

  sendMessageRequest,
  sendMessageSuccess,
  sendMessageFailure,

  updateChatRoomStatusRequest,
  updateChatRoomStatusSuccess,
  updateChatRoomStatusFailure,

  setRoomName,
  sosListingRequest,
  sosListingSuccess,
  sosListingFailure,

  walletHistoryFilterRequest,
  walletHistoryFilterSuccess,
  walletHistoryFilterFailure,

  receivePaymentRequest,
  receivePaymentSuccess,
  receivePaymentFailure,

  updatePaymentMode,

  chooseCarUpdate,

  walletUpdateRequest,
  walletUpdateSuccess,
  walletUpdateFailure,

  walletOrderIdCreateRequest,
  walletOrderIdCreateSuccess,
  walletOrderIdCreateFailure,

  getAddressRequest,
  getAddressSuccess,
  getAddressFailure,

  editAddressRequest,
  editAddressSuccess,
  editAddressFailure,

  savedAddressRequest,
  savedAddressSuccess,
  savedAddressFailure,

  guestUserDataUpdate,

  addRatingReviewRequest,
  addRatingReviewSuccess,
  addRatingReviewFailure,

  deleteNotificationRequest,
  deleteNotificationSuccess,
  deleteNotificationFailure,

  getNotificationListRequest,
  getNotificationListSuccess,
  getNotificationListFailure,

  slugDataRequest,
  slugDataSuccess,
  slugDataFailure,

  walletHistoryRequest,
  walletHistorySuccess,
  walletHistoryFailure,

  walletCreditRequest,
  walletCreditSuccess,
  walletCreditFailure,

  myRideRequest,
  myRideSuccess,
  myRideFailure,

  cancelationRequest,
  cancelationSuccess,
  cancelationFailure,

  cancelationReasonRequest,
  cancelationReasonSuccess,
  cancelationReasonFailure,

  currentBookingRequest,
  currentBookingSuccess,
  currentBookingFailure,

  findDriverUpdate,

  updateBookingRequest,
  updateBookingSuccess,
  updateBookingFailure,

  getBookingFareRequest,
  getBookingFareSuccess,
  getBookingFareFailure,

  tempuraryStoreAddress,
  getCurrentCabRequest,
  getCurrentCabSuccess,
  getCurrentCabFailure,

  getUserDetailRequest,
  getUserDetailSuccess,
  getUserDetailFailure,

  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,
} = ProfileSlice.actions;
export default ProfileSlice.reducer;
