import {
  Dimensions,
  Image,
  ImageBackground,
  PermissionsAndroid,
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
  FlatList,
  Linking,
  Keyboard,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import DraggableBottomSheet from '../../components/DraggableBottomSheet';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Modal from 'react-native-modal';
import {AvoidSoftInput} from 'react-native-avoid-softinput';
import {useFocusEffect} from '@react-navigation/native';
import {navigate} from '../../utils/helpers/RootNaivgation';
import TextInputItem from '../../components/TextInputItem';
import {useDispatch, useSelector} from 'react-redux';
import {
  cancelationReasonRequest,
  cancelationRequest,
  chooseCarUpdate,
  currentBookingRequest,
  driverLocationUpdate,
  freeCallRequest,
  getCurrentCabRequest,
  getServiceAreaCityDataRequest,
  getServiceAreaCityListRequest,
  getUserDetailRequest,
  guestUserDataUpdate,
  receivePaymentRequest,
  sosListingRequest,
  tempuraryStoreAddress,
  updateBookingRequest,
} from '../../redux/reducer/ProfileReducer';
import MapView, {Animated, Marker} from 'react-native-maps';
import constants from '../../utils/helpers/constants';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import MapViewDirections from 'react-native-maps-directions';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import moment from 'moment';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';
import DatePicker from 'react-native-date-picker';
import RazorpayCheckout from 'react-native-razorpay';
import firestore from '@react-native-firebase/firestore';
import {isPointInPolygon} from 'geolib';

var status = '';
const Home = () => {
  const inputRef = useRef();
  const markerRef = useRef();
  const mapRef = useRef();
  const dispatch = useDispatch();
  const [tab, setTab] = useState(0);
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [keyBoardAppear, setKeyBoardAppear] = useState(false);
  const [beforeCancelModal, setBeforCancelModal] = useState(false);
  // const [direction, setDirection] = useState('direction down');
  const [timing, setTiming] = useState(300);
  const [latitude, setLatitude] = useState(
    postReducer?.latitude != null ? postReducer?.latitude : 22.5703741,
  );
  const [longitude, setLongitude] = useState(
    postReducer?.longitude != null ? postReducer?.longitude : 88.31492589999999,
  );
  const [latitudeChange, setLatitudeChange] = useState(
    postReducer?.latitude != null ? postReducer?.latitude : 22.5703741,
  );
  const [longitudeChange, setLongitudeChange] = useState(
    postReducer?.longitude != null ? postReducer?.longitude : 88.31492589999999,
  );
  const [nearbyTime, setNearbyTime] = useState(-1);
  const postReducer = useSelector(state => state.ProfileReducer);
  const [nearestCarIndex, setNearestCarIndex] = useState(0);
  const [chooseCar, setChooseCar] = useState('');
  const [deductAmount, setDeductAmount] = useState(0);
  const [toLocations, setToLocations] = useState(
    postReducer?.to_locations?.length > 0
      ? postReducer?.to_locations
      : [{location: ''}],
  );
  const [show, setShow] = useState(false);
  const [des, setDes] = useState('');
  const [reason, setReason] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhoneNumber, setGuestPhoneNumber] = useState('');
  const [carDistance, setCarDistance] = useState(1);
  const [scheduleTime, setScheduleTime] = useState(new Date());
  const [scheduleTimeFlag, setScheduleTimeFlag] = useState(null);
  const [scheduleDate, setScheduleDate] = useState(new Date());
  const [scheduleDateFlag, setScheduleDateFlag] = useState(false);
  const [scheduledFlag, setScheduledFlag] = useState(false);
  const [sosFlag, setSosFlag] = useState(false);
  const [angle, setAngle] = useState('0');
  const [cancelType, setCancelType] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [isInsideTheCity, setIsInsideTheCity] = useState(false);
  const [heading, setHeading] = useState(0);
  const [temporarystorecurrentlocation, setTemporaryStoreCurrentLocation] =
    useState('');
  if (status == '' || status != postReducer?.profile_status) {
    switch (postReducer?.profile_status) {
      case 'Profile/getCurrentCabRequest':
        status = postReducer?.profile_status;
        break;
      case 'Profile/getCurrentCabSuccess':
        status = postReducer?.profile_status;
        postReducer?.getCurrentCab?.forEach((element, index) => {
          nearestDriver({lat: latitude, lng: longitude}, element, index);
        });
        break;

      case 'Profile/currentBookingRequest':
        status = postReducer?.profile_status;
        break;
      case 'Profile/currentBookingSuccess':
        status = postReducer?.profile_status;
        // if()
        break;
      case 'Profile/getServiceAreaCityDataRequest':
        status = postReducer?.profile_status;
        break;
      case 'Profile/getServiceAreaCityDataSuccess':
        status = postReducer?.profile_status;
        const isInside = isPointInPolygon(
          {latitude: latitudeChange, longitude: longitudeChange},
          postReducer?.fullCityData?.data,
        );

        if (isInside) {
          console.log('User is inside the polygon');
          setIsInsideTheCity(true);
          dispatch(tempuraryStoreAddress(temporarystorecurrentlocation));
          break;
        } else {
          console.log('User is outside the polygon');
          setIsInsideTheCity(false);
        }
        break;
    }
  }
  // useEffect(() => {
  //   if (Platform.OS === 'android') {
  //     if (markerRef.current) {
  //       markerRef.current.animateMarkerToCoordinate(
  //         {latitude, longitude},
  //         2000,
  //       ); // Duration between points
  //     }
  //   } else {
  //     coordinate
  //       .timing({
  //         ...{latitude, longitude},
  //         latitudeDelta: 0.4,
  //         longitudeDelta: 0.4,
  //       })
  //       .start();
  //   }

  //   if (mapRef.current && longitudeChange && latitudeChange) {
  //     mapRef.current.animateToRegion(
  //       {
  //         latitude: latitudeChange,
  //         longitude: longitudeChange,
  //         latitudeDelta: 0.005,
  //         longitudeDelta: 0.0021,
  //         // latitudeDelta: 0.4,
  //         // longitudeDelta: 0.4,
  //       },
  //       2000,
  //     );
  //   }
  // }, [latitudeChange, longitudeChange]);
  const nearestCarDistence = (pickupLocation, destination, index = 0) => {
    console.log(
      'PICKUP LOCATION, DESTINATION LOCATION: ',
      pickupLocation,
      destination,
    );
    axios
      .get(
        `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${pickupLocation?.lat},${pickupLocation?.lng}&destinations=${destination?.lat},${destination.lng}&key=${constants.GOOGLE_API_KEY}`,
      )
      .then(res => {
        console.log(
          'res======>',
          res?.data.rows?.[0]?.elements?.[0]?.distance?.value,
        );

        res.data.rows?.[0]?.elements?.[0]?.distance?.value / 1000;
        return res?.data.rows?.[0]?.elements?.[0]?.distance?.value / 1000;
      })
      .catch(err => {
        console.log(err);
      });
  };

  useFocusEffect(
    useCallback(() => {
      console.log('11111111111::::', postReducer?.getCurrentFares?.length);
      if (Platform.OS === 'android') {
        AvoidSoftInput.setAdjustNothing();
        AvoidSoftInput.setEnabled(true);
      }
      setToLocations(
        postReducer?.to_locations?.length > 0
          ? postReducer?.to_locations
          : [{location: ''}],
      );
      postReducer?.getCurrentCab?.forEach((element, index) => {
        nearestDriver({lat: latitude, lng: longitude}, element, index);
      });
      if (postReducer?.getCurrentFares?.length > 0) {
        var distance = 0;
        setChooseCar(postReducer?.getCurrentFares?.[0]);
        postReducer?.to_locations?.forEach((element, index) => {
          console.log(
            'INDEX VALUE FROM CAB ORBIT: ',
            index,
            postReducer?.to_locations?.length,
          );
          if (index == 0) {
            axios
              .get(
                `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${postReducer?.from_locaion?.lat},${postReducer?.from_locaion?.lng}&destinations=${element?.location?.lat},${element?.location?.lng}&key=${constants.GOOGLE_API_KEY}`,
              )
              .then(res => {
                console.log(
                  'res======>',
                  res?.data.rows?.[0]?.elements?.[0]?.distance?.value,
                );
                distance +=
                  res?.data.rows?.[0]?.elements?.[0]?.distance?.value / 1000;
                console.log('DISTANCE1 ::', distance);
                setCarDistance(distance);
              })
              .catch(err => {
                console.log(err);
              });
          } else {
            axios
              .get(
                `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${
                  postReducer?.to_locations[index - 1]?.location?.lat
                },${
                  postReducer?.to_locations[index - 1]?.location?.lng
                }&destinations=${element?.location?.lat},${
                  element?.location?.lng
                }&key=${constants.GOOGLE_API_KEY}`,
              )
              .then(res => {
                console.log(
                  'res======>',
                  res?.data.rows?.[0]?.elements?.[0]?.distance?.value,
                );
                distance +=
                  res?.data.rows?.[0]?.elements?.[0]?.distance?.value / 1000;
                console.log('DISTANCE2::', distance);
                setCarDistance(distance);
              })
              .catch(err => {
                console.log(err);
              });
          }
        });
      }
      return () => {
        if (Platform.OS === 'android') {
          AvoidSoftInput.setEnabled(false);
          AvoidSoftInput.setAdjustResize();
        }
      };
    }, [postReducer?.getCurrentFares]),
  );

  useEffect(() => {
    console.log('Full reducer: ', postReducer);
    console.log('ENVIRONMENT FILE', isEmpty(postReducer?.latitude));
    if (isEmpty(postReducer?.latitude)) locAccess();
    else {
      onRegionChange({
        latitude: postReducer?.latitude,
        longitude: postReducer?.longitude,
      });
      setLatitude(postReducer?.latitude);
      setLongitude(postReducer?.longitude);
      setLatitudeChange(postReducer?.latitude);
      setLongitudeChange(postReducer?.longitude);
      dispatch(
        getCurrentCabRequest({
          lat: postReducer?.latitude,
          lng: postReducer?.longitude,
        }),
      );
    }
    // dispatch(getServiceAreaCityListRequest());
    dispatch(getUserDetailRequest());
    dispatch(cancelationReasonRequest());
    dispatch(sosListingRequest());
    dispatch(currentBookingRequest());
  }, []);

  // useEffect(() => {
  //   if (
  //     postReducer?.from_locaion != '' &&
  //     latitudeChange != postReducer?.from_locaion?.lat
  //   ) {
  //     setLatitudeChange(Number(postReducer?.from_locaion?.lat));
  //     setLongitudeChange(Number(postReducer?.from_locaion?.lng));
  //   }
  // }, []);

  useEffect(() => {
    if (postReducer?.currentBooking?.is_complete == 0) {
      const subscribe = firestore()
        .collection('liveTracking')
        .doc(String(postReducer?.currentBooking?.booking_id))
        .collection('path')
        .orderBy('createdAt', 'desc');
      subscribe.onSnapshot(querySnapshot => {
        if (querySnapshot != null) {
          console.log('Previous data 111: ', querySnapshot.docs?.[0]?._data);
          if (!isEmmpt(querySnapshot.docs?.[0]?._data?.latitude)) {
            setLatitudeChange(querySnapshot.docs?.[0]?._data?.latitude);
            setLatitude(querySnapshot.docs?.[0]?._data?.latitude);
            setAngle(querySnapshot.docs?.[0]?._data?.angle);
            setHeading(querySnapshot.docs?.[0]?._data?.angle);
          }
          if (!isEmmpt(querySnapshot.docs?.[0]?._data?.longitude)) {
            setLongitudeChange(querySnapshot.docs?.[0]?._data?.longitude);
            setLongitude(querySnapshot.docs?.[0]?._data?.longitude);
            setAngle(querySnapshot.docs?.[0]?._data?.angle);
            setHeading(querySnapshot.docs?.[0]?._data?.angle);
          }
          // let allmessage = querySnapshot.docs.map(item => {
          //   console.log('Previous data 1111111', item?._data);

          //   // setDriverUpdatedLocation({
          //   //   latitude: item._data?.latitude,
          //   //   longitude: item._data?.longitude,
          //   // });
          //   return {...item?._data};
          // });
          // console.log('All DATA MESSAGE', allmessage);
          // // setMessages(allmessage);
          // allmessage.forEach(item => {
          //   setLatitudeChange(item?.latitude);
          //   setLongitudeChange(item?.longitude);
          // });
        }
      });
      return () => subscribe;
    }
  }, [postReducer?.currentBooking]);
  // console.log('Previous data 222222222', driverUpdatedLocation);
  // console.log('VALUES ARE guihjiohgyugiuhy', toLocations[0].lat);
  function locAccess() {
    try {
      if (Platform.OS === 'android') {
        (async function () {
          console.log('Try to call');
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          );
          console.log(
            'Permission Response: ',
            PermissionsAndroid.RESULTS.GRANTED,
            granted,
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            getLocation(); // location for android
            //   getLocationforIOS();
          } else {
            console.log('Execute here');
          }
          //setLoading(false);
          //setHasLocationPermission(false);
          //}
        })();
      } else {
        getLocationforIOS(); // location for IOS
      }
    } catch (err) {
      console.log('Catch: ', err);
      //setLoading(false);
      //console.log(err);
    }
  }

  async function getLocation() {
    await Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position?.coords?.latitude);
        setLatitude(position?.coords?.latitude);
        setLongitude(position?.coords?.longitude);
        setLatitudeChange(position?.coords?.latitude);
        setLongitudeChange(position?.coords?.longitude);
        dispatch(
          getCurrentCabRequest({
            lat: position?.coords?.latitude,
            lng: position?.coords?.longitude,
          }),
        );

        onRegionChange(position?.coords);
      },
      error => {
        console.log('Error: ', error);
      },
      {
        enableHighAccuracy: false,
        timeout: 20000,
        maximumAge: 3600000,
      },
    );
  }

  function getLocationforIOS() {
    console.log('Calling here');
    Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position);
        // getAddressFromCoordinates(
        //   position?.coords?.latitude,
        //   position?.coords?.longitude,
        // );
      },
      error => {
        console.log(error);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 3600000,
      },
    );
  }

  function nearestDriver(pickupLocation, destination, index = 0) {
    axios
      .get(
        `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${pickupLocation?.lat},${pickupLocation?.lng}&destinations=${destination?.lat},${destination.lng}&key=${constants.GOOGLE_API_KEY}`,
      )
      .then(res => {
        console.log('res======>', res);

        // let distance =
        //   res.data.rows?.[0]?.elements?.[0]?.distance?.value / 1000;
        let time =
          res.data.rows?.[0]?.elements?.[0]?.duration?.value != undefined
            ? res.data.rows?.[0]?.elements?.[0]?.duration?.value / 60
            : 0;
        console.log('typeof====>', typeof nearbyTime, typeof time, time);
        if (nearbyTime == -1 || nearbyTime >= time) {
          setNearbyTime(Math.floor(time));
          setNearestCarIndex(index);
        }
        console.log('time====>', time);
        //console.log('response from google', res, time, distance);
      })
      .catch(err => {
        console.log(err);
      });
  }

  const RudderSDKCallFunction = async () => {
    const rudderContext = await rudderClient.getRudderContext();
    console.log('Traits are : ' + JSON.stringify(rudderContext.traits));
  };

  const onRegionChange = region => {
    console.log('CALLING TO ON REGION CHANGE');
    console.log('res', region);
    getFullAddress(region);
  };
  const getFullAddress = coords => {
    console.log('cordsss', coords.latitude);

    axios
      .get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords.latitude},${coords.longitude}&key=${constants.GOOGLE_API_KEY}`,
      )
      .then(responseJson => {
        let loc = responseJson?.data?.results?.[0]?.formatted_address;
        console.log('user current location: ', loc);
        console.log('LOCATION ARRAY: ', responseJson?.data);
        var current = {
          lat: coords.latitude,
          lng: coords.longitude,
          description: loc,
          city: responseJson?.data?.results?.[0]?.address_components?.find(
            addressComponent =>
              addressComponent.types.includes('administrative_area_level_1'),
          )?.long_name,
        };

        setCurrentCity(
          responseJson?.data?.results?.[0]?.address_components?.find(
            addressComponent =>
              addressComponent.types.includes('administrative_area_level_1'),
          )?.long_name,
        );
        var locality =
          responseJson?.data?.results?.[0]?.address_components?.find(
            addressComponent =>
              addressComponent.types.includes('administrative_area_level_1'),
          )?.long_name;

        console.log(
          'CURRENT LOCATION IN GET FULL ADDRESS: ',
          locality,
          postReducer?.getCurrentFares?.length == 0 &&
            (isEmpty(postReducer?.currentBooking?.booking_id) ||
              postReducer?.currentBooking?.is_complete == 1),
        );
        if (
          postReducer?.getCurrentFares?.length == 0 &&
          (isEmpty(postReducer?.currentBooking?.booking_id) ||
            postReducer?.currentBooking?.is_complete == 1)
        ) {
          console.log('UNDER IF STATEMENT');
          setTemporaryStoreCurrentLocation({
            pickup: current,
            drop: toLocations,
          });

          setLatitudeChange(coords.latitude);
          setLongitudeChange(coords.longitude);
          setLatitude(coords?.latitude);
          setLongitude(coords?.longitude);

          var requestJSON = {
            lat: coords.latitude,
            lng: coords?.longitude,
            stateId: locality,
          };
          console.log('UNDER IF STATEMENT: ', requestJSON);
          dispatch(getServiceAreaCityDataRequest(requestJSON));
        }
        // setDefaultLoc(loc);
        // setGeoLocation(coords);
        // dispatch(setMyLocAddress(loc));
        // dispatch(userDefaultCoords(coords));
      })
      .catch(err => console.log('cordsss err', err));
  };

  useEffect(() => {
    if (Platform.OS === 'android') {
      if (markerRef.current) {
        markerRef.current.animateMarkerToCoordinate(
          {latitude, longitude},
          2000,
        ); // Duration between points
      }
    } else {
      coordinate
        .timing({
          ...{latitude, longitude},
          latitudeDelta: 0.4,
          longitudeDelta: 0.4,
        })
        .start();
    }

    if (mapRef.current && latitudeChange && latitudeChange) {
      mapRef.current.animateToRegion(
        {
          latitude: latitudeChange,
          longitude: longitudeChange,
          latitudeDelta: 0.005,
          longitudeDelta: 0.0021,
          // latitudeDelta: 0.4,
          // longitudeDelta: 0.4,
        },
        2000,
      );
    }
  }, [latitudeChange, longitudeChange]);

  const renderMap = () => {
    return (
      <>
        <MapView
          ref={mapRef}
          style={styles.map}
          rotateEnabled={false}
          showsUserLocation={true}
          showsMyLocationButton
          showsIndoorLevelPicker={false}
          followsUserLocation
          showsTraffic
          onStartShouldSetResponderCapture={item => {
            console.log(item);
          }}
          showsCompass={true}
          scrollEnabled={true}
          zoomTapEnabled={true}
          zoomEnabled={true}
          pitchEnabled={true}
          onRegionChangeComplete={(region, gesture) => {
            if (Platform.OS === 'android') {
              if (gesture.isGesture) {
                onRegionChange(region);
              }
            } else {
              onRegionChange(region);
            }
          }}
          // mapType="terrain"
          // onRegionChangeComplete={e => {
          //   onRegionChange(e);
          // }}
          region={{
            latitude: postReducer?.from_locaion?.lat
              ? postReducer?.from_locaion?.lat
              : latitudeChange
              ? latitudeChange
              : 0,
            longitude: postReducer?.from_locaion?.lng
              ? postReducer?.from_locaion?.lng
              : longitudeChange
              ? longitudeChange
              : 0,
            latitudeDelta: 0.005,
            longitudeDelta: 0.0021,
          }}>
          {((isEmpty(postReducer?.currentBooking?.booking_id) &&
            postReducer?.getCurrentFares?.length > 0) ||
            postReducer?.currentBooking?.is_complete == 1) &&
            toLocations?.length > 0 &&
            postReducer?.getCurrentFares?.length > 0 && (
              <Marker
                anchor={{x: 0.5, y: 0.5}}
                coordinate={{
                  latitude: latitudeChange,
                  longitude: longitudeChange,
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421,
                }}>
                <Image
                  source={ICONS.RedPin}
                  style={{
                    height: normalize(45),
                    width: normalize(45),
                    resizeMode: 'contain',
                  }}
                  resizeMode="contain"
                />
              </Marker>
            )}

          {isEmpty(postReducer?.currentBooking?.booking_id) ||
            (postReducer?.getCurrentFares?.length > 0 &&
              postReducer?.currentBooking?.is_complete == 1 &&
              postReducer?.getCurrentCab?.map((direction, index) => {
                console.log(direction);
                return (
                  <Marker
                    anchor={{x: 0, y: 0}}
                    coordinate={{
                      latitude: Number(direction?.lat),
                      longitude: Number(direction?.lng),
                      // latitudeDelta: 0.0922,
                      // longitudeDelta: 0.0421,
                    }}>
                    <Image
                      source={{uri: direction?.img}}
                      style={{
                        height: normalize(30),
                        width: normalize(30),
                      }}
                      resizeMode="contain"
                    />
                  </Marker>
                );
              }))}

          {!isEmpty(postReducer?.currentBooking?.booking_id) &&
            postReducer?.currentBooking?.is_complete != 0 &&
            postReducer?.getCurrentFares?.length > 0 &&
            toLocations?.map((direction, index) => {
              console.log(direction?.location?.lat);
              return (
                <Marker
                  key={index}
                  coordinate={{
                    latitude: direction?.location?.lat
                      ? direction?.location?.lat
                      : 0,
                    longitude: direction?.location?.lng
                      ? direction?.location?.lng
                      : 0,
                    // latitudeDelta: 0.0922,
                    // longitudeDelta: 0.0421,
                  }}
                  title={'Stop ' + (Number(index) + 1)}
                  description={'Location given by you'}>
                  <TouchableOpacity>
                    <Image
                      // source={{uri: postReducer?.currentBooking?.vehicle_icon}}
                      source={ICONS?.RedPin}
                      style={{
                        height: normalize(25),
                        width: normalize(25),
                        tintColor: COLORS?.light_green,
                        resizeMode: 'contain',
                      }}
                    />
                  </TouchableOpacity>
                </Marker>
              );
            })}
          {!isEmpty(postReducer?.currentBooking?.booking_id) &&
            postReducer?.currentBooking?.is_complete == 0 &&
            postReducer?.currentBooking?.to_address?.map((direction, index) => {
              return (
                <Marker
                  key={index}
                  coordinate={{
                    latitude: direction?.lat ? Number(direction?.lat) : 0,
                    longitude: direction?.long ? Number(direction?.long) : 0,
                    // latitudeDelta: 0.0922,
                    // longitudeDelta: 0.0421,
                  }}
                  title={'Stop ' + (Number(index) + 1)}
                  description={'Location given by you'}>
                  <TouchableOpacity
                    onPress={() => {
                      // navigate('SearchAddress');
                    }}>
                    <Image
                      source={ICONS.RedPin}
                      // source={{uri: postReducer?.currentBooking?.vehicle_icon}}
                      style={{
                        height: normalize(25),
                        width: normalize(25),
                        tintColor: COLORS?.light_green,
                        resizeMode: 'contain',
                      }}
                    />
                  </TouchableOpacity>
                </Marker>
              );
            })}

          {!isEmpty(postReducer?.currentBooking?.uuid) &&
          postReducer?.currentBooking?.is_complete == 0 ? (
            <Marker.Animated
              anchor={{x: 0.5, y: 0.5}}
              ref={markerRef}
              rotation={heading - 285}
              flat={true}
              coordinate={{
                latitude: postReducer?.from_locaion?.lat
                  ? parseFloat(postReducer?.from_locaion?.lat)
                  : latitudeChange
                  ? parseFloat(latitudeChange)
                  : 0,
                longitude: postReducer?.from_locaion?.lng
                  ? parseFloat(postReducer?.from_locaion?.lng)
                  : longitudeChange
                  ? parseFloat(longitudeChange)
                  : 0,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}>
              <Image
                // source={ICONS.RedPin}
                source={{uri: postReducer?.currentBooking?.vehicle_icon}}
                style={{
                  height: normalize(40),
                  width: normalize(40),
                  transform: [{rotate: `${angle - 100}deg`}],
                }}
                resizeMode="contain"
              />
            </Marker.Animated>
          ) : null}
          {!postReducer?.waitingForDriverActivation &&
          !isEmpty(postReducer?.currentBooking?.uuid) &&
          postReducer?.currentBooking?.is_complete == 0 ? (
            <>
              <MapViewDirections
                origin={{
                  latitude: parseFloat(latitudeChange),
                  longitude: parseFloat(longitudeChange),
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421,
                }}
                destination={{
                  latitude: postReducer?.currentBooking?.from_address?.lat
                    ? Number(postReducer?.currentBooking?.from_address?.lat)
                    : latitudeChange,
                  longitude: postReducer?.currentBooking?.from_address?.lat
                    ? Number(postReducer?.currentBooking?.from_address?.long)
                    : longitudeChange,
                }}
                apikey={constants.GOOGLE_API_KEY}
                strokeWidth={3}
                strokeColor="red"
              />
            </>
          ) : null}

          {isEmpty(postReducer?.currentBooking?.booking_id) &&
            postReducer?.getCurrentFares?.length > 0 && (
              <>
                <MapViewDirections
                  origin={{
                    latitude: postReducer?.from_locaion?.lat
                      ? parseFloat(postReducer?.from_locaion?.lat)
                      : latitudeChange
                      ? parseFloat(latitudeChange)
                      : 0,
                    longitude: postReducer?.from_locaion?.lng
                      ? parseFloat(postReducer?.from_locaion?.lng)
                      : longitudeChange
                      ? parseFloat(longitudeChange)
                      : 0,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                  }}
                  destination={{
                    latitude: Number(toLocations[0].location.lat), //   parseFloat(22.5703741),
                    longitude: Number(toLocations[0].location.lng), //   parseFloat(88.31492589999999),
                  }}
                  apikey={constants.GOOGLE_API_KEY}
                  strokeWidth={5}
                  strokeColor="black"
                />
                {toLocations?.length > 1 ? (
                  <MapViewDirections
                    origin={{
                      latitude: Number(toLocations[0].location.lat),
                      longitude: Number(toLocations[0].location.lng),
                    }}
                    destination={{
                      latitude: Number(toLocations[1].location.lat)
                        ? Number(toLocations[1].location.lat)
                        : 0,
                      longitude: Number(toLocations[1].location.lng)
                        ? Number(toLocations[1].location.lng)
                        : 0,
                    }}
                    apikey={constants.GOOGLE_API_KEY}
                    strokeWidth={3}
                    strokeColor="black"
                  />
                ) : null}
              </>
            )}
          {!isEmpty(postReducer?.currentBooking?.booking_id) &&
            postReducer?.currentBooking?.is_complete != 0 &&
            postReducer?.getCurrentFares?.length > 0 && (
              <>
                <MapViewDirections
                  origin={{
                    latitude: postReducer?.from_locaion?.lat
                      ? parseFloat(postReducer?.from_locaion?.lat)
                      : latitudeChange
                      ? parseFloat(latitudeChange)
                      : 0,
                    longitude: postReducer?.from_locaion?.lng
                      ? parseFloat(postReducer?.from_locaion?.lng)
                      : longitudeChange
                      ? parseFloat(longitudeChange)
                      : 0,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                  }}
                  destination={{
                    latitude: Number(toLocations[0].location.lat), //   parseFloat(22.5703741),
                    longitude: Number(toLocations[0].location.lng), //   parseFloat(88.31492589999999),
                  }}
                  apikey={constants.GOOGLE_API_KEY}
                  strokeWidth={5}
                  strokeColor="black"
                />
                {toLocations?.length > 1 ? (
                  <MapViewDirections
                    origin={{
                      latitude: Number(toLocations[0].location.lat),
                      longitude: Number(toLocations[0].location.lng),
                    }}
                    destination={{
                      latitude: Number(toLocations[1].location.lat)
                        ? Number(toLocations[1].location.lat)
                        : 0,
                      longitude: Number(toLocations[1].location.lng)
                        ? Number(toLocations[1].location.lng)
                        : 0,
                    }}
                    apikey={constants.GOOGLE_API_KEY}
                    strokeWidth={5}
                    strokeColor="black"
                  />
                ) : null}
              </>
            )}
          {!isEmpty(postReducer?.currentBooking?.booking_id) &&
            postReducer?.currentBooking?.is_complete == 0 && (
              <>
                <MapViewDirections
                  origin={{
                    latitude: Number(
                      postReducer?.currentBooking?.from_address?.lat,
                    ),
                    longitude: Number(
                      postReducer?.currentBooking?.from_address?.long,
                    ),
                  }}
                  destination={{
                    latitude: Number(
                      postReducer?.currentBooking?.to_address?.[0]?.lat,
                    ), //   parseFloat(22.5703741),
                    longitude: Number(
                      postReducer?.currentBooking?.to_address?.[0]?.long,
                    ), //   parseFloat(88.31492589999999),
                  }}
                  apikey={constants.GOOGLE_API_KEY}
                  strokeWidth={5}
                  strokeColor="black"
                />
                {postReducer?.currentBooking?.to_address?.length > 1 ? (
                  <MapViewDirections
                    origin={{
                      latitude: Number(
                        postReducer?.currentBooking?.to_address?.[0]?.lat,
                      ),
                      longitude: Number(
                        postReducer?.currentBooking?.to_address?.[0]?.long,
                      ),
                    }}
                    destination={{
                      latitude: Number(
                        postReducer?.currentBooking?.to_address?.[1]?.lat,
                      )
                        ? Number(
                            postReducer?.currentBooking?.to_address?.[1]?.lat,
                          )
                        : 0,
                      longitude: Number(
                        postReducer?.currentBooking?.to_address?.[1]?.long,
                      )
                        ? Number(
                            postReducer?.currentBooking?.to_address?.[1]?.long,
                          )
                        : 0,
                    }}
                    apikey={constants.GOOGLE_API_KEY}
                    strokeWidth={5}
                    strokeColor="black"
                  />
                ) : null}
              </>
            )}
        </MapView>
        {(isEmpty(postReducer?.currentBooking?.booking_id) &&
          postReducer?.getCurrentFares?.length == 0) ||
        (postReducer?.currentBooking?.is_complete == 1 &&
          postReducer?.getCurrentFares?.length == 0) ? (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              top: Dimensions?.get('window')?.height / 5,
              left: Dimensions?.get('window')?.width / 2 - 12,
            }}>
            <View
              style={{
                height: normalize(22),
                width: normalize(22),
                borderRadius: normalize(11),
                backgroundColor: COLORS?.red,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Image
                source={{uri: postReducer?.getUserDetailRes?.profile_picture}}
                style={{
                  height: normalize(20),
                  width: normalize(20),
                  borderRadius: normalize(10),
                }}
              />
            </View>
            <View
              style={{
                height: normalize(15),
                width: normalize(2),
                backgroundColor: COLORS?.red,
              }}
            />
          </View>
        ) : // <Image
        //   source={ICONS.RedPin}
        //   style={{
        //     height: normalize(45),
        //     width: normalize(45),
        //     resizeMode: 'contain',
        //     position: 'absolute',
        //     top: Dimensions?.get('window')?.height / 4.7,
        //     left: Dimensions?.get('window')?.width / 2 - 30,
        //   }}
        //   resizeMode="contain"
        // />
        null}
        <TouchableOpacity
          style={{
            position: 'absolute',
            height: normalize(40),
            width: normalize(40),
            borderRadius: normalize(20),
            backgroundColor: COLORS?.red,
            top: Dimensions?.get('window')?.height * 0.4,
            right: normalize(10),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => {
            setSosFlag(true);
          }}>
          <Text style={{color: COLORS?.white}}>SOS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            position: 'absolute',
            height: normalize(40),
            width: normalize(40),
            borderRadius: normalize(5),
            backgroundColor: COLORS?.white,
            top: Dimensions?.get('window')?.height * 0.4,
            left: normalize(10),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => {
            getLocation();
          }}>
          <Image
            source={ICONS?.CurrentLocation}
            style={{
              height: normalize(40),
              width: normalize(40),
              alignSelf: 'center',
            }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </>
    );
  };
  const SendRequest = async () => {};
  function isEmmpt(item) {
    if (item == undefined || item == '' || item == null) return true;
    return false;
  }

  useEffect(() => {
    dispatch(currentBookingRequest());
  }, [postReducer?.findDriver]);

  useEffect(() => {
    if (
      postReducer?.currentBooking?.is_complete == 1 &&
      postReducer?.currentBooking?.status == 5 &&
      postReducer?.currentBooking?.bookings_reviews?.uuid == undefined
    ) {
      setToLocations([]);
      navigate('Rating', {item: postReducer?.currentBooking});

      dispatch(guestUserDataUpdate({}));
    }
  }, [postReducer?.currentBooking]);
  const [startingTime, setStartingTime] = useState(null);
  useEffect(() => {
    if (
      (!postReducer?.waitingForDriverActivation &&
        !isEmpty(postReducer?.currentBooking?.uuid) &&
        postReducer?.currentBooking?.is_complete != 1 &&
        isEmpty(postReducer?.currentBooking?.otp)) ||
      postReducer?.waitingForDriverActivation
    ) {
      if (timing > 0) {
        let currentTime = !isEmpty(postReducer?.currentBooking?.created_at)
          ? new Date(postReducer?.currentBooking?.created_at)
          : new Date(postReducer?.updateBooking?.created_at);
        currentTime.setMinutes(currentTime.getMinutes() + 5);
        setStartingTime(currentTime);
        setTimeout(() => {
          setTiming(timing - 1);
        }, 1000);
      } else {
        //Cancel Booking
        setTiming(500);
        dispatch(
          cancelationRequest({
            uuid:
              postReducer?.currentBooking?.uuid == undefined ||
              postReducer?.currentBooking?.is_complete == 1
                ? postReducer?.updateBooking?.uuid
                : postReducer?.currentBooking?.uuid,
            status: '7',
            reason_id: '',
            description: des,
            type: cancelType,
          }),
        );
      }
    }
  }, [
    postReducer?.currentBooking,
    timing,
    postReducer?.waitingForDriverActivation,
  ]);

  function isEmpty(item) {
    if (item == '' || item == undefined || item == null) {
      return true;
    }
    return false;
  }
  const SOSArrayList = [
    {
      title: 'Ambulance',
      contact: '101',
    },
    {
      title: 'Police',
      contact: '100',
    },
    {
      title: 'Cab Orbit',
      contact: '9903178228',
    },
    {
      title: 'Chat With Cab Orbit',
      contact: '',
      page: 'AdminChat',
    },
  ];
  function formatNumberToTwoDigits(num) {
    return num < 10 ? '0' + num : num.toString();
  }
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        marginTop: normalize(10),
      }}>
      {renderMap()}
      <Modal isVisible={sosFlag} onBackdropPress={() => setSosFlag(false)}>
        <View style={[styles.modalcon, {alignItems: 'flex-end'}]}>
          <View style={styles.modalView}>
            <FlatList
              data={postReducer?.sosListing}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => index.toString()}
              ItemSeparatorComponent={<View style={styles.line} />}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      if (item?.cantact != '') {
                        dispatch(
                          freeCallRequest({
                            from: postReducer?.getUserDetailRes?.mobile_number,
                            to: item?.cantact,
                          }),
                        );
                      } else {
                        navigate('AdminChat');
                      }
                      setSosFlag(false);
                    }}
                    style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image
                      source={
                        item?.cantact != '' ? ICONS?.Call : ICONS?.Message
                      }
                      style={{height: normalize(15), width: normalize(15)}}
                      resizeMode="contain"
                    />
                    <Text
                      style={{
                        fontFamily: FONTS.Regular,
                        fontSize: normalize(13),
                        color: COLORS.black,
                        marginVertical: normalize(5),
                        marginLeft: normalize(10),
                      }}>
                      {item?.option_name}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
      {postReducer?.getCurrentFares?.length == 0 &&
        (isEmmpt(postReducer?.currentBooking?.uuid) ||
          postReducer?.currentBooking?.is_complete == 1) && (
          <View style={styles.tabCon}>
            <TouchableOpacity
              style={{
                ...styles.tabBtn,
                backgroundColor: tab == 0 ? COLORS.yellow : COLORS.white,
              }}
              onPress={() => {
                setTab(0);
                setKeyBoardAppear(false);
              }}>
              <Text style={styles.txtRB14}>Ride For Me </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                ...styles.tabBtn,
                backgroundColor:
                  tab == 1 || tab == 2 ? COLORS.yellow : COLORS.white,
              }}
              onPress={() => {
                setTab(1);
                setKeyBoardAppear(true);
              }}>
              <Text style={styles.txtRB14}>Guest Ride</Text>
            </TouchableOpacity>
          </View>
        )}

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

      {/* <TouchableOpacity
        style={styles.crntBtn}
        onPress={() => navigate('ReserveTrip')}>
        <Image style={styles.crntIcon} source={ICONS.CurrentLocation} />
      </TouchableOpacity> */}

      <DraggableBottomSheet
        openClose={keyBoardAppear}
        childern={
          <>
            {postReducer?.getCurrentFares?.length == 0 &&
            !isInsideTheCity &&
            (isEmpty(postReducer?.currentBooking?.booking_id) ||
              postReducer?.currentBooking?.is_complete == 1) ? (
              <View style={{justifyContent: 'center', padding: normalize(10)}}>
                <Text
                  style={{
                    fontFamily: FONTS?.Bold,
                    fontSize: normalize(14),
                    color: COLORS?.dark_grey,
                    marginTop: normalize(15),
                  }}>
                  Sorry, We don't serve this location
                </Text>
                <Text
                  style={{
                    fontFamily: FONTS?.Regular,
                    fontSize: normalize(12),
                    color: COLORS?.black,
                    marginTop: normalize(5),
                  }}>
                  Our service is currently not available in {currentCity}
                </Text>
                <TouchableOpacity
                  style={{
                    backgroundColor: COLORS?.red,
                    padding: normalize(10),
                    marginTop: normalize(10),
                    borderRadius: normalize(15),
                    width: '90%',
                    alignSelf: 'center',
                    alignItems: 'center',
                  }}
                  onPress={() => {
                    navigate('SearchAddress');
                  }}>
                  <Text
                    style={{
                      color: COLORS?.white,
                      fontFamily: FONTS?.Medium,
                      fontSize: normalize(13),
                    }}>
                    Change Location
                  </Text>
                </TouchableOpacity>
              </View>
            ) : !isEmmpt(postReducer?.currentBooking?.status) &&
              postReducer?.currentBooking?.payment_mode == 'online' &&
              postReducer?.currentBooking?.transaction?.status_text ==
                'pending' &&
              postReducer?.currentBooking?.booking_logs?.[
                postReducer?.currentBooking?.booking_logs?.length - 1
              ]?.status == 5 ? (
              <View
                style={{
                  height: normalize(250),
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: COLORS?.black,
                    fontFamily: FONTS?.ExtraBold,
                    fontSize: normalize(16),
                    marginTop: normalize(50),
                  }}
                  onPress={() => {
                    // navigate('Rating');
                  }}>
                  You reached the destination.{' '}
                </Text>
                <View style={[styles.faj, {width: '100%'}]}>
                  <View style={styles.fa}>
                    <Image
                      style={styles.profilePic}
                      source={{
                        uri: postReducer?.currentBooking?.bookings
                          ?.profile_picture,
                      }}
                    />

                    <View style={{marginLeft: normalize(10)}}>
                      <Text style={[styles.txtM]}>
                        {postReducer?.currentBooking?.bookings?.user}
                      </Text>

                      <View style={styles.fa}>
                        <Text style={styles.txtRB10}>
                          {postReducer?.currentBooking?.bookings?.vechile_no}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.line} />

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: normalize(5),
                  }}>
                  <View style={{width: '50%', alignItems: 'center'}}>
                    <Image style={styles.carIcon} source={ICONS.Silhouette} />
                  </View>

                  <View style={{width: '50%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>PRICE</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.transaction?.amount == 0
                        ? 'Free ride'
                        : '₹' +
                          postReducer?.currentBooking?.transaction?.amount}
                    </Text>
                  </View>
                </View>

                <View style={[styles.faj, {marginTop: normalize(30)}]}>
                  <View
                    style={{
                      alignItems: 'center',
                    }}>
                    <Image style={styles.pin} source={ICONS.GreenPin} />
                    {postReducer?.currentBooking?.to_address?.map(item => {
                      return (
                        <>
                          <View style={styles.dashLine} />
                          <Image style={styles.pin} source={ICONS.RedPin} />
                        </>
                      );
                    })}
                  </View>

                  <View style={{width: '70%'}}>
                    <Text numberOfLines={2} style={styles.txtRG}>
                      {postReducer?.currentBooking?.from_address?.address}
                    </Text>
                    {postReducer?.currentBooking?.to_address?.map(item => {
                      return (
                        <>
                          <View style={styles.line} />

                          <Text numberOfLines={2} style={styles.txtRG}>
                            {item?.address}
                          </Text>
                        </>
                      );
                    })}
                  </View>
                </View>
                {postReducer?.currentBooking?.transaction?.status_text ==
                  'pending' &&
                postReducer?.currentBooking?.payment_mode == 'online' ? (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS?.light_green,
                      paddingHorizontal: normalize(20),
                      paddingVertical: normalize(7),
                      borderRadius: normalize(10),
                      marginTop: normalize(10),
                    }}
                    onPress={() => {
                      var options = {
                        description: 'Credits towards consultation',
                        // image: 'https://i.imgur.com/3g7nmJC.png',
                        currency: 'INR',
                        key: constants?.RAZOR_PAY_KEY, // Your api key
                        booking_id:
                          postReducer?.currentBooking?.transaction?.booking_id,
                        order_id:
                          postReducer?.currentBooking?.transaction?.order_id,
                        amount:
                          postReducer?.currentBooking?.transaction?.amount,
                        // name: 'foo',
                        prefill: {
                          email: postReducer?.getUserDetailRes?.email,
                          contact: postReducer?.getUserDetailRes?.mobile_number,
                          name: postReducer?.getUserDetailRes?.full_name,
                        },
                        theme: {color: COLORS?.yellow},
                      };
                      console.log(options);
                      RazorpayCheckout.open(options)
                        .then(data => {
                          console.log({
                            id: postReducer?.currentBooking?.transaction?.id,
                            order_id:
                              postReducer?.currentBooking?.transaction
                                ?.order_id,
                            amount:
                              postReducer?.currentBooking?.transaction?.amount,
                            response: JSON?.stringify(data),
                          });
                          IsInternetConnected()
                            .then(() => {
                              dispatch(
                                receivePaymentRequest({
                                  id: postReducer?.currentBooking?.transaction
                                    ?.id,
                                  booking_id: String(
                                    postReducer?.currentBooking?.transaction
                                      ?.booking_id,
                                  ),
                                  order_id:
                                    postReducer?.currentBooking?.transaction
                                      ?.order_id,
                                  amount:
                                    postReducer?.currentBooking?.transaction
                                      ?.amount,
                                  response: JSON?.stringify(data),
                                  payment_status: 1,
                                }),
                              );
                            })
                            .catch(() => {
                              Toast('Network connection error');
                            });
                          // alert(`Success: ${data.razorpay_payment_id}`);
                        })
                        .catch(error => {
                          // handle failure
                          // alert(`Error: ${error.code} | ${error.description}`);
                        });
                    }}>
                    <Text
                      style={{color: COLORS?.white, fontFamily: FONTS?.Bold}}>
                      Pay Now
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            ) : !isEmmpt(postReducer?.currentBooking?.status) &&
              ((postReducer?.currentBooking?.payment_mode == 'online' &&
                postReducer?.currentBooking?.transaction?.status_text ==
                  'pending') ||
                postReducer?.currentBooking?.booking_logs?.[
                  postReducer?.currentBooking?.booking_logs?.length - 1
                ]?.status == 4) ? (
              <View
                style={{
                  height: normalize(250),
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: COLORS?.black,
                    fontFamily: FONTS?.ExtraBold,
                    fontSize: normalize(16),
                    marginTop: normalize(50),
                  }}
                  onPress={() => {
                    // navigate('Rating');
                  }}>
                  Your ride has been started.{' '}
                </Text>
                <View style={[styles.faj, {width: '100%'}]}>
                  <View style={styles.fa}>
                    <Image
                      style={styles.profilePic}
                      source={{
                        uri: postReducer?.currentBooking?.bookings
                          ?.profile_picture,
                      }}
                    />

                    <View style={{marginLeft: normalize(10)}}>
                      <Text style={[styles.txtM]}>
                        {postReducer?.currentBooking?.bookings?.user}
                      </Text>

                      <View style={styles.fa}>
                        <Text style={styles.txtRB10}>
                          {postReducer?.currentBooking?.bookings?.vechile_no}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.line} />

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: normalize(5),
                  }}>
                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Image style={styles.carIcon} source={ICONS.Silhouette} />
                  </View>

                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>DISTANCE</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.distance
                        ? Number(postReducer?.currentBooking?.distance) > 1000
                          ? parseFloat(
                              Number(postReducer?.currentBooking?.distance) /
                                1000,
                            ).toFixed(2)
                          : parseFloat(
                              Number(postReducer?.currentBooking?.distance),
                            ).toFixed(2)
                        : null}
                      {Number(postReducer?.currentBooking?.distance) > 1000
                        ? ' Km'
                        : ' M'}
                    </Text>
                  </View>
                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>TIME</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.duration}
                    </Text>
                  </View>
                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>PRICE</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.price == 0
                        ? 'Free ride'
                        : '₹' + postReducer?.currentBooking?.price}
                    </Text>
                  </View>
                </View>

                <View style={[styles.faj, {marginTop: normalize(30)}]}>
                  <View
                    style={{
                      alignItems: 'center',
                    }}>
                    <Image style={styles.pin} source={ICONS.GreenPin} />
                    {postReducer?.currentBooking?.to_address?.map(item => {
                      return (
                        <>
                          <View style={styles.dashLine} />
                          <Image style={styles.pin} source={ICONS.RedPin} />
                        </>
                      );
                    })}
                  </View>

                  <View style={{width: '70%'}}>
                    <Text numberOfLines={2} style={styles.txtRG}>
                      {postReducer?.currentBooking?.from_address?.address}
                    </Text>
                    {postReducer?.currentBooking?.to_address?.map(item => {
                      return (
                        <>
                          <View style={styles.line} />

                          <Text numberOfLines={2} style={styles.txtRG}>
                            {item?.address}
                          </Text>
                        </>
                      );
                    })}
                  </View>
                </View>
                {/* {postReducer?.currentBooking?.transaction?.status_text ==
                  'pending' &&
                postReducer?.currentBooking?.payment_mode == 'online' ? (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS?.light_green,
                      paddingHorizontal: normalize(20),
                      paddingVertical: normalize(7),
                      borderRadius: normalize(10),
                      marginTop: normalize(10),
                    }}
                    onPress={() => {
                      var options = {
                        description: 'Credits towards consultation',
                        // image: 'https://i.imgur.com/3g7nmJC.png',
                        currency: 'INR',
                        key: constants?.RAZOR_PAY_KEY, // Your api key
                        booking_id:
                          postReducer?.currentBooking?.transaction?.booking_id,
                        order_id:
                          postReducer?.currentBooking?.transaction?.order_id,
                        amount:
                          postReducer?.currentBooking?.transaction?.amount,
                        // name: 'foo',
                        prefill: {
                          email: postReducer?.getUserDetailRes?.email,
                          contact: postReducer?.getUserDetailRes?.mobile_number,
                          name: postReducer?.getUserDetailRes?.full_name,
                        },
                        theme: {color: COLORS?.yellow},
                      };
                      console.log(options);
                      RazorpayCheckout.open(options)
                        .then(data => {
                          console.log({
                            id: postReducer?.currentBooking?.transaction?.id,
                            order_id:
                              postReducer?.currentBooking?.transaction
                                ?.order_id,
                            amount:
                              postReducer?.currentBooking?.transaction?.amount,
                            response: JSON?.stringify(data),
                          });
                          IsInternetConnected()
                            .then(() => {
                              dispatch(
                                receivePaymentRequest({
                                  id: postReducer?.currentBooking?.transaction
                                    ?.id,
                                  booking_id: String(
                                    postReducer?.currentBooking?.transaction
                                      ?.booking_id,
                                  ),
                                  order_id:
                                    postReducer?.currentBooking?.transaction
                                      ?.order_id,
                                  amount:
                                    postReducer?.currentBooking?.transaction
                                      ?.amount,
                                  response: JSON?.stringify(data),
                                  payment_status: 1,
                                }),
                              );
                            })
                            .catch(() => {
                              Toast('Network connection error');
                            });
                          // alert(`Success: ${data.razorpay_payment_id}`);
                        })
                        .catch(error => {
                          // handle failure
                          // alert(`Error: ${error.code} | ${error.description}`);
                        });
                    }}>
                    <Text
                      style={{color: COLORS?.white, fontFamily: FONTS?.Bold}}>
                      Pay Now
                    </Text>
                  </TouchableOpacity>
                ) : null} */}
              </View>
            ) : !postReducer?.waitingForDriverActivation &&
              !isEmpty(postReducer?.currentBooking?.uuid) &&
              postReducer?.currentBooking?.is_complete != 1 ? (
              <View
                style={{
                  height: Platform.OS == 'ios' ? '100%' : '100%',
                  paddingHorizontal: normalize(18),
                }}>
                <Text
                  style={{
                    color: COLORS?.black,
                    fontFamily: FONTS?.Medium,
                    fontSize: normalize(14),
                    textAlign: 'center',
                  }}
                  onPress={() => {
                    // navigate('Rating');
                  }}>
                  {!isEmpty(postReducer?.currentBooking?.otp)
                    ? 'Your ride is on the way. '
                    : Math?.ceil(timing % 31) <= 30 &&
                      Math?.ceil(timing % 31) >= 25
                    ? 'We will find your ride within ' +
                      moment(startingTime)?.format('hh:mm A')
                    : 'Finding a driver nearest to you...'}
                </Text>
                {!isEmpty(postReducer?.currentBooking?.otp) ? (
                  <View style={[styles.faj, {width: '100%'}]}>
                    <View style={styles.fa}>
                      <Image
                        style={styles.profilePic}
                        source={{
                          uri: postReducer?.currentBooking?.bookings
                            ?.profile_picture,
                        }}
                      />

                      <View style={{marginLeft: normalize(10)}}>
                        <Text style={[styles.txtM]}>
                          {postReducer?.currentBooking?.bookings?.user}
                        </Text>

                        <View style={styles.fa}>
                          <Text style={styles.txtRB10}>
                            {postReducer?.currentBooking?.bookings?.vechile_no}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={[styles.fa, {width: '#F00'}]}>
                      <TouchableOpacity onPress={() => navigate('Chat')}>
                        {postReducer?.currentBooking?.is_new_message ? (
                          <View
                            style={{
                              height: normalize(6),
                              width: normalize(6),
                              borderRadius: normalize(3),
                              backgroundColor: COLORS?.red,
                              position: 'absolute',
                              right: normalize(8),
                              top: -normalize(0),
                            }}
                          />
                        ) : null}
                        <Image style={styles.carIcon} source={ICONS.Message} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          dispatch(
                            freeCallRequest({
                              from: 8240874446, //postReducer?.getUserDetailRes?.mobile_number,
                              to: postReducer?.currentBooking?.bookings
                                ?.mobile_number,
                            }),
                          );
                          // var phoneNumber = `tel:${postReducer?.currentBooking?.bookings?.mobile_number}`;
                          // Linking.openURL(phoneNumber);
                        }}>
                        <Image style={styles.carIcon} source={ICONS.Call} />
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : null}
                {isEmpty(postReducer?.currentBooking?.otp) ? (
                  <Text
                    style={{
                      color: COLORS?.black,
                      fontFamily: FONTS?.ExtraBold,
                      fontSize: normalize(16),
                      textAlign: 'center',
                    }}>
                    {timing <= 270
                      ? formatNumberToTwoDigits(Math?.floor(timing / 60)) +
                        ' : ' +
                        formatNumberToTwoDigits(Math?.ceil(timing % 60))
                      : ''}
                  </Text>
                ) : null}

                <View style={styles.line} />
                {!isEmpty(postReducer?.currentBooking?.otp) ? (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginVertical: normalize(5),
                    }}>
                    <View style={{width: '25%', alignItems: 'center'}}>
                      <Image style={styles.carIcon} source={ICONS.Silhouette} />
                    </View>

                    <View style={{width: '25%', alignItems: 'center'}}>
                      <Text style={styles.txtRB10}>DISTANCE</Text>
                      <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                        {postReducer?.currentBooking?.distance
                          ? Number(postReducer?.currentBooking?.distance) > 1000
                            ? parseFloat(
                                Number(postReducer?.currentBooking?.distance) /
                                  1000,
                              ).toFixed(2)
                            : parseFloat(
                                Number(postReducer?.currentBooking?.distance),
                              ).toFixed(2)
                          : null}
                        {Number(postReducer?.currentBooking?.distance) > 1000
                          ? ' Km'
                          : ' M'}
                      </Text>
                    </View>
                    <View style={{width: '25%', alignItems: 'center'}}>
                      <Text style={styles.txtRB10}>TIME</Text>
                      <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                        {postReducer?.currentBooking?.duration}
                      </Text>
                    </View>
                    <View style={{width: '25%', alignItems: 'center'}}>
                      <Text style={styles.txtRB10}>PRICE</Text>
                      <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                        {postReducer?.currentBooking?.price == 0
                          ? 'Free ride'
                          : '₹' + postReducer?.currentBooking?.price}
                      </Text>
                    </View>
                  </View>
                ) : null}
                {!isEmpty(postReducer?.currentBooking?.otp) ? (
                  <View style={[styles.faj, {marginTop: normalize(30)}]}>
                    <View
                      style={{
                        alignItems: 'center',
                      }}>
                      <Image style={styles.pin} source={ICONS.GreenPin} />
                      {postReducer?.currentBooking?.to_address?.map(item => {
                        return (
                          <>
                            <View style={styles.dashLine} />
                            <Image style={styles.pin} source={ICONS.RedPin} />
                          </>
                        );
                      })}
                    </View>

                    <View style={{width: '70%'}}>
                      <Text numberOfLines={2} style={styles.txtRG}>
                        {postReducer?.currentBooking?.from_address?.address}
                      </Text>
                      {postReducer?.currentBooking?.to_address?.map(item => {
                        return (
                          <>
                            <View style={styles.line} />

                            <Text numberOfLines={2} style={styles.txtRG}>
                              {item?.address}
                            </Text>
                          </>
                        );
                      })}
                    </View>

                    <View
                      style={{
                        backgroundColor: '#F2F2F2',
                        borderRadius: normalize(6),
                        paddingHorizontal: normalize(10),
                        paddingVertical: normalize(4),
                      }}>
                      <Text style={styles.txtRB14}>OTP</Text>
                      <Text style={{...styles.txtRB14, color: COLORS.red}}>
                        {postReducer?.currentBooking?.otp}
                      </Text>
                    </View>
                  </View>
                ) : null}
                {isEmpty(postReducer?.currentBooking?.otp) ? (
                  <Image
                    source={ICONS?.waiting_for_driver}
                    style={{
                      height: normalize(150),
                      width: Dimensions?.get('window')?.width,
                    }}
                    resizeMode="contain"
                  />
                ) : null}
                <TouchableOpacity
                  style={{
                    ...styles.btn,
                    width: '100%',
                    marginTop: normalize(40),
                    backgroundColor: !postReducer?.isLoading
                      ? COLORS?.red
                      : COLORS?.inactiveTab,
                  }}
                  onPress={() => {
                    setModalVisible(true);
                    setCancelType(
                      !isEmpty(postReducer?.currentBooking?.otp) ? '1' : '2',
                    );
                  }}>
                  <Text style={{...styles.txtRB12, color: COLORS.white}}>
                    {!isEmpty(postReducer?.currentBooking?.otp)
                      ? 'Cancel Booking'
                      : 'Cancel Request'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : postReducer?.waitingForDriverActivation ? (
              <View
                style={{
                  height: normalize(250),
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  source={ICONS?.waiting_for_driver}
                  style={{
                    height: normalize(150),
                    width: Dimensions?.get('window')?.width,
                  }}
                  resizeMode="contain"
                />
                <Text
                  style={{
                    color: COLORS?.black,
                    fontFamily: FONTS?.Medium,
                    fontSize: normalize(14),
                  }}>
                  {Math?.ceil(timing % 31) <= 30 &&
                  Math?.ceil(timing % 31) >= 25
                    ? 'We will find your ride within ' +
                      moment(startingTime)?.format('hh:mm A')
                    : 'Finding a driver nearest to you...'}
                </Text>
                <Text
                  style={{
                    color: COLORS?.black,
                    fontFamily: FONTS?.ExtraBold,
                    fontSize: normalize(16),
                    textAlign: 'center',
                  }}>
                  {timing <= 270
                    ? formatNumberToTwoDigits(Math?.floor(timing / 60)) +
                      ' : ' +
                      formatNumberToTwoDigits(Math?.ceil(timing % 60))
                    : ''}
                </Text>
                <TouchableOpacity
                  style={{
                    ...styles.btn,
                    width: '80%',
                    marginTop: normalize(10),
                    backgroundColor: !postReducer?.isLoading
                      ? COLORS?.red
                      : COLORS?.inactiveTab,
                  }}
                  onPress={() => {
                    setModalVisible(true);
                    setCancelType('2');
                  }}>
                  <Text style={{...styles.txtRB12, color: COLORS.white}}>
                    Cancel Booking
                  </Text>
                </TouchableOpacity>
              </View>
            ) : !isEmmpt(postReducer?.currentBooking?.is_complete) &&
              ((postReducer?.currentBooking?.payment_mode == 'online' &&
                postReducer?.currentBooking?.transaction?.status_text ==
                  'pending') ||
                postReducer?.currentBooking?.is_complete == 0) ? (
              <View
                style={{
                  height: normalize(250),
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: COLORS?.black,
                    fontFamily: FONTS?.ExtraBold,
                    fontSize: normalize(16),
                    marginTop: normalize(20),
                  }}>
                  Your ride has been started...
                </Text>
                <View style={[styles.faj, {width: '100%'}]}>
                  <View style={styles.fa}>
                    <Image
                      style={styles.profilePic}
                      source={{
                        uri: postReducer?.currentBooking?.bookings
                          ?.profile_picture,
                      }}
                    />

                    <View style={{marginLeft: normalize(10)}}>
                      <Text style={[styles.txtM]}>
                        {postReducer?.currentBooking?.bookings?.user}
                      </Text>

                      <View style={styles.fa}>
                        <Text style={styles.txtRB10}>
                          {postReducer?.currentBooking?.bookings?.vechile_no}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.line} />

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: normalize(5),
                  }}>
                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Image style={styles.carIcon} source={ICONS.Silhouette} />
                  </View>

                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>DISTANCE</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.distance
                        ? Number(postReducer?.currentBooking?.distance) > 1000
                          ? parseFloat(
                              Number(postReducer?.currentBooking?.distance) /
                                1000,
                            ).toFixed(2)
                          : parseFloat(
                              Number(postReducer?.currentBooking?.distance),
                            ).toFixed(2)
                        : null}
                      {Number(postReducer?.currentBooking?.distance) > 1000
                        ? ' Km'
                        : ' M'}
                    </Text>
                  </View>
                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>TIME</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.duration}
                    </Text>
                  </View>
                  <View style={{width: '25%', alignItems: 'center'}}>
                    <Text style={styles.txtRB10}>PRICE</Text>
                    <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                      {postReducer?.currentBooking?.price == 0
                        ? 'Free ride'
                        : '₹' + postReducer?.currentBooking?.price}
                    </Text>
                  </View>
                </View>

                <View style={[styles.faj, {marginTop: normalize(30)}]}>
                  <View
                    style={{
                      alignItems: 'center',
                    }}>
                    <Image style={styles.pin} source={ICONS.GreenPin} />
                    {postReducer?.currentBooking?.to_address?.map(item => {
                      return (
                        <>
                          <View style={styles.dashLine} />
                          <Image style={styles.pin} source={ICONS.RedPin} />
                        </>
                      );
                    })}
                  </View>

                  <View style={{width: '70%'}}>
                    <Text numberOfLines={2} style={styles.txtRG}>
                      {postReducer?.currentBooking?.from_address?.address}
                    </Text>
                    {postReducer?.currentBooking?.to_address?.map(item => {
                      return (
                        <>
                          <View style={styles.line} />

                          <Text numberOfLines={2} style={styles.txtRG}>
                            {item?.address}
                          </Text>
                        </>
                      );
                    })}
                  </View>
                </View>
                {postReducer?.currentBooking?.transaction?.status_text ==
                  'pending' &&
                postReducer?.currentBooking?.payment_mode == 'online' ? (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS?.light_green,
                      paddingHorizontal: normalize(20),
                      paddingVertical: normalize(7),
                      borderRadius: normalize(10),
                      marginTop: normalize(10),
                    }}
                    onPress={() => {
                      var options = {
                        description: 'Credits towards consultation',
                        // image: 'https://i.imgur.com/3g7nmJC.png',
                        currency: 'INR',
                        key: constants?.RAZOR_PAY_KEY, // Your api key
                        order_id:
                          postReducer?.currentBooking?.transaction?.order_id,
                        amount:
                          postReducer?.currentBooking?.transaction?.amount,
                        // name: 'foo',
                        prefill: {
                          email: postReducer?.getUserDetailRes?.email,
                          contact: postReducer?.getUserDetailRes?.mobile_number,
                          name: postReducer?.getUserDetailRes?.full_name,
                        },
                        theme: {color: COLORS?.yellow},
                      };
                      console.log(options);
                      RazorpayCheckout.open(options)
                        .then(data => {
                          console.log({
                            id: postReducer?.currentBooking?.transaction?.id,
                            booking_id:
                              postReducer?.currentBooking?.transaction
                                ?.booking_id,
                            order_id:
                              postReducer?.currentBooking?.transaction
                                ?.order_id,
                            amount:
                              postReducer?.currentBooking?.transaction?.amount,
                            response: JSON?.stringify(data),
                          });
                          IsInternetConnected()
                            .then(() => {
                              dispatch(
                                receivePaymentRequest({
                                  id: postReducer?.currentBooking?.transaction
                                    ?.id,
                                  booking_id: String(
                                    postReducer?.currentBooking?.transaction
                                      ?.booking_id,
                                  ),
                                  order_id:
                                    postReducer?.currentBooking?.transaction
                                      ?.order_id,
                                  amount:
                                    postReducer?.currentBooking?.transaction
                                      ?.amount,
                                  response: JSON?.stringify(data),
                                  payment_status: 1,
                                }),
                              );
                            })
                            .catch(() => {
                              Toast('Network connection error');
                            });
                          // alert(`Success: ${data.razorpay_payment_id}`);
                        })
                        .catch(error => {
                          // handle failure
                          // alert(`Error: ${error.code} | ${error.description}`);
                        });
                    }}>
                    <Text
                      style={{color: COLORS?.white, fontFamily: FONTS?.Bold}}>
                      Pay Now
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            ) : !postReducer?.waitingForDriverActivation ? (
              <View>
                {tab == 0 && postReducer?.getCurrentFares?.length == 0 && (
                  <View style={styles.fa}>
                    <View
                      style={{
                        alignItems: 'center',
                        marginRight: normalize(12),
                        marginTop: normalize(10),
                      }}>
                      <Image style={styles.pin} source={ICONS.GreenPin} />
                      <View style={{alignItems: 'center'}}>
                        <View style={styles.dashLine} />
                        <Image style={styles.pin} source={ICONS.RedPin} />
                      </View>
                      {/* <FlatList
                        data={toLocations}
                        renderItem={({item, index}) => {
                          return (
                            
                          );
                        }}
                      /> */}
                    </View>

                    <View>
                      <Text style={styles.txtRG}>PICKUP</Text>
                      <TouchableOpacity
                        style={styles.srcCon}
                        onPress={() => {
                          navigate('SearchAddress');
                        }}>
                        <Text
                          style={{
                            width: '90%',
                            alignSelf: 'flex-start',
                          }}>
                          {!isEmmpt(postReducer?.from_locaion?.description)
                            ? postReducer?.from_locaion?.description
                            : 'My current location'}
                        </Text>
                      </TouchableOpacity>
                      <View style={styles.line} />
                      <Text style={styles.txtRG}>DROP-OFF</Text>
                      <TouchableOpacity
                        style={styles.srcCon}
                        onPress={() => {
                          navigate('SearchAddress');
                        }}>
                        <Text
                          style={{
                            width: '90%',
                            alignSelf: 'flex-start',
                          }}>
                          {'Search Location'}
                        </Text>
                      </TouchableOpacity>

                      {/* <FlatList
                        data={toLocations}
                        renderItem={({item, index}) => {
                          return (
                            <View>
                              

                              <Text style={styles.txtRG}>DROP-OFF</Text>

                              <TouchableOpacity
                                style={[
                                  styles.srcCon,
                                  {
                                    alignItems: 'flex-start',
                                  },
                                ]}
                                onPress={() => {
                                  navigate('SearchAddress');
                                }}>
                                <Text
                                  style={{
                                    width: '90%',
                                    alignSelf: 'flex-start',
                                  }}>
                                  {!isEmmpt(item?.location?.description)
                                    ? item?.location?.description
                                    : 'Search Location'}
                                </Text>
                              </TouchableOpacity>
                            </View>
                          );
                        }}
                      /> */}
                    </View>
                  </View>
                )}

                {tab == 1 && postReducer?.getCurrentFares?.length == 0 && (
                  <View
                    style={{
                      marginHorizontal: normalize(18),
                      // marginTop: normalize(-10),
                    }}>
                    <View style={[styles.fa, {flexDirection: 'column'}]}>
                      <TextInputItem
                        title={'Guest Name'}
                        placeholder={'Larry Davis'}
                        autoFocus={true}
                        placeholderTextColor={COLORS.inactiveTab}
                        borderRadius={normalize(8)}
                        borderColor={COLORS.inactive}
                        textColor={COLORS.inactiveTab}
                        fontFamily={FONTS.Regular}
                        fontSize={normalize(12)}
                        width={'100%'}
                        value={guestName}
                        onChangeText={item => {
                          setGuestName(item);
                          setKeyBoardAppear(true);
                        }}
                        ref={inputRef}
                        onBlur={() => {
                          // setKeyBoardAppear(false);
                        }}
                        // onFocus={() => {
                        //   inputRef?.current?.focus();
                        // }}
                        // onBlur={() => {
                        //   Keyboard?.dismiss();
                        // }}
                      />

                      <TextInputItem
                        title={'Phone Number'}
                        keyboardType={'numeric'}
                        autoFocus={true}
                        placeholder={'Enter phone number'}
                        placeholderTextColor={COLORS.inactiveTab}
                        borderRadius={normalize(8)}
                        borderColor={COLORS.inactive}
                        textColor={COLORS.inactiveTab}
                        fontFamily={FONTS.Regular}
                        width={'100%'}
                        fontSize={normalize(12)}
                        value={guestPhoneNumber}
                        onChangeText={item => {
                          setGuestPhoneNumber(item);
                          setKeyBoardAppear(true);
                        }}
                        onBlur={() => {
                          // setKeyBoardAppear(false);
                        }}
                        maxLength={10}
                      />
                      {/* <TouchableOpacity
                      style={{
                        ...styles.btn,
                        width: '100%',
                        marginTop: normalize(10),
                      }}
                      onPress={() => navigate('Booking')}>
                      <Text style={{...styles.txtRB12, color: COLORS.white}}>
                        Confirm
                      </Text>
                    </TouchableOpacity> */}
                    </View>
                  </View>
                )}

                {tab == 1 && postReducer?.getCurrentFares?.length == 0 && (
                  <TouchableOpacity
                    style={{
                      ...styles.btn,
                      width: '90%',
                      marginTop: normalize(10),
                    }}
                    onPress={() => {
                      if (guestName == '') {
                        Toast('Guest name required');
                      } else if (guestPhoneNumber == '') {
                        Toast('Guest phone number required');
                      } else if (
                        String(Number(guestPhoneNumber)).length != 10
                      ) {
                        Toast('Guest mobile number is not valid');
                      } else {
                        setKeyBoardAppear(false);
                        dispatch(
                          guestUserDataUpdate({
                            name: guestName,
                            phone: guestPhoneNumber,
                          }),
                        );
                        navigate('SearchAddress');
                      }
                    }}>
                    <Text style={{...styles.txtRB12, color: COLORS.white}}>
                      Book for Guest
                    </Text>
                  </TouchableOpacity>
                )}
                {tab == 0 && postReducer?.getCurrentFares?.length == 0 && (
                  <TouchableOpacity
                    style={{
                      ...styles.btn,
                      width: '90%',
                      marginTop: normalize(10),
                    }}
                    onPress={() => navigate('SearchAddress')}>
                    <Text style={{...styles.txtRB12, color: COLORS.white}}>
                      Book Now
                    </Text>
                  </TouchableOpacity>
                )}
                {postReducer?.getCurrentFares?.length > 0 &&
                  postReducer?.chooseCar == '' && (
                    <View style={{}}>
                      <TouchableOpacity
                        style={[
                          styles.searchCon,
                          {marginVertical: normalize(10)},
                        ]}
                        onPress={() => {
                          navigate('SearchAddress');
                        }}>
                        <Text style={styles.txtRB145}>
                          {postReducer?.from_locaion?.description}
                        </Text>
                        {/* <View style={styles.searchBtn}>
                          <Text style={styles.txtRB12}>Search</Text>
                        </View> */}
                      </TouchableOpacity>
                      <View
                        style={{
                          height:
                            postReducer?.updateSliderDirection == 'down'
                              ? normalize(100)
                              : normalize(300),
                          overflow: 'hidden',
                        }}>
                        {postReducer?.getCurrentFares.map((item, index) => {
                          return (
                            <TouchableOpacity
                              style={{
                                backgroundColor:
                                  chooseCar?.uuid == item?.uuid
                                    ? COLORS?.yellow
                                    : COLORS?.white,
                              }}
                              onPress={() => {
                                setChooseCar(item);
                              }}>
                              <View
                                style={{
                                  ...styles.listCon,
                                }}>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                  }}>
                                  <Image
                                    style={styles.cIcon}
                                    source={{uri: item?.image}}
                                  />
                                  <View>
                                    <Text
                                      style={{
                                        ...styles.txtR,
                                        color:
                                          chooseCar?.uuid == item?.uuid
                                            ? COLORS.white
                                            : COLORS?.black,
                                      }}>
                                      {item?.category?.name}
                                    </Text>
                                    <Text
                                      style={{
                                        ...styles.txtR,
                                        fontSize: normalize(10),
                                        color:
                                          chooseCar?.uuid == item?.uuid
                                            ? COLORS.white
                                            : COLORS?.inactiveTwo,
                                      }}>
                                      Near by you
                                    </Text>
                                  </View>
                                </View>
                                <View>
                                  <Text
                                    style={{
                                      ...styles.txtR,
                                      color:
                                        chooseCar?.uuid == item?.uuid
                                          ? COLORS.white
                                          : COLORS?.black,
                                    }}>
                                    ₹{Math.round(Number(item?.total_fare))}
                                  </Text>
                                  <Text
                                    style={{
                                      ...styles.txtR,
                                      fontSize: normalize(10),
                                      alignSelf: 'flex-end',
                                      color:
                                        chooseCar?.uuid == item?.uuid
                                          ? COLORS.white
                                          : COLORS?.inactiveTwo,
                                    }}>
                                    <Text
                                      style={{
                                        ...styles.txtR,
                                        fontSize: normalize(10),
                                        alignSelf: 'flex-end',
                                        color: COLORS.white,
                                      }}>
                                      {'~ ' + item?.duration}
                                    </Text>
                                  </Text>
                                </View>
                              </View>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                      {scheduledFlag ? (
                        <>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: normalize(10),
                            }}>
                            <TouchableOpacity
                              style={{
                                backgroundColor: '#DEDEDE',
                                borderRadius: normalize(6),
                                paddingHorizontal: normalize(10),
                                paddingVertical: normalize(5),
                                width: '45%',
                              }}
                              onPress={() => {
                                setScheduleDateFlag(true);
                              }}>
                              <Text
                                style={{
                                  color: COLORS?.black,
                                  fontFamily: FONTS?.Regular,
                                  fontSize: normalize(10),
                                }}>
                                {isEmmpt(scheduleDate)
                                  ? 'Enter Pickup Date'
                                  : moment(scheduleDate)?.format('YYYY-MM-DD')}
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={{
                                backgroundColor: '#DEDEDE',
                                borderRadius: normalize(6),
                                paddingHorizontal: normalize(10),
                                paddingVertical: normalize(5),
                                width: '45%',
                              }}
                              onPress={() => {
                                setScheduleTimeFlag(true);
                              }}>
                              <Text
                                style={{
                                  color: COLORS?.black,
                                  fontFamily: FONTS?.Regular,
                                  fontSize: normalize(10),
                                }}>
                                {isEmmpt(scheduleTime)
                                  ? 'Enter Pickup Time'
                                  : moment(scheduleTime)?.format('hh:mm a')}
                              </Text>
                            </TouchableOpacity>
                          </View>
                          <Text
                            style={{
                              fontFamily: FONTS?.Bold,
                              color: COLORS?.red,
                              fontSize: normalize(12),
                              textAlign: 'center',
                            }}
                            onPress={() => {
                              setScheduledFlag(false);
                            }}>
                            Book for Now
                          </Text>
                        </>
                      ) : null}
                    </View>
                  )}

                <View style={{}}>
                  {postReducer?.getCurrentFares?.length > 0 &&
                    postReducer?.chooseCar == '' && (
                      <View
                        style={[
                          styles.btmCon,
                          {
                            marginTop: normalize(30),
                          },
                        ]}>
                        <TouchableOpacity
                          style={{
                            ...styles.btn,
                            width: '80%',
                            backgroundColor: COLORS?.yellow,
                          }}
                          onPress={() => {
                            var arr = [];
                            toLocations.forEach(element => {
                              var item = {};
                              item.address = element?.location?.description;
                              item.lat = element?.location?.lat;
                              item.long = element?.location?.lng;
                              arr.push(item);
                            });
                            var from_address = {
                              address: postReducer?.from_locaion?.description,
                              lat: postReducer?.from_locaion?.lat,
                              long: postReducer?.from_locaion?.lng,
                            };
                            IsInternetConnected()
                              .then(() => {
                                dispatch(
                                  chooseCarUpdate({
                                    data: chooseCar,
                                  }),
                                );
                              })
                              .catch(() => {
                                Toast('Network connection problem');
                              });
                          }}>
                          <Text
                            style={{...styles.txtRB12, color: COLORS.white}}>
                            Continue
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => {
                            setScheduledFlag(!scheduledFlag);
                          }}>
                          <Image
                            style={styles.CarIcon}
                            source={ICONS.CarTime}
                          />
                        </TouchableOpacity>
                      </View>
                    )}
                </View>
                {postReducer?.getCurrentFares?.length > 0 &&
                  postReducer?.chooseCar != '' && (
                    <View style={{}}>
                      <TouchableOpacity
                        style={{
                          backgroundColor: COLORS?.yellow,
                          width: '90%',
                          alignSelf: 'center',
                        }}
                        onPress={() => {
                          dispatch(
                            chooseCarUpdate({
                              data: '',
                            }),
                          );
                        }}>
                        <View
                          style={{
                            ...styles.listCon,
                          }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}>
                            <Image
                              style={styles.cIcon}
                              source={{uri: chooseCar?.image}}
                            />
                            <View>
                              <Text
                                style={{
                                  ...styles.txtR,
                                  color: COLORS.white,
                                }}>
                                {chooseCar?.category?.name}
                              </Text>
                              <Text
                                style={{
                                  ...styles.txtR,
                                  fontSize: normalize(10),
                                  color: COLORS.white,
                                }}>
                                Near by you
                              </Text>
                            </View>
                          </View>
                          <View>
                            <Text
                              style={{
                                ...styles.txtR,
                                color: COLORS.white,
                              }}>
                              ₹
                              {Math.round(Number(chooseCar?.total_fare)) -
                                deductAmount}
                            </Text>
                            <Text
                              style={{
                                ...styles.txtR,
                                fontSize: normalize(10),
                                alignSelf: 'flex-end',
                                color: COLORS.white,
                              }}>
                              {'~ ' + chooseCar?.duration}
                            </Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                      <View style={{...styles.line, width: '100%'}} />
                      <Text style={styles.txtM}>Confirm pickup location</Text>
                      <View style={{...styles.line, width: '100%'}} />
                      <TouchableOpacity
                        style={[
                          styles.searchCon,
                          {marginVertical: normalize(10)},
                        ]}
                        onPress={() => {
                          navigate('SearchAddress');
                        }}>
                        <Text style={styles.txtRB145}>
                          {postReducer?.from_locaion?.description}
                        </Text>
                        {/* <View style={styles.searchBtn}>
                          <Text style={styles.txtRB12}>Search</Text>
                        </View> */}
                      </TouchableOpacity>
                      {/* <View style={{...styles.line, width: '100%'}} /> */}
                      <View
                        style={[
                          styles.faj,
                          {
                            paddingHorizontal: normalize(10),
                            // marginTop: normalize(30),
                          },
                        ]}>
                        <Text style={styles.txtM}>Payment Option</Text>
                        <TouchableOpacity
                          onPress={() =>
                            navigate('Payment', {
                              amount:
                                Math.round(Number(chooseCar?.total_fare)) -
                                deductAmount,
                            })
                          }
                          //   onPress={()=>navigate('Payment')}
                          // onPress={()=>navigate('Rating')}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                          }}>
                          <View>
                            <Image
                              style={styles.CashIcon}
                              source={ICONS.Cash}
                            />
                            <Text style={{...styles.txtRB12}}>
                              {postReducer?.paymentMode}
                            </Text>
                          </View>
                          <Image
                            style={styles.dropdown}
                            source={ICONS.BackIcon}
                          />
                        </TouchableOpacity>
                      </View>
                      {Number(postReducer?.getUserDetailRes?.is_reward) != 0 ? (
                        <TouchableOpacity
                          style={{
                            marginHorizontal: normalize(10),
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderWidth: normalize(1),
                            borderColor:
                              deductAmount == 0
                                ? COLORS?.black
                                : COLORS?.yellow,
                            borderRadius: normalize(10),
                            padding: normalize(10),
                          }}
                          onPress={() => {
                            if (deductAmount == 0)
                              if (
                                Math.round(
                                  (carDistance *
                                    Number(chooseCar?.total_fare)) /
                                    10,
                                ) < 15 &&
                                Math.round(
                                  postReducer?.getUserDetailRes?.is_reward,
                                ) >
                                  Math.round(
                                    (carDistance *
                                      Number(chooseCar?.total_fare)) /
                                      10,
                                  )
                              )
                                setDeductAmount(
                                  Math.round(
                                    (carDistance *
                                      Number(chooseCar?.total_fare)) /
                                      10,
                                  ),
                                );
                              else if (
                                Math.round(
                                  postReducer?.getUserDetailRes?.is_reward,
                                ) > 15
                              ) {
                                setDeductAmount(15);
                              } else {
                                setDeductAmount(
                                  Math.round(
                                    postReducer?.getUserDetailRes?.is_reward,
                                  ),
                                );
                              }
                            else {
                              setDeductAmount(0);
                            }
                          }}>
                          {deductAmount > 0 ? (
                            <Image
                              source={ICONS?.check}
                              style={{
                                height: normalize(15),
                                width: normalize(15),
                                tintColor: COLORS?.yellow,
                              }}
                              resizeMode="contain"
                            />
                          ) : null}
                          <Text>Redeem from Reward point</Text>
                          {Math.round(
                            (carDistance * Number(chooseCar?.category?.fare)) /
                              10,
                          ) < 15 &&
                          Math.round(postReducer?.getUserDetailRes?.is_reward) >
                            Math.round(
                              (carDistance * Number(chooseCar?.total_fare)) /
                                10,
                            ) ? (
                            <Text>
                              {'₹' +
                                Math.round(
                                  (carDistance *
                                    Number(chooseCar?.total_fare)) /
                                    10,
                                )}
                            </Text>
                          ) : Math.round(
                              postReducer?.getUserDetailRes?.is_reward,
                            ) < 15 ? (
                            <Text>
                              {Math.round(
                                postReducer?.getUserDetailRes?.is_reward,
                              )}
                            </Text>
                          ) : (
                            <Text>15</Text>
                          )}
                        </TouchableOpacity>
                      ) : null}
                      <View
                        style={{
                          ...styles.faj,
                          paddingHorizontal: normalize(18),
                        }}>
                        <TouchableOpacity
                          style={{
                            ...styles.btn,
                            width: '100%',
                            marginTop: normalize(10),
                            backgroundColor: !postReducer?.isLoading
                              ? COLORS?.yellow
                              : COLORS?.inactiveTab,
                          }}
                          onPress={() => {
                            if (!postReducer?.isLoading) {
                              if (isEmmpt(postReducer?.paymentMode)) {
                                Toast('Choose payment option before continue');
                                return;
                              }
                              var arr = [];
                              toLocations.forEach(element => {
                                var item = {};
                                item.address = element?.location?.description;
                                item.lat = element?.location?.lat;
                                item.long = element?.location?.lng;
                                arr.push(item);
                              });
                              var from_address = {
                                address: postReducer?.from_locaion?.description,
                                lat: postReducer?.from_locaion?.lat,
                                long: postReducer?.from_locaion?.lng,
                              };
                              IsInternetConnected()
                                .then(() => {
                                  var date =
                                    moment(scheduleDate)?.format('YYYY-MM-DD') +
                                    ' ' +
                                    moment(scheduleTime)?.format('HH:mm:ss');
                                  dispatch(
                                    updateBookingRequest({
                                      from_address: from_address,
                                      to_address: arr,
                                      category_uuid: chooseCar?.category?.uuid,
                                      fare:
                                        Math.round(
                                          Number(chooseCar?.total_fare),
                                        ) - deductAmount,
                                      scheduled_at: scheduledFlag
                                        ? moment(new Date(date)).format(
                                            'YYYY-MM-DD HH:mm:SS',
                                          )
                                        : moment(new Date()).format(
                                            'YYYY-MM-DD HH:mm:SS',
                                          ),
                                      type: scheduledFlag
                                        ? 'scheduled'
                                        : 'asap',
                                      name:
                                        postReducer?.guestData?.name ==
                                        undefined
                                          ? ''
                                          : postReducer?.guestData?.name,
                                      phone:
                                        postReducer?.guestData?.phone ==
                                        undefined
                                          ? ''
                                          : postReducer?.guestData?.phone,
                                      is_guest:
                                        postReducer?.guestData?.name ==
                                        undefined
                                          ? '0'
                                          : '1',
                                      payment_mode: postReducer?.paymentMode,
                                      is_reward: deductAmount,
                                      distance: carDistance * 1000,
                                    }),
                                  );
                                  // navigate('OtpVerification', Number(number));
                                })
                                .catch(() => {
                                  Toast('Network connection problem');
                                });
                            }
                          }}>
                          <Text
                            style={{...styles.txtRB12, color: COLORS.white}}>
                            Continue
                          </Text>
                        </TouchableOpacity>
                      </View>

                      {/* <View style={styles.payCon}> */}

                      {/* <TouchableOpacity
                          style={{
                            ...styles.btn,
                            width: '100%',
                            marginTop: normalize(10),
                          }}
                          onPress={() => navigate('Booking1')}>
                          <Text
                            style={{...styles.txtRB12, color: COLORS.white}}>
                            Confirm Pick-Up
                          </Text>
                        </TouchableOpacity> */}
                      {/* </View> */}
                    </View>
                  )}
              </View>
            ) : null}
          </>
        }
      />

      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}>
        <View style={styles.modalcon}>
          <View style={styles.modalView}>
            <Text style={{...styles.txtM, marginVertical: normalize(5)}}>
              Select Reason
            </Text>
            <View
              style={{
                ...styles.input,
                height: normalize(40),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                numberOfLines={1}
                style={{
                  ...styles.txtR,
                  color: reason !== '' ? COLORS.black : '#C8C7CC',
                  width: '90%',
                }}>
                {reason !== '' ? reason?.title : 'Select Reason'}
              </Text>

              <TouchableOpacity onPress={() => setShow(!show)}>
                <Image
                  style={{
                    ...styles.drop,
                    transform: [{rotate: show ? '90deg' : '-90deg'}],
                  }}
                  source={ICONS.BackIcon}
                />
              </TouchableOpacity>
            </View>

            {show && (
              <View style={styles.dropCon}>
                <FlatList
                  data={postReducer?.cancelReasonList}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => index.toString()}
                  ItemSeparatorComponent={<View style={styles.line} />}
                  renderItem={({item, index}) => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          setReason(item);
                          setShow(false);
                        }}>
                        <Text
                          style={{
                            fontFamily: FONTS.Regular,
                            fontSize: normalize(13),
                            color: COLORS.black,
                            marginVertical: normalize(5),
                          }}>
                          {item?.title}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            )}

            <TextInput
              placeholder="Write your reason"
              placeholderTextColor={'#C8C7CC'}
              multiline={true}
              style={styles.input}
              value={des}
              onChangeText={item => {
                setDes(item);
              }}
            />

            <View style={styles.btnCon}>
              <TouchableOpacity
                style={{paddingVertical: normalize(10), width: '49%'}}
                onPress={() => setModalVisible(false)}>
                <Text style={{...styles.txtRB14, color: '#C8C7CC'}}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <View style={styles.vLine} />
              <TouchableOpacity
                style={{paddingVertical: normalize(10), width: '49%'}}
                onPress={() => {
                  if (reason == '') {
                    Toast('Select cancelation reason');
                    return;
                  }
                  setModalVisible(false);
                  dispatch(
                    cancelationRequest({
                      uuid:
                        postReducer?.currentBooking?.uuid == undefined ||
                        postReducer?.currentBooking?.is_complete == 1
                          ? postReducer?.updateBooking?.uuid
                          : postReducer?.currentBooking?.uuid,
                      status: '7',
                      reason_id: reason?.id,
                      description: des,
                      type: cancelType,
                    }),
                  );
                  setDes('');
                  setReason('');
                }}>
                <Text style={{...styles.txtRB14, color: COLORS.red}}>
                  Submit
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <DatePicker
        mode="date"
        modal
        open={scheduleDateFlag}
        date={isEmmpt(scheduleDate) ? new Date() : new Date(scheduleDate)}
        onConfirm={date => {
          setScheduleDate(date);
          setScheduleDateFlag(false);
        }}
        onCancel={() => {
          setScheduleDateFlag(false);
        }}
      />
      <DatePicker
        mode="time"
        modal
        open={scheduleTimeFlag}
        date={isEmmpt(scheduleTime) ? new Date() : new Date(scheduleTime)}
        onConfirm={date => {
          setScheduleTime(date);
          setScheduleTimeFlag(false);
        }}
        onCancel={() => {
          setScheduleTimeFlag(false);
        }}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
    // flex: 1,
    height: Dimensions?.get('window')?.height / 2,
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
    width: normalize(220),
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
    // height: normalize(25),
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
  txtRB145: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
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

  pin: {
    height: normalize(21),
    width: normalize(21),
    resizeMode: 'contain',
  },
  tabCon: {
    backgroundColor: '#E1E1E1',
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
    width: normalize(220),
    height: normalize(40),
    alignItems: 'center',
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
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
    marginVertical: normalize(5),
  },
  srcCon: {
    // height: normalize(25),
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'center',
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
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    textAlign: 'center',
  },
  crntBtn: {
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: Dimensions.get('window').height * 0.52,
  },
  crntIcon: {
    height: normalize(47),
    width: normalize(47),
    resizeMode: 'contain',
  },
  CashIcon: {
    height: normalize(18),
    width: normalize(40),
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

  bottomSheet: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    bottom: 0,
    shadowColor: 'rgba(0,0,0,0.9)',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 9,
    backgroundColor: 'white',
    borderTopLeftRadius: normalize(16),
    borderTopRightRadius: normalize(16),
  },
  dragHandle: {
    width: normalize(60),
    height: normalize(5),
    backgroundColor: '#9B9B9B',
    borderRadius: normalize(3),
    alignSelf: 'center',
    marginVertical: normalize(13),
  },
  cIcon: {
    height: normalize(25),
    width: normalize(40),
    resizeMode: 'contain',
    marginHorizontal: normalize(10),
  },
  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(10),
    alignItems: 'center',
    paddingVertical: normalize(6),
  },
  CarIcon: {
    height: normalize(30),
    width: normalize(30),
    resizeMode: 'contain',
  },
  btmCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(18),
    marginTop: normalize(5),
  },
  searchCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: normalize(18),
  },
  searchBtn: {
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(5),
    backgroundColor: COLORS.yellow,
    borderRadius: normalize(23),
  },
  payCon: {
    position: 'absolute',
    bottom: 0,
    borderTopRightRadius: normalize(20),
    borderTopLeftRadius: normalize(20),
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    width: '100%',
    paddingVertical: normalize(5),
    paddingHorizontal: normalize(18),
  },
  dropdown: {
    height: normalize(14),
    width: normalize(10),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  applyBtn: {
    backgroundColor: COLORS.yellow,
    height: normalize(35),
    width: '28%',
    borderRadius: normalize(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  couponInput: {
    height: normalize(35),
    borderWidth: normalize(1),
    borderRadius: normalize(6),
    width: '68%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    paddingHorizontal: normalize(10),
    borderColor: COLORS.black,
  },
  input: {
    height: normalize(120),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    textAlignVertical: 'top',
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },

  pin: {
    height: normalize(21),
    width: normalize(21),
    resizeMode: 'contain',
  },
  tabCon: {
    backgroundColor: '#E1E1E1',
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
    // marginHorizontal: normalize(22),
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    width: '100%',
    // width: normalize(220),
    height: normalize(40),
    alignItems: 'center',
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  crossicon: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
    marginLeft: normalize(10),
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginVertical: normalize(5),
  },
  srcCon: {
    // height: normalize(25),
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  tabBtn: {
    width: '50%',
    height: '100%',
    borderRadius: normalize(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtRB10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.inactiveTab,
    marginHorizontal: normalize(5),
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: '#242E42',
    textAlign: 'center',
  },
  crntBtn: {
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: Dimensions.get('window').height * 0.52,
  },
  crntIcon: {
    height: normalize(47),
    width: normalize(47),
    resizeMode: 'contain',
  },
  CashIcon: {
    height: normalize(18),
    width: normalize(40),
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

  modalcon: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  modalView: {
    width: Dimensions.get('window').width * 0.9,
    backgroundColor: COLORS.white,
    borderRadius: normalize(16),
    alignItems: 'center',
  },
  CheckIcon: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  CheckCon: {
    height: normalize(80),
    width: normalize(80),
    backgroundColor: '#FFD243',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(15),
    marginBottom: normalize(5),
  },
  vLine: {
    width: normalize(1),
    backgroundColor: COLORS.inactive,
    height: '100%',
  },
  btnCon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: normalize(1),
    borderTopColor: COLORS.inactive,
    marginTop: normalize(20),
    justifyContent: 'space-between',
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    textAlign: 'center',
  },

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
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(5),
  },

  bottomSheet: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    bottom: 0,
    shadowColor: 'rgba(0,0,0,0.9)',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 9,
    backgroundColor: 'white',
    borderTopLeftRadius: normalize(16),
    borderTopRightRadius: normalize(16),
  },
  dragHandle: {
    width: normalize(60),
    height: normalize(5),
    backgroundColor: '#9B9B9B',
    borderRadius: normalize(3),
    alignSelf: 'center',
    marginVertical: normalize(13),
  },
  carIcon: {
    height: normalize(25),
    width: normalize(40),
    resizeMode: 'contain',
  },
  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(10),
    alignItems: 'center',
    paddingVertical: normalize(6),
  },
  CarIcon: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: 'center',
  },
  btmCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(18),
    marginTop: normalize(5),
  },
  searchCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: normalize(18),
  },
  searchBtn: {
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(5),
    backgroundColor: COLORS.yellow,
    borderRadius: normalize(23),
  },
  payCon: {
    position: 'absolute',
    bottom: 0,
    borderTopRightRadius: normalize(20),
    borderTopLeftRadius: normalize(20),
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    width: '100%',
    paddingVertical: normalize(5),
    paddingHorizontal: normalize(18),
  },
  dropdown: {
    height: normalize(14),
    width: normalize(10),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
  },
  drop: {
    height: normalize(14),
    width: normalize(14),
    resizeMode: 'contain',
  },
  applyBtn: {
    backgroundColor: COLORS.yellow,
    height: normalize(35),
    width: '28%',
    borderRadius: normalize(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  couponInput: {
    height: normalize(35),
    borderWidth: normalize(1),
    borderRadius: normalize(6),
    width: '68%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    paddingHorizontal: normalize(10),
  },
  profilePic: {
    height: normalize(45),
    width: normalize(45),
    borderRadius: normalize(23),
    resizeMode: 'contain',
  },
  star: {
    height: normalize(12),
    width: normalize(12),
    resizeMode: 'contain',
    marginTop: normalize(-5),
  },
  dropCon: {
    height: normalize(150),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    paddingHorizontal: normalize(10),
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },

  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    textAlign: 'center',
  },
  crntBtn: {
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: Dimensions.get('window').height * 0.52,
  },
  crntIcon: {
    height: normalize(47),
    width: normalize(47),
    resizeMode: 'contain',
  },
  CashIcon: {
    height: normalize(18),
    width: normalize(40),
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
});
