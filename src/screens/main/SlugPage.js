import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import Header from '../../components/Header';
import normalize from '../../utils/helpers/normalize';
import RenderHtml from 'react-native-render-html';
const SlugPage = () => {
  const {slugData, slugHeader} = useSelector(e => e.ProfileReducer);
  const source = {
    html: `
  <p style='text-align:center;'>
    ${slugData?.content}
  </p>`,
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={{flex: 1, paddingHorizontal: normalize(20)}}>
        <Header title={slugHeader} />
        <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>
          <View style={{flex: 1}}>
            <RenderHtml
              contentWidth={Dimensions?.get('window')?.width}
              source={source}
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default SlugPage;

const styles = StyleSheet.create({});
