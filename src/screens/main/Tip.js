import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, IMAGES} from '../../themes/Themes';
import Header from '../../components/Header';
import normalize from '../../utils/helpers/normalize';

const Tip = () => {
  const [select, setSelect] = useState(-1);

  return (
    <SafeAreaView style={styles.mainCon}>
      <View
        style={{
          paddingHorizontal: normalize(18),
        }}>
        <Header title={'Rating'} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.Container}>
          <Image style={styles.profilePic} source={IMAGES.DemoOne} />
          <Text style={styles.txtRB}>Gregory Smith</Text>
          <Text style={styles.txtBB}>
            Wow! A 5 star ! Wanna add tip for Gregory?
          </Text>
          <Text style={{...styles.txtRB, color: '#8A8A8F',marginVertical:normalize(16)}}>
            Your feedback will help improve driving experience
          </Text>

          <View style={{height: normalize(80), width: '90%'}}>
            <FlatList
              data={Array(3)}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity style={styles.listItem}>
                    <Text style={styles.txtBB}>$ {index + 1}</Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <Text
            style={{
              ...styles.txtRB,
              color: 'red',
              marginTop: normalize(50),
              textDecorationLine: 'underline',
            }}>
            Choose other amount
          </Text>

          <TouchableOpacity
            style={{
              ...styles.btn,
              marginTop: normalize(10),
            }}>
            <Text style={{...styles.txtRB, color: COLORS.white}}>
              Submit Review
            </Text>
          </TouchableOpacity>
          <Text style={styles.txtM}>Skip for Now</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Tip;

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
    fontSize: normalize(18),
    color: COLORS.black,
    marginTop: normalize(5),
    textAlign: 'center',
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
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    textDecorationLine: 'underline',
    marginVertical: normalize(10),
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
  },listItem:{
    height: normalize(70),
    width: normalize(70),
    borderRadius: 100,
    backgroundColor: COLORS.inactive,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight:normalize(10)
  }
});
