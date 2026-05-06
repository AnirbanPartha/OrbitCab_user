import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import PropTypes from 'prop-types';

import {COLORS, FONTS} from '../../themes/Themes';
import {MaterialIndicator} from 'react-native-indicators';
import normalize from './normalize';
const Loader1 = props => {
  return (
    props.visible && (
      <View style={styles.LoaderContainer}>
        <View
          style={[styles.inner, {height: props.height, width: props.width}]}>
          <MaterialIndicator size={normalize(50)} color={COLORS.white} />
          {props.text != '' && (
            <Text
              style={{
                color: '#fff',
                fontSize: normalize(14),
                fontFamily: FONTS.Inter_Medium,
                marginBottom: normalize(15),
              }}>
              {props.text + '...'}
            </Text>
          )}
        </View>
      </View>
    )
  );
};

export default Loader1;

Loader1.propTypes = {
  visible: PropTypes.bool,
  text: PropTypes.string,
  height: PropTypes.number,
  width: PropTypes.number,
};

Loader1.defaultProps = {
  visible: true,
  text: '',
  height: normalize(130),
  width: normalize(150),
};

const styles = StyleSheet.create({
  LoaderContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  inner: {
    backgroundColor: COLORS.dark_grey,
    //flexDirection: 'row',
    alignItems: 'center',

    borderRadius: 10,
  },
});
