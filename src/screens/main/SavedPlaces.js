import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import DraggableBottomSheet from '../../components/DraggableBottomSheet';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Modal from 'react-native-modal';
import {AvoidSoftInput} from 'react-native-avoid-softinput';
import {useFocusEffect} from '@react-navigation/native';
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import TextInputItem from '../../components/TextInputItem';
import {useDispatch, useSelector} from 'react-redux';
import {
  getAddressRequest,
  getBookingFareRequest,
  getUserDetailRequest,
  tempuraryStoreAddress,
} from '../../redux/reducer/ProfileReducer';
import MapView, {Marker} from 'react-native-maps';
import constants from '../../utils/helpers/constants';
import MyStatusBar from '../../utils/helpers/MyStatusBar';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import Geolocation from '@react-native-community/geolocation';
import Toast from '../../utils/helpers/Toast';
import _, {isEmpty} from 'lodash';
import axios from 'axios';
import Loader from '../../utils/helpers/Loader';
const SavedPlaces = () => {
  const dispatch = useDispatch();
  const postReducer = useSelector(state => state.ProfileReducer);
  const [tab, setTab] = useState(0);
  const [to, setTo] = useState('');
  const [from, setFrom] = useState(postReducer?.from_locaion);
  const [isModalVisible, setModalVisible] = useState(false);
  const [keyBoardAppear, setKeyBoardAppear] = useState(false);
  const [toLocations, setToLocations] = useState(
    postReducer?.to_locations?.length > 0
      ? postReducer?.to_locations
      : [{location: ''}],
  );
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [isPickup, setIsPickup] = useState(false);
  const [isDropOf, setIsDropOf] = useState(false);
  const [arrayIndex, setArrayIndex] = useState(0);
  const [locationList, setLocationList] = useState([]);
  const [currentLocation, setCurrentLocation] = useState({});
  // useEffect(() => {
  //   setTimeout(() => setModalVisible(true), 2000);
  // }, []);

  useFocusEffect(
    useCallback(() => {
      dispatch(
        getAddressRequest({
          type: 'save_address',
        }),
      );
      if (Platform.OS === 'android') {
        AvoidSoftInput.setAdjustNothing();
        AvoidSoftInput.setEnabled(true);
      }
      return () => {
        if (Platform.OS === 'android') {
          AvoidSoftInput.setEnabled(false);
          AvoidSoftInput.setAdjustResize();
        }
      };
    }, []),
  );

  useEffect(() => {
    // getLocation();
  }, []);

  const debounceData = useCallback(
    _.debounce(text => {
      getLocationData(text);
    }, 500),
    [],
  );

  const _onChangeText = text => {
    console.log(text);
    debounceData(text);
  };

  async function getLocationData(text) {
    console.log('FROM GET LOCATION: ', text);
    try {
      let response = await axios({
        method: 'GET',
        url: `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&language=en&components=country:in&key=${constants.GOOGLE_API_KEY}`,
      });

      if (response.data.status == 'OK') {
        console.log(response?.data?.predictions);
        console.log(response?.data?.geometry);
        setLocationList(response?.data?.predictions);
        //setFrom({...from, description: e});
        // setLocationData(response.data.predictions);  details?.geometry?.location
      } else {
        // setLocationData([]);
      }

      console.log(response);
    } catch (error) {
      console.log(error);
      // setLocationData([]);
    }
  }

  async function getAddress(item) {
    let place_id = item.place_id;
    try {
      let response = await axios({
        method: 'GET',
        url: `https://maps.googleapis.com/maps/api/place/details/json?placeid=${place_id}&key=${constants.GOOGLE_API_KEY}`,
      });
      console.log('response', response);

      if (response.data.status == 'OK') {
        // let _res = response?.data.results;
        const details = response.data.result.geometry.location;
        // setFrom({...data, ...details});
        // console.log(response);
        if (isPickup) {
          setFrom({...item, ...details});
          setIsPickup(false);
        }
        if (isDropOf) {
          var arr = [...toLocations];
          arr[arrayIndex].location = {
            ...item,
            ...details,
          };
          setToLocations(arr);
          setIsDropOf(false);
          setArrayIndex(0);
        }
      }
    } catch (error) {
      setLoader(false);

      console.log(error);
      return null;
    }
  }

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <Loader visible={postReducer?.isLoading} />
      <MyStatusBar />
      <TouchableOpacity
        style={{paddingHorizontal: normalize(20)}}
        onPress={() => {
          goBack();
        }}>
        <Image
          source={ICONS?.BackIcon}
          style={{height: normalize(15), width: normalize(15)}}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {/* <Image
        style={{
          height: normalize(50),
          width: normalize(30),
          resizeMode: 'contain',
          alignSelf: 'center',
          marginTop: '20%',
        }}
        source={ICONS.RedPin}
      /> */}

      <KeyboardAvoidingView style={styles.fa}>
        <Text
          style={{
            fontSize: normalize(16),
            marginTop: normalize(10),
            fontFamily: FONTS?.Bold,
            color: COLORS?.light_green,
          }}
          onPress={() => {
            navigate('AddNewPlace');
          }}>
          + Add a new place
        </Text>
      </KeyboardAvoidingView>
      <FlatList
        style={{marginHorizontal: normalize(22)}}
        data={postReducer?.savedAddresses?.saved_addresses}
        renderItem={({item, index}) => {
          return (
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottomWidth: normalize(1),
                paddingVertical: normalize(5),
              }}
              onPress={() => {
                navigate('EditNewPlace', {item: item});
              }}>
              <View>
                <Text
                  style={{fontFamily: FONTS?.Bold, fontSize: normalize(13)}}>
                  {item?.name}
                </Text>
                <Text
                  style={{fontFamily: FONTS?.Regular, fontSize: normalize(12)}}>
                  {item?.address?.description}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default SavedPlaces;

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  dashLine: {
    height: normalize(45),
    borderWidth: normalize(1),
    borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
  },
  pin: {
    height: normalize(21),
    width: normalize(21),
    resizeMode: 'contain',
  },
  tabCon: {
    backgroundColor: COLORS.white,
    height: normalize(45),
    width: '86%',
    alignSelf: 'center',
    borderRadius: normalize(5),
    marginTop: normalize(35),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: normalize(22),
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.inactiveTab,
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    width: normalize(200),
    height: normalize(40),
    alignItems: 'center',
  },
  crossicon: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
    marginLeft: normalize(10),
  },
  line: {
    width: '85%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginBottom: normalize(10),
    marginTop: normalize(8),
  },
  srcCon: {
    height: normalize(25),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtn: {
    width: '50%',
    height: '100%',
    borderRadius: normalize(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  crntBtn: {
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: Dimensions.get('window').height * 0.45,
  },
  crntIcon: {
    height: normalize(47),
    width: normalize(47),
    resizeMode: 'contain',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
    textAlign: 'center',
  },
  txtBB: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: '#262628',
    textAlign: 'center',
  },
  gifticon: {
    height: normalize(104),
    width: normalize(203),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: normalize(15),
  },
  modalcon: {flex: 1, justifyContent: 'flex-end', alignItems: 'center'},
  viewCon: {
    height: '60%',
    width: Dimensions.get('window').width,
    backgroundColor: COLORS.white,
    bottom: normalize(-20),
    borderTopRightRadius: normalize(16),
    borderTopLeftRadius: normalize(16),
    paddingTop: normalize(20),
  },
  btn: {
    height: normalize(40),
    width: '70%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(5),
  },
});

const styless = StyleSheet.create({
  centeredView: {
    maxHeight:
      Platform.OS == 'ios'
        ? Dimensions?.get('window')?.height / 2.2
        : Dimensions?.get('window')?.height / 2,
    width: '100%',
    paddingTop: 10,
    // paddingHorizontal: 30,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopEndRadius: 20,
  },
  modalView: {
    paddingHorizontal: 20,
    paddingTop: 20,
    // margin: 20,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    //   textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    //   textAlign: "center"
  },
});
