import React, {useRef} from 'react';
import {
  Animated,
  Dimensions,
  PanResponder,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import normalize from '../utils/helpers/normalize';
import {useDispatch} from 'react-redux';
import {updateSliderDirectionRequest} from '../redux/reducer/ProfileReducer';

const DraggableBottomSheet = ({childern, openClose, onChangeSlider}) => {
  const dispatch = useDispatch();
  const WINDOW_HEIGHT = Dimensions.get('window').height;
  const BOTTOM_SHEET_MAX_HEIGHT =
    Platform.OS == 'ios' ? WINDOW_HEIGHT * 0.8 : WINDOW_HEIGHT * 0.8;
  const BOTTOM_SHEET_MIN_HEIGHT =
    Platform.OS == 'ios'
      ? WINDOW_HEIGHT * 0.4
      : openClose
      ? WINDOW_HEIGHT * 0.7
      : WINDOW_HEIGHT * 0.45;
  const MAX_UPWARD_TRANSLATE_Y =
    BOTTOM_SHEET_MIN_HEIGHT - BOTTOM_SHEET_MAX_HEIGHT;
  const MAX_DOWNWARD_TRANSLATE_Y = 0;
  const DRAG_THRESHOLD = normalize(50);
  const animatedValue = useRef(new Animated.Value(0)).current;
  const lastGestureDy = useRef(0);
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        animatedValue.setOffset(lastGestureDy.current);
      },
      onPanResponderMove: (e, gesture) => {
        animatedValue.setValue(gesture.dy);
      },
      onPanResponderRelease: (e, gesture) => {
        animatedValue.flattenOffset();
        lastGestureDy.current += gesture.dy;
        if (lastGestureDy.current < MAX_UPWARD_TRANSLATE_Y) {
          lastGestureDy.current = MAX_UPWARD_TRANSLATE_Y;
        } else if (lastGestureDy.current > MAX_DOWNWARD_TRANSLATE_Y) {
          lastGestureDy.current = MAX_DOWNWARD_TRANSLATE_Y;
        }

        if (gesture.dy > 0) {
          // dragging down
          if (gesture.dy <= DRAG_THRESHOLD) {
            springAnimation('up');
          } else {
            springAnimation('down');
          }
        } else {
          // dragging up
          if (gesture.dy >= -DRAG_THRESHOLD) {
            springAnimation('down');
          } else {
            springAnimation('up');
          }
        }
      },
    }),
  ).current;

  const springAnimation = direction => {
    console.log('direction 11111', direction);
    dispatch(
      updateSliderDirectionRequest({
        direction: direction,
      }),
    );
    lastGestureDy.current =
      direction === 'down' ? MAX_DOWNWARD_TRANSLATE_Y : MAX_UPWARD_TRANSLATE_Y;
    Animated.spring(animatedValue, {
      toValue: lastGestureDy.current,
      useNativeDriver: true,
    }).start();
  };

  const bottomSheetAnimation = {
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [MAX_UPWARD_TRANSLATE_Y, MAX_DOWNWARD_TRANSLATE_Y],
          outputRange: [MAX_UPWARD_TRANSLATE_Y, MAX_DOWNWARD_TRANSLATE_Y],
          extrapolate: 'clamp',
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: '100%',
            zIndex: normalize(10),
            height: BOTTOM_SHEET_MAX_HEIGHT,
            bottom: BOTTOM_SHEET_MIN_HEIGHT - BOTTOM_SHEET_MAX_HEIGHT,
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
          bottomSheetAnimation,
        ]}>
        <View style={styles.draggableArea} {...panResponder.panHandlers}>
          <View style={styles.dragHandle} />
          <View style={{}}>{childern}</View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Dimensions.get('window').height * 0.5,
  },

  draggableArea: {
    width: '100%',
    height: normalize(40),
    alignSelf: 'center',
  },
  dragHandle: {
    width: normalize(60),
    height: normalize(5),
    backgroundColor: '#9B9B9B',
    borderRadius: normalize(3),
    alignSelf: 'center',
    marginVertical: normalize(13),
  },
});

export default DraggableBottomSheet;
