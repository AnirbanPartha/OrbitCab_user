import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import Header from '../../components/Header';
import normalize from '../../utils/helpers/normalize';
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import {
  addRatingReviewRequest,
  updateSkipFunction,
} from '../../redux/reducer/ProfileReducer';
import Loader from '../../utils/helpers/Loader';

const Rating = props => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const dispatch = useDispatch();
  const postReducer = useSelector(state => state.ProfileReducer);
  return (
    <SafeAreaView style={styles.mainCon}>
      <View
        style={{
          paddingHorizontal: normalize(18),
        }}>
        <Header title={'Rating'} />
      </View>
      <Loader visible={postReducer?.isLoading} />
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={styles.Container}>
          <Image
            style={styles.profilePic}
            source={{
              uri: props?.route?.params?.item?.bookings?.profile_picture,
            }}
          />
          <Text style={styles.txtRB}>
            {props?.route?.params?.item?.bookings?.user}
          </Text>
          <Text style={styles.txtBB}>How is your trip?</Text>
          <Text style={{...styles.txtRB, color: '#8A8A8F'}}>
            Your feedback will help improve driving experience
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '90%',
              marginVertical: normalize(5),
            }}>
            <TouchableOpacity
              onPress={() => {
                setRating(1);
              }}>
              <Image
                style={styles.star}
                source={rating >= 1 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(2);
              }}>
              <Image
                style={styles.star}
                source={rating >= 2 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(3);
              }}>
              <Image
                style={styles.star}
                source={rating >= 3 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(4);
              }}>
              <Image
                style={styles.star}
                source={rating >= 4 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(5);
              }}>
              <Image
                style={styles.star}
                source={rating >= 5 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Additional comments..."
            placeholderTextColor={'#C8C7CC'}
            multiline={true}
            style={styles.input}
            value={comment}
            onChangeText={item => {
              setComment(item);
            }}
          />

          <TouchableOpacity
            style={{
              ...styles.btn,
              marginTop: normalize(10),
            }}
            onPress={() => {
              //navigate('Tip')
              dispatch(
                addRatingReviewRequest({
                  uuid: props?.route?.params?.item?.uuid,
                  user_id: props?.route?.params?.item?.bookings?.user_id,
                  rating: Number(rating),
                  comment: comment,
                }),
              );
            }}>
            <Text style={{...styles.txtRB, color: COLORS.white}}>
              Submit Review
            </Text>
          </TouchableOpacity>

          <Text
            style={styles.txtM}
            onPress={() => {
              dispatch(updateSkipFunction());
              goBack();
            }}>
            Skip for Now
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Rating;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.yellow,
  },
  profilePic: {
    height: normalize(80),
    width: normalize(80),
    borderRadius: normalize(100),
    alignSelf: 'center',
    marginTop: normalize(-40),
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    marginTop: normalize(5),
    textAlign: 'center',
  },
  txtBB: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
    marginTop: normalize(5),
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    textDecorationLine: 'underline',
    marginVertical: normalize(10),
  },
  btn: {
    height: normalize(40),
    width: '100%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(5),
  },
  input: {
    height: normalize(120),
    backgroundColor: '#EFEFF480',
    borderRadius: normalize(8),
    width: '100%',
    marginVertical: normalize(10),
    textAlignVertical: 'top',
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
  },
  star: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: 'contain',
  },
  Container: {
    backgroundColor: COLORS.white,
    marginTop: normalize(80),
    borderRadius: normalize(8),
    alignItems: 'center',
    paddingHorizontal: normalize(12),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 6,
    marginBottom: normalize(40),
    marginHorizontal: normalize(18),
  },
});
