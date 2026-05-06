import React, {useState, useEffect, memo} from 'react';
import {FlatList, SafeAreaView, View} from 'react-native';
import PropTypes from 'prop-types';
import normalize from '../utils/helpers/normalize';
import Modal from 'react-native-modal';
import {COLORS} from '../themes/Themes';

const Picker = props => {
  function onBackdropPress() {
    if (props.onBackdropPress) {
      props.onBackdropPress();
    }
  }

  return (
    <SafeAreaView>
      <Modal
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        backdropTransitionOutTiming={0}
        hideModalContentWhileAnimating={true}
        isVisible={props.modalVisible}
        style={{
          width: '100%',
          alignSelf: 'center',
          margin: 0,
        }}
        animationInTiming={800}
        animationOutTiming={1000}
        backdropOpacity={0.7}
        backdropColor={COLORS.black}
        onBackButtonPress={() => onBackdropPress()}
        onBackdropPress={() => onBackdropPress()}>
        <View
          style={[
            {
              backgroundColor: props.backgroundColor,
              maxHeight: props.height,
              paddingBottom: normalize(15),
              paddingTop: normalize(10),
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 10,
              borderTopLeftRadius: normalize(20),
              borderTopRightRadius: normalize(20),
            },
          ]}>
          <FlatList
            data={props.dataList}
            showsVerticalScrollIndicator={false}
            keyExtractor={props.keyExtractor}
            renderItem={props.renderData}
            style={{marginTop: normalize(8), marginHorizontal: normalize(12)}}
            bounces={false}
            ListEmptyComponent={props.renderEmptyData}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Picker;

Picker.propTypes = {
  dataList: PropTypes.array,
  modalVisible: PropTypes.bool,
  renderData: PropTypes.func,
  onBackdropPress: PropTypes.func,
  backgroundColor: PropTypes.string,
  height: PropTypes.number,
  search: PropTypes.bool,
  keyExtractor: PropTypes.func,
};

Picker.defaultProps = {
  dataList: [],
  modalVisible: false,
  renderData: () => {},
  onBackdropPress: null,
  backgroundColor: COLORS.white,
  height: normalize(350),
  search: false,
  keyExtractor: () => {},
};
