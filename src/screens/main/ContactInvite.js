import {
  FlatList,
  Image,
  SafeAreaView,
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

const ContactInvite = () => {
  const RenderItem = ({item, index}) => {
    const [send, setSend] = useState(false);
    return (
      <View>
        <View style={styles.listCon}>
          <View style={styles.fa}>
            <Image style={styles.profilePic} source={IMAGES.DemoOne} />
            <Text style={{...styles.txtRB12, fontSize: normalize(14)}}>
              Larry Davis
            </Text>
          </View>

          <TouchableOpacity
            style={{
              ...styles.btnCon,
              backgroundColor: send ? '#E2E1E8' : COLORS.yellow,
            }}
            onPress={() => setSend(true)}>
            <Image
              style={styles.Icon}
              source={send ? ICONS.Right : ICONS.Plus}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.line} />
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.mainCon}>
      <Header title={'Invite Friends'} />
      <View style={styles.searchCon}>
        <Image source={ICONS.Search} style={styles.searchIcon} />
        <TextInput
          placeholder="Search Contacts"
          placeholderTextColor={COLORS.black}
          style={{...styles.txtRB12, width: '85%'}}
        />
      </View>

      <FlatList
        data={Array(10)}
        bounces={false}
        showsVerticalScrollIndicator={false}
        renderItem={({item, index}) => {
          return <RenderItem item={item} index={index} />;
        }}
      />
    </SafeAreaView>
  );
};

export default ContactInvite;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(18),
  },
  searchIcon: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
    marginHorizontal: normalize(6),
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  searchCon: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: normalize(1),
    borderColor: '#979797',
    borderRadius: normalize(9),
    marginTop: normalize(20),
  },
  listCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: normalize(13),
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    borderRadius: normalize(100),
    marginRight: normalize(10),
  },
  Icon: {
    height: normalize(12),
    width: normalize(12),
    resizeMode: 'contain',
  },
  btnCon: {
    height: normalize(28),
    width: normalize(40),
    borderRadius: normalize(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    height: normalize(1),
    width: '75%',
    backgroundColor: COLORS.inactive,
    alignSelf: 'flex-end',
    marginTop: normalize(10),
  },
});
