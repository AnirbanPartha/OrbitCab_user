import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import {goBack} from '../../utils/helpers/RootNaivgation';
import normalize from '../../utils/helpers/normalize';
import TextInputItem from '../../components/TextInputItem';
import {useDispatch, useSelector} from 'react-redux';
import CameraDropDown from '../../components/CameraDropDown';
import DatePicker from 'react-native-date-picker';
import Picker from '../../components/Picker';
import moment from 'moment';
import {updateProfileRequest} from '../../redux/reducer/ProfileReducer';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';

const EditAccount = () => {
  const dispatch = useDispatch();
  const {isLoading, getUserDetailRes} = useSelector(e => e.ProfileReducer);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [imgObj, setImgObj] = useState({});
  const [camera, setCamera] = useState(false);
  const [open, setOpen] = useState(false);
  const [select, setSelect] = useState(false);
  const [date, setDate] = useState(new Date());

  const onUpdatePress = () => {
    if (Object.keys(imgObj)?.length < 1) {
      Toast('Upload Your Profile Photot');
    } else if (name == '' || name == null) {
      Toast('Please Enter Your Name');
    } else if (email == '' || email == null) {
      Toast('Please Enter Your Email');
    } else if (gender == '' || gender == null) {
      Toast('Please Select Your Gender');
    } else if (date == new Date() || date == null) {
      Toast('Please Enter Your Date of Birth');
    } else {
      let Obj = new FormData();

      getUserDetailRes?.profile_picture != imgObj.uri &&
        Obj.append('image', imgObj);
      Obj.append('first_name', name);
      Obj.append('email', email);
      Obj.append('gender', gender);
      Obj.append('birthday', moment(date).format('YYYY-MM-DD'));

      dispatch(updateProfileRequest(Obj));
    }
  };

  useMemo(() => {
    setName(getUserDetailRes?.full_name);
    setEmail(getUserDetailRes?.email);
    setGender(getUserDetailRes?.gender);
    setDate(
      getUserDetailRes?.birthday == null || getUserDetailRes?.birthday == ''
        ? new Date()
        : new Date(getUserDetailRes?.birthday),
    );
    setPhone(String(getUserDetailRes?.mobile_number));
    setImgObj({uri: getUserDetailRes?.profile_picture});
  }, [getUserDetailRes]);

  function isEmmpt(item) {
    if (item == null || item == '' || item == undefined) return true;
    return false;
  }

  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={isLoading} />
      <View style={styles.headerCon}>
        <TouchableOpacity onPress={() => goBack()}>
          <Image style={styles.dropdown} source={ICONS.BackIcon} />
        </TouchableOpacity>
        <Text style={styles.txtMB}>Account</Text>

        <View style={styles.dropdown} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <KeyboardAvoidingView>
          <ImageBackground
            imageStyle={{
              borderRadius: normalize(100),
            }}
            style={styles.profilePic}
            source={{uri: imgObj?.uri}}>
            <TouchableOpacity
              style={styles.EditCon}
              onPress={() => setCamera(true)}>
              <Image style={styles.EditIcon} source={ICONS.Edit} />
            </TouchableOpacity>
          </ImageBackground>

          <View style={{marginHorizontal: normalize(18)}}>
            <TextInputItem
              title={'Name'}
              placeholder={'Larry Davis'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.inactiveTab}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={name}
              onChangeText={e => setName(e)}
            />
            <TextInputItem
              title={'Email'}
              placeholder={'freeslab88@gmail.com'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.inactiveTab}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={email}
              onChangeText={e => setEmail(e)}
            />
            <TextInputItem
              title={'Gender'}
              placeholder={'Select'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.inactiveTab}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={gender}
              onChangeText={e => setGender(e)}
              isRightIconVisible
              rightIcon={ICONS.BackIcon}
              style={{
                height: normalize(10),
                width: normalize(10),
                resizeMode: 'contain',
                transform: [{rotate: '-90deg'}],
              }}
              editable={false}
              onPressRight={() => setSelect(true)}
            />

            <TextInputItem
              title={'Birthday'}
              placeholder={'April 16,1988'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.inactiveTab}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={moment(date).format('LL')}
              onChangeText={e => setDate(e)}
              isRightIconVisible
              rightIcon={ICONS.Calendar}
              style={{
                height: normalize(15),
                width: normalize(15),
                resizeMode: 'contain',
              }}
              editable={false}
              onPressRight={() => setOpen(true)}
            />
            <TextInputItem
              title={'Phone number'}
              placeholder={'+84 905 07 00 17'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.inactiveTab}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={phone}
              onChangeText={e => setPhone(e)}
              keyboardType={'number-pad'}
              editable={false}
              backgroundColor={COLORS.inactive}
            />

            <TouchableOpacity
              style={styles.btn}
              onPress={() => onUpdatePress()}>
              <Text style={{...styles.txtRB12, color: COLORS.white}}>
                Update Profile
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>

      <CameraDropDown
        visible={camera}
        onBackdropPress={() => setCamera(false)}
        onPressGallery={img => {
          setImgObj(img);
          setCamera(false);
        }}
        onPressCamera={img => {
          setImgObj(img);
          setCamera(false);
        }}
      />

      <Picker
        modalVisible={select}
        onBackdropPress={() => setSelect(false)}
        dataList={['Male', 'Female', 'Other']}
        renderData={({item, index}) => {
          return (
            <TouchableOpacity
              onPress={() => {
                setSelect(false);
                setGender(item);
              }}
              style={{paddingVertical: normalize(5), alignSelf: 'center'}}>
              <Text style={styles.txtRB12}>{item}</Text>
            </TouchableOpacity>
          );
        }}
      />

      {open ? (
        <DatePicker
          mode="date"
          modal
          open={true}
          date={isEmmpt(date) ? new Date() : new Date(date)}
          onConfirm={date => {
            setDate(date);
            setOpen(false);
          }}
          onCancel={() => {
            setOpen(false);
          }}
        />
      ) : null}
    </SafeAreaView>
  );
};

export default EditAccount;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  headerCon: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: normalize(18),
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
  dropdown: {
    height: normalize(18),
    width: normalize(12),
    resizeMode: 'contain',
  },
  DeleteIcon: {
    height: normalize(20),
    width: normalize(20),
    resizeMode: 'contain',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  iconcircle: {
    height: normalize(45),
    width: normalize(45),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    marginRight: normalize(10),
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(16),
    overflow: 'hidden',
    borderBottomWidth: normalize(1),
    borderBlockColor: COLORS.inactive,
  },
  profilePic: {
    height: normalize(76),
    width: normalize(76),
    alignSelf: 'center',
    marginTop: normalize(24),
    justifyContent: 'flex-end',
  },
  btn: {
    height: normalize(40),
    width: '80%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: normalize(60),
  },
  EditIcon: {
    height: normalize(12),
    width: normalize(12),
    resizeMode: 'contain',
  },
  EditCon: {
    height: normalize(24),
    width: normalize(24),
    borderRadius: 100,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
    alignSelf: 'flex-end',
  },
});
