import {
  Dimensions,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {goBack} from '../../utils/helpers/RootNaivgation';
import Modal from 'react-native-modal';
import BackButton from '../../components/BackButton';

const ReserveTrip = () => {
  const [tab, setTab] = useState(0);

  const [isModalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.mainCon}>
      <BackButton />

      <Text style={styles.txtMB}>Reserve a trip</Text>

      <View style={styles.tabCon}>
        <TouchableOpacity
          style={{
            ...styles.tabBtn,
            backgroundColor: tab == 0 ? COLORS.yellow : COLORS.white,
          }}
          onPress={() => setTab(0)}>
          <Text style={styles.txtRB14}>Pick up at</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            ...styles.tabBtn,
            backgroundColor: tab == 1 ? COLORS.yellow : COLORS.white,
          }}
          onPress={() => setTab(1)}>
          <Text style={styles.txtRB14}>Drop-off by</Text>
        </TouchableOpacity>
      </View>

      <Text style={{...styles.txtRB14, marginVertical: normalize(10)}}>
        Tue, 14 Nov
      </Text>

      <View style={styles.line} />

      <Text style={{...styles.txtRB14, marginVertical: normalize(10)}}>
        16:15
      </Text>

      <View style={styles.con}>
        <Image style={styles.CarIcon} source={ICONS.CarTime} />

        <View style={{width: '80%'}}>
          <View style={styles.txtCon}>
            <Text style={styles.txtM}>Drop-of time</Text>
            <Text style={styles.txtM}>17:20</Text>
          </View>
          <Text style={styles.txtR}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the
          </Text>
        </View>
      </View>

      <View style={styles.BtmCon}>
        <Text
          style={{
            ...styles.txtR,
            textDecorationLine: 'underline',
            textAlign: 'center',
          }}>
          Cancellation Policy
        </Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => setModalVisible(true)}>
          <Text style={styles.btntxt}>Next</Text>
        </TouchableOpacity>
      </View>

      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}>
        <View style={styles.modalcon}>
          <View style={styles.modalView}>
            <View style={styles.CheckCon}>
              <Image style={styles.CheckIcon} source={ICONS.check} />
            </View>
            <Text style={{...styles.txtM, marginVertical: normalize(5)}}>
              Booking Successful
            </Text>
            <Text
              style={{...styles.txtR, color: '#8A8A8F', textAlign: 'center'}}>
              Your booking has been confirmed. Driver will pickup you on Monday,
              12.00pm
            </Text>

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
                onPress={() => setModalVisible(false)}>
                <Text style={{...styles.txtRB14, color: COLORS.red}}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ReserveTrip;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  tabCon: {
    backgroundColor: COLORS.white,
    height: normalize(45),
    width: '86%',
    alignSelf: 'center',
    borderRadius: normalize(5),
    marginTop: normalize(2),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalize(10),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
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
    textAlign: 'center',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(25),
    color: '#262628',
    marginHorizontal: normalize(26),
    marginTop: normalize(8),
  },
  line: {
    height: normalize(1),
    backgroundColor: COLORS.inactiveTab,
    marginHorizontal: normalize(18),
  },
  CarIcon: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: 'center',
    marginHorizontal: normalize(10),
  },
  con: {
    marginHorizontal: normalize(18),
    flexDirection: 'row',
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  txtCon: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  btn: {
    height: normalize(40),
    width: '100%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(10),
  },
  btntxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.white,
  },
  BtmCon: {
    position: 'absolute',
    bottom: normalize(20),
    width: '100%',
    paddingHorizontal: normalize(18),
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
    backgroundColor: COLORS.yellow,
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
});
