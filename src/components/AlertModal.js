import React, {memo} from 'react';
import {View, Text} from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import normalize from '../utils/helpers/normalize';
import _ from 'lodash';
import {COLORS, FONTS} from '../themes/Themes';
import Button from './Button';

const AlertModal = props => {
  function onPressCancel() {
    if (props.onPressCancel) {
      props.onPressCancel();
    }
  }
  function onPressOk() {
    if (props.onPressOk) {
      props.onPressOk();
    }
  }
  function onBackButtonPress() {
    if (props.onBackButtonPress) {
      props.onBackButtonPress();
    }
  }
  function onBackdropPress() {
    if (props.onBackdropPress) {
      props.onBackdropPress();
    }
  }

  return (
    <Modal
      isVisible={props.visible}
      backdropColor={COLORS.black}
      backdropOpacity={0.7}
      animationIn={'fadeIn'}
      animationOut={'fadeOut'}
      animationInTiming={300}
      animationOutTiming={500}
      backdropTransitionOutTiming={0}
      onBackdropPress={() => {
        onBackdropPress();
      }}
      onBackButtonPress={() => {
        onBackButtonPress();
      }}
      style={{
        margin: 0,
        alignSelf: 'center',
        width: '90%',
      }}>
      <View
        style={{
          //height: normalize(190),
          paddingHorizontal: normalize(18),
          paddingVertical: normalize(20),
          backgroundColor: COLORS.dark_grey,
          borderRadius: normalize(5),
        }}>
        <Text
          style={{
            color: COLORS.white,
            fontFamily: FONTS.Inter_SemiBold,
            fontSize: normalize(16),
            //marginTop: normalize(10),
          }}>
          {props.title}
        </Text>
        <Text
          style={{
            color: COLORS.white,
            fontFamily: FONTS.Inter_Medium,
            fontSize: normalize(13),
            marginTop: normalize(5),
            lineHeight: normalize(20),
          }}>
          {props.message}
          {/* Are you sure want to logout? */}
        </Text>
        <View
          style={{
            flex: 1,
            width: '80%',
            justifyContent: 'flex-end',
            alignSelf: 'flex-end',
            paddingTop: normalize(30),
            paddingBottom: normalize(5),
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
            {props.isCancelVisible && (
              <Button
                title={'Cancel'}
                iconVisible={false}
                onPress={() => onPressCancel()}
                width={'30%'}
                //marginTop={normalize(4)}
                backgroundColor={'transparent'}
                // borderColor={COLORS.lightGreen}
                // borderWidth={1}
                textColor={COLORS.red}
              />
            )}
            <Button
              title={props.ok_button_title}
              iconVisible={false}
              onPress={() => onPressOk()}
              width={'30%'}
              //marginTop={normalize(4)}
              backgroundColor={'transparent'}
              // borderColor={COLORS.lightGreen}
              // borderWidth={1}
              textColor={COLORS.lightGreen}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default memo(AlertModal);

AlertModal.propTypes = {
  visible: PropTypes.bool,
  title: PropTypes.string,
  message: PropTypes.string,
  onBackdropPress: PropTypes.func,
  onPressOk: PropTypes.func,
  onBackButtonPress: PropTypes.func,
  onBackdropPress: PropTypes.func,
  onPressCancel: PropTypes.func,
  isCancelVisible: PropTypes.bool,
  ok_button_title: PropTypes.string,
};

AlertModal.defaultProps = {
  visible: false,
  onPressCross: false,
  title: '',
  message: '',
  onBackdropPress: () => {},
  onPressOk: () => {},
  onBackdropPress: () => {},
  onPressCancel: () => {},
  isCancelVisible: true,
  ok_button_title: 'OK',
};
